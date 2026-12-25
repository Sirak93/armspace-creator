// Renders the page as an HTML string from config + data. No DOM access here:
// the same code runs in the browser (js/app.js) and in scripts/build.mjs,
// which writes the finished HTML into dist/ for crawlers, AI tools and previews.

const PAGE_DATA = { en: DATA_EN, hy: DATA_HY, ru: DATA_RU };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function a(url, inner, cls = "") {
  const ext = /^https?:/.test(url);
  return `<a href="${esc(url)}"${cls ? ` class="${cls}"` : ""}${ext ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>`;
}

const LN = " data-ln"; // marks a line the streaming animation reveals

// "SG" in figlet "standard" style, for neofetch.
const NEOFETCH_LOGO = [
  "   ____   ____ ",
  "  / ___| / ___|",
  "  \\___ \\| |  _ ",
  "   ___) | |_| |",
  "  |____/ \\____|",
  "",
  ` ${HOST}`,
].join("\n");

// --- Sections ------------------------------------------------------------

function renderSummary(d, s) {
  const contacts = CONTACTS.map((c) =>
    `<li class="contact"${LN}><span class="k">${esc(c.type)}</span>${a(c.url, esc(c.label))}</li>`).join("");
  return `
    <div class="whoami">
      <div class="whoami-main">
        <h1 class="name"${LN}>${esc(d.name)}</h1>
        <p class="role"${LN}><span class="accent">${esc(d.role)}</span></p>
        <p class="muted"${LN}>${esc(d.location)}</p>
        <ul class="contacts">${contacts}</ul>
      </div>
      ${SHOW_PORTRAIT ? '<pre class="portrait" aria-hidden="true" data-portrait></pre>' : ""}
    </div>
    <h2 class="std-heading">${esc(s.summary)}</h2>
    <p class="summary"${LN}>${esc(d.summary).replace("armspace", a(ARMSPACE_URL, "armspace"))}</p>`;
}

const renderEmpty = (text) => `<p class="muted"${LN}># ${esc(text)}</p>`;

function renderStory(d) {
  if (!d.story.length) return renderEmpty(d.ui.empty.story);
  return d.story.map((p) => `<p class="summary"${LN}>${esc(p)}</p>`).join("");
}

function renderNext(d) {
  if (!d.next.length) return renderEmpty(d.ui.empty.next);
  return `<ul class="bullets">${d.next.map((item) => `<li${LN}>${esc(item)}</li>`).join("")}</ul>`;
}

// Anchor of a project on the page, e.g. "project-armlytic". Names are the same in every language.
const projectId = (p) => `project-${p.name.toLowerCase()}`;

// Address of a project or a sudo command for href: with UTM tags if the project is in TRACKED_PROJECTS.
function projectHref(p) {
  if (!TRACKED_PROJECTS.includes(p.name)) return p.url;
  const url = new URL(p.url);
  for (const [key, value] of Object.entries(UTM)) url.searchParams.set(key, value);
  return url.href;
}

function renderProjects(d) {
  const items = d.projects.map((p) => `
    <article class="project" id="${projectId(p)}">
      <div class="row"${LN}>
        <h3>${a(projectHref(p), `<img class="logo-mini" src="${esc(p.logo)}" alt="" width="18" height="18" loading="lazy"><span>${esc(p.name)}<span class="slash">/</span></span><span class="ext" aria-hidden="true">↗</span>`, "dir")}</h3>
        <span class="status"><span class="dot" aria-hidden="true">● </span><span class="k">${esc(d.ui.statusLabel)}:</span> ${esc(p.status)}${p.usedBy ? `<span class="muted"> · </span><span class="k">${esc(d.ui.usedByLabel)}:</span> ${esc(p.usedBy)}` : ""}</span>
      </div>
      ${a(projectHref(p), `
        <span class="preview-bar"><i></i><i></i><i></i><span>${esc(p.url.replace(/^https?:\/\//, ""))}</span></span>
        <img src="${esc(p.logo)}" alt="" width="120" height="120" loading="lazy">
        <span class="preview-name">${esc(p.name)}</span>
        <span class="preview-open"><span class="po-prompt">&gt;</span> start<span class="po-cursor"></span></span>`, "preview").replace("<a ", `<a tabindex="-1" aria-hidden="true" title="${esc(d.ui.open)}" `)}
      <p class="links"${LN}>${a(projectHref(p), `${esc(p.url.replace(/^https?:\/\//, ""))}<span class="ext" aria-hidden="true"> ↗</span>`)}${p.links.map((l) => `<span class="muted"> · </span>${a(l.url, `${esc(l.label)}<span class="ext" aria-hidden="true"> ↗</span>`)}`).join("")}</p>
      <p${LN}>${esc(p.description)}</p>
    </article>`).join("");
  return `<p class="muted note"${LN}># ${esc(d.ui.projectsNote)}</p>${items}`;
}

// armspace as `neofetch`: ASCII logo on the left, key: value lines on the right.
function renderAbout(d) {
  const rows = d.about.map((r) =>
    `<p class="nf-row"${LN}><span class="k">${esc(r.label)}</span><span class="nf-sep">: </span>${esc(r.value)}</p>`).join("");
  const colors = ["red", "green", "yellow", "blue", "purple", "cyan", "text", "muted"]
    .map((c) => `<span style="background:var(--${c})"></span>`).join("");
  return `
    <div class="neofetch">
      <pre class="nf-logo" aria-hidden="true">${esc(NEOFETCH_LOGO)}</pre>
      <div class="nf-info">
        <p class="nf-title accent"${LN} aria-hidden="true">${esc(HOST)}</p>
        <p class="muted"${LN} aria-hidden="true">${"─".repeat(HOST.length)}</p>
        ${rows}
        <p class="nf-colors"${LN} aria-hidden="true">${colors}</p>
      </div>
    </div>`;
}

const SECTION_BODIES = {
  summary: renderSummary,
  story: renderStory,
  projects: renderProjects,
  next: renderNext,
  about: renderAbout,
};

// The whole page for one language.
function renderPage(lang) {
  const d = PAGE_DATA[lang];
  const s = d.ui.sections;
  const sections = SECTIONS.map((sec) => `
    <section id="${sec.id}" class="term-section" data-file="${esc(sec.file)}">
      <p class="cmd" aria-hidden="true"><span class="prompt">${esc(PROMPT)}</span> <span class="cmd-text" data-cmd="${esc(sec.command)}">${esc(sec.command)}</span></p>
      ${sec.id === "summary" ? "" : `<h2 class="std-heading">${esc(s[sec.id])}</h2>`}
      <div class="out">${SECTION_BODIES[sec.id](d, s)}</div>
    </section>`).join("");
  // Interactive shell: its own pane, a blinking block cursor, and clickable example commands.
  const chip = (c, cls = "") => `<button type="button" class="chip${cls}" data-cmd="${esc(c)}">${esc(c)}</button>`;
  const sudoChips = SUDO_COMMANDS.map((c) => chip(`sudo ${c.command}`, " chip-sudo")).join("");
  const chips = SHELL_EXAMPLES.map((c) => chip(c)).join("");
  const shell = `
    <div class="shell no-print" id="shell">
      <div class="shell-bar" aria-hidden="true"><span class="live-dot"></span>${esc(d.ui.shell.title)}</div>
      <div class="shell-body">
        <div class="shell-log" aria-live="polite"></div>
        <form class="shell-line" autocomplete="off">
          <label class="prompt" for="shell-input">${esc(PROMPT)}</label>
          <span class="shell-field">
            <input id="shell-input" class="shell-input" type="text" placeholder=" " spellcheck="false" autocapitalize="off" enterkeyhint="send" aria-label="${esc(d.ui.shell.hint)}">
            <span class="shell-cursor" aria-hidden="true"></span>
          </span>
        </form>
        <div class="shell-suggest">
          <p class="shell-chips"><span class="muted">${esc(d.ui.shell.openProject)}</span> ${sudoChips}</p>
          <p class="shell-chips"><span class="muted">${esc(d.ui.shell.try)}</span> ${chips}</p>
        </div>
        <p class="muted shell-hint">${esc(d.ui.shell.hint).replace(/`([^`]+)`/g, "<code>$1</code>")}</p>
      </div>
    </div>`;
  return sections + shell;
}

// Every place the file tree can point to, in page order: the sections, and the
// projects as folders inside projects/.
function treeItems() {
  return SECTIONS.flatMap((sec) => [
    { id: sec.id, file: sec.file, label: sec.file },
    ...(sec.id === "projects" ? PAGE_DATA[DEFAULT_LANG].projects.map((p) => {
      const label = `${p.name.toLowerCase()}/`;
      return { id: projectId(p), file: sec.file + label, label, parent: sec.file };
    }) : []),
  ]);
}

// File tree for the desktop sidebar.
function renderTree() {
  const base = PROMPT.replace(/\s*\$\s*$/, "").replace(/^~\//, "");
  return `<p class="tree-title">EXPLORER</p><p class="tree-root">▾ ${esc(base)}/</p><ul>${treeItems().map((item) =>
    `<li><a href="#${item.id}" data-file="${esc(item.file)}"${item.parent ? ' class="child"' : ""}>${item.parent ? "▸ " : item.file.endsWith("/") ? "▾ " : "  "}${esc(item.label)}</a></li>`).join("")}</ul>`;
}

// schema.org Person for search engines and AI tools.
function renderJsonLd(lang, pageUrl) {
  const d = PAGE_DATA[lang];
  const find = (t) => CONTACTS.find((c) => c.type === t);
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: d.name,
    jobTitle: d.role,
    description: d.summary,
    url: pageUrl,
    email: find("email")?.url,
    address: { "@type": "PostalAddress", addressLocality: d.ui.city, addressCountry: "AM" },
    sameAs: ["linkedin", "telegram"].map((t) => find(t)?.url).filter(Boolean),
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
