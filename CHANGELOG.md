# Changelog

## 1.9.1 — 2026-12-15

### Changed
- **The main window is made by the app at start-up** instead of straight from its configuration. It looks and
  behaves as before; the change lets the end-to-end tests reach the window on GitHub's build machines too,
  where WebView2 ignored the setting they used before.

### Fixed
- **End-to-end tests in CI**: they now run on every push on GitHub's Windows runners, and when the app cannot be
  reached the log says why (whether it is running, its log, WebView2's command line, a screenshot).

## 1.9.0 — 2026-12-14

### Added
- **Long-term validation for signatures** (PAdES B-LT): *Add long-term validation data*, on by default, embeds
  the certificates of your signature and of the timestamp authority, and their revocation lists fetched from
  the issuers, so the signature can still be checked after the certificates expire. The signatures dialog
  notes when a document carries such data.
- **Drawing a signature's place and the signature itself**: a visible signature can go in a box you drag out
  on any page (*Drawn on the page*), and you can draw your handwritten signature on a pad in the dialog; it
  appears beside your name.
- **Every engine message translated**: errors and notices from the PDF engine, including those with file
  names, page numbers and other details, now appear in German, Spanish and French. A test fails when the
  engine gains a sentence without translations.
- **End-to-end tests**: `npm run e2e` starts the built app with a sample PDF and drives it through its window,
  from opening and editing to saving and signing. They run on every push.

### Changed
- **Large files use less memory**: big images stay in the file until they are needed instead of being held
  three or four times, and pages are first drawn straight from the file.

### Fixed
- **Double-clicking a selected line** in the desktop window sometimes started a drag instead of opening the
  line for rewriting.

## 1.8.0 — 2026-11-23

### Added
- **Sharp recognised text**: *Recognise text (OCR)* can draw what it reads as real text: the words are
  painted out of the picture and drawn again in their colour, weight and width, so they stay sharp at any
  zoom. Off by default, because recognition mistakes then show on the page; the choice is remembered.

### Fixed
- **Moving recognised text on gradients**: the spot a line left was filled with one flat colour, which
  showed as a block with hard edges on gradients and photos. Now only the letters are painted out of the
  background, blended from the pixels around them, so the background carries through. Several lines moved
  together each keep their own background, colour and weight.

## 1.7.2 — 2026-11-23

### Fixed
- **Recognised text snaps**: text recognised in scans and pictures is a snap target like any other line, so a
  dragged line lines up with the edges, centres and baselines of the text nearest to it there too.
- **Moved recognised text keeps its width**: it was redrawn at Helvetica's own width and came out wider or
  narrower than before, so it no longer lined up where it was snapped. It now keeps the width of the
  original letters; rewritten text takes the same proportions.

## 1.7.1 — 2026-11-23

### Fixed
- **Moving recognised text**: moving a line of text recognised in a scan or picture moved only its invisible
  text layer, so it showed without colour while the old letters stayed in the picture. Now the old spot is
  covered in the colour around it, and the line is drawn where you put it, in the colour and weight of the
  old letters. Deleting a recognised line covers its letters too. Afterwards it is ordinary text that can be
  edited again.

## 1.7.0 — 2026-11-20

### Added
- **Snapping to what is near**: dragged text lines, text boxes, shapes, stamps and images snap their left
  edge, centre, right edge, top, middle, bottom or baseline to those of the nearest lines, images and
  annotations, and to the edges and centre of the page. Pink guides run along everything that lines up.
  `Alt` moves freely.
- **Resizing text boxes**: text boxes, rectangles, ellipses and stamps have a handle at their corner. A text
  box wraps its text to the new size while you drag.
- **Text in a text box**: the inspector sets its font size, where it sits across (left, centre, right) and
  down (top, middle, bottom), and *Fit text to box* picks the largest size that fits.

### Changed
- Whatever is dragged moves as itself under the pointer, not as an empty outline, and the spot it left is
  covered while you drag. Several selected lines snap together as one block.

## 1.6.2 — 2026-11-17

### Fixed
- **Rewriting recognised text keeps its look**: the background and the colour of the letters are measured
  for every rewrite, also from the inspector's *Apply* (before, only the inline editor did, and the
  inspector drew black text on white). White text on a coloured button stays white on that colour, and bold
  lettering is rewritten bold.
- **Size of recognised text**: the size follows the letters of a line (capitals, ascenders, descenders), so
  text without tall or descending letters is no longer set too small. Applies to text recognised from now on.
- **Icons read as letters**: with *Recognise text in pictures too*, a single letter standing apart from any
  word (a chevron read as "v", a close cross as "x") is left out.

## 1.6.1 — 2026-11-17

### Fixed
- **Text in drawings**: *Recognise text in pictures too* only looked inside images, so lettering in vector
  illustrations (often drawn as shapes) was never read. It now keeps every recognised word that is not
  already text on the page, wherever it is, and leaves out specks that are no letter or digit.

## 1.6.0 — 2026-11-17

### Added
- **Text in pictures**: *Recognise text (OCR)* has a new option, *Recognise text in pictures too*. On pages
  that already have text, it reads the words inside images (screenshots, photos, scanned stamps) and adds
  only those, not the page's own text again. Like text on a scan, they can then be searched, copied and
  rewritten with the edit tool.

## 1.5.0 — 2026-11-12

### Added
- **Joining lines by dragging**: drop a line at the end or the start of another line and the two become one
  line. The target is outlined while you drag, and every word keeps its own font, size and colour. Hold
  `Alt` to place a line next to another without joining, or switch it off under *Settings › Join lines
  dropped next to each other*.

### For contributors
- The browser preview's stand-in engine knows the sample page's text lines, so the edit tool can select and
  drag them there.

## 1.4.1 — 2026-11-12

### Fixed
- **Creating a digital ID**: the fields of *Sign › Create one* ran past the edge of the dialog. They fit
  now, in the other document-tools dialogs too.

### Changed
- The *Create one* form says which details are optional (e-mail, organisation, country) and that only the
  name and a password are needed. The country takes two letters and is written in capitals.

## 1.4.0 — 2026-11-12

### Added
- **Spanish and French**: the whole interface, the manual ([Español](docs/GUIA.md),
  [Français](docs/MANUEL.md)) and the installer. Inq Studio follows the language of Windows, or the one
  chosen under *Settings › Language*.

## 1.3.1 — 2026-11-12

### Fixed
- The title bar drags the window along its whole width. Before, the stretch between the document's name and
  the window buttons did nothing.

## 1.3.0 — 2026-11-12

### Added
- **Inq Studio asks about updates**: it looks for a newer version every time it starts and, when there is
  one, asks whether to install it. *Update now* installs and restarts, *Later* asks again at the next
  start, *Skip this version* waits for the one after it. Tick *Don't ask at start* (or switch off
  *Settings › Ask about updates at start*) to get a short notice instead.

### Changed
- The check for a new version runs at every start, not once a day.

## 1.2.0 — 2026-11-12

### Added
- **Text realigns itself**: when you rewrite one line of a paragraph, the words after it are wrapped again.
  A shorter line takes up the words that continue its sentence, a longer one spills into the next lines,
  and the rest of the block moves up or down with it. Deleting a line moves the lines below it up. Only
  the lines of the same block of text move. Switch it off under *Settings › Realign text automatically*.
- **Save as** has its own button next to Save.

## 1.1.0 — 2026-11-12

### Added
- **Its own title bar**: the window no longer has the Windows frame. The bar shows the app's icon and name,
  the open document, and the buttons to minimise, maximise and close. Drag it to move the window;
  double-click it to maximise.
- **A tour** on the first start: eight steps that point at the parts of the window. Start it again from the
  new **Help** button at the top right.
- **The manual inside the app**: `F1` or the Help button opens it, with a list of chapters, in the language
  of the interface.

### Changed
- The guide is now a full manual ([English](docs/GUIDE.md), [Deutsch](docs/ANLEITUNG.md)), with new chapters
  on installing and updating, first steps, text on scans, OCR languages and what to do when something goes
  wrong.
- The app's name and icon moved from the top bar into the title bar.

## 1.0.2 — 2026-11-12

### Added
- **OCR finds the language itself**: with more than one OCR language installed, "Detect automatically" reads
  the first page with text in each of them and keeps the one that fits for the rest of the document.
- **Adding an OCR language** from the OCR dialog: pick one (German is first) and Windows downloads its pack
  after asking for administrator rights. OCR languages are Windows language packs, separate from the
  language of the interface.

### Fixed
- **Editing recognised text on a scan showed nothing**: the text OCR adds is invisible, and an edit stayed
  invisible. Rewriting a recognised line now covers the old line in the colour of the paper and draws the
  new text over it in the colour of the ink. Recognised text is edited line by line.
- The chevron in the "More shapes" button sits in the middle.

## 1.0.1 — 2026-11-11

### Fixed
- **Scanned PDFs that opened as blank pages**: files written by some scanner software put white space where
  the PDF rules allow only a line end, and the page content was skipped on opening. Such files are now read
  in full.
- The close cross on document tabs sits in the middle of its hover square.

## 1.0.0 — 2026-11-11

The first release with an installer. Everything from the 0.x builds is in: editing text in the document's own
fonts, markup, forms, images, redaction, page tools, signatures, password protection, OCR, comparing,
optimising, PDF/A and accessibility. See [ROADMAP.md](ROADMAP.md) for the full list.

### Added
- **Installer** for Windows (per user, no administrator rights), with the `.pdf` file association.
- **Updates**: Inq Studio checks for a new version once a day and tells you; Settings › Updates checks on
  demand and installs. Updates are signed and checked before they install.
- **German**: the whole interface, following Windows or chosen in Settings › Language.
- **Timestamps for signatures**: with a timestamp server set in Settings, a signature carries the time from a
  timestamp authority (PAdES B-T), so it stays checkable after the certificate expires.
- **Log file and crash reports**, kept on this computer only (Settings › Diagnostics). After a crash, the next
  start shows the report.
- **One window**: opening another PDF from Explorer adds it as a tab to the window that is already open.
- **Dropdowns** in the app's own look, usable from the keyboard.

### Changed
- Switching between the light and the dark theme changes every element at once.

### For contributors
- `npm run dev` now works in a plain browser: a stand-in for the engine answers with a sample document, for
  working on the interface.
- `npm test` runs the interface tests (dropdown, page ranges, translations, a dialog against the stand-in);
  `cargo test` runs the 57 engine tests.
- `node scripts/i18n-wrap.mjs` lists the interface strings; a test fails when one has no German translation.
