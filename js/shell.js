// Interactive terminal at the end of the page: help, navigation, lang, theme,
// clear, and `sudo <command>`, which opens a project. Output in the page language.
// Depends on app.js for: currentLang, setLang, setTheme, scrollToSection.

const Shell = (() => {
  const history = [];
  let historyPos = 0;
  let log = []; // HTML lines kept across language re-renders

  const t = () => PAGE_DATA[currentLang].ui.shell;
  const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  const code = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

  function print(html, cls = "") {
    log.push(`<div class="shell-out ${cls}">${html}</div>`);
    paint();
    // Only after a command: keep the prompt in view (never on page load).
    document.getElementById("shell-input")?.scrollIntoView({ block: "nearest" });
  }
  function paint() {
    const el = document.querySelector(".shell-log");
    if (el) el.innerHTML = log.join("");
  }

  const COMMANDS = {
    help() {
      const c = t().commands;
      print(`<p>${esc(t().helpHeader)}</p>` + Object.entries(c)
        .map(([k, v]) => `<p><span class="accent">${esc(k.padEnd(11, " "))}</span><span class="muted">${esc(v)}</span></p>`).join(""));
    },
    whoami: () => jump("summary"),
    story: () => jump("story"),
    projects: () => jump("projects"),
    next: () => jump("next"),
    neofetch: () => jump("about"),
    contact() {
      print(`<p>${esc(t().contactTitle)}</p>` + CONTACTS
        .map((c) => `<p><span class="k">${esc(c.type.padEnd(9, " "))}</span><a href="${esc(c.url)}"${/^https?:/.test(c.url) ? ' target="_blank" rel="noopener"' : ""}>${esc(c.label)}</a></p>`).join(""));
    },
    lang(args) {
      if (!LANGS.includes(args[0])) return print(esc(t().langUsage), "muted");
      setLang(args[0]);
      print(esc(fill(t().langDone, { lang: args[0] })));
    },
    theme(args) {
      if (!THEMES.includes(args[0])) return print(esc(t().themeUsage), "muted");
      setTheme(args[0]);
      print(esc(fill(t().themeDone, { theme: args[0] })));
    },
    clear() { log = []; paint(); },
    ls: () => print(SECTIONS.map((s) => `<span class="${s.file.endsWith("/") ? "dir" : ""}">${esc(s.file)}</span>`).join("  ")),
    cat(args) {
      const sec = SECTIONS.find((s) => s.file === args[0] || s.file === args[0] + "/");
      if (sec) return jump(sec.id);
      print(esc(fill(t().notFound, { cmd: `cat ${args.join(" ")}` })), "muted");
    },
    echo: (args) => print(esc(args.join(" "))),
    date: () => print(esc(new Date().toString())),
    pwd: () => print(esc(PROMPT.replace(/\s*\$\s*$/, ""))),
    rm(args) {
      if (args.includes("-rf")) return print(esc(t().rmrf), "warn");
      print(esc(fill(t().notFound, { cmd: "rm" })), "muted");
    },
    exit: () => print(code(t().exit)),
    async sudo(args) {
      const target = SUDO_COMMANDS.find((c) => c.command === args.join(" ").toLowerCase());
      if (!target) {
        print(esc(t().sudoDenied), "warn");
        return print(`${esc(t().try)} ${SUDO_COMMANDS.map((c) => `<code>sudo ${esc(c.command)}</code>`).join(", ")}`, "muted");
      }
      print(`${esc(t().sudoPassword)} <span class="pw"></span>`);
      const pw = document.querySelectorAll(".shell-log .pw");
      const stars = pw[pw.length - 1];
      for (let i = 0; i < 8; i++) {
        await new Promise((r) => setTimeout(r, 90));
        stars.textContent += "*";
        log[log.length - 1] = stars.closest(".shell-out").outerHTML;
      }
      print(`<span class="accent">[ok]</span> ${esc(fill(t().sudoGranted, { name: target.name }))}`);
      Confetti.burst();
      await new Promise((r) => setTimeout(r, 1300));
      const url = projectHref(target);
      const tab = window.open(url, "_blank");
      if (tab) tab.opener = null;
      else location.href = url; // the browser blocked a new tab opened after a delay
    },
  };

  function jump(id) {
    const sec = SECTIONS.find((s) => s.id === id);
    print(`<span class="muted">→ ${esc(sec.file)}</span>`);
    scrollToSection(id);
  }

  function run(input) {
    const raw = input.trim();
    if (!raw) return;
    history.push(raw);
    historyPos = history.length;
    print(`<span class="prompt">${esc(PROMPT)}</span> ${esc(raw)}`, "echo");
    const [cmd, ...args] = raw.split(/\s+/);
    const fn = COMMANDS[cmd.toLowerCase()];
    if (fn) return fn(args);
    print(code(fill(t().notFound, { cmd })), "muted");
  }

  function complete(value) {
    const names = Object.keys(COMMANDS);
    const matches = names.filter((n) => n.startsWith(value));
    return matches.length === 1 ? matches[0] + " " : value;
  }

  // Called after every render (the shell's DOM is rebuilt on language change).
  let typing = false;
  function mount() {
    const form = document.querySelector(".shell-line");
    const input = document.getElementById("shell-input");
    if (!form || !input) return;
    paint();
    form.addEventListener("submit", (e) => { e.preventDefault(); const v = input.value; input.value = ""; run(v); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && history.length) { historyPos = Math.max(0, historyPos - 1); input.value = history[historyPos]; e.preventDefault(); }
      else if (e.key === "ArrowDown") { historyPos = Math.min(history.length, historyPos + 1); input.value = history[historyPos] || ""; e.preventDefault(); }
      else if (e.key === "Tab" && input.value) { input.value = complete(input.value); e.preventDefault(); }
    });
    // Click anywhere in the pane (not on a link/button) to start typing.
    document.querySelector(".shell-body").addEventListener("click", (e) => {
      if (!e.target.closest("a, button, input") && !getSelection().toString()) input.focus();
    });
    // Example chips: type the command out like a person, then run it.
    document.querySelector(".shell-suggest").addEventListener("click", async (e) => {
      const chip = e.target.closest("[data-cmd]");
      if (!chip || typing) return;
      typing = true;
      const cmd = chip.dataset.cmd;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      input.value = "";
      for (const ch of cmd) {
        input.value += ch;
        if (!reduced) await new Promise((r) => setTimeout(r, 45));
      }
      await new Promise((r) => setTimeout(r, reduced ? 0 : 180));
      input.value = "";
      await run(cmd);
      typing = false;
      // Keep the keyboard closed on touch screens.
      if (window.matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
    });
    input.addEventListener("focus", () => setMode("INSERT"));
    input.addEventListener("blur", () => setMode("NORMAL"));
  }

  return { mount, run };
})();

// Small confetti burst on a full-screen canvas (skipped for reduced motion).
const Confetti = (() => {
  function burst() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.className = "confetti";
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    document.body.append(canvas);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    const styles = getComputedStyle(document.documentElement);
    const colors = ["--green", "--blue", "--yellow", "--purple", "--red", "--cyan"].map((v) => styles.getPropertyValue(v).trim());
    const parts = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2, y: innerHeight * 0.75,
      vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 15 - 6,
      s: Math.random() * 6 + 4, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      c: colors[Math.floor(Math.random() * colors.length)],
    }));
    const start = performance.now();
    (function frame(now) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of parts) {
        p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      }
      if (now - start < 2200) requestAnimationFrame(frame); else canvas.remove();
    })(start);
  }
  return { burst };
})();
