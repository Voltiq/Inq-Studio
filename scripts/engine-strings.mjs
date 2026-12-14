#!/usr/bin/env node
/*
 * Lists the sentences the engine (src-tauri/src) can show to people: errors,
 * notices and history labels. Format placeholders ({}, {name}, {:.1}) become
 * {0}, {1}, … in the order they appear, which is how the interface's `te`
 * matches a message and fills the translation in.
 *
 *   node scripts/engine-strings.mjs            # one per line
 *   node scripts/engine-strings.mjs --keys     # JSON array, for the tests
 */

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", "src-tauri", "src");

/** Literals that are written into documents or logs, not shown in the window. */
const NOT_SHOWN = [
  /^(Digitally signed|Date: \{0\}|Reason: \{0\}|Location: \{0\}|Signature\{0\}|Inq Studio.*|Inq Test.*|Inq TSA Test|Inq LTV Test)$/,
  /^Page \{0\} of \{1\}$/,
  // Commands, names of fonts, key stores and methods, and text inside colour profiles.
  /^(Add-WindowsCapability|Start-Process) /,
  /^SOFTWARE\\/,
  // File names and font-mapping syntax.
  /\.pdf$/,
  /beginbfchar/,
  /^(Courier New|Times New Roman|CID TrueType|Type 1|Type 1 \(CFF\)|Type 3|RC4 40-bit|RC4 128-bit|Microsoft Software Key Storage Provider|No copyright, use freely)$/,
];

/** Lines whose literals are not for people: logs, panics, tests. */
const SKIP_LINE = /log::write|panic!|println!|eprintln!|assert|debug_assert|unreachable!|#\[|^\s*\/\//;

function literals(line) {
  const out = [];
  const re = /"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = re.exec(line))) out.push(m[1]);
  return out;
}

function key(raw) {
  let n = 0;
  return raw
    .replace(/\\"/g, '"')
    .replace(/\\n/g, " ")
    .replace(/\{\{/g, "\u0001")
    .replace(/\}\}/g, "\u0002")
    .replace(/\{[^{}]*\}/g, () => `{${n++}}`)
    .replace(/\u0001/g, "{")
    .replace(/\u0002/g, "}")
    .trim();
}

/** A sentence for people: starts with a capital, has words, and is not PDF content or a name. */
function shown(k) {
  // A capital, or a value followed by words ("{0} came from {1} …").
  if (!/^([A-Z]|\{\d+\} ?[a-z(])/.test(k)) return false;
  if (!/[a-z]{3,}/.test(k) || !/ /.test(k)) return false;
  if (/^[A-Z][A-Za-z]*(\.[A-Za-z]+)+$/.test(k)) return false; // ETSI.CAdES.detached
  if (/^(BT|ET|q |Q |re |Tf|Tj)\b/.test(k) || /\b(Tf|Tj|re f|re S|rg|RG) /.test(k)) return false; // content streams
  if (/^\/[A-Z]/.test(k) || /^[A-Z]+ [A-Z]+$/.test(k)) return false;
  return !NOT_SHOWN.some((r) => r.test(k));
}

export function engineStrings() {
  const found = new Set();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".rs") || file.startsWith("tests")) continue;
    let inTests = false;
    for (const line of readFileSync(join(dir, file), "utf8").split(/\r?\n/)) {
      // A module of tests (at the end of a file) is not the engine speaking.
      if (/^\s*mod tests\b/.test(line)) inTests = true;
      if (inTests || SKIP_LINE.test(line)) continue;
      for (const lit of literals(line)) {
        const k = key(lit);
        if (!shown(k)) continue;
        found.add(k);
        // OCR errors are written as "what: detail".
        if (line.includes('failed("') && file === "ocr.rs") found.add(`${k}: {0}`);
      }
    }
  }
  return [...found].sort();
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const keys = engineStrings();
  if (process.argv.includes("--keys")) console.log(JSON.stringify(keys));
  else console.log(keys.join("\n"));
}
