//! Tests for the v0.4 engine: undo as differences and appended rendering,
//! protection, optimising, comparing and text export, the structure tree,
//! PDF/A, the invisible text layer of OCR, and signatures.

use crate::edit::{self, FontChoice, LineEdit, NewText};
use crate::history::{self, Render};
use crate::interp::scan_page;
use crate::security::{Allowed, ProtectRequest, Protection};
use crate::{compare, images, ocr, optimize, pages, pdfa, sign, store, tags};
use lopdf::content::{Content, Operation};
use lopdf::{dictionary, Document, Object, ObjectId, Stream};
use std::sync::Arc;

fn op(name: &str, operands: Vec<Object>) -> Operation {
    Operation::new(name, operands)
}

fn page_with(doc: &mut Document, pages_id: ObjectId, font: ObjectId, lines: &[&str]) -> ObjectId {
    let mut ops = vec![op("BT", vec![]), op("Tf", vec!["F1".into(), 12.into()])];
    for (i, l) in lines.iter().enumerate() {
        ops.push(op("Tm", vec![1.into(), 0.into(), 0.into(), 1.into(), 72.into(), (700 - 40 * i as i64).into()]));
        ops.push(op("Tj", vec![Object::string_literal(*l)]));
    }
    ops.push(op("ET", vec![]));
    let content = doc.add_object(Stream::new(dictionary! {}, Content { operations: ops }.encode().unwrap()));
    doc.add_object(dictionary! {
        "Type" => "Page", "Parent" => pages_id, "Contents" => content,
        "Resources" => dictionary! { "Font" => dictionary! { "F1" => font } },
        "MediaBox" => vec![0.into(), 0.into(), 595.into(), 842.into()],
    })
}

/// A document with one page per entry of `texts`, each a list of lines in Helvetica 12.
fn doc_with(texts: &[&[&str]]) -> Document {
    let mut doc = Document::with_version("1.7");
    let pages_id = doc.new_object_id();
    let font = doc.add_object(dictionary! { "Type" => "Font", "Subtype" => "Type1", "BaseFont" => "Helvetica", "Encoding" => "WinAnsiEncoding" });
    let kids: Vec<Object> = texts.iter().map(|t| Object::Reference(page_with(&mut doc, pages_id, font, t))).collect();
    doc.objects.insert(pages_id, Object::Dictionary(dictionary! { "Type" => "Pages", "Count" => kids.len() as i64, "Kids" => kids }));
    let catalog = doc.add_object(dictionary! { "Type" => "Catalog", "Pages" => pages_id });
    doc.trailer.set("Root", catalog);
    doc
}

fn texts(doc: &Document, page: usize) -> Vec<String> {
    scan_page(doc, pages::page_id(doc, page).unwrap()).unwrap().lines.into_iter().map(|l| l.text).collect()
}

fn temp_dir(name: &str) -> std::path::PathBuf {
    let dir = std::env::temp_dir().join(format!("inq-v4-{name}-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&dir);
    std::fs::create_dir_all(&dir).unwrap();
    dir
}

fn edit_text(doc: &mut Document, page: usize, line: usize, text: &str) {
    let pid = pages::page_id(doc, page).unwrap();
    edit::edit_lines(doc, pid, &[line], &LineEdit { text: Some(text.into()), ..Default::default() }).unwrap();
}

// ---------------------------------------------------------------------------
// History
// ---------------------------------------------------------------------------

#[test]
fn undo_keeps_only_what_changed() {
    let mut doc = doc_with(&[&["First page"], &["Second page"], &["Third page"]]);
    let before = doc.clone();
    edit_text(&mut doc, 1, 0, "Second page, edited");
    let delta = history::diff(&before, &doc);
    // One page was edited: far fewer objects than the document has.
    assert!(delta.objects.len() <= 3, "{} objects in the step", delta.objects.len());
    assert!(delta.objects.len() < doc.objects.len());
    let after = doc.clone();
    let redo = history::apply(&mut doc, delta);
    assert_eq!(doc.objects, before.objects);
    assert_eq!(texts(&doc, 1), vec!["Second page"]);
    history::apply(&mut doc, redo);
    assert_eq!(doc.objects, after.objects);
    assert_eq!(texts(&doc, 1), vec!["Second page, edited"]);
}

#[test]
fn rendering_bytes_grow_by_appended_updates() {
    for xref_stream in [false, true] {
        let mut doc = doc_with(&[&["First page"], &["Second page"], &["Third page"]]);
        if xref_stream {
            doc.reference_table.cross_reference_type = lopdf::xref::XrefType::CrossReferenceStream;
        }
        let mut render = Render::full(&mut doc, 1).unwrap();
        let full = render.bytes.len();
        let page_ids = pages::page_ids(&doc);

        let before = doc.clone();
        edit_text(&mut doc, 2, 0, "Third page, edited");
        let delta = history::diff(&before, &doc);
        render.append(&doc, &delta.ids()).unwrap();
        assert!(render.bytes.len() - full < full, "the update is smaller than the document");
        assert_eq!(history::changed_pages(&doc, &delta.ids(), &page_ids), Some(vec![2]));
        let read = Document::load_mem(&render.bytes).unwrap();
        history::same_objects(&doc, &read).unwrap();
        assert_eq!(texts(&read, 2), vec!["Third page, edited"]);

        // Undo is one more appended update, and a deleted page changes every page number.
        let step = history::diff(&before, &doc);
        let back = history::apply(&mut doc, step);
        render.append(&doc, &back.ids()).unwrap();
        assert_eq!(texts(&Document::load_mem(&render.bytes).unwrap(), 2), vec!["Third page"]);
        let before = doc.clone();
        pages::delete(&mut doc, &[0]).unwrap();
        let delta = history::diff(&before, &doc);
        assert_eq!(history::changed_pages(&doc, &delta.ids(), &page_ids), None);
        render.append(&doc, &delta.ids()).unwrap();
        let read = Document::load_mem(&render.bytes).unwrap();
        assert_eq!(read.get_pages().len(), 2);
        assert_eq!(texts(&read, 0), vec!["Second page"]);
    }
}

#[test]
fn shared_resources_repaint_every_page_that_uses_them() {
    let mut doc = doc_with(&[&["One"], &["Two"]]);
    let page_ids = pages::page_ids(&doc);
    // The font is shared by both pages.
    let font = doc.objects.iter().find(|(_, o)| matches!(o, Object::Dictionary(d) if d.has(b"BaseFont"))).map(|(id, _)| *id).unwrap();
    doc.get_dictionary_mut(font).unwrap().set("BaseFont", "Courier");
    assert_eq!(history::changed_pages(&doc, &[font], &page_ids), Some(vec![0, 1]));
    assert_eq!(history::changed_pages(&doc, &[], &page_ids), Some(vec![]));
}

// ---------------------------------------------------------------------------
// Protection
// ---------------------------------------------------------------------------

#[test]
fn protects_keeps_and_removes_passwords() {
    for aes256 in [true, false] {
        let mut doc = doc_with(&[&["Secret text"]]);
        let req = ProtectRequest {
            open_password: "open".into(),
            owner_password: "owner".into(),
            allowed: Allowed { copy: false, modify: false, ..Default::default() },
            aes256,
        };
        let (bytes, password) = store::full_bytes(&mut doc, &Protection::New(req), &None, true).unwrap();
        assert_eq!(password.as_deref(), Some("owner"));
        // The text is not readable in the file, and the file does not open without a password.
        assert!(!bytes.windows(11).any(|w| w == b"Secret text"));
        assert_eq!(store::load_bytes(&bytes, None).unwrap_err(), "PASSWORD_REQUIRED");
        assert_eq!(store::load_bytes(&bytes, Some("wrong")).unwrap_err(), "PASSWORD_REQUIRED");

        // Opened with the open password alone, and saved again: both passwords still work.
        let opened = store::load_bytes(&bytes, Some("open")).unwrap();
        assert_eq!(texts(&opened, 0), vec!["Secret text"]);
        let state = opened.encryption_state.clone().expect("protection is remembered");
        let info = crate::security::info(&Protection::Keep(state.clone()));
        assert_eq!(info.method, if aes256 { "AES-256" } else { "AES-128" });
        assert!(!info.allowed.copy && !info.allowed.modify && info.allowed.print);
        let mut edited = opened.clone();
        edit_text(&mut edited, 0, 0, "Secret text, edited");
        let (again, _) = store::full_bytes(&mut edited, &Protection::Keep(state), &Some("open".into()), false).unwrap();
        for pw in ["open", "owner"] {
            assert_eq!(texts(&store::load_bytes(&again, Some(pw)).unwrap(), 0), vec!["Secret text, edited"], "{pw}");
        }

        // An incremental save of the protected file encrypts what it appends.
        let base = (Arc::new(bytes.clone()), opened.clone());
        let mut edited = opened.clone();
        edit_text(&mut edited, 0, 0, "Appended secret");
        let inc = store::incremental_bytes(&base, &edited).unwrap();
        assert!(!inc.windows(15).any(|w| w == b"Appended secret"));
        assert_eq!(texts(&store::load_bytes(&inc, Some("open")).unwrap(), 0), vec!["Appended secret"]);

        // Removing the protection writes the file in the clear.
        let mut plain = store::load_bytes(&again, Some("owner")).unwrap();
        let (clear, password) = store::full_bytes(&mut plain, &Protection::None, &None, false).unwrap();
        assert!(password.is_none());
        assert_eq!(texts(&store::load_bytes(&clear, None).unwrap(), 0), vec!["Secret text, edited"]);
    }
    // A request that protects nothing is refused.
    assert!(ProtectRequest { open_password: String::new(), owner_password: "x".into(), allowed: Allowed::default(), aes256: true }.check().is_err());
}

// ---------------------------------------------------------------------------
// Optimise
// ---------------------------------------------------------------------------

fn photo(w: u32, h: u32) -> image::RgbaImage {
    image::RgbaImage::from_fn(w, h, |x, y| {
        let v = ((x * 7 + y * 13) % 251) as u8;
        image::Rgba([v, (x % 256) as u8, (y % 256) as u8, 255])
    })
}

#[test]
fn optimises_images_and_duplicates() {
    let dir = temp_dir("optimize");
    let png = dir.join("photo.png");
    photo(1200, 900).save(&png).unwrap();
    let mut doc = doc_with(&[&["Page one"], &["Page two"]]);
    for i in 0..2 {
        let pid = pages::page_id(&doc, i).unwrap();
        // The same picture on both pages, embedded twice, drawn 4 inches wide: 300 dpi.
        images::insert(&mut doc, pid, &png, Some([72.0, 600.0])).unwrap();
        let index = images::list(&doc, pid).unwrap().len() - 1;
        images::place(&mut doc, pid, index, [72.0, 300.0, 360.0, 516.0]).unwrap();
    }
    let dpi_before = images::list(&doc, pages::page_id(&doc, 0).unwrap()).unwrap()[0].dpi;
    assert!(dpi_before > 290.0, "{dpi_before}");
    let report = optimize::optimize(&mut doc, &optimize::Options { image_dpi: 100.0, jpeg_quality: 70, ..Default::default() }).unwrap();
    assert_eq!(report.images_resampled, 2, "{report:?}");
    assert!(report.duplicates_merged >= 1, "{report:?}");
    assert!(report.size_after * 3 < report.size_before, "{report:?}");
    let mut buf = Vec::new();
    doc.save_to(&mut buf).unwrap();
    let read = Document::load_mem(&buf).unwrap();
    for i in 0..2 {
        let pid = pages::page_id(&read, i).unwrap();
        let im = &images::list(&read, pid).unwrap()[0];
        assert!((im.dpi - 100.0).abs() < 3.0, "{}", im.dpi);
        assert_eq!(im.filter, "DCTDecode");
        // Still where it was, and still decodable.
        assert!((im.bbox[2] - 360.0).abs() < 0.5);
        let scan = scan_page(&read, pid).unwrap();
        assert_eq!(images::decode(&read, scan.images[0].id.unwrap()).unwrap().width(), 400);
    }
    // Both pages now draw one image object.
    let ids: Vec<ObjectId> = (0..2).map(|i| scan_page(&read, pages::page_id(&read, i).unwrap()).unwrap().images[0].id.unwrap()).collect();
    assert_eq!(ids[0], ids[1]);

    // The compact structure reads back the same.
    let (compact, _) = store::full_bytes(&mut doc, &Protection::None, &None, true).unwrap();
    let (plain, _) = store::full_bytes(&mut doc, &Protection::None, &None, false).unwrap();
    assert!(compact.len() < plain.len());
    assert_eq!(texts(&Document::load_mem(&compact).unwrap(), 1), vec!["Page two"]);
    let _ = std::fs::remove_dir_all(dir);
}

// ---------------------------------------------------------------------------
// Compare and export
// ---------------------------------------------------------------------------

#[test]
fn compares_documents_word_by_word() {
    let a = doc_with(&[&["The quick brown fox", "jumps over the lazy dog"], &["An unchanged page"], &["Only in the first"]]);
    let b = doc_with(&[&["A new first page"], &["The quick red fox", "jumps over the lazy dog today"], &["An unchanged page"]]);
    let c = compare::compare(&a, &b).unwrap();
    assert!(!c.same_text);
    // The inserted page pairs with nothing, the removed page with nothing, the others with each other.
    let shape: Vec<(Option<usize>, Option<usize>)> = c.pairs.iter().map(|p| (p.a, p.b)).collect();
    assert!(shape.contains(&(Some(1), Some(2))), "{shape:?}");
    assert_eq!(c.pages_added + c.pages_removed, shape.iter().filter(|(x, y)| x.is_none() || y.is_none()).count());
    let pair = c.pairs.iter().find(|p| p.a == Some(0) && p.b.is_some()).expect("page 1 is paired");
    if pair.b == Some(1) {
        assert_eq!((pair.words_removed, pair.words_added), (1, 2));
        // The mark sits on the word "brown": after "The quick ".
        let q = pair.removed[0];
        assert!(q[0][0] > 72.0 + 40.0 && q[1][0] < 72.0 + 110.0, "{q:?}");
        assert!(c.changes.iter().any(|ch| ch.kind == "replaced" && ch.before == "brown" && ch.after == "red"));
        assert!(c.changes.iter().any(|ch| ch.kind == "added" && ch.after == "today"));
    }
    assert!(compare::compare(&a, &a).unwrap().same_text);
}

#[test]
fn exports_text() {
    let doc = doc_with(&[&["First line", "Second line"], &["Other page"]]);
    let text = compare::document_text(&doc, &[0, 1]).unwrap();
    assert_eq!(text, "First line\n\nSecond line\n\u{c}\nOther page\n");
}

// ---------------------------------------------------------------------------
// Accessibility
// ---------------------------------------------------------------------------

fn tagged_doc() -> Document {
    let mut doc = Document::with_version("1.7");
    let pages_id = doc.new_object_id();
    let page_id = doc.new_object_id();
    let font = doc.add_object(dictionary! { "Type" => "Font", "Subtype" => "Type1", "BaseFont" => "Helvetica", "Encoding" => "WinAnsiEncoding" });
    let mc = |tag: &str, id: i64| op("BDC", vec![tag.into(), Object::Dictionary(dictionary! { "MCID" => id })]);
    let ops = vec![
        // Drawn first, read second.
        mc("P", 1),
        op("BT", vec![]),
        op("Tf", vec!["F1".into(), 12.into()]),
        op("Td", vec![72.into(), 600.into()]),
        op("Tj", vec![Object::string_literal("Body text of the page")]),
        op("ET", vec![]),
        op("EMC", vec![]),
        mc("H1", 0),
        op("BT", vec![]),
        op("Tf", vec!["F1".into(), 24.into()]),
        op("Td", vec![72.into(), 700.into()]),
        op("Tj", vec![Object::string_literal("The heading")]),
        op("ET", vec![]),
        op("EMC", vec![]),
        mc("Figure", 2),
        op("re", vec![100.into(), 300.into(), 200.into(), 100.into()]),
        op("f", vec![]),
        op("EMC", vec![]),
    ];
    let content = doc.add_object(Stream::new(dictionary! {}, Content { operations: ops }.encode().unwrap()));
    doc.objects.insert(
        page_id,
        Object::Dictionary(dictionary! {
            "Type" => "Page", "Parent" => pages_id, "Contents" => content, "StructParents" => 0,
            "Resources" => dictionary! { "Font" => dictionary! { "F1" => font } },
            "MediaBox" => vec![0.into(), 0.into(), 595.into(), 842.into()],
        }),
    );
    doc.objects.insert(pages_id, Object::Dictionary(dictionary! { "Type" => "Pages", "Count" => 1, "Kids" => vec![Object::Reference(page_id)] }));
    let root_id = doc.new_object_id();
    let doc_elem = doc.new_object_id();
    let elem = |doc: &mut Document, s: &str, mcid: i64| doc.add_object(dictionary! { "Type" => "StructElem", "S" => s, "P" => doc_elem, "Pg" => page_id, "K" => mcid });
    let h = elem(&mut doc, "Heading1", 0);
    let p = elem(&mut doc, "P", 1);
    let fig = elem(&mut doc, "Figure", 2);
    doc.objects.insert(doc_elem, Object::Dictionary(dictionary! { "Type" => "StructElem", "S" => "Document", "P" => root_id, "K" => vec![h.into(), p.into(), fig.into()] }));
    doc.objects.insert(
        root_id,
        Object::Dictionary(dictionary! { "Type" => "StructTreeRoot", "K" => doc_elem, "RoleMap" => dictionary! { "Heading1" => "H1" } }),
    );
    let catalog = doc.add_object(dictionary! { "Type" => "Catalog", "Pages" => pages_id, "StructTreeRoot" => root_id, "MarkInfo" => dictionary! { "Marked" => true } });
    doc.trailer.set("Root", catalog);
    doc
}

#[test]
fn reads_and_edits_the_structure_tree() {
    let mut doc = tagged_doc();
    let info = tags::read(&doc);
    assert!(info.marked && info.has_tree);
    assert_eq!(info.elements, 4);
    assert_eq!((info.figures, info.figures_without_alt), (1, 1));
    let root = &info.nodes[0];
    assert_eq!(root.role, "Document");
    let kids: Vec<(&str, &str)> = root.children.iter().map(|c| (c.role.as_str(), c.text.as_str())).collect();
    assert_eq!(kids, vec![("H1", "The heading"), ("P", "Body text of the page"), ("Figure", "")]);
    assert_eq!(root.children[0].raw, "Heading1");
    assert_eq!(root.children[2].bbox, Some([100.0, 300.0, 300.0, 400.0]));
    assert!(info.issues.iter().any(|i| i.contains("language")));
    assert!(info.issues.iter().any(|i| i.contains("alternative text")));

    // The reading order follows the tags, not the order of drawing.
    let order = tags::reading_order(&doc, 0).unwrap();
    assert_eq!(order.iter().map(|o| o.role.as_str()).collect::<Vec<_>>(), vec!["H1", "P", "Figure"]);
    assert!(order[0].bbox[1] > order[1].bbox[1]);

    let fig = root.children[2].id.clone();
    tags::set_element(&mut doc, &fig, Some("A red rectangle"), None, None).unwrap();
    tags::set_document(&mut doc, Some("en-GB"), Some(true)).unwrap();
    store::info_dict_mut(&mut doc).set("Title", lopdf::text_string("A tagged test"));
    let mut buf = Vec::new();
    doc.save_to(&mut buf).unwrap();
    let info = tags::read(&Document::load_mem(&buf).unwrap());
    assert_eq!(info.figures_without_alt, 0);
    assert_eq!(info.nodes[0].children[2].alt, "A red rectangle");
    assert_eq!(info.lang, "en-GB");
    assert!(info.display_title);
    assert!(info.issues.is_empty(), "{:?}", info.issues);
    assert!(tags::set_document(&mut doc, Some("not a language!"), None).is_err());

    // Without tags, the order is the order of the paragraphs on the page.
    let plain = doc_with(&[&["First", "Second"]]);
    assert!(!tags::read(&plain).has_tree);
    assert_eq!(tags::reading_order(&plain, 0).unwrap().iter().map(|o| o.text.as_str()).collect::<Vec<_>>(), vec!["First", "Second"]);
}

// ---------------------------------------------------------------------------
// PDF/A
// ---------------------------------------------------------------------------

#[test]
fn srgb_profile_is_well_formed() {
    let p = pdfa::srgb_profile();
    assert_eq!(u32::from_be_bytes([p[0], p[1], p[2], p[3]]) as usize, p.len());
    assert_eq!(&p[12..24], b"mntrRGB XYZ ");
    assert_eq!(&p[36..40], b"acsp");
    let n = u32::from_be_bytes([p[128], p[129], p[130], p[131]]) as usize;
    assert_eq!(n, 9);
    for i in 0..n {
        let e = &p[132 + i * 12..144 + i * 12];
        let (off, len) = (u32::from_be_bytes([e[4], e[5], e[6], e[7]]) as usize, u32::from_be_bytes([e[8], e[9], e[10], e[11]]) as usize);
        assert!(off % 4 == 0 && off + len <= p.len(), "tag {}", String::from_utf8_lossy(&e[0..4]));
    }
}

#[test]
fn checks_and_converts_to_pdfa() {
    let mut doc = doc_with(&[&["Archive me"]]);
    let pid = pages::page_id(&doc, 0).unwrap();
    // A script, an annotation that does not print, and a coloured mark.
    let action = doc.add_object(dictionary! { "S" => "JavaScript", "JS" => Object::string_literal("app.alert(1)") });
    let root = doc.trailer.get(b"Root").unwrap().as_reference().unwrap();
    doc.get_dictionary_mut(root).unwrap().set("OpenAction", action);
    crate::annots::add(&mut doc, pid, &crate::annots::NewAnnot { kind: "rect".into(), rect: Some([100.0, 100.0, 200.0, 150.0]), color: [1.0, 0.0, 0.0], ..Default::default() }).unwrap();
    let annot = crate::annots::annots_array(&doc, pid)[0].as_reference().unwrap();
    doc.get_dictionary_mut(annot).unwrap().set("F", 2);
    store::info_dict_mut(&mut doc).set("Title", lopdf::text_string("Über & <archives>"));
    store::info_dict_mut(&mut doc).set("CreationDate", Object::string_literal("D:20260102030405+01'00'"));

    let level = pdfa::Level { part: 2 };
    let before = pdfa::validate(&doc, level, true);
    let ids: Vec<&str> = before.issues.iter().map(|i| i.id.as_str()).collect();
    for want in ["encrypted", "file-id", "xmp-missing", "font-embed", "output-intent", "actions", "annot-flags"] {
        assert!(ids.contains(&want), "{want} missing from {ids:?}");
    }
    assert!(!before.passed && before.checked > 15);

    let done = pdfa::convert(&mut doc, level).unwrap();
    assert!(done.iter().any(|d| d.contains("sRGB")), "{done:?}");
    // Written out the way the app saves, then read back.
    let (bytes, _) = store::full_bytes(&mut doc, &Protection::None, &None, true).unwrap();
    let read = Document::load_mem(&bytes).unwrap();
    assert_eq!(pdfa::claimed(&read).as_deref(), Some("PDF/A-2b"));
    let after = pdfa::validate(&read, level, false);
    let left: Vec<&str> = after.issues.iter().map(|i| i.id.as_str()).collect();
    // Helvetica comes from Arial where that is installed (every Windows).
    if cfg!(windows) {
        assert!(after.passed, "{:?}", after.issues);
        let f = crate::interp::resource_fonts(&read, &crate::interp::page_resources(&read, pages::page_id(&read, 0).unwrap()), "t");
        assert!(f.values().all(|f| f.program.is_some()));
    } else {
        assert_eq!(left, vec!["font-embed"]);
    }
    assert_eq!(texts(&read, 0), vec!["Archive me"]);
    // The metadata is plain text in the file and agrees with the document information.
    let xmp = String::from_utf8_lossy(&bytes).to_string();
    assert!(xmp.contains("<pdfaid:part>2</pdfaid:part>"));
    assert!(xmp.contains("Über &amp; &lt;archives&gt;"));
    assert!(xmp.contains("<xmp:CreateDate>2026-01-02T03:04:05+01:00</xmp:CreateDate>"));
    // PDF/A-1 is stricter: the same file claims the wrong part.
    assert!(pdfa::validate(&read, pdfa::Level { part: 1 }, false).issues.iter().any(|i| i.id == "xmp-claim"));
    assert!(pdfa::allows_object_streams(&read));
}

// ---------------------------------------------------------------------------
// OCR
// ---------------------------------------------------------------------------

#[test]
fn lays_recognised_words_over_the_page() {
    let mut doc = doc_with(&[&[]]);
    let pid = pages::page_id(&doc, 0).unwrap();
    // A page image at 2 pixels per point: the transform flips y and scales by 2.
    let page = ocr::OcrPage { sharp: false,
        page: 0,
        transform: [2.0, 0.0, 0.0, -2.0, 0.0, 1684.0],
        lines: vec![ocr::OcrLine { look: None,
            words: vec![
                ocr::OcrWord { text: "Scanned".into(), x: 200.0, y: 300.0, w: 180.0, h: 40.0 },
                ocr::OcrWord { text: "words".into(), x: 400.0, y: 310.0, w: 120.0, h: 30.0 },
            ],
        }],
    };
    let (n, _) = ocr::add_text_layer(&mut doc, pid, &page, "en").unwrap();
    assert_eq!(n, 2);
    let mut buf = Vec::new();
    doc.save_to(&mut buf).unwrap();
    let read = Document::load_mem(&buf).unwrap();
    let scan = scan_page(&read, pages::page_id(&read, 0).unwrap()).unwrap();
    assert_eq!(scan.lines.len(), 1);
    let l = &scan.lines[0];
    assert_eq!(l.text, "Scanned words");
    assert!(l.invisible);
    // The line starts where the first word was seen and ends where the second one did.
    assert!((l.origin[0] - 100.0).abs() < 0.5, "{:?}", l.origin);
    // No letter goes below the baseline, so the baseline is the bottom of the box.
    assert!((l.origin[1] - (842.0 - 340.0 / 2.0)).abs() < 0.6, "{:?}", l.origin);
    assert!((l.origin[0] + l.chars.last().unwrap() - 260.0).abs() < 1.0, "{:?}", l.chars);
    // Text other scripts need comes from an installed font.
    let cjk = ocr::OcrPage { sharp: false, page: 0, transform: page.transform, lines: vec![ocr::OcrLine { look: None, words: vec![ocr::OcrWord { text: "Grüße".into(), x: 10.0, y: 10.0, w: 50.0, h: 20.0 }] }] };
    assert_eq!(ocr::add_text_layer(&mut doc, pid, &cjk, "de").unwrap().0, 1);
}

#[cfg(windows)]
#[test]
fn windows_recogniser_answers() {
    // Which language packs are installed differs per computer; an empty page must simply come back empty.
    let Ok(languages) = ocr::languages() else { return };
    if languages.is_empty() {
        return;
    }
    let blank = vec![255u8; 400 * 200];
    let found = ocr::recognize(&blank, 400, 200, None).or_else(|_| ocr::recognize(&blank, 400, 200, Some(&languages[0].tag))).unwrap();
    assert!(found.lines.is_empty());
    assert!(ocr::recognize(&blank, 400, 300, None).is_err());
}

// ---------------------------------------------------------------------------
// Signatures
// ---------------------------------------------------------------------------

#[test]
fn leaves_room_for_a_signature_and_fills_it() {
    let mut doc = doc_with(&[&["To be signed"]]);
    let opts = sign::SignOptions { reason: "Approval".into(), location: "Bensheim".into(), page: 0, rect: Some([72.0, 72.0, 272.0, 132.0]), ..Default::default() };
    sign::add_signature(&mut doc, &opts, "Test Signer", "D:20261111081500+01'00'").unwrap();
    let (bytes, _) = store::full_bytes(&mut doc, &Protection::None, &None, false).unwrap();
    let mut seen: Vec<u8> = Vec::new();
    let signed = sign::finish(bytes, |a, b| {
        seen = [a, b].concat();
        Ok(vec![0x30, 0x03, 0x02, 0x01, 0x05])
    })
    .unwrap();
    let read = Document::load_mem(&signed).unwrap();
    let list = sign::list(&read, Some(&signed));
    assert_eq!(list.len(), 1);
    let s = &list[0];
    assert_eq!((s.field.as_str(), s.page, s.reason.as_str(), s.location.as_str()), ("Signature1", Some(0), "Approval", "Bensheim"));
    assert_eq!(s.time, "2026-11-11T08:15:00+01:00");
    assert_eq!(s.rect, Some([72.0, 72.0, 272.0, 132.0]));
    assert!(s.covers_whole);
    // Everything but the value was handed over for signing, and the value sits in the gap.
    assert_eq!(seen.len() + 2 * sign::CONTENTS_BYTES + 2, signed.len());
    let hex = String::from_utf8_lossy(&signed).to_string();
    assert!(hex.contains("<3003020105000000"));
    assert!(store::is_signed(&read));
    assert!(sign::empty_fields(&read).is_empty());
}

#[cfg(windows)]
#[test]
fn signs_and_validates_with_a_digital_id() {
    let dir = temp_dir("sign");
    let pfx = dir.join("id.pfx");
    let made = sign::create_identity(&sign::NewIdentity {
        name: "Inq Test Signer".into(),
        email: "signer@example.com".into(),
        organisation: "Inq \"Studio\" Tests".into(),
        country: "de".into(),
        years: 2,
        path: pfx.to_string_lossy().to_string(),
        password: "correct horse".into(),
    })
    .unwrap();
    assert_eq!(made.name, "Inq Test Signer");
    assert!(made.self_signed && !made.expired);
    let path = pfx.to_string_lossy().to_string();
    assert!(sign::file_identity(&path, "wrong").unwrap_err().contains("password"));
    assert_eq!(sign::file_identity(&path, "correct horse").unwrap().thumbprint, made.thumbprint);
    let id = sign::IdentityRef::File { path, password: "correct horse".into() };

    let sign_doc = |doc: &Document, base: Option<&(Arc<Vec<u8>>, Document)>, opts: &sign::SignOptions| -> Vec<u8> {
        sign::sign_with(&id, |who, signer| {
            let mut out = doc.clone();
            sign::add_signature(&mut out, opts, &who.name, &crate::annots::pdf_date())?;
            let bytes = match base {
                Some(b) => store::incremental_bytes(b, &out)?,
                None => store::full_bytes(&mut out, &Protection::None, &None, false)?.0,
            };
            sign::finish(bytes, |a, b| signer(a, b))
        })
        .unwrap()
    };

    let doc = doc_with(&[&["A contract"], &["Second page"]]);
    let first = sign_doc(&doc, None, &sign::SignOptions { reason: "I agree".into(), page: 0, rect: Some([300.0, 72.0, 520.0, 140.0]), ..Default::default() });
    let read = Document::load_mem(&first).unwrap();
    let list = sign::list(&read, Some(&first));
    assert_eq!(list.len(), 1);
    let s = &list[0];
    assert_eq!(s.intact, Some(true), "{}", s.problem);
    assert!(s.covers_whole);
    assert_eq!((s.signer.as_str(), s.digest.as_str(), s.sub_filter.as_str()), ("Inq Test Signer", "SHA-256", "ETSI.CAdES.detached"));
    assert_eq!(s.trust, "untrusted");
    assert!(s.trust_detail.contains("self-signed"), "{}", s.trust_detail);
    assert!(s.subject.contains("signer@example.com") && s.subject.contains("C=DE"), "{}", s.subject);

    // An edit appended afterwards leaves the signature intact, and it no longer covers the whole file.
    let base = (Arc::new(first.clone()), read.clone());
    let mut edited = read.clone();
    let second_page = pages::page_id(&edited, 1).unwrap();
    crate::edit::add_text(&mut edited, second_page, &NewText { x: 72.0, y: 500.0, text: "Added later".into(), font: FontChoice::Standard { name: "Helvetica".into() }, size: 12.0, color: [0.0; 3], line_height: 1.2 }).unwrap();
    let appended = store::incremental_bytes(&base, &edited).unwrap();
    let list = sign::list(&Document::load_mem(&appended).unwrap(), Some(&appended));
    assert_eq!((list[0].intact, list[0].covers_whole), (Some(true), false));
    assert_eq!((list[0].revision, list[0].revisions), (1, 2));

    // A second signature is appended, and both hold.
    let second = sign_doc(&read, Some(&base), &sign::SignOptions { reason: "Countersigned".into(), page: 1, ..Default::default() });
    let list = sign::list(&Document::load_mem(&second).unwrap(), Some(&second));
    assert_eq!(list.len(), 2);
    assert!(list.iter().all(|s| s.intact == Some(true)), "{:?}", list.iter().map(|s| &s.problem).collect::<Vec<_>>());
    assert_eq!(list.iter().filter(|s| s.covers_whole).count(), 1);
    assert_eq!(list.iter().map(|s| s.field.as_str()).collect::<Vec<_>>(), vec!["Signature1", "Signature2"]);

    // One changed byte in the signed content is caught.
    let mut tampered = first.clone();
    tampered[120] ^= 0x01;
    let list = sign::list(&read, Some(&tampered));
    assert_eq!(list[0].intact, Some(false));
    let _ = std::fs::remove_dir_all(dir);
}

/// Asks a public timestamp authority for a timestamp. Needs the network, so it only runs when asked for:
/// `cargo test timestamps_a_signature -- --ignored`
#[cfg(windows)]
#[test]
#[ignore]
fn timestamps_a_signature() {
    let dir = temp_dir("tsa");
    let pfx = dir.join("id.pfx").to_string_lossy().to_string();
    sign::create_identity(&sign::NewIdentity { name: "Inq TSA Test".into(), email: String::new(), organisation: String::new(), country: String::new(), years: 1, path: pfx.clone(), password: "test".into() }).unwrap();
    let id = sign::IdentityRef::File { path: pfx, password: "test".into() };
    let doc = doc_with(&[&["Timestamp me"]]);
    let signed = sign::sign_with(&id, |who, signer| {
        let mut out = doc.clone();
        sign::add_signature(&mut out, &sign::SignOptions::default(), &who.name, &crate::annots::pdf_date())?;
        let bytes = store::full_bytes(&mut out, &Protection::None, &None, false)?.0;
        sign::finish(bytes, |a, b| sign::timestamp(signer(a, b)?, "http://timestamp.digicert.com"))
    })
    .unwrap();
    let list = sign::list(&Document::load_mem(&signed).unwrap(), Some(&signed));
    assert_eq!(list[0].intact, Some(true), "{}", list[0].problem);
    assert!(list[0].timestamped);
    let _ = std::fs::remove_dir_all(dir);
}

/// Reads a file the way the app does and writes the bytes the window would render from:
/// `INQ_TEST_PDF=in.pdf INQ_TEST_OUT=out.pdf cargo test rendering_bytes_of_a_file -- --ignored`
#[test]
#[ignore]
fn rendering_bytes_of_a_file() {
    let Ok(path) = std::env::var("INQ_TEST_PDF") else { return };
    let bytes = std::fs::read(&path).unwrap();
    let mut doc = store::load_bytes(&bytes, None).unwrap();
    let render = Render::full(&mut doc, 1).unwrap();
    println!("{} objects, {} pages, {} -> {} bytes", doc.objects.len(), doc.get_pages().len(), bytes.len(), render.bytes.len());
    if let Ok(out) = std::env::var("INQ_TEST_OUT") {
        std::fs::write(out, &render.bytes).unwrap();
    }
}

/// A scanner-style file: indented, with a tab between a content stream's data and `endstream`.
#[test]
fn reads_streams_with_white_space_before_endstream() {
    for (length, body) in [(18, "\tq\r\n\t/F1 12 Tf\r\n\tQ"), (99, "\tq\r\n\t/F1 12 Tf\r\n\tQ")] {
        let mut file = String::from("%PDF-1.4\r\n");
        let mut offsets = Vec::new();
        let objects = [
            "<</Type/Catalog/Pages 2 0 R>>".to_string(),
            "<</Type/Pages/Kids[3 0 R]/Count 1>>".to_string(),
            "<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]/Contents[4 0 R]>>".to_string(),
            format!("\t<</Length {length}>>\r\n\tstream\r\n{body}\r\n\tendstream"),
        ];
        for (i, o) in objects.iter().enumerate() {
            offsets.push(file.len());
            file.push_str(&format!("{} 0 obj\r\n{o}\r\nendobj\r\n", i + 1));
        }
        let xref = file.len();
        file.push_str("xref\r\n0 5\r\n0000000000 65535 f\r\n");
        for o in offsets {
            file.push_str(&format!("{o:010} 00000 n\r\n"));
        }
        file.push_str(&format!("trailer\r\n<</Size 5/Root 1 0 R>>\r\nstartxref\r\n{xref}\r\n%%EOF\r\n"));
        // The library alone loses the page's content …
        assert!(Document::load_mem(file.as_bytes()).unwrap().get_object((4, 0)).is_err());
        // … the app's loader reads it.
        let doc = store::load_bytes(file.as_bytes(), None).unwrap();
        let content = doc.get_page_content(pages::page_id(&doc, 0).unwrap());
        assert_eq!(String::from_utf8_lossy(&content).trim_end(), body, "declared length {length}");
    }
}

#[test]
fn rewriting_recognised_text_changes_what_the_scan_shows() {
    let mut doc = doc_with(&[&[]]);
    let pid = pages::page_id(&doc, 0).unwrap();
    let word = |text: &str, x: f32| ocr::OcrWord { text: text.into(), x, y: 300.0, w: 150.0, h: 40.0 };
    let page = ocr::OcrPage { sharp: false, page: 0, transform: [2.0, 0.0, 0.0, -2.0, 0.0, 1684.0], lines: vec![ocr::OcrLine { look: None, words: vec![word("Scanned", 200.0), word("words", 380.0)] }] };
    ocr::add_text_layer(&mut doc, pid, &page, "en").unwrap();
    let before = scan_page(&doc, pid).unwrap();
    assert!(before.lines[0].invisible);
    // Recognised lines stay single lines: they are rewritten one at a time.
    assert!(before.blocks.iter().all(|b| b.lines.len() == 1));
    let origin = before.lines[0].origin;

    let edit = LineEdit { text: Some("Scanned words, corrected".into()), cover: Some([0.9, 0.9, 0.8]), ink: Some([0.1, 0.1, 0.2]), ..Default::default() };
    let notices = edit::edit_lines(&mut doc, pid, &[0], &edit).unwrap();
    assert!(notices[0].contains("scan"), "{notices:?}");
    let mut buf = Vec::new();
    doc.save_to(&mut buf).unwrap();
    let read = Document::load_mem(&buf).unwrap();
    let after = scan_page(&read, pages::page_id(&read, 0).unwrap()).unwrap();
    // One visible line with the new text where the old one was, in the colour of the ink …
    assert_eq!(after.lines.len(), 1, "{:?}", after.lines.iter().map(|l| &l.text).collect::<Vec<_>>());
    let l = &after.lines[0];
    assert_eq!(l.text, "Scanned words, corrected");
    assert!(!l.invisible);
    assert!((l.origin[0] - origin[0]).abs() < 0.5 && (l.origin[1] - origin[1]).abs() < 0.5);
    assert!((l.color[2] - 0.2).abs() < 0.01);
    // … on a patch in the colour of the paper that covers the old line.
    let patch = after.paths.last().expect("a cover is drawn");
    assert!(patch.bbox[0] < origin[0] && patch.bbox[2] > origin[0] + 150.0, "{:?}", patch.bbox);
}

/// What a file's pages hold, for working out why OCR finds no pictures:
/// `INQ_TEST_PDF=path cargo test pictures_of_a_file -- --ignored --nocapture`
#[test]
#[ignore]
fn pictures_of_a_file() {
    let Ok(path) = std::env::var("INQ_TEST_PDF") else { return };
    let doc = Document::load(&path).unwrap();
    for (n, pid) in pages::page_ids(&doc).into_iter().enumerate() {
        let scan = scan_page(&doc, pid).unwrap();
        let visible = scan.lines.iter().filter(|l| !l.invisible).count();
        println!("page {}: {} lines ({} visible), {} paths", n + 1, scan.lines.len(), visible, scan.paths.len());
        for l in &scan.lines {
            let xs = l.quad.iter().map(|p| p[0]);
            let ys = l.quad.iter().map(|p| p[1]);
            let (x0, x1) = (xs.clone().fold(f32::MAX, f32::min), xs.fold(f32::MIN, f32::max));
            let (y0, y1) = (ys.clone().fold(f32::MAX, f32::min), ys.fold(f32::MIN, f32::max));
            println!("  line [{:.0} {:.0} {:.0} {:.0}] {:.1}pt {} {:?}", x0, y0, x1, y1, l.em, l.font_name, l.text.chars().take(40).collect::<String>());
        }
        let mut big: Vec<[f32; 4]> = scan.paths.iter().map(|p| p.bbox).filter(|b| b[2] - b[0] > 30.0 && b[3] - b[1] > 20.0).collect();
        let area = |b: &[f32; 4]| (b[2] - b[0]) * (b[3] - b[1]);
        big.sort_by(|a, b| area(b).partial_cmp(&area(a)).unwrap());
        for b in big.iter().take(15) {
            println!("  shape [{:.0} {:.0} {:.0} {:.0}]", b[0], b[1], b[2], b[3]);
        }
        let small = scan.paths.iter().filter(|p| p.bbox[2] - p.bbox[0] < 15.0 && p.bbox[3] - p.bbox[1] < 15.0).count();
        println!("  {} small shapes (glyph-sized)", small);
        for im in images::list(&doc, pid).unwrap() {
            println!("  image {}: {}x{} px at {:?}, {} {}, alpha {}", im.index, im.width, im.height, im.bbox.map(|v| v.round()), im.filter, im.color_space, im.has_alpha);
        }
        // XObjects the page names, and their kinds.
        {
            let res = crate::interp::page_resources(&doc, pid);
            let xo = match res.get(b"XObject") {
                Ok(Object::Reference(r)) => doc.get_dictionary(*r).ok(),
                Ok(Object::Dictionary(d)) => Some(d),
                _ => None,
            };
            if let Some(xo) = xo {
                for (name, r) in xo.iter() {
                    let sub = r.as_reference().ok().and_then(|id| doc.get_object(id).ok()).and_then(|o| o.as_stream().ok()).and_then(|s| s.dict.get(b"Subtype").ok().and_then(|x| x.as_name().ok()).map(|x| String::from_utf8_lossy(x).to_string()));
                    println!("  xobject /{}: {:?}", String::from_utf8_lossy(name), sub);
                }
            }
        }
    }
}

#[test]
fn recognised_text_is_sized_from_its_letters() {
    // "Upload" spans ascenders to descenders: 0.93 em; "now" only the x-height.
    let (em, below) = ocr::em_of_box(["Upload"].into_iter(), 93.0);
    assert!((em - 100.0).abs() < 0.5 && (below - 21.0).abs() < 0.5, "{em} {below}");
    let (em, below) = ocr::em_of_box(["now"].into_iter(), 52.0);
    assert!((em - 100.0).abs() < 0.5 && below == 0.0, "{em}");
    let (em, _) = ocr::em_of_box(["HELLO"].into_iter(), 72.0);
    assert!((em - 100.0).abs() < 0.5, "{em}");
}

#[test]
fn bold_recognised_text_is_rewritten_bold() {
    let mut doc = doc_with(&[&[]]);
    let pid = pages::page_id(&doc, 0).unwrap();
    let page = ocr::OcrPage { sharp: false,
        page: 0,
        transform: [2.0, 0.0, 0.0, -2.0, 0.0, 1684.0],
        lines: vec![ocr::OcrLine { look: None, words: vec![ocr::OcrWord { text: "Upload".into(), x: 200.0, y: 300.0, w: 120.0, h: 40.0 }] }],
    };
    ocr::add_text_layer(&mut doc, pid, &page, "en").unwrap();
    let scan = scan_page(&doc, pid).unwrap();
    let id = scan.lines.iter().find(|l| l.invisible).unwrap().id;
    let edit = LineEdit { text: Some("Upload".into()), cover: Some([0.1, 0.3, 0.9]), ink: Some([1.0, 1.0, 1.0]), bold: true, ..Default::default() };
    edit::edit_lines(&mut doc, pid, &[id], &edit).unwrap();
    let scan = scan_page(&doc, pid).unwrap();
    let l = scan.lines.iter().find(|l| !l.invisible && l.text == "Upload").expect("visible text");
    assert!(l.bold, "set in a bold font: {}", l.font_name);
    assert_eq!(l.color.map(|c| (c * 100.0).round()), [100.0, 100.0, 100.0]);
}

/// A page with one recognised (invisible) line, "Upload", in a picture.
fn recognised_page() -> (Document, lopdf::ObjectId, usize) {
    let mut doc = doc_with(&[&[]]);
    let pid = pages::page_id(&doc, 0).unwrap();
    let page = ocr::OcrPage { sharp: false,
        page: 0,
        transform: [2.0, 0.0, 0.0, -2.0, 0.0, 1684.0],
        lines: vec![ocr::OcrLine { look: None, words: vec![ocr::OcrWord { text: "Upload".into(), x: 200.0, y: 300.0, w: 120.0, h: 40.0 }] }],
    };
    ocr::add_text_layer(&mut doc, pid, &page, "en").unwrap();
    let id = scan_page(&doc, pid).unwrap().lines.iter().find(|l| l.invisible).unwrap().id;
    (doc, pid, id)
}

#[test]
fn moving_recognised_text_covers_the_old_spot_and_draws_it_visibly() {
    let (mut doc, pid, id) = recognised_page();
    let before = scan_page(&doc, pid).unwrap();
    let old = before.lines[id].origin;
    let paths = before.paths.len();
    let edit = LineEdit { dx: 50.0, dy: -30.0, cover: Some([0.1, 0.3, 0.9]), ink: Some([1.0, 1.0, 1.0]), ..Default::default() };
    let notices = edit::edit_lines(&mut doc, pid, &[id], &edit).unwrap();
    assert!(notices[0].contains("where you moved them"), "{notices:?}");
    let after = scan_page(&doc, pid).unwrap();
    // No invisible copy is left behind, and the text is visible where it was moved, in the colour of the old letters.
    assert!(after.lines.iter().all(|l| !l.invisible), "the invisible words are gone");
    let l = after.lines.iter().find(|l| l.text == "Upload").expect("visible text");
    assert!((l.origin[0] - (old[0] + 50.0)).abs() < 0.5 && (l.origin[1] - (old[1] - 30.0)).abs() < 0.5, "{:?} vs {:?}", l.origin, old);
    assert_eq!(l.color.map(|c| (c * 100.0).round()), [100.0, 100.0, 100.0]);
    // The old spot is covered by a filled shape.
    assert_eq!(after.paths.len(), paths + 1);
    // From now on it is ordinary text: it can be moved again like any line.
    edit::edit_lines(&mut doc, pid, &[l.id], &LineEdit { dx: 10.0, ..Default::default() }).unwrap();
    let again = scan_page(&doc, pid).unwrap();
    assert_eq!(again.paths.len(), paths + 1, "an ordinary move covers nothing");
}

#[test]
fn deleting_recognised_text_covers_it() {
    let (mut doc, pid, id) = recognised_page();
    let paths = scan_page(&doc, pid).unwrap().paths.len();
    edit::edit_lines(&mut doc, pid, &[id], &LineEdit { delete: true, cover: Some([0.1, 0.3, 0.9]), ..Default::default() }).unwrap();
    let after = scan_page(&doc, pid).unwrap();
    assert!(after.lines.iter().all(|l| l.text.trim().is_empty()), "no text left");
    assert_eq!(after.paths.len(), paths + 1, "the old letters are covered");
}

#[test]
fn moved_recognised_text_keeps_its_width() {
    let (mut doc, pid, id) = recognised_page();
    let before = scan_page(&doc, pid).unwrap();
    let width = *before.lines[id].chars.last().unwrap();
    let edit = LineEdit { dx: 40.0, cover: Some([1.0, 1.0, 1.0]), ink: Some([0.0, 0.0, 0.0]), ..Default::default() };
    edit::edit_lines(&mut doc, pid, &[id], &edit).unwrap();
    let after = scan_page(&doc, pid).unwrap();
    let l = after.lines.iter().find(|l| l.text == "Upload").unwrap();
    // As wide as the recognised letters (60 pt here), not Helvetica's natural width.
    assert!((l.chars.last().unwrap() - width).abs() < 0.5, "{} vs {width}", l.chars.last().unwrap());
}

/// A small horizontal gradient as a repaired background, placed over (100, 400)-(160, 420).
fn gradient_patch() -> edit::Patch {
    use base64::Engine;
    let img = image::RgbImage::from_fn(30, 10, |x, _| image::Rgb([(x * 8) as u8, 80, 200]));
    let mut png = std::io::Cursor::new(Vec::new());
    image::DynamicImage::ImageRgb8(img).write_to(&mut png, image::ImageFormat::Png).unwrap();
    edit::Patch { png: base64::engine::general_purpose::STANDARD.encode(png.into_inner()), corners: [[100.0, 400.0], [160.0, 400.0], [100.0, 420.0]] }
}

#[test]
fn moved_recognised_text_leaves_a_repaired_background() {
    let (mut doc, pid, id) = recognised_page();
    let before = scan_page(&doc, pid).unwrap();
    let look = edit::LineLook { line: id, ink: Some([1.0, 0.0, 0.0]), patch: Some(gradient_patch()), ..Default::default() };
    edit::edit_lines(&mut doc, pid, &[id], &LineEdit { dx: 40.0, looks: vec![look], ..Default::default() }).unwrap();
    let after = scan_page(&doc, pid).unwrap();
    // The background is an image where the letters were, not a filled shape.
    assert_eq!(after.images.len(), before.images.len() + 1);
    assert_eq!(after.paths.len(), before.paths.len());
    let im = after.images.last().unwrap();
    assert_eq!((im.width, im.height), (30, 10));
    assert_eq!(im.bbox().map(|v| v.round()), [100.0, 400.0, 160.0, 420.0]);
    // The line's own ink, from its look.
    let l = after.lines.iter().find(|l| l.text == "Upload").unwrap();
    assert_eq!(l.color.map(|c| c.round()), [1.0, 0.0, 0.0]);
}

#[test]
fn sharp_recognition_draws_the_text_over_its_repaired_background() {
    let mut doc = doc_with(&[&[]]);
    let pid = pages::page_id(&doc, 0).unwrap();
    let look = ocr::OcrLook { ink: Some([0.0, 0.0, 1.0]), bold: true, patch: Some(gradient_patch()) };
    let page = ocr::OcrPage {
        sharp: true,
        page: 0,
        transform: [2.0, 0.0, 0.0, -2.0, 0.0, 1684.0],
        lines: vec![ocr::OcrLine { look: Some(look), words: vec![ocr::OcrWord { text: "Upload".into(), x: 200.0, y: 300.0, w: 120.0, h: 40.0 }] }],
    };
    assert_eq!(ocr::add_text_layer(&mut doc, pid, &page, "en").unwrap().0, 1);
    let scan = scan_page(&doc, pid).unwrap();
    let l = scan.lines.iter().find(|l| l.text == "Upload").unwrap();
    assert!(!l.invisible, "drawn, not invisible");
    assert!(l.bold);
    assert_eq!(l.color.map(|c| c.round()), [0.0, 0.0, 1.0]);
    assert!((l.chars.last().unwrap() - 60.0).abs() < 0.5, "as wide as the letters in the picture");
    assert_eq!(scan.images.len(), 1, "the repaired background");
}

#[test]
fn large_image_bodies_stay_in_the_file_until_needed() {
    // A page with a 400 x 400 image of noise (it does not compress), saved and opened again.
    let mut doc = doc_with(&[&[]]);
    let pid = pages::page_id(&doc, 0).unwrap();
    let noise = image::RgbaImage::from_fn(400, 400, |x, y| {
        let v = ((x.wrapping_mul(2654435761) ^ y.wrapping_mul(40503)).wrapping_mul(2246822519) >> 13) as u8;
        image::Rgba([v, v.wrapping_mul(3), v.wrapping_add(91), 255])
    });
    let png = std::env::temp_dir().join(format!("inq-lazy-{}.png", std::process::id()));
    noise.save(&png).unwrap();
    images::insert(&mut doc, pid, &png, Some([100.0, 100.0])).unwrap();
    let _ = std::fs::remove_file(&png);
    let (bytes, _) = store::full_bytes(&mut doc, &Protection::None, &None, false).unwrap();
    let loaded = store::load_bytes(&bytes, None).unwrap();
    let mut open = store::opened(std::env::temp_dir().join("lazy.pdf"), bytes.clone(), loaded, None);

    // The body is left in the file's bytes, in the document and in the copy for incremental saves.
    let image_id = *open.doc.objects.iter().find(|(_, o)| crate::lazy::is_lazy(o)).expect("a lazy image").0;
    assert!(open.doc.get_object(image_id).unwrap().as_stream().unwrap().content.is_empty());
    assert!(crate::lazy::is_lazy(open.base.as_ref().unwrap().1.get_object(image_id).unwrap()));
    // It still decodes, from the file's bytes.
    let decoded = images::decode(&open.doc, image_id).unwrap();
    assert_eq!(decoded.as_raw(), noise.as_raw());

    // An edit, then an incremental save: the image is still in the new file.
    let pid = pages::page_id(&open.doc, 0).unwrap();
    edit::place_text(&mut open.doc, pid, "After", &FontChoice::Standard { name: "Helvetica".into() }, 12.0, [0.0; 3], (72.0, 700.0), 0.0, 0.0, 1.0, false).unwrap();
    let inc = store::incremental_bytes(open.base.as_ref().unwrap(), &open.doc).unwrap();
    let again = Document::load_mem(&inc).unwrap();
    assert_eq!(images::decode(&again, image_id).unwrap().as_raw(), noise.as_raw());
    // A full save writes every body, and the marker never reaches a file.
    let mut out = open.doc.clone();
    let (full, _) = store::full_bytes(&mut out, &Protection::None, &None, false).unwrap();
    assert!(!full.windows(7).any(|w| w == b"InqLazy"));
    let reread = Document::load_mem(&full).unwrap();
    let id = reread.objects.iter().find(|(_, o)| matches!(o, Object::Stream(s) if s.dict.get(b"Subtype").ok().and_then(|n| n.as_name().ok()) == Some(b"Image"))).unwrap().0;
    assert_eq!(images::decode(&reread, *id).unwrap().as_raw(), noise.as_raw());
    // Rendering bytes have the body too, and the document stays lazy afterwards.
    let render = crate::history::Render::full(&mut open.doc, 1).unwrap();
    assert!(!render.bytes.windows(7).any(|w| w == b"InqLazy"));
    assert!(crate::lazy::is_lazy(open.doc.get_object(image_id).unwrap()));
    assert_eq!(images::decode(&Document::load_mem(&render.bytes).unwrap(), image_id).unwrap().as_raw(), noise.as_raw());
}

#[test]
fn validation_data_is_appended_and_found() {
    let mut doc = doc_with(&[&["Signed earlier"]]);
    let (bytes, _) = store::full_bytes(&mut doc, &Protection::None, &None, false).unwrap();
    assert!(!sign::has_validation_data(&Document::load_mem(&bytes).unwrap()));
    // Two placeholder certificates and a revocation list (the store does not parse them).
    let data = sign::Validation { certs: vec![vec![0x30, 0x03, 0x02, 0x01, 0x01], vec![0x30, 0x03, 0x02, 0x01, 0x02]], crls: vec![vec![0x30, 0x00]], missing: vec![] };
    let out = sign::add_validation_data(bytes.clone(), &data).unwrap();
    // Appended: the signed bytes are untouched.
    assert!(out.starts_with(&bytes) && out.len() > bytes.len());
    let read = Document::load_mem(&out).unwrap();
    assert!(sign::has_validation_data(&read));
    let dss = read.catalog().unwrap().get(b"DSS").unwrap().as_reference().unwrap();
    let dss = read.get_dictionary(dss).unwrap();
    assert_eq!(dss.get(b"Certs").unwrap().as_array().unwrap().len(), 2);
    assert_eq!(dss.get(b"CRLs").unwrap().as_array().unwrap().len(), 1);
    // A second round adds to the store instead of replacing it.
    let more = sign::add_validation_data(out, &sign::Validation { certs: vec![vec![0x30, 0x00]], ..Default::default() }).unwrap();
    let read = Document::load_mem(&more).unwrap();
    let dss = read.get_dictionary(read.catalog().unwrap().get(b"DSS").unwrap().as_reference().unwrap()).unwrap();
    assert_eq!(dss.get(b"Certs").unwrap().as_array().unwrap().len(), 3);
}

#[test]
fn a_drawn_signature_goes_into_the_appearance() {
    let mut doc = doc_with(&[&["Sign here"]]);
    let ink = vec![vec![[10.0, 40.0], [30.0, 10.0], [50.0, 40.0]], vec![[60.0, 20.0]]];
    let opts = sign::SignOptions { rect: Some([300.0, 100.0, 500.0, 160.0]), ink, ..Default::default() };
    sign::add_signature(&mut doc, &opts, "Ann Example", &crate::annots::pdf_date()).unwrap();
    let ap = doc
        .objects
        .values()
        .filter_map(|o| o.as_stream().ok())
        .filter(|s| s.dict.get(b"Subtype").ok().and_then(|n| n.as_name().ok()) == Some(b"Form"))
        .map(|s| String::from_utf8_lossy(&s.decompressed_content().unwrap_or_else(|_| s.content.clone())).to_string())
        .find(|c| c.contains("Ann Example"))
        .expect("the visible signature");
    // Two strokes, drawn in the left half; the name in the right.
    assert_eq!(ap.matches("l S\n").count(), 2, "{ap}");
    let first: Vec<f32> = ap.split(" m ").next().unwrap().split_whitespace().rev().take(2).filter_map(|v| v.parse().ok()).collect();
    assert!(first[1] < 100.0, "the drawing is on the left: {first:?}");
    let td = ap.split("Td").next().unwrap().split_whitespace().rev().take(2).filter_map(|v| v.parse::<f32>().ok()).collect::<Vec<_>>();
    assert!(td[1] >= 100.0, "the words are on the right: {td:?}");
}

#[cfg(windows)]
#[test]
#[ignore]
fn gathers_validation_data_for_a_timestamped_signature() {
    let dir = temp_dir("ltv");
    let pfx = dir.join("id.pfx").to_string_lossy().to_string();
    sign::create_identity(&sign::NewIdentity { name: "Inq LTV Test".into(), email: String::new(), organisation: String::new(), country: String::new(), years: 1, path: pfx.clone(), password: "test".into() }).unwrap();
    let id = sign::IdentityRef::File { path: pfx, password: "test".into() };
    let doc = doc_with(&[&["Keep me checkable"]]);
    let mut value = Vec::new();
    let signed = sign::sign_with(&id, |who, signer| {
        let mut out = doc.clone();
        sign::add_signature(&mut out, &sign::SignOptions::default(), &who.name, &crate::annots::pdf_date())?;
        let bytes = store::full_bytes(&mut out, &Protection::None, &None, false)?.0;
        sign::finish(bytes, |a, b| {
            let cms = sign::timestamp(signer(a, b)?, "http://timestamp.digicert.com")?;
            value = cms.clone();
            Ok(cms)
        })
    })
    .unwrap();
    let data = sign::validation_data(&value);
    println!("{} certificates, {} revocation lists, missing: {:?}", data.certs.len(), data.crls.len(), data.missing);
    // The self-signed signer, and the timestamp authority's chain with at least one revocation list.
    assert!(data.certs.len() >= 3, "{}", data.certs.len());
    assert!(!data.crls.is_empty());
    let out = sign::add_validation_data(signed, &data).unwrap();
    let read = Document::load_mem(&out).unwrap();
    let list = sign::list(&read, Some(&out));
    assert_eq!(list[0].intact, Some(true), "{}", list[0].problem);
    assert!(list[0].ltv && list[0].timestamped);
    let _ = std::fs::remove_dir_all(dir);
}
