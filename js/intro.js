// Boot intro: `[ OK ]` boot lines, then the name in big ASCII art that
// scrambles into place. First visit: full (≤ 2 s). Repeat visits: name only
// (~0.5 s). Any key or click skips. Off for reduced motion and print.

const Intro = (() => {
  const SEEN_KEY = "creator-seen";

  function run(lang) {
    const root = document.documentElement;
    const done = () => root.classList.remove("intro-pending");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { done(); return Promise.resolve(); }

    const repeat = !!localStorage.getItem(SEEN_KEY);
    const d = PAGE_DATA[lang];
    const overlay = document.createElement("div");
    overlay.className = "intro";
    overlay.setAttribute("aria-hidden", "true");
    const boot = document.createElement("pre");
    boot.className = "intro-boot";
    const name = document.createElement("pre");
    name.className = "intro-name";
    overlay.append(boot, name);
    document.body.append(overlay);
    done(); // the page is behind the overlay now

    let skipped = false;
    const sleep = (ms) => (skipped ? Promise.resolve() : new Promise((r) => setTimeout(r, ms)));
    const skip = () => { skipped = true; };
    window.addEventListener("keydown", skip, { once: true });
    overlay.addEventListener("click", skip, { once: true });

    async function play() {
      await document.fonts.load('800 80px "Creator Mono"', d.name).catch(() => {});
      const charW = 8.4; // ~px per character at the intro font size
      const maxCols = Math.floor((window.innerWidth - 32) / charW);
      const art = Ascii.text(d.name.split(" "), maxCols);

      if (!repeat) {
        for (const line of d.ui.boot) {
          if (skipped) break;
          boot.append(Object.assign(document.createElement("span"), { innerHTML: '[ <b>OK</b> ] ' }), line + "\n");
          await sleep(INTRO.lineDelay);
        }
      }
      if (!skipped) {
        await Ascii.scramble(name, art, Ascii.ALPHABETS[lang] || Ascii.ALPHABETS.en, repeat ? INTRO.repeatScrambleMs : INTRO.scrambleMs);
        await sleep(repeat ? INTRO.repeatHoldMs : INTRO.holdMs);
      }
      overlay.classList.add("out");
      await new Promise((r) => setTimeout(r, INTRO.fadeMs));
      overlay.remove();
      window.removeEventListener("keydown", skip);
    }
    return play();
  }

  return { run };
})();
