//! Lazy stream bodies.
//!
//! The PDF library reads every object of a file when it is opened, and keeps
//! a copy of every stream's bytes. For files that are mostly images that is
//! the bulk of their size, held three or four times over: in the file's bytes,
//! in the document, in the copy kept for incremental saves, and in the bytes
//! for the renderer.
//!
//! Here the bodies of large images are left in the file's bytes (which the
//! store keeps anyway): the document holds an empty stream marked with
//! `/InqLazy [source start length]`, and the body is read back from the
//! source when something needs it: decoding the image, or writing the
//! document. Every writer fills the bodies first, so the marker never reaches
//! a file.

use lopdf::{Document, Object, ObjectId, Stream};
use std::borrow::Cow;
use std::collections::HashMap;
use std::sync::{Arc, Mutex, OnceLock};

/// Bodies smaller than this stay in the document.
pub const MIN_BODY: usize = 64 * 1024;
const KEY: &[u8] = b"InqLazy";

fn sources() -> &'static Mutex<HashMap<u32, Arc<Vec<u8>>>> {
    static SOURCES: OnceLock<Mutex<HashMap<u32, Arc<Vec<u8>>>>> = OnceLock::new();
    SOURCES.get_or_init(|| Mutex::new(HashMap::new()))
}

/// Makes a file's bytes a source of bodies; returns its key.
pub fn register(bytes: Arc<Vec<u8>>) -> u32 {
    static NEXT: std::sync::atomic::AtomicU32 = std::sync::atomic::AtomicU32::new(1);
    let key = NEXT.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
    sources().lock().unwrap_or_else(|e| e.into_inner()).insert(key, bytes);
    key
}

/// Lets a source go, once no open document refers to it.
pub fn forget(key: u32) {
    sources().lock().unwrap_or_else(|e| e.into_inner()).remove(&key);
}

fn marker(s: &Stream) -> Option<(u32, usize, usize)> {
    let a = s.dict.get(KEY).ok()?.as_array().ok()?;
    let n = |i: usize| a.get(i).and_then(|o| o.as_i64().ok());
    Some((n(0)? as u32, n(1)? as usize, n(2)? as usize))
}

/// Whether an object is a stream whose body is still in its file.
pub fn is_lazy(o: &Object) -> bool {
    matches!(o, Object::Stream(s) if marker(s).is_some())
}

/// The bytes of a lazy body.
fn read(key: u32, start: usize, len: usize) -> Option<Vec<u8>> {
    let src = sources().lock().unwrap_or_else(|e| e.into_inner()).get(&key)?.clone();
    src.get(start..start.checked_add(len)?).map(|b| b.to_vec())
}

/// The stream with its body: itself when it is not lazy, otherwise a copy with the body read back.
pub fn with_body(s: &Stream) -> Cow<'_, Stream> {
    match marker(s) {
        None => Cow::Borrowed(s),
        Some((key, start, len)) => {
            let mut full = s.clone();
            full.dict.remove(KEY);
            if let Some(body) = read(key, start, len) {
                full.content = body;
            }
            Cow::Owned(full)
        }
    }
}

/// Puts the body back into one stream for good. Returns whether it was lazy.
pub fn fill_object(o: &mut Object) -> bool {
    let Object::Stream(s) = o else { return false };
    let Some((key, start, len)) = marker(s) else { return false };
    if let Some(body) = read(key, start, len) {
        s.content = body;
    }
    s.dict.remove(KEY);
    true
}

/// Puts every body back for good; returns how many were lazy.
pub fn fill_all(doc: &mut Document) -> usize {
    doc.objects.values_mut().filter_map(|o| fill_object(o).then_some(())).count()
}

/// Runs `f` with every body in place, and empties the ones it filled again
/// afterwards (unless `f` changed them), so writing does not keep them in memory.
pub fn with_bodies<R>(doc: &mut Document, f: impl FnOnce(&mut Document) -> R) -> R {
    let lazy: Vec<(ObjectId, Object)> = doc.objects.iter().filter(|(_, o)| is_lazy(o)).map(|(id, o)| (*id, o.clone())).collect();
    if lazy.is_empty() {
        return f(doc);
    }
    for (id, _) in &lazy {
        if let Some(o) = doc.objects.get_mut(id) {
            fill_object(o);
        }
    }
    let filled: Vec<(ObjectId, Object)> = lazy.iter().filter_map(|(id, _)| doc.objects.get(id).map(|o| (*id, o.clone()))).collect();
    let r = f(doc);
    for ((id, placeholder), (_, full)) in lazy.into_iter().zip(filled) {
        if doc.objects.get(&id) == Some(&full) {
            doc.objects.insert(id, placeholder);
        }
    }
    r
}

fn is_image(s: &Stream) -> bool {
    s.dict.get(b"Subtype").ok().and_then(|o| o.as_name().ok()) == Some(b"Image")
}

/// Where the body of stream `id` (whose bytes are `content`) starts in
/// `bytes`: from the library when it recorded it, otherwise from the
/// cross-reference table, the `stream` keyword and its line end. Only a
/// position where the bytes are exactly `content` counts.
fn body_start(doc: &Document, id: ObjectId, s: &Stream, bytes: &[u8]) -> Option<usize> {
    let len = s.content.len();
    let matches = |at: usize| at.checked_add(len).and_then(|end| bytes.get(at..end)) == Some(&s.content[..]);
    if let Some(at) = s.start_position.filter(|at| matches(*at)) {
        return Some(at);
    }
    let lopdf::xref::XrefEntry::Normal { offset, .. } = doc.reference_table.get(id.0)? else { return None };
    let from = *offset as usize;
    // The dictionary comes first; the keyword follows it.
    let window = bytes.get(from..from.saturating_add(64 * 1024).min(bytes.len()))?;
    let key = window.windows(6).position(|w| w == b"stream")?;
    let mut at = from + key + 6;
    // The keyword ends with CR LF, or LF alone.
    if bytes.get(at) == Some(&13) {
        at += 1;
    }
    if bytes.get(at) == Some(&10) {
        at += 1;
    }
    matches(at).then_some(at)
}

/// Leaves the bodies of large images in `bytes` (registered as `key`), where
/// `positions` (the document `bytes` were read into) finds them. Returns how
/// many bodies were left there.
fn defer(doc: &mut Document, positions: &Document, key: u32, bytes: &[u8]) -> usize {
    let found: Vec<(ObjectId, usize, usize)> = doc
        .objects
        .iter()
        .filter_map(|(id, o)| {
            let Object::Stream(s) = o else { return None };
            if s.content.len() < MIN_BODY || !is_image(s) || marker(s).is_some() {
                return None;
            }
            // The position comes from the object as read from `bytes`; its body must be this one.
            let Some(Object::Stream(read)) = positions.objects.get(id) else { return None };
            if read.content.len() != s.content.len() && marker(read).is_none() {
                return None;
            }
            let probe = Stream { content: s.content.clone(), ..read.clone() };
            body_start(positions, *id, &probe, bytes).map(|at| (*id, at, s.content.len()))
        })
        .collect();
    for (id, start, len) in &found {
        if let Some(Object::Stream(s)) = doc.objects.get_mut(id) {
            s.content = Vec::new();
            s.dict.set(KEY, vec![Object::Integer(key as i64), Object::Integer(*start as i64), Object::Integer(*len as i64)]);
        }
    }
    found.len()
}

/// Leaves the bodies of large images in `bytes` (registered as `key`), the
/// file `doc` was just read from. Returns how many bodies were left there.
pub fn defer_images(doc: &mut Document, key: u32, bytes: &[u8]) -> usize {
    let positions = doc.clone();
    defer(doc, &positions, key, bytes)
}

/// After a save: the bodies in `doc` that are exactly what `written` (just
/// read back from `bytes`, registered as `key`) holds for the same object are
/// left in those bytes again.
pub fn defer_like(doc: &mut Document, written: &Document, key: u32, bytes: &[u8]) -> usize {
    defer(doc, written, key, bytes)
}
