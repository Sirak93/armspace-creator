// Checks that js/data/{en,hy,ru}.js have the same structure:
// same keys, same array lengths, same value types. Run: node scripts/check-data.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = new URL("../js/data/", import.meta.url);
const load = (lang) => {
  const ctx = {};
  vm.runInNewContext(readFileSync(fileURLToPath(new URL(`${lang}.js`, root)), "utf8") + `;this.data = DATA_${lang.toUpperCase()};`, ctx);
  return ctx.data;
};

const kind = (v) => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);
const errors = [];

function compare(a, b, path, lang) {
  if (kind(a) !== kind(b)) return errors.push(`${lang}: ${path} is ${kind(b)}, en has ${kind(a)}`);
  if (kind(a) === "array") {
    if (a.length !== b.length) errors.push(`${lang}: ${path} has ${b.length} items, en has ${a.length}`);
    a.slice(0, b.length).forEach((v, i) => compare(v, b[i], `${path}[${i}]`, lang));
  } else if (kind(a) === "object") {
    for (const k of Object.keys(a)) if (!(k in b)) errors.push(`${lang}: missing ${path}.${k}`);
    for (const k of Object.keys(b)) if (!(k in a)) errors.push(`${lang}: extra ${path}.${k}`);
    for (const k of Object.keys(a)) if (k in b) compare(a[k], b[k], `${path}.${k}`, lang);
  } else if (/(^|\.)(url|logo)$/.test(path) && a !== b) {
    errors.push(`${lang}: ${path} is "${b}", en has "${a}" (links must match)`);
  }
}

const en = load("en");
for (const lang of ["hy", "ru"]) compare(en, load(lang), "data", lang);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("data ok: en, hy, ru have the same structure");
