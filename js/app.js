// Page controller: renders the page (js/render.js) for the chosen language and runs
// the language switcher, themes, title bar, status bar, file tree,
// intro, streaming animation and the interactive shell.

const THEME_KEY = "creator-theme";
// Built pages (dist/) carry this meta tag; language then lives in the path: /, /ru/, /en/.
const PRERENDERED = document.querySelector('meta[name="prerendered"]')?.content || null;
let currentLang = DEFAULT_LANG;

// --- Rendering --------------------------------------------------------------

function render(lang) {
  const d = PAGE_DATA[lang];
  Terminal.beforeRender();
  document.getElementById("page").innerHTML = renderPage(lang);
  currentLang = lang;
  Terminal.afterRender();
  Shell.mount();
  drawPortrait();

  document.title = d.title;
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang [data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  updateBars();
  updateClock();
}

function drawPortrait() {
  const el = document.querySelector("[data-portrait]");
  if (el && !el.textContent) el.textContent = Ascii.portrait(34);
}

// The section or project jumped to stays current until the user scrolls: the last sections
// are too close to the end of the page to reach the top of the window.
let pinnedItem = null;
const TREE_ITEMS = treeItems();

function scrollToSection(id) {
  Terminal.finishAll();
  pinnedItem = TREE_ITEMS.find((item) => item.id === id) || null;
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  updateBars();
}
for (const type of ["wheel", "touchmove", "keydown", "mousedown"]) {
  window.addEventListener(type, () => { pinnedItem = null; }, { passive: true, capture: true });
}

// --- Language ---------------------------------------------------------------

function langUrl(lang) {
  const url = new URL(location.href);
  if (PRERENDERED) {
    url.searchParams.delete("lang");
    url.pathname = lang === DEFAULT_LANG ? "/" : `/${lang}/`;
  } else if (lang === DEFAULT_LANG) url.searchParams.delete("lang");
  else url.searchParams.set("lang", lang);
  return url;
}

function setLang(lang) {
  if (!LANGS.includes(lang)) return;
  history.replaceState(null, "", langUrl(lang));
  if (lang !== currentLang) render(lang);
}

// Only the address decides, so / always opens in the default language:
// ?lang= → the language of the built page → default.
function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(fromUrl)) return fromUrl;
  return PRERENDERED || DEFAULT_LANG;
}

// --- Themes -----------------------------------------------------------------

function setTheme(name) {
  if (!THEMES.includes(name)) return;
  document.documentElement.dataset.theme = name;
  localStorage.setItem(THEME_KEY, name);
  document.getElementById("theme").textContent = `[${name}]`;
}
function nextTheme() {
  const cur = document.documentElement.dataset.theme || THEMES[0];
  setTheme(THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length]);
}

// --- Title bar, status bar, file tree ----------------------------------------

const BASE_PATH = PROMPT.replace(/\s*\$\s*$/, "");

// The last section or project whose top is above a reading line at 35% of the window. Near the
// end of the page the line slides down to the bottom, so the last sections get their turn.
function currentItem() {
  if (pinnedItem) return pinnedItem;
  const h = window.innerHeight;
  const max = document.documentElement.scrollHeight - h;
  const zone = Math.min(max, h * 0.65);
  const nearEnd = zone > 0 ? Math.min(1, Math.max(0, 1 - (max - window.scrollY) / zone)) : 0;
  const line = h * (0.35 + 0.65 * nearEnd);
  let current = TREE_ITEMS[0];
  for (const item of TREE_ITEMS) {
    const el = document.getElementById(item.id);
    if (el && el.getBoundingClientRect().top <= line) current = item;
  }
  return current;
}

function updateBars() {
  const item = currentItem();
  document.getElementById("tb-path").textContent = `${HOST}: ${BASE_PATH}/${item.file}`;
  document.getElementById("sb-file").textContent = item.file;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 100;
  document.getElementById("sb-pct").textContent = `${Math.min(100, Math.max(0, pct))}%`;
  document.querySelectorAll(".tree a").forEach((link) => {
    link.classList.toggle("active", link.dataset.file === item.file);
    link.classList.toggle("inside", link.dataset.file === item.parent); // a project in this folder is active
  });
}

function updateClock() {
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TIME_ZONE }).format(new Date());
  document.getElementById("sb-time").textContent = `${time} ${PAGE_DATA[currentLang].ui.city}`;
}

function setMode(mode) {
  document.getElementById("sb-mode").textContent = mode;
}

let barsQueued = false;
window.addEventListener("scroll", () => {
  if (barsQueued) return;
  barsQueued = true;
  requestAnimationFrame(() => { barsQueued = false; updateBars(); });
}, { passive: true });
window.addEventListener("resize", updateBars);

// --- Events -----------------------------------------------------------------

document.getElementById("page").addEventListener("click", (e) => {
  // A clicked project link opens a new tab; drop its focus so nothing stays highlighted on return.
  const link = e.target.closest(".project a");
  if (link && e.detail > 0) setTimeout(() => link.blur(), 0);
});
document.querySelectorAll(".lang [data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
document.getElementById("theme").addEventListener("click", nextTheme);
document.querySelector(".tree").addEventListener("click", (e) => {
  const link = e.target.closest("a[href^='#']");
  if (link) { e.preventDefault(); scrollToSection(link.getAttribute("href").slice(1)); }
});
// A printed page must contain everything.
window.addEventListener("beforeprint", () => Terminal.finishAll());

// --- Start ------------------------------------------------------------------

setTheme(localStorage.getItem(THEME_KEY) || THEMES[0]);
document.querySelector(".tree").innerHTML = renderTree();
Terminal.init({ onModeChange: setMode });
const startLang = initialLang();
if (PRERENDERED && startLang !== PRERENDERED) history.replaceState(null, "", langUrl(startLang));
render(startLang);
setInterval(updateClock, 20000);
Intro.run(startLang).then(() => Terminal.start());
