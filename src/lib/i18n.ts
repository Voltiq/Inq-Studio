/*
 * Translation. English is the language the interface is written in; the
 * English text is also the key. `t("Open PDF")` gives the text in the
 * language in use, or the English when a translation is missing.
 * Placeholders are numbered: t("Page {0} of {1}", 3, 12).
 *
 * The language is fixed when the app starts (from Settings, or from
 * Windows), because labels are also built once when the modules load.
 * Changing it in Settings applies at the next start.
 */

import { de } from "./de";
import { es } from "./es";
import { fr } from "./fr";

export type Language = "en" | "de" | "es" | "fr";
const LANGUAGES: Language[] = ["en", "de", "es", "fr"];

function detect(): Language {
  let preference = "system";
  try {
    preference = (JSON.parse(localStorage.getItem("inq.settings") ?? "{}") as { language?: string }).language ?? "system";
  } catch {
    // No settings yet: follow the system.
  }
  if (LANGUAGES.includes(preference as Language)) return preference as Language;
  const system = (typeof navigator === "undefined" ? "en" : navigator.language).slice(0, 2).toLowerCase();
  return LANGUAGES.includes(system as Language) ? (system as Language) : "en";
}

let language: Language = detect();
const tables: Record<Language, Record<string, string>> = { en: {}, de, es, fr };

if (typeof document !== "undefined") document.documentElement.lang = language;

export function currentLanguage(): Language {
  return language;
}

/** For tests. */
export function setLanguage(l: Language) {
  language = l;
}

export function t(text: string, ...args: (string | number | null | undefined)[]): string {
  const found = tables[language][text] ?? text;
  return args.length ? found.replace(/\{(\d+)\}/g, (_, i) => String(args[Number(i)] ?? "")) : found;
}

/** A sentence from the engine with numbers and quoted names as placeholders, if the table knows it. */
function byNumbers(text: string): string | null {
  // "Deleted 3 pages" matches the key "Deleted {0} pages": numbers and quoted names are placeholders.
  const args: string[] = [];
  const key = text.replace(/“[^”]*”|\d+(?:[.,]\d+)?/g, (m) => {
    args.push(m);
    return `{${args.length - 1}}`;
  });
  const found = tables[language][key];
  return found ? found.replace(/\{(\d+)\}/g, (_, i) => args[Number(i)] ?? "") : null;
}

/** For each language: the table's sentences with placeholders, as patterns, the most specific first. */
const patterns = new Map<Language, { re: RegExp; order: number[]; out: string }[]>();

function patternsOf(l: Language) {
  let list = patterns.get(l);
  if (list) return list;
  list = Object.entries(tables[l])
    .filter(([en]) => /\{\d+\}/.test(en))
    .map(([en, out]) => {
      const order: number[] = [];
      const source = en
        .split(/(\{\d+\})/)
        .map((part) => {
          const m = /^\{(\d+)\}$/.exec(part);
          if (!m) return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          order.push(Number(m[1]));
          return "(.+?)";
        })
        .join("");
      // Longer fixed text first: "Edit text {0}" before "Edit {0}".
      return { re: new RegExp(`^${source}$`, "s"), order, out, fixed: en.replace(/\{\d+\}/g, "").length };
    })
    .sort((a, b) => b.fixed - a.fixed)
    .map(({ re, order, out }) => ({ re, order, out }));
  patterns.set(l, list);
  return list;
}

/** A detail of an engine sentence: translated when the table knows it, part by part when it is a list. */
function detail(value: string): string {
  const one = (v: string) => tables[language][v] ?? byNumbers(v);
  const whole = one(value);
  if (whole) return whole;
  if (value.includes(", ")) return value.split(", ").map((p) => one(p) ?? p).join(", ");
  return value;
}

/**
 * Text that comes from the engine (errors, notices, history labels). The
 * engine writes English; sentences the table knows are shown translated, with
 * their numbers, names and details put back in. Details that are themselves
 * sentences the table knows ("page 3", "3 pages", "One character") are
 * translated as well; technical details (a library's error) stay as they are.
 */
export function te(text: string): string {
  if (language === "en" || !text) return text;
  const direct = tables[language][text];
  if (direct) return direct;
  const numbered = byNumbers(text);
  if (numbered) return numbered;
  for (const p of patternsOf(language)) {
    const m = p.re.exec(text);
    if (!m) continue;
    const args: string[] = [];
    p.order.forEach((index, k) => {
      const value = m[k + 1];
      args[index] = detail(value);
    });
    return p.out.replace(/\{(\d+)\}/g, (_, i) => args[Number(i)] ?? "");
  }
  return text;
}

/** "3 pages" in the language in use. `word` is the English singular. */
export function count(n: number, word: string, many = `${word}s`): string {
  return `${n} ${t(n === 1 ? word : many)}`;
}
