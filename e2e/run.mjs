#!/usr/bin/env node
/*
 * End-to-end tests: they start the real desktop build, with a sample PDF on
 * its command line, and drive it the way a person does: keys, clicks,
 * double-clicks and drags in the window. What the engine then holds is
 * checked through the app's own commands, and files on disk are read back.
 *
 * The app's webview (WebView2) is asked for a remote debugging port, and
 * Playwright connects to it; each run gets a fresh profile, so the tour and
 * settings start as on a new installation, and the user's own settings are
 * untouched. INQ_E2E lets this copy start beside an open window and skips
 * the update check.
 *
 *   npx tauri build --no-bundle     # or --debug, then pass INQ_APP
 *   npm run e2e
 */

import { execSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

const root = join(import.meta.dirname, "..");
const app =
  process.env.INQ_APP ??
  [join(root, "src-tauri", "target", "release", "inq-studio.exe"), join(root, "src-tauri", "target", "debug", "inq-studio.exe")].find(existsSync);
if (!app) {
  console.error("No build of the app found. Run `npx tauri build --no-bundle` first, or set INQ_APP.");
  process.exit(2);
}

// ---------------------------------------------------------------------------
// A sample document: a heading, three lines and a rectangle on page 1.
// ---------------------------------------------------------------------------

const HEADING = "Inq Studio sample";
const LINES = ["The end-to-end tests open this file.", "They click, type and drag in the window.", "Then they check what the engine did."];

function samplePdf() {
  const content = [`BT /F1 20 Tf 72 760 Td (${HEADING}) Tj ET`, ...LINES.map((l, i) => `BT /F1 11 Tf 72 ${700 - i * 30} Td (${l}) Tj ET`), "0.12 0.32 0.78 rg 72 400 180 90 re f"].join("\n");
  const second = "BT /F1 20 Tf 72 760 Td (Second page) Tj ET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count 2 /Kids [3 0 R 5 0 R] >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 7 0 R >> >> >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 6 0 R /Resources << /Font << /F1 7 0 R >> >> >>",
    `<< /Length ${second.length} >>\nstream\n${second}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  ];
  let out = "%PDF-1.7\n";
  const offsets = [];
  objects.forEach((o, i) => {
    offsets.push(out.length);
    out += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = out.length;
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsets) out += `${String(o).padStart(10, "0")} 00000 n \n`;
  out += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, "latin1");
}

// ---------------------------------------------------------------------------
// Starting the app and connecting to it
// ---------------------------------------------------------------------------

const work = mkdtempSync(join(tmpdir(), "inq-e2e-"));
const profile = join(work, "profile");
const file = join(work, "sample.pdf");
writeFileSync(file, samplePdf());
const port = 9300 + Math.floor(Math.random() * 500);

const child = spawn(app, [file], {
  env: {
    ...process.env,
    INQ_E2E: "1",
    WEBVIEW2_USER_DATA_FOLDER: profile,
    WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${port}`,
  },
  stdio: "ignore",
});
let exited = null;
child.on("exit", (code) => (exited = code ?? "a signal"));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function until(what, check, timeout = 15000) {
  const end = Date.now() + timeout;
  let last;
  while (Date.now() < end) {
    try {
      last = await check();
      if (last) return last;
    } catch (e) {
      last = e;
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for ${what}${last instanceof Error ? `: ${last.message}` : ""}`);
}

let browser;
let page;
async function connect() {
  await until(
    "the app's debugging port",
    async () => {
      if (exited !== null) throw new Error(`the app exited with code ${exited}`);
      return (await fetch(`http://127.0.0.1:${port}/json/version`)).ok;
    },
    120000,
  );
  browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  page = await until("the app's window", () => browser.contexts().flatMap((c) => c.pages()).find((p) => /tauri\.localhost|localhost:1420/.test(p.url())));
  await page.waitForSelector(".app", { timeout: 30000 });
}

/** Calls an engine command the way the window does. */
const invoke = (cmd, args) => page.evaluate(([c, a]) => window.__TAURI_INTERNALS__.invoke(c, a), [cmd, args]);
const lines = async (id = 1, p = 0) => (await invoke("page_text", { id, page: p })).lines.filter((l) => l.text.trim());

// ---------------------------------------------------------------------------
// The tests
// ---------------------------------------------------------------------------

const tests = [];
const test = (name, fn) => tests.push({ name, fn });
const assert = (ok, message) => {
  if (!ok) throw new Error(message);
};

test("starts with the tour on a new installation, and Esc closes it", async () => {
  await page.waitForSelector(".tour", { timeout: 15000 });
  await page.keyboard.press("Escape");
  await page.waitForSelector(".tour", { state: "detached" });
});

test("opens the PDF given on the command line and draws its pages", async () => {
  await page.waitForSelector(".tab:has-text('sample.pdf')");
  await until("page 1 to be drawn", () => page.evaluate(() => [...document.querySelectorAll("canvas.page-canvas")].some((c) => c.width > 100)));
  const hud = await page.textContent(".hud");
  assert(/1\s*\/\s*2/.test(hud ?? ""), `the top bar shows page 1 of 2: ${hud}`);
});

test("rewrites a line by double-clicking it, in the document's own font", async () => {
  await clickAside();
  await page.keyboard.press("e");
  await until("line boxes", async () => (await page.locator(".line-box").count()) >= 4);
  // Where the line is, double-clicked as a mouse does.
  const heading = await page.locator(".line-box").first().boundingBox();
  await page.mouse.dblclick(heading.x + heading.width / 2, heading.y + heading.height / 2);
  const input = page.locator("input.inline-editor");
  await input.waitFor();
  await input.fill("Edited end to end");
  await input.press("Enter");
  const first = await until("the engine to hold the new line", async () => {
    const l = (await lines())[0];
    return l?.text === "Edited end to end" && l;
  });
  assert(first.fontName === "Helvetica", `written in the document's font, not ${first.fontName}`);
});

/** A click on an empty part of the page, which leaves any field and selection, before a shortcut. */
async function clickAside() {
  const r = await page.locator(".page.is-current").boundingBox();
  await page.mouse.click(r.x + r.width - 20, r.y + r.height - 20);
}

test("undoes and redoes the edit", async () => {
  await clickAside();
  // As a person sees it: the toolbar's Undo is enabled once the window knows of the edit.
  await until("Undo to be enabled", async () => !(await page.locator("button[aria-label='Undo']").isDisabled()));
  await page.keyboard.press("Control+z");
  await until("the old line back", async () => (await lines())[0]?.text === HEADING);
  await until("Redo to be enabled", async () => !(await page.locator("button[aria-label='Redo']").isDisabled()));
  await page.keyboard.press("Control+y");
  await until("the edit again", async () => (await lines())[0]?.text === "Edited end to end");
  await until("the window to catch up", async () => await page.locator("button[aria-label='Redo']").isDisabled());
});

test("snaps a dragged line to the left edge of the lines around it, and moves it", async () => {
  const box = page.locator(".line-box").nth(3);
  // Selected, and still selected a moment later (the page's text may just have been reloaded). A person lets
  // go and grabs it again; a second press at once would be a double-click.
  await until("the line to stay selected", async () => {
    if (!(await page.locator(".line-box.is-selected").count())) await box.click();
    await sleep(700);
    return (await page.locator(".line-box.is-selected").count()) === 1;
  });
  const r = await box.boundingBox();
  const before = (await lines())[3].origin;
  await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
  await page.mouse.down();
  // Down by about a line and a few pixels to the right: the left edge snaps back.
  await page.mouse.move(r.x + r.width / 2 + 2, r.y + r.height / 2 + 20, { steps: 6 });
  await page.mouse.move(r.x + r.width / 2 + 3, r.y + r.height / 2 + 40, { steps: 6 });
  await until("a snap guide", async () => (await page.locator(".snap-guide").count()) > 0);
  await page.mouse.up();
  const after = await until("the line to move", async () => {
    const l = (await lines()).find((x) => x.text === LINES[2]);
    return l && Math.abs(l.origin[1] - before[1]) > 5 && l;
  });
  assert(Math.abs(after.origin[0] - before[0]) < 0.5, `the left edge snapped back: ${after.origin[0]} vs ${before[0]}`);
});

test("highlights a line with the highlighter", async () => {
  const r = await page.locator(".line-box").nth(1).boundingBox();
  await page.keyboard.press("m");
  await page.mouse.move(r.x + 2, r.y + r.height / 2);
  await page.mouse.down();
  await page.mouse.move(r.x + r.width - 2, r.y + r.height / 2, { steps: 8 });
  await page.mouse.up();
  await until("a highlight", async () => (await invoke("annots_list", { id: 1, page: 0 })).some((a) => a.subtype === "Highlight"));
  await page.keyboard.press("v");
});

test("saves with Ctrl+S, and the file on disk holds the changes", async () => {
  await clickAside();
  const before = statSync(file).mtimeMs;
  await page.keyboard.press("Control+s");
  await until("the file to be written", () => statSync(file).mtimeMs > before);
  await until("the document to be clean", async () => !(await invoke("doc_info", { id: 1 })).state.dirty);
  // Read back as a second document, straight from the file.
  const reopened = await invoke("doc_open", { path: file, password: null });
  const id = reopened.state.id;
  assert((await lines(id))[0]?.text === "Edited end to end", "the edited line is in the file");
  assert((await invoke("annots_list", { id, page: 0 })).some((a) => a.subtype === "Highlight"), "the highlight is in the file");
});

test("opens the settings with Ctrl+, and the manual with F1", async () => {
  await page.keyboard.press("Control+,");
  await page.waitForSelector(".modal-title:has-text('Settings')");
  await page.keyboard.press("Escape");
  await page.waitForSelector(".modal", { state: "detached" });
  await page.keyboard.press("F1");
  await page.waitForSelector(".modal.manual");
  const chapters = await page.locator(".manual-chapter").count();
  assert(chapters > 15, `the manual has its chapters: ${chapters}`);
  await page.keyboard.press("Escape");
  await page.waitForSelector(".modal", { state: "detached" });
});

test("signs with a new digital ID, adds validation data, and the signature checks out", async () => {
  const pfx = join(work, "e2e.pfx");
  const signed = join(work, "signed.pdf");
  await invoke("sig_create_identity", { request: { name: "E2E Signer", email: "", organisation: "", country: "", years: 1, path: pfx, password: "test1234" } });
  await invoke("doc_sign", {
    id: 1,
    identity: { kind: "file", path: pfx, password: "test1234" },
    options: { reason: "Tested", location: "", contact: "", page: 0, rect: [320, 80, 520, 140], field: null, timestampUrl: "", ltv: true, ink: [[[0, 20], [20, 0], [40, 20]]] },
    path: signed,
  });
  assert(readFileSync(signed).includes("/DSS"), "the file carries a Document Security Store");
  const list = await invoke("sig_list", { id: 1 });
  const s = list.signatures[0];
  assert(s && s.intact === true, `the signature is intact: ${JSON.stringify(s)}`);
  assert(s.ltv, "the signature list reports the validation data");
});

// ---------------------------------------------------------------------------

/** When the app cannot be reached: what is known about it, for the CI log. */
function diagnose() {
  const say = (title, text) => console.log(`\n--- ${title}\n${String(text).trim() || "(nothing)"}`);
  say("app process", exited === null ? `running (pid ${child.pid})` : `exited with code ${exited}`);
  const log = join(process.env.LOCALAPPDATA ?? "", "com.voltiq.inq-studio", "logs", "inq-studio.log");
  say(`app log (${log})`, existsSync(log) ? readFileSync(log, "utf8").split("\n").slice(-40).join("\n") : "missing");
  const run = (cmd) => {
    try {
      return execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 20000 });
    } catch (e) {
      return `${e.message}\n${e.stdout ?? ""}${e.stderr ?? ""}`;
    }
  };
  say("processes", run('tasklist /FI "IMAGENAME eq inq-studio.exe" & tasklist /FI "IMAGENAME eq msedgewebview2.exe"'));
  say(
    "WebView2 runtime",
    run('reg query "HKLM\\SOFTWARE\\WOW6432Node\\Microsoft\\EdgeUpdate\\Clients\\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}" /v pv'),
  );
  say("listening ports", run(`netstat -ano | findstr LISTENING | findstr ${port}`));
  say("profile folder", existsSync(profile) ? readdirSync(profile, { recursive: true }).slice(0, 30).join("\n") : "not created");
  // The browser process's own command line: whether the debugging port reached it.
  say(
    "WebView2 browser command line",
    run(
      `powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"Name='msedgewebview2.exe'\\" | Where-Object { $_.CommandLine -notlike '*--type=*' } | ForEach-Object { $_.CommandLine }"`,
    ),
  );
  say("environment seen by the tests", `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS of the app: --remote-debugging-port=${port}`);
  say("Edge and WebView2 policies", run('reg query "HKLM\\SOFTWARE\\Policies\\Microsoft\\Edge" /s & reg query "HKCU\\SOFTWARE\\Policies\\Microsoft\\Edge" /s'));
  // What the desktop shows: a dialog, a crash report, or nothing.
  const shot = join(root, "e2e-failure-desktop.png").replace(/\\/g, "/");
  run(
    `powershell -NoProfile -Command "Add-Type -AssemblyName System.Windows.Forms,System.Drawing; $b=[System.Windows.Forms.Screen]::PrimaryScreen.Bounds; $i=New-Object System.Drawing.Bitmap $b.Width,$b.Height; [System.Drawing.Graphics]::FromImage($i).CopyFromScreen($b.Location,[System.Drawing.Point]::Empty,$b.Size); $i.Save('${shot}')"`,
  );
}

let failed = 0;
try {
  await connect();
  for (const t of tests) {
    const start = Date.now();
    try {
      await t.fn();
      console.log(`  ✓ ${t.name} (${Date.now() - start} ms)`);
    } catch (e) {
      failed++;
      console.log(`  ✗ ${t.name}\n      ${String(e?.message ?? e).split("\n").join("\n      ")}`);
      if (page) await page.screenshot({ path: join(root, `e2e-failure-${tests.indexOf(t) + 1}.png`) }).catch(() => {});
    }
  }
} catch (e) {
  failed++;
  console.log(`  ✗ could not start or reach the app: ${e?.message ?? e}`);
  diagnose();
} finally {
  await browser?.close().catch(() => {});
  child.kill();
  await sleep(500);
  // WebView2 may hold its profile a little longer; a leftover temporary folder is harmless.
  try {
    rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
  } catch {
    // Left for Windows to clean up.
  }
}
console.log(failed ? `\n${failed} of ${tests.length} failed` : `\nAll ${tests.length} passed`);
process.exit(failed ? 1 : 0);
