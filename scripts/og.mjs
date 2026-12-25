// Generates the social preview images (images/og/{en,ru,hy}.png, 1200×630):
// the picture shown when a link to the page is shared in Telegram, LinkedIn, Slack…
// Needs local Chrome (Cloudflare's build has none), so the images are committed.
// Run when the name, role, projects, location or SITE_URL changes:
//   node scripts/og.mjs
// Chrome path: CHROME_PATH env var, or the default macOS location.
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "images/og");
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const W = 1200, H = 630;

if (!existsSync(chrome)) {
  console.error(`Chrome not found at ${chrome}. Set CHROME_PATH.`);
  process.exit(1);
}

const ctx = vm.createContext({});
for (const f of ["js/config.js", "js/data/en.js", "js/data/hy.js", "js/data/ru.js", "js/render.js"]) {
  vm.runInContext(readFileSync(join(root, f), "utf8"), ctx, { filename: f });
}
const get = (expr) => vm.runInContext(expr, ctx);
const esc = get("esc");

// The site's own stylesheet (theme colors, fonts), with the fonts embedded.
const css = readFileSync(join(root, "css/styles.css"), "utf8").replace(/url\("\.\.\/fonts\/([^"]+)"\)/g,
  (_, f) => `url("data:font/woff2;base64,${readFileSync(join(root, "fonts", f)).toString("base64")}")`);

const page = (lang) => {
  const d = get("PAGE_DATA")[lang];
  const projects = d.projects.map((p) => `<span>${esc(p.name)}</span>`).join("<i>·</i>");
  return `<!DOCTYPE html><html lang="${lang}" data-theme="github"><meta charset="utf-8"><style>${css}
  html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
  body { padding: 36px; }
  .card { height: 558px; display: flex; flex-direction: column; background: var(--bg); border: 2px solid var(--line); border-radius: 18px; overflow: hidden; }
  .bar, .foot { display: flex; align-items: center; flex: none; background: var(--bar); color: var(--muted); font-size: 22px; }
  .bar { gap: 20px; padding: 16px 26px; border-bottom: 2px solid var(--line); }
  .bar .dots { gap: 12px; } .bar .dots i { width: 20px; height: 20px; }
  .body { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 0 56px; }
  .body > * { margin: 0; }
  .c { font-size: 30px; color: var(--bright); }
  .n { margin: 14px 0 10px; font-size: 80px; line-height: 1.2; font-weight: 800; letter-spacing: -0.02em; color: var(--bright); white-space: nowrap; }
  .r { font-size: 40px; font-weight: 700; color: var(--green); }
  .h { margin-top: 16px; font-size: 23px; color: var(--cyan); white-space: nowrap; }
  .h i { font-style: normal; color: var(--muted); padding: 0 0.5em; }
  .cur { display: inline-block; width: 0.6em; height: 1.1em; vertical-align: -0.18em; background: var(--green); }
  .foot { justify-content: space-between; border-top: 2px solid var(--line); padding-right: 26px; }
  .foot b { padding: 10px 26px; background: var(--green); color: var(--on-accent); }
  </style><body><div class="card">
  <div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>${esc(get("HOST"))}: ${esc(get("PROMPT").replace(/\s*\$\s*$/, ""))}</span></div>
  <div class="body">
    <p class="c"><span class="prompt">${esc(get("PROMPT"))}</span> whoami</p>
    <p class="n">${esc(d.name)}</p>
    <p class="r">${esc(d.role)} <span class="cur"></span></p>
    <p class="h">${projects}</p>
  </div>
  <div class="foot"><b>armspace</b><span>${esc(d.location)}</span><span>${esc(get("SITE_URL").replace(/^https?:\/\//, ""))}</span></div>
  </div></body></html>`;
};

mkdirSync(outDir, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "armspace-creator-og-"));
try {
  await Promise.all(get("LANGS").map(async (lang) => {
    const html = join(tmp, `${lang}.html`);
    const file = join(outDir, `${lang}.png`);
    writeFileSync(html, page(lang));
    await promisify(execFile)(chrome, [
      "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
      `--window-size=${W},${H}`, "--virtual-time-budget=3000",
      `--user-data-dir=${join(tmp, "profile-" + lang)}`,
      `--screenshot=${file}`, pathToFileURL(html).href,
    ], { timeout: 60000 });
    const png = readFileSync(file);
    const size = `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
    if (size !== `${W}x${H}`) throw new Error(`${lang}.png is ${size}, expected ${W}x${H}`);
    console.log(`images/og/${lang}.png (${Math.round(png.length / 1024)} KB)`);
  }));
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
