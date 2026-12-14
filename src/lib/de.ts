/*
 * German. The key is the English text as it stands in the source; a key
 * that is missing here shows in English. `node scripts/i18n-wrap.mjs --keys`
 * lists every key, and src/lib/i18n.test.ts reports the ones without a
 * translation.
 */
export const de: Record<string, string> = {
  // ----- App -----
  "Approved": "Genehmigt",
  "Could not open the file": "Die Datei konnte nicht geöffnet werden",
  "Inq Studio {0} is available": "Inq Studio {0} ist verfügbar",
  "Install it from Settings › Updates.": "Installieren unter Einstellungen › Updates.",
  "Inq Studio closed unexpectedly last time": "Inq Studio wurde beim letzten Mal unerwartet beendet",
  "A crash report was saved; it opens in its folder now. Sending it along with a bug report helps to fix the cause.":
    "Ein Absturzbericht wurde gespeichert; sein Ordner wird jetzt geöffnet. Mit einem Fehlerbericht zusammen hilft er, die Ursache zu beheben.",
  "Only PDF files can be opened": "Es können nur PDF-Dateien geöffnet werden",
  "Font substituted": "Schrift ersetzt",
  "Done": "Fertig",
  "That didn’t work": "Das hat nicht geklappt",
  "Saved": "Gespeichert",
  "Saving failed": "Speichern fehlgeschlagen",
  "{0}: changes appended, signatures kept": "{0}: Änderungen angehängt, Signaturen erhalten",
  "Cropped {0}": "{0} zugeschnitten",
  "Image deleted": "Bild gelöscht",
  "Image replaced": "Bild ersetzt",
  "Image saved": "Bild gespeichert",
  "Saving the image failed": "Das Bild konnte nicht gespeichert werden",
  "Not found": "Nicht gefunden",
  "“{0}” does not appear in the text of this document.": "„{0}“ kommt im Text dieses Dokuments nicht vor.",
  "Marked {0} occurrence{1}": "{0} Vorkommen markiert",
  "Check the marks, then apply them in the inspector.": "Markierungen prüfen, dann im Inspektor anwenden.",
  "Search failed": "Suche fehlgeschlagen",
  "Comparing failed": "Vergleich fehlgeschlagen",
  "{0} (signed).pdf": "{0} (signiert).pdf",
  "Signed and saved": "Signiert und gespeichert",
  "Printing failed": "Drucken fehlgeschlagen",
  "Annotation deleted": "Anmerkung gelöscht",
  "Page duplicated": "Seite dupliziert",
  "Blank page inserted": "Leere Seite eingefügt",
  "page {0}": "Seite {0}",
  "pages {0}-{1}": "Seiten {0}-{1}",
  "Extracted {0}": "{0} extrahiert",
  "Extracting failed": "Extrahieren fehlgeschlagen",
  "Deleted {0}": "{0} gelöscht",
  "Page marks": "Seitenmarken",
  "Watermark…": "Wasserzeichen…",
  "Header & footer…": "Kopf- und Fußzeile…",
  "Bates numbers…": "Bates-Nummern…",
  "Page labels…": "Seitenbezeichnungen…",
  "Resize pages…": "Seitengröße ändern…",
  "Split document…": "Dokument teilen…",
  "Flatten form fields": "Formularfelder einbetten",
  "Flatten annotations": "Anmerkungen einbetten",
  "Flatten everything": "Alles einbetten",
  "Professional": "Profi-Werkzeuge",
  "Recognise text (OCR)…": "Text erkennen (OCR)…",
  "Signatures…": "Signaturen…",
  "Sign…": "Signieren…",
  "Protect with a password…": "Mit Kennwort schützen…",
  "Optimise…": "Optimieren…",
  "Accessibility…": "Barrierefreiheit…",
  "Compare with {0}": "Mit {0} vergleichen",
  "Compare with a file…": "Mit einer Datei vergleichen…",
  "Export pages or text…": "Seiten oder Text exportieren…",
  "Print…": "Drucken…",
  "Pages reordered": "Seiten neu angeordnet",
  "Document": "Dokument",
  "Find in document": "Im Dokument suchen",
  "{0} of {1}{2}": "{0} von {1}{2}",
  "Searching…": "Suche läuft…",
  "No matches": "Keine Treffer",
  "Previous match": "Vorheriger Treffer",
  "Next match": "Nächster Treffer",
  "Close find": "Suche schließen",
  "Hide the reading order": "Lesereihenfolge ausblenden",
  "reading order shown": "Lesereihenfolge eingeblendet",
  "Crop removed": "Zuschnitt entfernt",
  "Properties updated": "Eigenschaften aktualisiert",
  "Marks added": "Marken hinzugefügt",
  "Page labels saved": "Seitenbezeichnungen gespeichert",
  "Pages resized": "Seitengröße geändert",
  "Saved {0} file{1}": "{0} Datei(en) gespeichert",
  "Splitting failed": "Teilen fehlgeschlagen",
  "Protection is written on the next save": "Der Schutz wird beim nächsten Speichern geschrieben",
  "Protection is removed on the next save": "Der Schutz wird beim nächsten Speichern entfernt",
  "Drop PDFs to open them": "PDFs hier ablegen, um sie zu öffnen",

  // ----- Top bar and tools -----
  "Hide sidebar": "Seitenleiste ausblenden",
  "Show sidebar": "Seitenleiste einblenden",
  "Open PDF": "PDF öffnen",
  "Save": "Speichern",
  "Undo": "Rückgängig",
  "Redo": "Wiederholen",
  "Unsaved changes": "Nicht gespeicherte Änderungen",
  "Check the signatures. Saving appends changes, so they stay valid.": "Signaturen prüfen. Beim Speichern werden Änderungen angehängt, so bleiben sie gültig.",
  "Password protection is written on the next save": "Der Kennwortschutz wird beim nächsten Speichern geschrieben",
  "Password protected; saving keeps the protection": "Kennwortgeschützt; beim Speichern bleibt der Schutz erhalten",
  "The document says it conforms to this archival standard": "Das Dokument gibt an, diesem Archivstandard zu entsprechen",
  "No document open": "Kein Dokument geöffnet",
  "Light theme": "Helles Design",
  "Dark theme": "Dunkles Design",
  "Document tools": "Dokumentwerkzeuge",
  "Settings": "Einstellungen",
  "Hide inspector": "Inspektor ausblenden",
  "Show inspector": "Inspektor einblenden",
  "Open documents": "Geöffnete Dokumente",
  "Close {0}": "{0} schließen",
  "Select text, fill in forms, move annotations": "Text auswählen, Formulare ausfüllen, Anmerkungen verschieben",
  "Hand: drag to scroll": "Hand: zum Blättern ziehen",
  "Edit text and images": "Text und Bilder bearbeiten",
  "Add text": "Text hinzufügen",
  "Insert image": "Bild einfügen",
  "Highlight": "Hervorheben",
  "Underline": "Unterstreichen",
  "Strike out": "Durchstreichen",
  "Sticky note": "Notiz",
  "Draw": "Zeichnen",
  "Rectangle": "Rechteck",
  "Ellipse": "Ellipse",
  "Line": "Linie",
  "Arrow": "Pfeil",
  "Polygon": "Vieleck",
  "Text box": "Textfeld",
  "Stamp": "Stempel",
  "Links": "Links",
  "Redact: remove content for good": "Schwärzen: Inhalt endgültig entfernen",
  "Crop pages": "Seiten zuschneiden",
  "Select and copy text, fill in form fields, and click a note or shape to edit it; drag a selected one to move it.":
    "Text auswählen und kopieren, Formularfelder ausfüllen; eine Notiz oder Form anklicken, um sie zu bearbeiten, und ziehen, um sie zu verschieben.",
  "Drag to scroll the document.": "Ziehen, um durch das Dokument zu blättern.",
  "Click a line or image to select it (Shift-click or drag a box for more lines). Double-click to rewrite a line or a paragraph. Drag to move; drag an image's corner to resize.":
    "Zeile oder Bild anklicken, um sie auszuwählen (Umschalt-Klick oder Rahmen ziehen für mehrere Zeilen). Doppelklick, um eine Zeile oder einen Absatz neu zu schreiben. Ziehen zum Verschieben; an der Ecke eines Bildes ziehen, um es zu skalieren.",
  "Click on the page where the new text should start.": "Auf die Stelle der Seite klicken, an der der neue Text beginnen soll.",
  "Click where the image's top-left corner should go, then choose a PNG or JPEG.": "Dorthin klicken, wo die linke obere Ecke des Bildes liegen soll, dann ein PNG oder JPEG wählen.",
  "Drag across text to highlight exactly those characters, or click a line to highlight all of it.": "Über Text ziehen, um genau diese Zeichen hervorzuheben, oder eine Zeile anklicken, um sie ganz hervorzuheben.",
  "Drag across text to underline it, or click a line to underline all of it.": "Über Text ziehen, um ihn zu unterstreichen, oder eine Zeile anklicken, um sie ganz zu unterstreichen.",
  "Drag across text to strike it out, or click a line to strike out all of it.": "Über Text ziehen, um ihn durchzustreichen, oder eine Zeile anklicken, um sie ganz durchzustreichen.",
  "Click where the sticky note should go.": "Dorthin klicken, wo die Notiz stehen soll.",
  "Draw on the page. Each stroke becomes an ink annotation.": "Auf der Seite zeichnen. Jeder Strich wird eine Freihand-Anmerkung.",
  "Drag to draw a rectangle.": "Ziehen, um ein Rechteck zu zeichnen.",
  "Drag to draw an ellipse.": "Ziehen, um eine Ellipse zu zeichnen.",
  "Drag to draw a line.": "Ziehen, um eine Linie zu zeichnen.",
  "Drag from the tail to the tip of the arrow.": "Vom Ende zur Spitze des Pfeils ziehen.",
  "Click to place corners; double-click or press Enter to finish.": "Klicken, um Ecken zu setzen; Doppelklick oder Eingabetaste zum Abschließen.",
  "Drag out a box, then type its text.": "Einen Rahmen aufziehen, dann den Text eingeben.",
  "Click to place the stamp chosen in the inspector.": "Klicken, um den im Inspektor gewählten Stempel zu setzen.",
  "Drag over the area that should be a link, then enter a web address or page. Click an existing link to edit it.":
    "Über den Bereich ziehen, der ein Link werden soll, dann eine Webadresse oder Seite eingeben. Einen vorhandenen Link anklicken, um ihn zu bearbeiten.",
  "Drag over everything that must go. Marked areas are removed from the file when you apply them in the inspector.":
    "Über alles ziehen, was verschwinden muss. Markierte Bereiche werden aus der Datei entfernt, sobald sie im Inspektor angewendet werden.",
  "Drag the area to keep, then choose which pages to crop.": "Den Bereich aufziehen, der bleiben soll, dann die Seiten wählen.",
  "More shapes": "Weitere Formen",
  "Tools": "Werkzeuge",
  "Previous page": "Vorherige Seite",
  "Page number": "Seitenzahl",
  "Next page": "Nächste Seite",
  "Zoom out": "Verkleinern",
  "Fit to page": "An Seite anpassen",
  "Fit to width": "An Breite anpassen",
  "Zoom in": "Vergrößern",
  "Fit whole page": "Ganze Seite anzeigen",
  "Find": "Suchen",
  "Dismiss": "Schließen",

  // ----- Compare -----
  "Not in this document": "Nicht in diesem Dokument",
  "Page {0}": "Seite {0}",
  "page added": "Seite hinzugefügt",
  "page removed": "Seite entfernt",
  "{0} removed, {1} added": "{0} entfernt, {1} hinzugefügt",
  "same text, {0} % of the picture differs": "gleicher Text, {0} % des Bildes weichen ab",
  "same text": "gleicher Text",
  "Compare documents": "Dokumente vergleichen",
  "Swap sides": "Seiten tauschen",
  "Only changed pages": "Nur geänderte Seiten",
  "Mark differences in the picture": "Unterschiede im Bild markieren",
  "Smaller": "Kleiner",
  "Larger": "Größer",
  "Close": "Schließen",
  "Comparing": "Vergleiche",
  "The text of both documents is the same.": "Der Text beider Dokumente ist gleich.",
  "{0} removed, {1} added{2}.": "{0} entfernt, {1} hinzugefügt{2}.",
  "Turn on “Mark differences in the picture” to compare images and graphics.": "„Unterschiede im Bild markieren“ einschalten, um Bilder und Grafiken zu vergleichen.",
  "No page differs in its text.": "Keine Seite unterscheidet sich im Text.",

  // ----- Settings and small dialogs -----
  "Language": "Sprache",
  "Match Windows": "Wie Windows",
  "Applies when Inq Studio is started again.": "Gilt, sobald Inq Studio neu gestartet wird.",
  "Theme": "Design",
  "Graphite (dark)": "Graphit (dunkel)",
  "Porcelain (light)": "Porzellan (hell)",
  "Open documents at": "Dokumente öffnen mit",
  "Page width": "Seitenbreite",
  "Whole page": "Ganze Seite",
  "Units": "Einheiten",
  "Millimetres": "Millimeter",
  "Inches": "Zoll",
  "Points": "Punkt",
  "Author name": "Name des Verfassers",
  "Written into notes, highlights and drawings you add.": "Wird in Notizen, Hervorhebungen und Zeichnungen geschrieben, die Sie hinzufügen.",
  "Saving": "Speichern",
  "Automatic: append changes to signed PDFs, rewrite others": "Automatisch: bei signierten PDFs Änderungen anhängen, andere neu schreiben",
  "Always rewrite (smallest file)": "Immer neu schreiben (kleinste Datei)",
  "Always append changes (keeps the original bytes)": "Änderungen immer anhängen (Originalbytes bleiben erhalten)",
  "Appending keeps the original file intact inside the new one, so digital signatures stay valid.": "Beim Anhängen bleibt die Originaldatei in der neuen unverändert enthalten, digitale Signaturen bleiben also gültig.",
  "Snap moved text": "Verschobenen Text einrasten",
  "Moved lines snap to the edges and baselines of other lines. Hold Alt while dragging to move freely.": "Verschobene Zeilen rasten an Kanten und Grundlinien anderer Zeilen ein. Mit gedrückter Alt-Taste frei verschieben.",
  "Outline text lines while editing": "Textzeilen beim Bearbeiten umranden",
  "Shows a dashed box around every editable line when the Edit text tool is active.": "Zeigt einen gestrichelten Rahmen um jede bearbeitbare Zeile, solange das Werkzeug „Text bearbeiten“ aktiv ist.",
  "Timestamp server for signatures": "Zeitstempelserver für Signaturen",
  "Optional. A timestamp authority confirms when a document was signed, so the signature stays checkable after the certificate expires. The server only receives a hash, never the document.":
    "Optional. Ein Zeitstempeldienst bestätigt, wann ein Dokument signiert wurde; so bleibt die Signatur prüfbar, nachdem das Zertifikat abgelaufen ist. Der Server erhält nur einen Hashwert, nie das Dokument.",
  "Updates": "Updates",
  "Inq Studio is up to date": "Inq Studio ist aktuell",
  "Installing the update…": "Update wird installiert…",
  "The update check did not work": "Die Update-Prüfung hat nicht funktioniert",
  "Checks for a new version every time it starts": "Prüft bei jedem Start auf eine neue Version",
  "Ask about updates at start": "Beim Start nach Updates fragen",
  "When a newer version is out, Inq Studio asks at start whether to install it. Switched off, it only shows a short notice.":
    "Gibt es eine neuere Version, fragt Inq Studio beim Start, ob sie installiert werden soll. Ausgeschaltet erscheint nur ein kurzer Hinweis.",
  "Don’t ask at start": "Beim Start nicht mehr fragen",
  "Skip this version": "Diese Version überspringen",
  "Later": "Später",
  "Update now": "Jetzt aktualisieren",
  "You have version {0}. The update downloads, installs on its own, and Inq Studio starts again.":
    "Sie haben Version {0}. Das Update wird heruntergeladen, installiert sich selbst, und Inq Studio startet neu.",
  "Save your documents first: changes that are not saved are lost when Inq Studio restarts.":
    "Speichern Sie zuerst Ihre Dokumente: Nicht gespeicherte Änderungen gehen verloren, wenn Inq Studio neu startet.",
  "It installs on its own and Inq Studio starts again. Save your documents first.": "Es installiert sich selbst, danach startet Inq Studio neu. Speichern Sie vorher Ihre Dokumente.",
  "New versions come from the project's releases on GitHub, signed so only real ones install.": "Neue Versionen kommen aus den Releases des Projekts auf GitHub und sind signiert, sodass nur echte installiert werden.",
  "Install and restart": "Installieren und neu starten",
  "Check now": "Jetzt prüfen",
  "Diagnostics": "Diagnose",
  "Log file and crash reports": "Protokolldatei und Absturzberichte",
  "Kept on this computer only. They hold what the app did and what went wrong, never the content of your documents.":
    "Bleiben auf diesem Computer. Sie enthalten, was die App getan hat und was schiefging, nie den Inhalt Ihrer Dokumente.",
  "Show in folder": "Im Ordner zeigen",
  ". Your documents stay on this computer: nothing is uploaded.": ". Ihre Dokumente bleiben auf diesem Computer: Es wird nichts hochgeladen.",
  "Password required": "Kennwort erforderlich",
  "Cancel": "Abbrechen",
  "Open": "Öffnen",
  "is protected. Enter its password to open it.": "ist geschützt. Geben Sie das Kennwort ein, um es zu öffnen.",
  "Password": "Kennwort",
  "That password is not right.": "Dieses Kennwort stimmt nicht.",
  "Don’t save": "Nicht speichern",
  "has changes that are not saved.": "hat nicht gespeicherte Änderungen.",
  "documents have changes that are not saved:": "Dokumente haben nicht gespeicherte Änderungen:",
  "Save before closing?": "Vor dem Schließen speichern?",

  // ----- Inspector -----
  "Inspector": "Inspektor",
  "Document · {0}{1}": "Dokument · {0}{1}",
  "Installed · {0}": "Installiert · {0}",
  "Standard · {0}": "Standard · {0}",
  "{0} lines": "{0} Zeilen",
  "Line in a paragraph": "Zeile in einem Absatz",
  "Text line": "Textzeile",
  "Text": "Text",
  "Apply": "Anwenden",
  "Edit line": "Zeile bearbeiten",
  "Edit paragraph": "Absatz bearbeiten",
  "Delete": "Löschen",
  "Fonts in this line": "Schriften in dieser Zeile",
  " Bold": " Fett",
  " Italic": " Kursiv",
  "Edits keep each word’s style: new text takes the style of the text it replaces.": "Beim Bearbeiten behält jedes Wort seinen Stil: Neuer Text übernimmt den Stil des Textes, den er ersetzt.",
  "Family": "Familie",
  "Glyphs": "Glyphen",
  "Installed": "Installiert",
  "Style": "Stil",
  "Size of first (pt)": "Größe der ersten (pt)",
  "Size (pt)": "Größe (pt)",
  "Colour": "Farbe",
  "Change font": "Schrift ändern",
  "Keep each line’s font": "Schrift jeder Zeile behalten",
  "Keep its font": "Schrift behalten",
  "Bold": "Fett",
  "Italic": "Kursiv",
  "Apply font": "Schrift anwenden",
  "Drawn at": "Gezeichnet mit",
  ", rotated {0}°": ", um {0}° gedreht",
  "Position": "Position",
  "Page": "Seite",
  "Paragraph": "Absatz",
  "lines,": "Zeilen,",
  "Drag selected lines to move them; they snap to nearby edges and baselines (hold Alt to move freely). Arrow keys nudge by 1 pt, Shift+arrow by 10 pt. Shift-click or drag a box to select more lines.":
    "Ausgewählte Zeilen ziehen, um sie zu verschieben; sie rasten an nahen Kanten und Grundlinien ein (Alt gedrückt halten für freies Verschieben). Pfeiltasten verschieben um 1 pt, Umschalt+Pfeil um 10 pt. Umschalt-Klick oder Rahmen ziehen, um mehr Zeilen auszuwählen.",
  "No fill": "Keine Füllung",
  "Custom colour": "Eigene Farbe",
  "Drawing": "Zeichnung",
  "Author": "Verfasser",
  "Goes to": "Führt zu",
  "Made by another program: it can be moved and deleted, but its look cannot be redrawn here.": "Von einem anderen Programm erstellt: Sie lässt sich verschieben und löschen, ihr Aussehen aber hier nicht neu zeichnen.",
  "Web address or page": "Webadresse oder Seite",
  "https://… or 12": "https://… oder 12",
  "Change target": "Ziel ändern",
  "Look": "Aussehen",
  "Fill": "Füllung",
  "Line width (pt)": "Linienstärke (pt)",
  "Opacity ·": "Deckkraft ·",
  "Label": "Beschriftung",
  "Comment": "Kommentar",
  "Drag it on the page to move it.": "Auf der Seite ziehen, um sie zu verschieben.",
  "Image": "Bild",
  "Pixels": "Pixel",
  "Shown at": "Angezeigt mit",
  "Resolution": "Auflösung",
  "low for print": "für den Druck gering",
  "Stored as": "Gespeichert als",
  " · transparency": " · Transparenz",
  "Replace…": "Ersetzen…",
  "Save image…": "Bild speichern…",
  "Drag the image to move it, or its corner to resize it (hold Shift to change its proportions).": "Das Bild ziehen, um es zu verschieben, oder seine Ecke, um es zu skalieren (Umschalt gedrückt halten, um die Proportionen zu ändern).",
  "Draft": "Entwurf",
  "Confidential": "Vertraulich",
  "Final": "Endfassung",
  "Reviewed": "Geprüft",
  "Not approved": "Nicht genehmigt",
  "Void": "Ungültig",
  "For comment": "Zur Stellungnahme",
  "Text size (pt)": "Textgröße (pt)",
  "Redaction": "Schwärzung",
  "No areas marked yet. Drag over the page to mark what must go.": "Noch keine Bereiche markiert. Über die Seite ziehen, um zu markieren, was verschwinden muss.",
  "{0} area{1} marked.": "{0} Bereich(e) markiert.",
  "Applying removes the text, image pixels, drawings and annotations under each mark from the file itself, not just from view.":
    "Beim Anwenden werden Text, Bildpunkte, Zeichnungen und Anmerkungen unter jeder Markierung aus der Datei selbst entfernt, nicht nur aus der Ansicht.",
  "Mark every occurrence": "Jedes Vorkommen markieren",
  "A name, number…": "Ein Name, eine Nummer…",
  "Mark all": "Alle markieren",
  "Cover removed areas with": "Entfernte Bereiche abdecken mit",
  "A black box": "Schwarzem Kasten",
  "A white box": "Weißem Kasten",
  "Nothing (leave blank)": "Nichts (leer lassen)",
  "Apply redactions…": "Schwärzungen anwenden…",
  "Remove for good": "Endgültig entfernen",
  "Clear marks": "Markierungen löschen",
  "Undo still works until you save; after saving, the removed content cannot be recovered from the file.": "Rückgängig funktioniert bis zum Speichern; danach lässt sich der entfernte Inhalt nicht mehr aus der Datei zurückholen.",
  "Crop": "Zuschneiden",
  "Drag the area to keep on the page. Cropping hides the rest; it is not deleted.": "Den Bereich aufziehen, der bleiben soll. Zuschneiden blendet den Rest aus; er wird nicht gelöscht.",
  "Remove crop from this page": "Zuschnitt dieser Seite entfernen",
  "From all pages": "Von allen Seiten",
  "New text": "Neuer Text",
  "Font": "Schrift",
  "Loading fonts…": "Schriften werden geladen…",
  "Written in the document’s own font. Characters its subset lacks come from the same typeface if it is installed.":
    "Wird in der Schrift des Dokuments geschrieben. Zeichen, die ihrer Teilmenge fehlen, kommen aus derselben Schrift, wenn sie installiert ist.",
  "Click on the page to place text. Ctrl+Enter places it, Enter starts a new line.": "Auf die Seite klicken, um Text zu setzen. Strg+Eingabe setzt ihn, Eingabe beginnt eine neue Zeile.",
  "Shown on notes and highlights": "Erscheint an Notizen und Hervorhebungen",
  "File": "Datei",
  "Folder": "Ordner",
  "Pages": "Seiten",
  "Version": "Version",
  "Size": "Größe",
  "Creator": "Erstellt mit",
  "Producer": "PDF-Erzeuger",
  "Created": "Erstellt",
  "Modified": "Geändert",
  "Properties": "Eigenschaften",
  "Title": "Titel",
  "Subject": "Thema",
  "Keywords": "Stichwörter",
  "Apply properties": "Eigenschaften anwenden",
  "Resize": "Größe ändern",
  "Remove this mark": "Diese Markierung entfernen",
  "points · double-click or": "Punkte · Doppelklick oder",
  "to finish ·": "zum Abschließen ·",
  "Crop to this area:": "Auf diesen Bereich zuschneiden:",
  "Selected pages": "Ausgewählte Seiten",
  "All pages": "Alle Seiten",
  "This page": "Diese Seite",
  "Text for the box…": "Text für das Feld…",
  "Add text box": "Textfeld hinzufügen",
  "Web address, or a page number": "Webadresse oder Seitenzahl",
  "Link to page {0}": "Link zu Seite {0}",
  "Add link": "Link hinzufügen",

  "Text in the box": "Text im Feld",
  "Across": "Waagerecht",
  "Down": "Senkrecht",
  "Left": "Links",
  "Centre": "Mitte",
  "Right": "Rechts",
  "Top": "Oben",
  "Middle": "Mittig",
  "Bottom": "Unten",
  "Fit text to box": "Text ans Feld anpassen",
  "Drag the corner of the box on the page to resize it; the text wraps to the new width as you drag.": "Ziehen Sie die Ecke des Felds auf der Seite, um es zu skalieren; der Text bricht dabei auf die neue Breite um.",
  "That box is too small.": "Dieses Feld ist zu klein.",

  // ----- Protection -----
  "Print": "Drucken",
  "Print at full quality": "In voller Qualität drucken",
  "Copy text and images": "Text und Bilder kopieren",
  "Change the content": "Inhalt ändern",
  "Insert, delete and rotate pages": "Seiten einfügen, löschen und drehen",
  "Comment and mark up": "Kommentieren und markieren",
  "Fill in form fields": "Formularfelder ausfüllen",
  "The two open passwords differ.": "Die beiden Kennwörter zum Öffnen stimmen nicht überein.",
  "Restrictions need a permissions password.": "Einschränkungen brauchen ein Berechtigungskennwort.",
  "Use a different permissions password; with the same one, everybody who can open the file has every right.":
    "Verwenden Sie ein anderes Berechtigungskennwort; mit demselben hat jeder, der die Datei öffnen kann, alle Rechte.",
  "Protect with a password": "Mit Kennwort schützen",
  "Remove protection": "Schutz entfernen",
  "Protect": "Schützen",
  "Will be protected with {0} on the next save": "Wird beim nächsten Speichern mit {0} geschützt",
  "Protected with {0}": "Mit {0} geschützt",
  "Save the document to write the protection.": "Speichern Sie das Dokument, um den Schutz zu schreiben.",
  "Saving keeps this protection and both of its passwords. Enter new passwords below to replace it.": "Beim Speichern bleiben dieser Schutz und seine beiden Kennwörter erhalten. Geben Sie unten neue Kennwörter ein, um ihn zu ersetzen.",
  "Password to open": "Kennwort zum Öffnen",
  "Repeat": "Wiederholen",
  "Does not match": "Stimmt nicht überein",
  "Leave empty for a document that anyone can open but that restricts what they may do. There is no way to recover a forgotten password.":
    "Leer lassen für ein Dokument, das jeder öffnen kann, das aber einschränkt, was man damit tun darf. Ein vergessenes Kennwort lässt sich nicht wiederherstellen.",
  "Restrict what readers may do": "Einschränken, was Leser tun dürfen",
  "Permissions password": "Berechtigungskennwort",
  "Whoever knows it can change or remove the restrictions.": "Wer es kennt, kann die Einschränkungen ändern oder entfernen.",
  "Restrictions are a request to the reading program, not a lock: programs that ignore them exist. Screen readers are always let in.":
    "Einschränkungen sind eine Bitte an das Anzeigeprogramm, kein Schloss: Es gibt Programme, die sie ignorieren. Screenreader werden immer zugelassen.",
  "Encryption": "Verschlüsselung",
  "AES-256 (Acrobat X and later)": "AES-256 (ab Acrobat X)",
  "AES-128 (Acrobat 7 and later)": "AES-128 (ab Acrobat 7)",

  // ----- Optimise and export -----
  "Optimise": "Optimieren",
  "{0} smaller ({1} %)": "{0} kleiner ({1} %)",
  "Already as small as these settings make it": "Schon so klein, wie es mit diesen Einstellungen geht",
  "once saved. Undo brings the original back until you save.": "nach dem Speichern. Rückgängig stellt das Original wieder her, solange nicht gespeichert wurde.",
  "Images resampled": "Bilder neu berechnet",
  "Duplicates merged": "Duplikate zusammengeführt",
  "Extras removed": "Extras entfernt",
  "This document is signed": "Dieses Dokument ist signiert",
  "Optimising rewrites the file, which invalidates its signatures.": "Optimieren schreibt die Datei neu; dadurch werden ihre Signaturen ungültig.",
  "Reduce image resolution": "Bildauflösung verringern",
  "Images drawn at a higher resolution are resampled; photographs are stored as JPEG.": "Bilder mit höherer Auflösung werden neu berechnet; Fotos werden als JPEG gespeichert.",
  "96 ppi — screen": "96 ppi — Bildschirm",
  "150 ppi — e-mail and office printing": "150 ppi — E-Mail und Bürodruck",
  "220 ppi — good printing": "220 ppi — guter Druck",
  "300 ppi — print production": "300 ppi — Druckvorstufe",
  "JPEG quality ·": "JPEG-Qualität ·",
  "Merge duplicate fonts and images": "Doppelte Schriften und Bilder zusammenführen",
  "A font or picture embedded once per page is kept once.": "Eine Schrift oder ein Bild, das auf jeder Seite neu eingebettet ist, wird nur einmal behalten.",
  "Discard thumbnails and private application data": "Miniaturen und private Programmdaten verwerfen",
  "Compact file structure": "Kompakte Dateistruktur",
  "Object streams (PDF 1.5). Every current reader opens them; very old ones do not.": "Objektströme (PDF 1.5). Jedes aktuelle Programm öffnet sie; sehr alte nicht.",
  "Optimising": "Optimiere",
  "Text exported": "Text exportiert",
  "No text found": "Kein Text gefunden",
  "These pages hold no text. Recognise text (OCR) first if they are scans.": "Diese Seiten enthalten keinen Text. Wenn es Scans sind, zuerst Text erkennen (OCR).",
  "Page {0} could not be rendered.": "Seite {0} konnte nicht dargestellt werden.",
  "Exported {0}": "{0} exportiert",
  "Export failed": "Export fehlgeschlagen",
  "Export": "Exportieren",
  "Format": "Format",
  "PNG images": "PNG-Bilder",
  "JPEG images": "JPEG-Bilder",
  "Plain text": "Reiner Text",
  "72 ppi — as on screen": "72 ppi — wie am Bildschirm",
  "300 ppi — print": "300 ppi — Druck",
  "Quality ·": "Qualität ·",
  "Paragraphs in the order the pages draw them, one file, pages separated by a form feed.": "Absätze in der Reihenfolge, in der die Seiten sie zeichnen; eine Datei, Seiten durch Seitenvorschub getrennt.",
  "One file per page, named after the document and the page number. Annotations are included as shown.": "Eine Datei je Seite, benannt nach Dokument und Seitenzahl. Anmerkungen sind enthalten, wie angezeigt.",
  "Exporting": "Exportiere",

  // ----- OCR -----
  "Every page in this range already has text. Turn off “Skip pages that already have text” to recognise them again.":
    "Jede Seite in diesem Bereich hat bereits Text. „Seiten mit vorhandenem Text überspringen“ ausschalten, um sie erneut zu erkennen.",
  "No text was recognised on these pages.": "Auf diesen Seiten wurde kein Text erkannt.",
  "Recognise text (OCR)": "Text erkennen (OCR)",
  "Recognise": "Erkennen:",
  "Scanned pages are pictures of text. Recognition lays the words invisibly over the picture, so they can be searched, selected and copied. The scan itself stays as it is.":
    "Gescannte Seiten sind Bilder von Text. Die Erkennung legt die Wörter unsichtbar über das Bild, sodass man sie durchsuchen, auswählen und kopieren kann. Der Scan selbst bleibt, wie er ist.",
  "Asking Windows for its OCR languages": "Frage Windows nach seinen OCR-Sprachen",
  "No OCR language is installed": "Keine OCR-Sprache installiert",
  "Add one in Windows under Settings › Time & language › Language & region › your language › Language options › Optical character recognition.":
    "In Windows hinzufügen unter Einstellungen › Zeit und Sprache › Sprache und Region › Ihre Sprache › Sprachoptionen › Optische Zeichenerkennung.",
  "Language of the text": "Sprache des Textes",
  "Languages come from the OCR packs installed in Windows; recognition runs on this computer.": "Die Sprachen stammen aus den in Windows installierten OCR-Paketen; die Erkennung läuft auf diesem Computer.",
  "Skip pages that already have text": "Seiten mit vorhandenem Text überspringen",
  "Draw recognised text sharply": "Erkannten Text scharf zeichnen",
  "The words are painted out of the picture and drawn again as real text in their colour, so they stay sharp at any zoom. Recognition mistakes then show on the page, so check the result.": "Die Wörter werden aus dem Bild entfernt und als echter Text in ihrer Farbe neu gezeichnet, sodass sie in jeder Vergrößerung scharf bleiben. Erkennungsfehler sind dann auf der Seite zu sehen; prüfen Sie das Ergebnis.",
  "Recognise text in pictures too": "Auch Text in Bildern erkennen",
  "On pages that already have text, lettering in images and drawings — screenshots, photos, illustrations, scanned stamps — is recognised as well. Like text on a scan, it can then be searched, copied and rewritten with the edit tool.":
    "Auf Seiten, die schon Text haben, wird auch Schrift in Bildern und Zeichnungen erkannt — Bildschirmfotos, Fotos, Illustrationen, eingescannte Stempel. Wie Text auf einem Scan lässt sie sich dann durchsuchen, kopieren und mit dem Bearbeiten-Werkzeug neu schreiben.",
  "Every page in this range already has text, and no text was found in its pictures.": "Jede Seite in diesem Bereich hat bereits Text, und in ihren Bildern wurde kein Text gefunden.",
  "Recognising": "Erkenne",
  "so far": "bisher",

  "Detect automatically": "Automatisch erkennen",
  "Detected: {0}": "Erkannt: {0}",
  "Add a language to Windows": "Sprache zu Windows hinzufügen",
  "Install…": "Installieren…",
  "Windows downloads the language pack and asks for administrator rights. It is a few megabytes and stays installed for every program.":
    "Windows lädt das Sprachpaket herunter und fragt nach Administratorrechten. Es ist wenige Megabyte groß und bleibt für alle Programme installiert.",
  "Recognised text: the words were covered in the colour around them.":
    "Erkannter Text: Die Wörter wurden in der Farbe ihrer Umgebung abgedeckt.",
  "Recognised text: the words were covered in the colour around them and drawn again where you moved them.":
    "Erkannter Text: Die Wörter wurden in der Farbe ihrer Umgebung abgedeckt und dort neu gezeichnet, wohin Sie sie verschoben haben.",
  "This is a scan: the old line was covered in the colour of the paper and the new text drawn over it.":
    "Dies ist ein Scan: Die alte Zeile wurde in der Farbe des Papiers abgedeckt und der neue Text darüber gezeichnet.",

  // ----- Title bar, tour, manual -----
  "Minimise": "Minimieren",
  "Maximise": "Maximieren",
  "Restore": "Verkleinern",
  "Close window": "Fenster schließen",
  "Help": "Hilfe",
  "Manual": "Handbuch",
  "Contents": "Inhalt",
  "Take the tour": "Tour starten",
  "Tour": "Tour",
  "Step {0} of {1}": "Schritt {0} von {1}",
  "Skip": "Überspringen",
  "Back": "Zurück",
  "Next": "Weiter",
  "This part appears once a document is open.": "Dieser Teil erscheint, sobald ein Dokument geöffnet ist.",
  "Welcome to Inq Studio": "Willkommen bei Inq Studio",
  "Eight short steps show where everything is. You can leave at any time with Esc and start the tour again from the Help button.":
    "Acht kurze Schritte zeigen, wo alles ist. Mit Esc lässt sich die Tour jederzeit beenden und über den Knopf Hilfe erneut starten.",
  "Open and save": "Öffnen und speichern",
  "Open a PDF here, or drop files anywhere on the window. Nothing is written to the file until you save, and every change can be undone until you close the document.":
    "Hier ein PDF öffnen oder Dateien irgendwo auf das Fenster ziehen. In die Datei wird erst beim Speichern geschrieben, und jede Änderung lässt sich rückgängig machen, bis das Dokument geschlossen wird.",
  "The document at a glance": "Das Dokument auf einen Blick",
  "Name, page and PDF version. Badges appear when the document is signed, password protected or claims PDF/A; click one for the details.":
    "Name, Seite und PDF-Version. Kennzeichen erscheinen, wenn das Dokument signiert oder kennwortgeschützt ist oder PDF/A angibt; ein Klick zeigt die Einzelheiten.",
  "The tools": "Die Werkzeuge",
  "Select and read, edit text in the document's own fonts, add text and images, mark up, draw shapes, redact and crop. Each tool has a one-letter shortcut, shown when you rest the pointer on it. Page navigation, zoom and find are on the right.":
    "Auswählen und lesen, Text in den Schriften des Dokuments bearbeiten, Text und Bilder hinzufügen, kommentieren, Formen zeichnen, schwärzen und zuschneiden. Jedes Werkzeug hat ein Kürzel aus einem Buchstaben; es erscheint, wenn der Zeiger darauf ruht. Blättern, Zoom und Suche stehen rechts.",
  "The sidebar": "Die Seitenleiste",
  "Page thumbnails to reorder, rotate, insert and delete pages; bookmarks; the fonts of the document; comments; and the history of your changes, where you can jump back to any step.":
    "Seitenminiaturen zum Umordnen, Drehen, Einfügen und Löschen von Seiten; Lesezeichen; die Schriften des Dokuments; Kommentare; und der Verlauf Ihrer Änderungen, in dem Sie zu jedem Schritt zurückspringen können.",
  "The inspector": "Der Inspektor",
  "Shows what is selected and the options of the active tool: font, size and colour of text, the look of a shape, the document's properties.":
    "Zeigt, was ausgewählt ist, und die Optionen des aktiven Werkzeugs: Schrift, Größe und Farbe von Text, das Aussehen einer Form, die Eigenschaften des Dokuments.",
  "Everything that works on the whole document: recognise text in scans (OCR), sign and check signatures, protect with a password, optimise, PDF/A, compare, watermarks, export and print.":
    "Alles, was das ganze Dokument betrifft: Text in Scans erkennen (OCR), signieren und Signaturen prüfen, mit Kennwort schützen, optimieren, PDF/A, vergleichen, Wasserzeichen, exportieren und drucken.",
  "Help is here": "Hier gibt es Hilfe",
  "The manual explains every tool and opens with F1. This tour can be started again from the same menu. Settings are next to it.":
    "Das Handbuch erklärt jedes Werkzeug und öffnet sich mit F1. Die Tour lässt sich aus demselben Menü erneut starten. Daneben liegen die Einstellungen.",

  "Save as…": "Speichern unter…",
  "Join lines dropped next to each other": "Nebeneinander abgelegte Zeilen verbinden",
  "Drag a line to the end or the start of another line and it joins it into one line; each word keeps its font. Hold Alt to place it freely.": "Ziehen Sie eine Zeile an das Ende oder den Anfang einer anderen, verbinden sich beide zu einer Zeile; jedes Wort behält seine Schrift. Mit gedrückter Alt-Taste frei ablegen.",
  "Joins into one line": "Wird zu einer Zeile verbunden",
  "Join lines": "Zeilen verbinden",
  "A line cannot be joined to itself.": "Eine Zeile lässt sich nicht mit sich selbst verbinden.",
  "Text recognised on a scan cannot be joined; rewrite the line instead.": "Auf einem Scan erkannter Text lässt sich nicht verbinden; schreiben Sie die Zeile stattdessen neu.",
  "Only lines that run in the same direction can be joined.": "Nur Zeilen in derselben Richtung lassen sich verbinden.",
  "Realign text automatically": "Text automatisch neu ausrichten",
  "When a line of a paragraph gets shorter or longer, the words after it are wrapped again; when a line is deleted, the lines below move up. Other paragraphs and the rest of the page stay where they are.":
    "Wird eine Zeile eines Absatzes kürzer oder länger, werden die Wörter danach neu umbrochen; wird eine Zeile gelöscht, rücken die Zeilen darunter nach oben. Andere Absätze und der Rest der Seite bleiben, wo sie sind.",

  // ----- PDF/A -----
  "PDF/A — archiving": "PDF/A — Archivierung",
  "Convert to": "Umwandeln in",
  "Standard": "Standard",
  "The oldest and strictest: PDF 1.4, no transparency, no layers, no attachments.": "Der älteste und strengste: PDF 1.4, keine Transparenz, keine Ebenen, keine Anhänge.",
  "The usual choice: allows transparency, layers and JPEG 2000.": "Die übliche Wahl: erlaubt Transparenz, Ebenen und JPEG 2000.",
  "Like PDF/A-2, and any file may be attached (used for e-invoices).": "Wie PDF/A-2, zusätzlich darf jede Datei angehängt werden (für E-Rechnungen).",
  "Checking": "Prüfe",
  "Passes all {0} checks for {1}": "Besteht alle {0} Prüfungen für {1}",
  "{0} of {1} not met{2}": "{0} von {1} nicht erfüllt{2}",
  "The document says it is {0}. ": "Das Dokument gibt an, {0} zu sein. ",
  "The document does not claim to be PDF/A. ": "Das Dokument gibt nicht an, PDF/A zu sein. ",
  "These checks cover the rules documents fail in practice; they are not a certified validation (glyph-level font checks and colour management details are left out).":
    "Diese Prüfungen decken die Regeln ab, an denen Dokumente in der Praxis scheitern; sie sind keine zertifizierte Validierung (Schriftprüfungen auf Glyphenebene und Einzelheiten des Farbmanagements fehlen).",
  "Converted — save to keep it": "Umgewandelt — speichern, um es zu behalten",
  "fixed by converting": "wird beim Umwandeln behoben",
  "cannot be fixed automatically": "lässt sich nicht automatisch beheben",

  // ----- Accessibility -----
  "no alternative text": "kein Alternativtext",
  "Accessibility": "Barrierefreiheit",
  "Reading the structure": "Lese die Struktur",
  "{0} to look at": "{0} zu prüfen",
  "Tagged, with a language, a title and alternative text for every figure": "Getaggt, mit Sprache, Titel und Alternativtext für jede Abbildung",
  "Document language": "Dokumentsprache",
  "Language set": "Sprache gesetzt",
  "Set": "Setzen",
  "Show the title instead of the file name": "Titel statt Dateiname anzeigen",
  "“{0}” — change it under Document properties in the inspector.": "„{0}“ — änderbar unter Dokumenteigenschaften im Inspektor.",
  "The document has no title yet; set one under Document properties in the inspector.": "Das Dokument hat noch keinen Titel; unter Dokumenteigenschaften im Inspektor festlegen.",
  "Show the reading order on page {0}": "Lesereihenfolge auf Seite {0} anzeigen",
  "{0} of content, numbered in the order a screen reader speaks them.": "{0}, nummeriert in der Reihenfolge, in der ein Screenreader sie vorliest.",
  "Without tags, readers follow the order the page draws its paragraphs.": "Ohne Tags folgen Leseprogramme der Reihenfolge, in der die Seite ihre Absätze zeichnet.",
  "Structure ·": "Struktur ·",
  " (first part shown)": " (erster Teil angezeigt)",
  "Next figure without text": "Nächste Abbildung ohne Text",
  "Alternative text for this {0}{1}": "Alternativtext für dieses Element ({0}){1}",
  "What the picture shows, in a sentence": "Was das Bild zeigt, in einem Satz",
  "Alternative text saved": "Alternativtext gespeichert",

  // ----- Signatures -----
  "Invalid: the document was changed, or the signature is damaged": "Ungültig: Das Dokument wurde geändert oder die Signatur ist beschädigt",
  "Could not be checked": "Konnte nicht geprüft werden",
  "The signer's certificate was revoked": "Das Zertifikat des Unterzeichners wurde widerrufen",
  "Timestamp": "Zeitstempel",
  "Certification": "Zertifizierung",
  "Signature": "Signatur",
  "{0} is valid": "{0} ist gültig",
  "{0} is intact, but the signer's identity is not verified": "{0} ist unversehrt, aber die Identität des Unterzeichners ist nicht bestätigt",
  "Signatures": "Signaturen",
  "Checking signatures": "Prüfe Signaturen",
  "The signatures are checked against the saved file; your unsaved changes are not part of it yet.": "Die Signaturen werden gegen die gespeicherte Datei geprüft; Ihre nicht gespeicherten Änderungen gehören noch nicht dazu.",
  "This document is not signed.": "Dieses Dokument ist nicht signiert.",
  "Unknown signer": "Unbekannter Unterzeichner",
  "Unchanged since it was signed.": "Seit dem Signieren unverändert.",
  "Unchanged in the signed part (revision {0} of {1}); content was added to the file afterwards.": "Im signierten Teil unverändert (Revision {0} von {1}); danach wurde der Datei Inhalt hinzugefügt.",
  "Signer": "Unterzeichner",
  " Issued by {0}.": " Ausgestellt von {0}.",
  "Certificate": "Zertifikat",
  " · valid {0} – {1}": " · gültig {0} – {1}",
  "Reason": "Grund",
  "Location": "Ort",
  "Details": "Einzelheiten",
  " — this digest is no longer considered secure": " — dieses Hashverfahren gilt nicht mehr als sicher",
  "Empty signature fields": "Leere Signaturfelder",
  "Sign": "Signieren:",
  "Enter your name.": "Geben Sie Ihren Namen ein.",
  "Choose a password of at least four characters.": "Wählen Sie ein Kennwort mit mindestens vier Zeichen.",
  "The passwords differ.": "Die Kennwörter stimmen nicht überein.",
  "Sign {0}": "{0} signieren",
  "Sign document": "Dokument signieren",
  "Create digital ID…": "Digitale ID erstellen…",
  "Sign and save as…": "Signieren und speichern unter…",
  "Sign and save": "Signieren und speichern",
  "Digital ID": "Digitale ID",
  "From Windows": "Aus Windows",
  "From a file": "Aus einer Datei",
  "Create one": "Neu erstellen",
  "Reading the Windows certificate store": "Lese den Windows-Zertifikatspeicher",
  "Issued by {0}": "Ausgestellt von {0}",
  "valid until {0}": "gültig bis {0}",
  "Windows holds no certificate with a private key for you. Use a .pfx file, plug in your smart card or token, or create a digital ID.":
    "Windows hat für Sie kein Zertifikat mit privatem Schlüssel. Verwenden Sie eine .pfx-Datei, stecken Sie Ihre Smartcard oder Ihren Token ein oder erstellen Sie eine digitale ID.",
  "Digital ID file (.pfx, .p12)": "Datei mit digitaler ID (.pfx, .p12)",
  "Choose a file": "Datei wählen",
  "Browse": "Durchsuchen",
  "Unlock": "Entsperren",
  "A self-signed digital ID": "Eine selbstsignierte digitale ID",
  "It proves that a document has not changed since you signed it. It does not prove who you are: readers show it as unverified until the recipient chooses to trust it. For that, use a certificate from a trust service.":
    "Sie belegt, dass ein Dokument seit Ihrer Signatur nicht verändert wurde. Sie belegt nicht, wer Sie sind: Programme zeigen sie als nicht bestätigt an, bis der Empfänger ihr vertraut. Dafür brauchen Sie ein Zertifikat eines Vertrauensdiensteanbieters.",
  "Name": "Name",
  "E-mail": "E-Mail",
  "Organisation": "Organisation",
  "Country (2 letters)": "Land (2 Buchstaben)",
  "Only the name and a password are needed; the other details are written into the certificate when you fill them in.": "Nötig sind nur der Name und ein Kennwort; die übrigen Angaben werden ins Zertifikat geschrieben, wenn Sie sie ausfüllen.",
  "E-mail (optional)": "E-Mail (optional)",
  "Organisation (optional)": "Organisation (optional)",
  "Country (optional)": "Land (optional)",
  "Two letters, e.g. DE": "Zwei Buchstaben, z. B. DE",
  "Valid (years)": "Gültig (Jahre)",
  "Password for the file": "Kennwort für die Datei",
  "The ID is saved as a .pfx file you choose; keep it and its password safe. Nothing is installed in Windows.": "Die ID wird als .pfx-Datei an einem Ort Ihrer Wahl gespeichert; bewahren Sie sie und ihr Kennwort sicher auf. In Windows wird nichts installiert.",
  "Reason (optional)": "Grund (optional)",
  "I approve this document": "Ich genehmige dieses Dokument",
  "Location (optional)": "Ort (optional)",
  "Show the signature on a page": "Signatur auf einer Seite anzeigen",
  "Your name, the date and the reason in a box. Without it the signature is invisible but just as valid.": "Ihr Name, das Datum und der Grund in einem Kasten. Ohne ihn ist die Signatur unsichtbar, aber genauso gültig.",
  "Bottom right": "Unten rechts",
  "Bottom left": "Unten links",
  "Top right": "Oben rechts",
  "Top left": "Oben links",
  "Save the signed document as a copy": "Signiertes Dokument als Kopie speichern",
  "This document is signed already: the new signature is appended, so the existing ones stay valid.": "Dieses Dokument ist bereits signiert: Die neue Signatur wird angehängt, die vorhandenen bleiben gültig.",
  "Signing saves the document (PAdES, SHA-256). Changes made afterwards are appended and show up as such when the signature is checked.":
    "Beim Signieren wird das Dokument gespeichert (PAdES, SHA-256). Spätere Änderungen werden angehängt und bei der Prüfung der Signatur als solche angezeigt.",

  "Draw your signature here": "Hier unterschreiben",
  "Drawn on the page": "Auf der Seite gezogen",
  "Draw again…": "Neu ziehen…",
  "Draw the box…": "Feld ziehen…",
  "A box on page {0}.": "Ein Feld auf Seite {0}.",
  "Drag out the box where the signature goes, on any page.": "Ziehen Sie auf einer beliebigen Seite das Feld auf, in dem die Signatur stehen soll.",
  "Handwritten signature (optional)": "Handschriftliche Unterschrift (optional)",
  "Clear": "Löschen",
  "Add long-term validation data": "Daten zur Langzeitprüfung hinzufügen",
  "Embeds the certificates and their revocation lists, fetched from the issuers, so the signature can still be checked after the certificate expires. Needs an internet connection.": "Bettet die Zertifikate und ihre Sperrlisten ein, abgerufen bei den Ausstellern, damit die Signatur auch nach Ablauf des Zertifikats prüfbar bleibt. Braucht eine Internetverbindung.",
  "long-term validation data embedded": "Daten zur Langzeitprüfung eingebettet",
  "Drag out the box where the signature goes. Esc cancels.": "Ziehen Sie das Feld für die Signatur auf. Esc bricht ab.",
  "timestamped by an authority": "Zeitstempel eines Zeitstempeldienstes",
  "time from the signer's clock": "Zeit von der Uhr des Unterzeichners",
  "signed": "signiert",

  // ----- Sidebar -----
  "Document sidebar": "Seitenleiste des Dokuments",
  "Sidebar": "Seitenleiste",
  "Opened": "Geöffnet",
  "No changes yet": "Noch keine Änderungen",
  "Current state": "Aktueller Stand",
  "Go back to this step": "Zu diesem Schritt zurück",
  "Redo up to this step": "Bis zu diesem Schritt wiederholen",
  "Click a step to go back to it. Steps after it stay available until you make a new change.": "Einen Schritt anklicken, um zu ihm zurückzugehen. Die Schritte danach bleiben verfügbar, bis Sie etwas Neues ändern.",
  "{0} pages": "{0} Seiten",
  "Rotate right": "Nach rechts drehen",
  "Rotate left": "Nach links drehen",
  "Duplicate": "Duplizieren",
  "Insert blank page before": "Leere Seite davor einfügen",
  "Insert blank page after": "Leere Seite danach einfügen",
  "Insert pages from PDF…": "Seiten aus PDF einfügen…",
  "Extract to new PDF…": "In neues PDF extrahieren…",
  "Delete {0}": "{0} löschen",
  "{0} selected": "{0} ausgewählt",
  "Delete pages": "Seiten löschen",
  "Collapse": "Zuklappen",
  "Expand": "Aufklappen",
  "Untitled": "Ohne Titel",
  "Bookmarks": "Lesezeichen",
  "Add bookmark to page {0}": "Lesezeichen für Seite {0} hinzufügen",
  "Move up": "Nach oben",
  "Move down": "Nach unten",
  "Make it part of the bookmark above": "Dem Lesezeichen darüber unterordnen",
  "Move it out one level": "Eine Ebene nach außen",
  "Point it at page {0}": "Auf Seite {0} zeigen lassen",
  "Delete bookmark": "Lesezeichen löschen",
  "No bookmarks": "Keine Lesezeichen",
  "Add one for the current page; double-click a bookmark to rename it.": "Eines für die aktuelle Seite hinzufügen; Doppelklick auf ein Lesezeichen benennt es um.",
  "Drawn with PDF operators (Type 3); not editable yet.": "Mit PDF-Operatoren gezeichnet (Type 3); noch nicht bearbeitbar.",
  "Embedded from {0} by Inq Studio; it grows as edits need more characters.": "Von Inq Studio aus {0} eingebettet; wächst, wenn Bearbeitungen mehr Zeichen brauchen.",
  "Not embedded: readers draw it with their own copy. Edits use the same encoding.": "Nicht eingebettet: Programme zeichnen sie mit ihrer eigenen Kopie. Bearbeitungen nutzen dieselbe Kodierung.",
  "more come from its embedded program": "weitere kommen aus ihrem eingebetteten Schriftprogramm",
  "others come from {0} installed here": "andere kommen aus der hier installierten {0}",
  "others are set in a substitute font": "andere werden in einer Ersatzschrift gesetzt",
  "Subset with {0}; {1}.": "Teilmenge mit {0}; {1}.",
  "Fully embedded: edits can use any character it has.": "Vollständig eingebettet: Bearbeitungen können jedes ihrer Zeichen nutzen.",
  "Drawn with the font embedded in this PDF": "Mit der in diesem PDF eingebetteten Schrift gezeichnet",
  "Approximated with an installed font": "Mit einer installierten Schrift angenähert",
  "not embedded": "nicht eingebettet",
  "added by Inq": "von Inq hinzugefügt",
  "no unicode map": "keine Unicode-Zuordnung",
  "Encoding": "Kodierung",
  "No fonts": "Keine Schriften",
  "This document has no text drawn with fonts, so it may be a scan.": "Dieses Dokument enthält keinen mit Schriften gezeichneten Text; es könnte ein Scan sein.",
  "Note": "Notiz",
  "Form field": "Formularfeld",
  "No comments": "Keine Kommentare",
  "Highlights, notes and drawings you add show up here.": "Hervorhebungen, Notizen und Zeichnungen, die Sie hinzufügen, erscheinen hier.",

  // ----- Page tools -----
  "Current page": "Aktuelle Seite",
  "Selected pages ({0})": "Ausgewählte Seiten ({0})",
  "Selected pages (none)": "Ausgewählte Seiten (keine)",
  "Page range…": "Seitenbereich…",
  "Range": "Bereich",
  "Add to": "Hinzufügen zu:",
  "all pages": "alle Seiten",
  "{0} page{1}": "{0} Seite(n)",
  "Kind of mark": "Art der Marke",
  "Watermark": "Wasserzeichen",
  "Header & footer": "Kopf- und Fußzeile",
  "Bates numbers": "Bates-Nummern",
  "Page labels": "Seitenbezeichnungen",
  "Angle (°)": "Winkel (°)",
  "Behind the page content": "Hinter dem Seiteninhalt",
  "Header left": "Kopfzeile links",
  "Header centre": "Kopfzeile Mitte",
  "Header right": "Kopfzeile rechts",
  "Footer left": "Fußzeile links",
  "Footer centre": "Fußzeile Mitte",
  "Footer right": "Fußzeile rechts",
  "Placeholders:": "Platzhalter:",
  "page number,": "Seitenzahl,",
  "page count,": "Seitenanzahl,",
  "today,": "heute,",
  "file name.": "Dateiname.",
  "Margin (pt)": "Rand (pt)",
  "First page number": "Erste Seitenzahl",
  "Prefix": "Präfix",
  "Start at": "Beginnen bei",
  "Digits": "Stellen",
  "Suffix": "Suffix",
  "First number:": "Erste Nummer:",
  "Prefix only": "Nur Präfix",
  "Page labels are the page numbers readers show, like i–iv for a preface and 1, 2, 3 after it. They do not change what is printed on the pages.":
    "Seitenbezeichnungen sind die Seitenzahlen, die Programme anzeigen, etwa i–iv für ein Vorwort und danach 1, 2, 3. Sie ändern nicht, was auf den Seiten gedruckt steht.",
  "This document uses plain page numbers.": "Dieses Dokument verwendet einfache Seitenzahlen.",
  "From page": "Ab Seite",
  "Count from": "Zählen ab",
  "Remove this range": "Diesen Bereich entfernen",
  "Add range": "Bereich hinzufügen",
  "Save labels": "Bezeichnungen speichern",
  "Now:": "Jetzt:",
  "Resize pages": "Seitengröße ändern",
  "Paper size": "Papierformat",
  "Custom…": "Benutzerdefiniert…",
  "Width (mm)": "Breite (mm)",
  "Height (mm)": "Höhe (mm)",
  "Landscape": "Querformat",
  "The content is scaled to fit and centred; annotations move with it.": "Der Inhalt wird eingepasst und zentriert; Anmerkungen wandern mit.",
  "Split document": "Dokument teilen",
  "Split": "Teilen",
  "Every few pages": "Alle paar Seiten",
  "Before each selected page": "Vor jeder ausgewählten Seite",
  "At top-level bookmarks": "An Lesezeichen der obersten Ebene",
  "Into page ranges": "In Seitenbereiche",
  "Pages per file": "Seiten je Datei",
  "{0} pages selected in the sidebar.": "{0} Seiten in der Seitenleiste ausgewählt.",
  "Select pages in the sidebar first.": "Zuerst Seiten in der Seitenleiste auswählen.",
  "{0} top-level bookmarks.": "{0} Lesezeichen der obersten Ebene.",
  "This document has no bookmarks.": "Dieses Dokument hat keine Lesezeichen.",
  "Ranges, one file each": "Bereiche, je eine Datei",

  // ----- Viewer -----
  " · {0} styles": " · {0} Stile",
  "save in": "speichern in",
  " (styles kept)": " (Stile bleiben)",
  "Paragraph ·": "Absatz ·",
  "lines ·": "Zeilen ·",
  "Ctrl": "Strg",
  "reflow and save": "neu umbrechen und speichern",
  "Type…": "Schreiben…",
  "Write a note…": "Notiz schreiben…",
  "Add note": "Notiz hinzufügen",

  // ----- Welcome -----
  "just now": "gerade eben",
  "{0} min ago": "vor {0} Min.",
  "{0} h ago": "vor {0} Std.",
  "{0} d ago": "vor {0} T.",
  "Read, edit and organise PDFs — and write in the fonts they already use.": "PDFs lesen, bearbeiten und ordnen — und in den Schriften schreiben, die sie schon verwenden.",
  "Open a PDF": "PDF öffnen",
  "Or drop PDF files anywhere on this window.": "Oder PDF-Dateien irgendwo auf dieses Fenster ziehen.",
  "Open…": "Öffnen…",
  "Recent": "Zuletzt verwendet",
  "Remove from list": "Aus der Liste entfernen",
  "Edit in the original font": "In der Originalschrift bearbeiten",
  "Text is re-encoded into the document’s own embedded fonts. Missing glyphs come from the same typeface on your system.":
    "Text wird in die eingebetteten Schriften des Dokuments zurückkodiert. Fehlende Glyphen kommen aus derselben Schrift auf Ihrem System.",
  "Mark up": "Markieren",
  "Highlights, underlines, notes, drawings and shapes that every reader shows.": "Hervorhebungen, Unterstreichungen, Notizen, Zeichnungen und Formen, die jedes Programm anzeigt.",
  "Organise pages": "Seiten ordnen",
  "Reorder by dragging, rotate, duplicate, insert, merge and extract pages.": "Seiten durch Ziehen umordnen, drehen, duplizieren, einfügen, zusammenführen und extrahieren.",
  "edit text": "Text bearbeiten",
  "add text": "Text hinzufügen",

  // ----- Counted words (see `count` in i18n.ts) -----
  "page": "Seite",
  "pages": "Seiten",
  "word": "Wort",
  "words": "Wörter",
  "font": "Schrift",
  "fonts": "Schriften",
  "change": "Änderung",
  "changes": "Änderungen",
  "character": "Zeichen",
  "characters": "Zeichen",
  "element": "Element",
  "elements": "Elemente",
  "font object": "Schriftobjekt",
  "font objects": "Schriftobjekte",
  "rule": "Regel",
  "rules": "Regeln",
  "tagged piece": "getaggter Inhaltsteil",
  "tagged pieces": "getaggte Inhaltsteile",
  "thing": "Punkt",
  "things": "Punkte",

  // ----- From the engine: history, notices and errors (see `te` in i18n.ts) -----
  "{0} annotations":
    "{0} Anmerkungen",
  "{0} characters":
    "{0} Zeichen",
  "{0} drawings":
    "{0} Zeichnungen",
  "{0} images":
    "{0} Bilder",
  "parts of {0} images":
    "Teile von {0} Bildern",
  "{0} came from {1} installed on this computer, because the embedded subset of {2} lacks {3}.":
    "{0} stammen aus der auf diesem Computer installierten {1}, weil der eingebetteten Teilmenge von {2} {3} fehlt.",
  "{0} cannot draw {1}. Pick an installed font instead.":
    "{0} kann {1} nicht darstellen. Wählen Sie stattdessen eine installierte Schrift.",
  "{0} has no glyphs for {1}":
    "{0} hat keine Glyphen für {1}",
  "{0} is not available for {1}, so {2} set in {3}; everything else keeps its font.":
    "{0} hat {1} nicht; diese Zeichen werden in {3} gesetzt, alles andere behält seine Schrift.",
  "{0} is read-only.":
    "{0} ist schreibgeschützt.",
  "{0} of {1} figure{2} without alternative text.":
    "{0} von {1} Abbildungen ohne Alternativtext.",
  "A PDF needs at least one page.":
    "Ein PDF braucht mindestens eine Seite.",
  "A key could not be created":
    "Ein Schlüssel konnte nicht erzeugt werden",
  "A language is written like en, en-GB or de-CH.":
    "Eine Sprache wird wie en, en-GB oder de-CH geschrieben.",
  "A polygon needs at least three points.":
    "Ein Vieleck braucht mindestens drei Punkte.",
  "Added an sRGB output intent, so device colours have a defined meaning.":
    "Eine sRGB-Ausgabebedingung hinzugefügt, damit Gerätefarben eine feste Bedeutung haben.",
  "Added {0} glyph{1} to {2} from its embedded font program.":
    "{0} Glyphe(n) aus dem eingebetteten Schriftprogramm zu {2} hinzugefügt.",
  "Added {0} of searchable text on {1}.":
    "{0} durchsuchbaren Text auf {1} hinzugefügt.",
  "Annotations of a kind archives do not allow (sound, movie, 3D, screen …).":
    "Anmerkungen einer Art, die Archive nicht erlauben (Ton, Film, 3D, Bildschirm …).",
  "Bad font key":
    "Ungültiger Schriftschlüssel",
  "Bad height":
    "Ungültige Höhe",
  "Bad width":
    "Ungültige Breite",
  "Both RGB and CMYK device colours are used; one output intent can describe only one of them.":
    "Es werden RGB- und CMYK-Gerätefarben verwendet; eine Ausgabebedingung kann nur eine davon beschreiben.",
  "CMYK colours need a CMYK output profile, which Inq Studio does not supply.":
    "CMYK-Farben brauchen ein CMYK-Ausgabeprofil, das Inq Studio nicht mitbringt.",
  "Change font of {0}":
    "Schrift von {0} ändern",
  "Choose where to save the signed document.":
    "Wählen Sie, wohin das signierte Dokument gespeichert werden soll.",
  "Click where the note should go.":
    "Dorthin klicken, wo die Notiz stehen soll.",
  "Convert to {0}":
    "In {0} umwandeln",
  "Crop {0}":
    "{0} zuschneiden",
  "Drag out an area first.":
    "Ziehen Sie zuerst einen Bereich auf.",
  "Draw a stroke first.":
    "Zeichnen Sie zuerst einen Strich.",
  "Edit {0}":
    "{0} bearbeiten",
  "Embedded CMap":
    "Eingebettete CMap",
  "Embedded font has no descendant":
    "Die eingebettete Schrift hat keine Nachfolgeschrift",
  "Embedded {0} from the fonts installed on this computer.":
    "{0} aus den auf diesem Computer installierten Schriften eingebettet.",
  "Enter a password to open the document, a permissions password, or both.":
    "Geben Sie ein Kennwort zum Öffnen, ein Berechtigungskennwort oder beides ein.",
  "Enter the name the signature should show.":
    "Geben Sie den Namen ein, den die Signatur zeigen soll.",
  "Expected binary data.":
    "Binärdaten erwartet.",
  "Flattened {0} item{1}.":
    "{0} Element(e) eingebettet.",
  "Font descriptors list their glyphs (CIDSet / CharSet); the lists are optional and must be exact when present.":
    "Schriftbeschreibungen listen ihre Glyphen auf (CIDSet / CharSet); die Listen sind optional und müssen, wenn vorhanden, genau stimmen.",
  "Form fields are changed by filling them in.":
    "Formularfelder ändert man, indem man sie ausfüllt.",
  "Gave the file an identifier.":
    "Der Datei eine Kennung gegeben.",
  "Give the link a web address or a page.":
    "Geben Sie dem Link eine Webadresse oder eine Seite.",
  "Graphics states use transfer functions.":
    "Grafikzustände verwenden Transferfunktionen.",
  "Images ask the reader to smooth them (Interpolate).":
    "Bilder bitten das Anzeigeprogramm, sie zu glätten (Interpolate).",
  "Images have alternate versions or OPI information.":
    "Bilder haben Alternativversionen oder OPI-Angaben.",
  "Images in the {0} colour space are not supported yet.":
    "Bilder im Farbraum {0} werden noch nicht unterstützt.",
  "Incremental save failed: {0}":
    "Das angehängte Speichern ist fehlgeschlagen: {0}",
  "Inline images cannot be extracted yet.":
    "Eingebettete Inline-Bilder lassen sich noch nicht extrahieren.",
  "Insert pages from {0}":
    "Seiten aus {0} einfügen",
  "Inserted {0} page{1}.":
    "{0} Seite(n) eingefügt.",
  "Internal error":
    "Interner Fehler",
  "Internal error: store poisoned":
    "Interner Fehler: Der Dokumentspeicher ist beschädigt",
  "Internal error: {0}":
    "Interner Fehler: {0}",
  "Invisible text: usually the OCR layer of a scanned page.":
    "Unsichtbarer Text: meist die OCR-Ebene einer gescannten Seite.",
  "JPEG 2000 images are not part of PDF 1.4.":
    "JPEG-2000-Bilder gehören nicht zu PDF 1.4.",
  "Mark an area to redact first.":
    "Markieren Sie zuerst einen Bereich zum Schwärzen.",
  "Missing {0}":
    "{0} fehlt",
  "Move {0}":
    "{0} verschieben",
  "No font on this computer can draw {0}. Install a font that has these characters.":
    "Keine Schrift auf diesem Computer kann {0} darstellen. Installieren Sie eine Schrift mit diesen Zeichen.",
  "No rendering bytes":
    "Keine Darstellungsdaten",
  "No such page":
    "Diese Seite gibt es nicht",
  "Nothing was found under the marked areas; they were covered.":
    "Unter den markierten Bereichen wurde nichts gefunden; sie wurden abgedeckt.",
  "OCR languages are installed through Windows.":
    "OCR-Sprachen werden über Windows installiert.",
  "OCR uses the recogniser built into Windows.":
    "OCR verwendet die in Windows eingebaute Texterkennung.",
  "Objects carry additional actions that run on events.":
    "Objekte tragen Zusatzaktionen, die bei Ereignissen ablaufen.",
  "One character":
    "Ein Zeichen",
  "Page {0} does not exist.":
    "Seite {0} gibt es nicht.",
  "Pages must be between 0.5 and 200 inches on each side.":
    "Seiten müssen auf jeder Seite zwischen 0,5 und 200 Zoll messen.",
  "Part of a reusable element drawn {0} times on this page; edits change every copy.":
    "Teil eines wiederverwendeten Elements, das {0}-mal auf dieser Seite gezeichnet wird; Änderungen betreffen jede Kopie.",
  "Protect the digital ID with a password of at least four characters.":
    "Schützen Sie die digitale ID mit einem Kennwort aus mindestens vier Zeichen.",
  "Recognise text on {0}":
    "Text auf {0} erkennen",
  "Recognition failed":
    "Die Erkennung ist fehlgeschlagen",
  "Recognition failed: {0}":
    "Die Erkennung ist fehlgeschlagen: {0}",
  "Recolour {0}":
    "{0} umfärben",
  "Recompressed {0} LZW stream{1}.":
    "{0} LZW-Datenstrom/-ströme neu komprimiert.",
  "Redact {0} area{1}":
    "{0} Bereich(e) schwärzen",
  "Remove the password protection before signing; a protected document cannot be signed here yet.":
    "Entfernen Sie vor dem Signieren den Kennwortschutz; ein geschütztes Dokument lässt sich hier noch nicht signieren.",
  "Removed optional glyph lists from font descriptors.":
    "Optionale Glyphenlisten aus Schriftbeschreibungen entfernt.",
  "Removed the XFA layer and the request to redraw form fields.":
    "Die XFA-Ebene und die Bitte, Formularfelder neu zu zeichnen, entfernt.",
  "Removed the password protection.":
    "Den Kennwortschutz entfernt.",
  "Removed transfer functions from graphics states.":
    "Transferfunktionen aus Grafikzuständen entfernt.",
  "Removed {0} from the file. Save to make it permanent.":
    "{0} aus der Datei entfernt. Speichern Sie, um es dauerhaft zu machen.",
  "Removed {0} script{1} and reader-dependent action{2}.":
    "{0} Skript(e) und programmabhängige Aktion(en) entfernt.",
  "Resize {0}":
    "Größe von {0} ändern",
  "Rotate {0}":
    "{0} drehen",
  "Save the document first: a signature is checked against the file.":
    "Speichern Sie das Dokument zuerst: Eine Signatur wird gegen die Datei geprüft.",
  "Saving failed: {0}":
    "Speichern fehlgeschlagen: {0}",
  "Saving failed: {0}. Is the file open in another program?":
    "Speichern fehlgeschlagen: {0}. Ist die Datei in einem anderen Programm geöffnet?",
  "Saving the image failed: {0}":
    "Das Bild konnte nicht gespeichert werden: {0}",
  "Saving {0} failed: {1}":
    "{0} konnte nicht gespeichert werden: {1}",
  "Select at least one page to extract.":
    "Wählen Sie mindestens eine Seite zum Extrahieren.",
  "Select some text to mark up first.":
    "Wählen Sie zuerst Text zum Markieren aus.",
  "Set {0} annotation{1} to print and show as on screen.":
    "{0} Anmerkung(en) so eingestellt, dass sie gedruckt und wie am Bildschirm angezeigt werden.",
  "Signature fields are signed, not filled in.":
    "Signaturfelder werden signiert, nicht ausgefüllt.",
  "Signatures of the kind {0} cannot be checked yet.":
    "Signaturen der Art {0} lassen sich noch nicht prüfen.",
  "Signatures use the certificate services built into Windows.":
    "Signaturen verwenden die in Windows eingebauten Zertifikatsdienste.",
  "Some characters":
    "Einige Zeichen",
  "Stream data is kept in external files.":
    "Datenströme liegen in externen Dateien.",
  "Streams use LZW compression, which archives must not.":
    "Datenströme verwenden LZW-Kompression, die Archive nicht verwenden dürfen.",
  "Subsetting failed: {0}":
    "Das Erstellen der Teilmenge ist fehlgeschlagen: {0}",
  "That PDF is password protected. Open it, save an unprotected copy, and insert that.":
    "Dieses PDF ist kennwortgeschützt. Öffnen Sie es, speichern Sie eine ungeschützte Kopie und fügen Sie diese ein.",
  "That annotation could not be read.":
    "Diese Anmerkung konnte nicht gelesen werden.",
  "That annotation no longer exists.":
    "Diese Anmerkung gibt es nicht mehr.",
  "That certificate is no longer in the Windows certificate store.":
    "Dieses Zertifikat ist nicht mehr im Windows-Zertifikatspeicher.",
  "That element cannot be changed: it has no object of its own.":
    "Dieses Element lässt sich nicht ändern: Es hat kein eigenes Objekt.",
  "That element is no longer in the document.":
    "Dieses Element ist nicht mehr im Dokument.",
  "That file is not a PNG or JPEG image.":
    "Diese Datei ist kein PNG- oder JPEG-Bild.",
  "That font is not in this document.":
    "Diese Schrift ist nicht in diesem Dokument.",
  "That image is no longer on the page.":
    "Dieses Bild ist nicht mehr auf der Seite.",
  "That is not a language tag.":
    "Das ist keine Sprachkennung.",
  "That language is not known to Windows":
    "Diese Sprache kennt Windows nicht",
  "That language is not known to Windows: {0}":
    "Diese Sprache kennt Windows nicht: {0}",
  "That object is not a structure element.":
    "Dieses Objekt ist kein Strukturelement.",
  "The JPEG could not be decoded: {0}":
    "Das JPEG konnte nicht dekodiert werden: {0}",
  "The Windows certificate store could not be opened: {0}":
    "Der Windows-Zertifikatspeicher konnte nicht geöffnet werden: {0}",
  "The Windows key store could not be opened":
    "Der Windows-Schlüsselspeicher konnte nicht geöffnet werden",
  "The XMP metadata is compressed; it must be readable as plain text.":
    "Die XMP-Metadaten sind komprimiert; sie müssen als reiner Text lesbar sein.",
  "The certificate could not be created: {0}":
    "Das Zertifikat konnte nicht erstellt werden: {0}",
  "The certificate could not be hashed.":
    "Für das Zertifikat konnte kein Hashwert gebildet werden.",
  "The certificate has been revoked by its issuer.":
    "Das Zertifikat wurde von seinem Aussteller widerrufen.",
  "The certificates in the signature could not be read.":
    "Die Zertifikate in der Signatur konnten nicht gelesen werden.",
  "The crop area is too small.":
    "Der Zuschnittbereich ist zu klein.",
  "The digital ID could not be packed":
    "Die digitale ID konnte nicht verpackt werden",
  "The digital ID could not be saved: {0}":
    "Die digitale ID konnte nicht gespeichert werden: {0}",
  "The document could not be encrypted again: {0}":
    "Das Dokument konnte nicht erneut verschlüsselt werden: {0}",
  "The document could not be encrypted: {0}":
    "Das Dokument konnte nicht verschlüsselt werden: {0}",
  "The document embeds PostScript or reference XObjects.":
    "Das Dokument bettet PostScript oder Referenz-XObjects ein.",
  "The document has file attachments, which PDF/A-1 does not allow.":
    "Das Dokument hat Dateianhänge, die PDF/A-1 nicht erlaubt.",
  "The document has file attachments; PDF/A-2 allows only PDF/A files as attachments (PDF/A-3 allows any).":
    "Das Dokument hat Dateianhänge; PDF/A-2 erlaubt nur PDF/A-Dateien als Anhänge (PDF/A-3 erlaubt jede).",
  "The document has layers (optional content), which PDF/A-1 does not allow.":
    "Das Dokument hat Ebenen (optionale Inhalte), die PDF/A-1 nicht erlaubt.",
  "The document has tags but does not say so (MarkInfo is missing), so some readers ignore them.":
    "Das Dokument hat Tags, sagt es aber nicht (MarkInfo fehlt); manche Programme ignorieren sie daher.",
  "The document is too large to sign in one piece.":
    "Das Dokument ist zu groß, um es in einem Stück zu signieren.",
  "The document uses transparency, which PDF/A-1 does not allow. PDF/A-2 does.":
    "Das Dokument verwendet Transparenz, die PDF/A-1 nicht erlaubt. PDF/A-2 erlaubt sie.",
  "The field has no rectangle.":
    "Das Feld hat kein Rechteck.",
  "The file could not be opened as a digital ID: {0}":
    "Die Datei konnte nicht als digitale ID geöffnet werden: {0}",
  "The file could not be read: {0}":
    "Die Datei konnte nicht gelesen werden: {0}",
  "The file could not be saved: {0}":
    "Die Datei konnte nicht gespeichert werden: {0}",
  "The file holds no certificate with a private key.":
    "Die Datei enthält kein Zertifikat mit privatem Schlüssel.",
  "The file says it is PDF {0}; {1} is based on PDF {2}.":
    "Die Datei gibt PDF {0} an; {1} beruht auf PDF {2}.",
  "The font this text uses is missing from the page resources.":
    "Die Schrift dieses Textes fehlt in den Seitenressourcen.",
  "The form asks the reader to draw the fields (NeedAppearances).":
    "Das Formular bittet das Anzeigeprogramm, die Felder zu zeichnen (NeedAppearances).",
  "The form has an XFA layer.":
    "Das Formular hat eine XFA-Ebene.",
  "The image could not be decoded: {0}":
    "Das Bild konnte nicht dekodiert werden: {0}",
  "The image could not be found in the page content.":
    "Das Bild wurde im Seiteninhalt nicht gefunden.",
  "The image could not be re-encoded: {0}":
    "Das Bild konnte nicht neu kodiert werden: {0}",
  "The image could not be read: {0}":
    "Das Bild konnte nicht gelesen werden: {0}",
  "The image data could not be decompressed: {0}":
    "Die Bilddaten konnten nicht entpackt werden: {0}",
  "The image data is shorter than its size says.":
    "Die Bilddaten sind kürzer, als ihre Größe angibt.",
  "The image is drawn with a degenerate transform.":
    "Das Bild wird mit einer entarteten Transformation gezeichnet.",
  "The image size is not usable.":
    "Die Bildgröße ist nicht verwendbar.",
  "The image would be too small.":
    "Das Bild wäre zu klein.",
  "The installation was cancelled or not allowed. It needs administrator rights.":
    "Die Installation wurde abgebrochen oder nicht erlaubt. Sie braucht Administratorrechte.",
  "The log is not available.":
    "Das Protokoll ist nicht verfügbar.",
  "The metadata does not say the document is {0}.":
    "Die Metadaten geben nicht an, dass das Dokument {0} ist.",
  "The metadata says {0}, not {1}.":
    "Die Metadaten geben {0} an, nicht {1}.",
  "The name could not be used":
    "Der Name konnte nicht verwendet werden",
  "The new page order is not a rearrangement of the pages.":
    "Die neue Seitenreihenfolge ist keine Umordnung der Seiten.",
  "The page content could not be read: {0}":
    "Der Seiteninhalt konnte nicht gelesen werden: {0}",
  "The page image could not be handed to Windows":
    "Das Seitenbild konnte nicht an Windows übergeben werden",
  "The page image could not be handed to Windows: {0}":
    "Das Seitenbild konnte nicht an Windows übergeben werden: {0}",
  "The page image is larger than Windows OCR accepts ({0} pixels a side).":
    "Das Seitenbild ist größer, als Windows-OCR annimmt ({0} Pixel je Seite).",
  "The page image is not the size it says.":
    "Das Seitenbild hat nicht die angegebene Größe.",
  "The paragraph now runs over {0} lines instead of {1}.":
    "Der Absatz läuft jetzt über {0} statt {1} Zeilen.",
  "The private key of that certificate is not available on this computer.":
    "Der private Schlüssel dieses Zertifikats ist auf diesem Computer nicht verfügbar.",
  "The protection could not be set up: {0}":
    "Der Schutz konnte nicht eingerichtet werden: {0}",
  "The repaired background could not be read.":
    "Der reparierte Hintergrund konnte nicht gelesen werden.",
  "The serialised document has no cross-reference pointer.":
    "Das geschriebene Dokument hat keinen Querverweis-Zeiger.",
  "The signature could not be placed in the saved file.":
    "Die Signatur konnte nicht in die gespeicherte Datei gesetzt werden.",
  "The signature does not identify its signer.":
    "Die Signatur nennt ihren Unterzeichner nicht.",
  "The signature does not say which bytes it covers.":
    "Die Signatur gibt nicht an, welche Bytes sie abdeckt.",
  "The signature is larger than the room reserved for it ({0} bytes).":
    "Die Signatur ist größer als der für sie reservierte Platz ({0} Bytes).",
  "The signature value could not be read.":
    "Der Signaturwert konnte nicht gelesen werden.",
  "The signature value is empty or damaged.":
    "Der Signaturwert ist leer oder beschädigt.",
  "The signature value is not a valid CMS message.":
    "Der Signaturwert ist keine gültige CMS-Nachricht.",
  "The signed byte range does not fit the file.":
    "Der signierte Bytebereich passt nicht zur Datei.",
  "The signed range could not be placed in the saved file.":
    "Der signierte Bereich konnte nicht in die gespeicherte Datei gesetzt werden.",
  "The signed range does not fit.":
    "Der signierte Bereich passt nicht.",
  "The signed range is malformed.":
    "Der signierte Bereich ist fehlerhaft.",
  "The signer's certificate is not included in the signature.":
    "Das Zertifikat des Unterzeichners ist nicht in der Signatur enthalten.",
  "The system gave no random numbers: {0}":
    "Das System lieferte keine Zufallszahlen: {0}",
  "The text could not be saved: {0}":
    "Der Text konnte nicht gespeichert werden: {0}",
  "The text is drawn with a degenerate transform.":
    "Der Text wird mit einer entarteten Transformation gezeichnet.",
  "The timestamp could not be stored in the signature: {0}":
    "Der Zeitstempel konnte nicht in der Signatur gespeichert werden: {0}",
  "The timestamp server address must start with http:// or https://.":
    "Die Adresse des Zeitstempelservers muss mit http:// oder https:// beginnen.",
  "The timestamp server did not give a timestamp ({0}). Check the address in Settings, or clear it to sign without one.":
    "Der Zeitstempelserver hat keinen Zeitstempel geliefert ({0}). Prüfen Sie die Adresse in den Einstellungen oder leeren Sie sie, um ohne zu signieren.",
  "The timestamp server gave an empty answer.":
    "Der Zeitstempelserver gab eine leere Antwort.",
  "The timestamped signature could not be written.":
    "Die Signatur mit Zeitstempel konnte nicht geschrieben werden.",
  "There is no empty signature field named {0}.":
    "Es gibt kein leeres Signaturfeld namens {0}.",
  "There is no field called {0}.":
    "Es gibt kein Feld namens {0}.",
  "There is no text to add.":
    "Es gibt keinen Text zum Hinzufügen.",
  "This document is signed already but has no file to append to. Save it first.":
    "Dieses Dokument ist bereits signiert, hat aber keine Datei zum Anhängen. Speichern Sie es zuerst.",
  "This field cannot be changed.":
    "Dieses Feld lässt sich nicht ändern.",
  "This file could not be opened as a PDF: {0}":
    "Diese Datei konnte nicht als PDF geöffnet werden: {0}",
  "This font is stored inline and cannot be extended":
    "Diese Schrift ist direkt eingebettet und lässt sich nicht erweitern",
  "This font is stored inside the page and cannot be reused.":
    "Diese Schrift ist in der Seite gespeichert und lässt sich nicht wiederverwenden.",
  "This kind of field cannot be filled in yet.":
    "Diese Art von Feld lässt sich noch nicht ausfüllen.",
  "This line no longer exists. Refresh and try again.":
    "Diese Zeile gibt es nicht mehr. Aktualisieren Sie und versuchen Sie es erneut.",
  "This paragraph no longer exists. Refresh and try again.":
    "Diesen Absatz gibt es nicht mehr. Aktualisieren Sie und versuchen Sie es erneut.",
  "This text cannot be edited.":
    "Dieser Text lässt sich nicht bearbeiten.",
  "Those rendering bytes are gone.":
    "Diese Darstellungsdaten sind nicht mehr vorhanden.",
  "Turned off image smoothing hints and removed alternate images.":
    "Glättungshinweise für Bilder ausgeschaltet und Alternativbilder entfernt.",
  "Type 3 font":
    "Type-3-Schrift",
  "Type 3 fonts are drawn with PDF operators and cannot be edited yet.":
    "Type-3-Schriften werden mit PDF-Operatoren gezeichnet und lassen sich noch nicht bearbeiten.",
  "Uncrop {0}":
    "Zuschnitt von {0} entfernen",
  "Unknown annotation kind: {0}":
    "Unbekannte Art von Anmerkung: {0}",
  "Unnamed font":
    "Unbenannte Schrift",
  "Windows OCR is not available":
    "Windows-OCR ist nicht verfügbar",
  "Windows OCR is not available: {0}":
    "Windows-OCR ist nicht verfügbar: {0}",
  "Windows PowerShell could not be started: {0}":
    "Windows PowerShell konnte nicht gestartet werden: {0}",
  "Windows could not build a certificate chain.":
    "Windows konnte keine Zertifikatskette bilden.",
  "Windows could not hash the signed content.":
    "Windows konnte keinen Hashwert des signierten Inhalts bilden.",
  "Windows could not read the new signature.":
    "Windows konnte die neue Signatur nicht lesen.",
  "Windows could not read the new signature: {0}":
    "Windows konnte die neue Signatur nicht lesen: {0}",
  "Windows could not read the signature.":
    "Windows konnte die Signatur nicht lesen.",
  "Windows could not sign: {0}":
    "Windows konnte nicht signieren: {0}",
  "Windows did not install the language. It needs administrator rights and a connection to Windows Update; on a managed computer the administrator may have to add it.":
    "Windows hat die Sprache nicht installiert. Das braucht Administratorrechte und eine Verbindung zu Windows Update; auf einem verwalteten Computer muss sie womöglich der Administrator hinzufügen.",
  "Windows has no OCR language pack for your languages. Add one under Settings › Time & language › Language & region.":
    "Windows hat kein OCR-Sprachpaket für Ihre Sprachen. Fügen Sie eines hinzu unter Einstellungen › Zeit und Sprache › Sprache und Region.",
  "Windows has no OCR language pack for {0}. Add it under Settings › Time & language › Language & region.":
    "Windows hat kein OCR-Sprachpaket für {0}. Fügen Sie es hinzu unter Einstellungen › Zeit und Sprache › Sprache und Region.",
  "Windows has no OCR language pack installed.":
    "In Windows ist kein OCR-Sprachpaket installiert.",
  "Windows reports a problem with the certificate chain (status 0x{0}).":
    "Windows meldet ein Problem mit der Zertifikatskette (Status 0x{0}).",
  "Without an open password, restrict at least one permission; otherwise the protection does nothing.":
    "Ohne Kennwort zum Öffnen schränken Sie mindestens eine Berechtigung ein; sonst bewirkt der Schutz nichts.",
  "Wrote XMP metadata that identifies the document as {0}.":
    "XMP-Metadaten geschrieben, die das Dokument als {0} ausweisen.",
  "Delete line": "Zeile löschen",
  "Delete {0} lines": "{0} Zeilen löschen",
  "Edit text {0}": "Text bearbeiten {0}",
  "Edit paragraph {0}": "Absatz bearbeiten {0}",
  "Add text {0}": "Text hinzufügen {0}",
  "Change font of line": "Schrift der Zeile ändern",
  "Change font of {0} lines": "Schrift von {0} Zeilen ändern",
  "Resize line": "Zeilengröße ändern",
  "Resize {0} lines": "Größe von {0} Zeilen ändern",
  "Recolour line": "Zeile umfärben",
  "Recolour {0} lines": "{0} Zeilen umfärben",
  "Move line": "Zeile verschieben",
  "Move {0} lines": "{0} Zeilen verschieben",
  "Rotate page {0}": "Seite {0} drehen",
  "Rotate {0} pages": "{0} Seiten drehen",
  "Delete page {0}": "Seite {0} löschen",
  "Delete {0} pages": "{0} Seiten löschen",
  "Reorder pages": "Seiten umordnen",
  "Insert blank page": "Leere Seite einfügen",
  "Duplicate page {0}": "Seite {0} duplizieren",
  "Add rectangle": "Rechteck hinzufügen",
  "Add ellipse": "Ellipse hinzufügen",
  "Add line": "Linie hinzufügen",
  "Add arrow": "Pfeil hinzufügen",
  "Add polygon": "Vieleck hinzufügen",
  "Add stamp": "Stempel hinzufügen",
  "Add annotation": "Anmerkung hinzufügen",
  "Delete annotation": "Anmerkung löschen",
  "Move annotation": "Anmerkung verschieben",
  "Edit annotation": "Anmerkung bearbeiten",
  "Fill in {0}": "{0} ausfüllen",
  "Flatten": "Einbetten",
  "Move image": "Bild verschieben",
  "Delete image": "Bild löschen",
  "Replace image": "Bild ersetzen",
  "Redact {0} area": "{0} Bereich schwärzen",
  "Redact {0} areas": "{0} Bereiche schwärzen",
  "Add watermark": "Wasserzeichen hinzufügen",
  "Add header and footer": "Kopf- und Fußzeile hinzufügen",
  "Add Bates numbers": "Bates-Nummern hinzufügen",
  "Edit bookmarks": "Lesezeichen bearbeiten",
  "Crop page {0}": "Seite {0} zuschneiden",
  "Crop {0} pages": "{0} Seiten zuschneiden",
  "Uncrop page {0}": "Zuschnitt von Seite {0} entfernen",
  "Uncrop {0} pages": "Zuschnitt von {0} Seiten entfernen",
  "Resize page {0}": "Größe von Seite {0} ändern",
  "Resize {0} pages": "Größe von {0} Seiten ändern",
  "Document properties": "Dokumenteigenschaften",
  "Convert to PDF/A-{0}b": "In PDF/A-{0}b umwandeln",
  "Alternative text": "Alternativtext",
  "Accessibility settings": "Einstellungen zur Barrierefreiheit",
  "Recognise text on page {0}": "Text auf Seite {0} erkennen",
  "Recognise text on {0} pages": "Text auf {0} Seiten erkennen",
  "Nothing to undo.": "Nichts rückgängig zu machen.",
  "Nothing to redo.": "Nichts zu wiederholen.",
  "That document is no longer open.": "Dieses Dokument ist nicht mehr geöffnet.",
  "The document changed since this page was read. Try again.": "Das Dokument hat sich geändert, seit diese Seite gelesen wurde. Bitte noch einmal versuchen.",
  "Choose where to save.": "Wählen Sie, wohin gespeichert werden soll.",
  "Inserted {0} page.": "{0} Seite eingefügt.",
  "Inserted {0} pages.": "{0} Seiten eingefügt.",
  "Flattened {0} item.": "{0} Element eingebettet.",
  "Flattened {0} items.": "{0} Elemente eingebettet.",
  "That PDF is password protected.": "Dieses PDF ist kennwortgeschützt.",
  "That password does not open the file.": "Dieses Kennwort öffnet die Datei nicht.",
  "That certificate has expired (or is not valid yet).": "Dieses Zertifikat ist abgelaufen (oder noch nicht gültig).",
  "Signing was cancelled.": "Das Signieren wurde abgebrochen.",
  "Unchanged since it was signed": "Seit dem Signieren unverändert",
  "A self-signed certificate: it proves the document is unchanged, but nobody vouches for who the signer is.":
    "Ein selbstsigniertes Zertifikat: Es belegt, dass das Dokument unverändert ist, aber niemand bürgt dafür, wer unterzeichnet hat.",
  "The certificate's issuer is not among the authorities this computer trusts.": "Der Aussteller des Zertifikats gehört nicht zu den Stellen, denen dieser Computer vertraut.",
  "Issued by an authority this computer trusts. Revocation was not checked online.": "Ausgestellt von einer Stelle, der dieser Computer vertraut. Ein Widerruf wurde nicht online geprüft.",
  "The certificate is outside its validity period.": "Das Zertifikat liegt außerhalb seines Gültigkeitszeitraums.",
  "The certificate has expired since, but was valid at the time the signature states.": "Das Zertifikat ist inzwischen abgelaufen, war aber zu dem Zeitpunkt gültig, den die Signatur angibt.",
  "The document was changed after it was signed, or the signature is damaged.": "Das Dokument wurde nach dem Signieren geändert, oder die Signatur ist beschädigt.",
  "The document is not tagged: screen readers get the text in the order the pages draw it, without headings, lists or tables.":
    "Das Dokument ist nicht getaggt: Screenreader erhalten den Text in der Reihenfolge, in der die Seiten ihn zeichnen, ohne Überschriften, Listen oder Tabellen.",
  "No document language is set, so a screen reader has to guess the pronunciation.": "Es ist keine Dokumentsprache gesetzt; ein Screenreader muss die Aussprache raten.",
  "The document has no title.": "Das Dokument hat keinen Titel.",
  "Readers show the file name instead of the title.": "Programme zeigen den Dateinamen statt des Titels.",
  "The document has no XMP metadata.": "Das Dokument hat keine XMP-Metadaten.",
  "The file has no identifier.": "Die Datei hat keine Kennung.",
  "Fonts are not embedded, so the text may look different on another computer.": "Schriften sind nicht eingebettet; der Text kann auf einem anderen Computer anders aussehen.",
  "Colours are given without saying what they mean (device colours and no output intent).": "Farben sind angegeben, ohne zu sagen, was sie bedeuten (Gerätefarben ohne Ausgabebedingung).",
  "The file is password protected. An archival file must open without a key.": "Die Datei ist kennwortgeschützt. Eine Archivdatei muss sich ohne Schlüssel öffnen lassen.",
  "The document contains scripts or actions that depend on the reader (JavaScript, launching files, sound, resetting forms).":
    "Das Dokument enthält Skripte oder Aktionen, die vom Anzeigeprogramm abhängen (JavaScript, Dateien starten, Ton, Formulare zurücksetzen).",
  "Annotations are hidden or not set to print, so a printout would differ from the screen.": "Anmerkungen sind ausgeblendet oder nicht zum Drucken vorgesehen; ein Ausdruck würde vom Bildschirm abweichen.",
  "Annotations have no stored appearance; each reader would draw them its own way.": "Anmerkungen haben kein gespeichertes Aussehen; jedes Programm würde sie auf seine Weise zeichnen.",
};
