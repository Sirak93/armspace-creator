// Builds the site into dist/: one fully rendered page per language
// (/ = hy, /ru/, /en/) so crawlers, AI tools and link previews see the whole page
// without running JavaScript. The browser scripts still run on top.
// Plain Node, no packages. Run: node scripts/build.mjs
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const read = (p) => readFileSync(join(root, p), "utf8");

// 1. The three languages must match, or nothing is built.
execFileSync(process.execPath, [join(root, "scripts/check-data.mjs")], { stdio: "inherit" });

// 2. Load config, data and the renderer exactly as the browser does.
const ctx = vm.createContext({ URL });
for (const f of ["js/config.js", "js/data/en.js", "js/data/hy.js", "js/data/ru.js", "js/render.js"]) {
  vm.runInContext(read(f), ctx, { filename: f });
}
const get = (expr) => vm.runInContext(expr, ctx);
const SITE_URL = get("SITE_URL");
const LANGS = get("LANGS");
const DEFAULT_LANG = get("DEFAULT_LANG");
const PAGE_DATA = get("PAGE_DATA");
const esc = get("esc");
const pathFor = (lang) => (lang === DEFAULT_LANG ? "/" : `/${lang}/`);

// 3. Fresh dist/ with the static files.
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const dir of ["css", "js", "fonts", "images"]) {
  if (existsSync(join(root, dir))) cpSync(join(root, dir), join(dist, dir), { recursive: true });
}

// 4. Bundle the page scripts (in the order index.html loads them) into one file:
//    one request instead of ten, and no half-loaded page if one request fails.
const source = read("index.html");
const scripts = [...source.matchAll(/<script src="\/(js\/[^"]+)" defer><\/script>\n?\s*/g)];
const bundle = scripts.map((m) => `// ---- ${m[1]} ----\n${read(m[1])}`).join("\n;\n");
writeFileSync(join(dist, "js/page.bundle.js"), bundle);
const template = source
  .replace(scripts[0][0], '<script src="/js/page.bundle.js" defer></script>\n  ')
  .replace(new RegExp(scripts.slice(1).map((m) => m[0].replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|"), "g"), "");

// Social preview image. The ?v= hash changes with the picture, so Telegram, LinkedIn
// and others fetch the new one instead of their cached copy.
const OG_LOCALES = { en: "en_US", ru: "ru_RU", hy: "hy_AM" };
const ogImage = (lang, d) => {
  const file = `images/og/${lang}.png`;
  if (!existsSync(join(root, file))) throw new Error(`${file} is missing: run node scripts/og.mjs`);
  const v = createHash("sha256").update(readFileSync(join(root, file))).digest("hex").slice(0, 8);
  return [
    `<meta property="og:image" content="${SITE_URL}/${file}?v=${v}">`,
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(`${d.name} — ${d.role}`)}">`,
    `<meta property="og:locale" content="${OG_LOCALES[lang]}">`,
    '<meta name="twitter:card" content="summary_large_image">',
  ];
};

// 5. One page per language.
for (const lang of LANGS) {
  const d = PAGE_DATA[lang];
  const url = SITE_URL + pathFor(lang);
  const head = [
    `<meta name="prerendered" content="${lang}">`,
    `<link rel="canonical" href="${url}">`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL + pathFor(l)}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">`,
    ...ogImage(lang, d),
    `<script type="application/ld+json">${get("renderJsonLd")(lang, url)}</script>`,
  ].join("\n  ");
  const html = template
    .replace('<html lang="hy">', `<html lang="${lang}">`)
    .replace(/<title>.*?<\/title>/, `<title>${esc(d.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(d.metaDescription)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(d.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(d.metaDescription)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace("<!--build:head-->", head)
    .replace("<!--build:page-->", get("renderPage")(lang));
  const out = join(dist, pathFor(lang));
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "index.html"), html);
}

// 6. "Not found" page per language: 404.html, ru/404.html, en/404.html.
const notFound = read("404.html");
for (const lang of LANGS) {
  const d = PAGE_DATA[lang];
  const values = {
    lang,
    name: esc(d.name),
    prompt: esc(get("PROMPT")),
    host: esc(get("HOST")),
    message: esc(d.ui.notFound.message),
    back: esc(d.ui.notFound.back),
    home: pathFor(lang),
    langs: LANGS.map((l) => `<a href="${pathFor(l)}" lang="${l}">${l}</a>`).join('<span class="sep" aria-hidden="true">|</span>'),
  };
  writeFileSync(join(dist, pathFor(lang), "404.html"), notFound.replace(/\{\{(\w+)\}\}/g, (m, k) => values[k] ?? m));
}

// 7. robots.txt and sitemap.xml
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((lang) => `  <url><loc>${SITE_URL + pathFor(lang)}</loc>${LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL + pathFor(l)}"/>`).join("")}</url>`).join("\n")}
</urlset>
`);

console.log(`built dist/ for ${LANGS.join(", ")}`);
