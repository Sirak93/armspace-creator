// Terminal "streaming" effect: when a section scrolls into view, its command
// types itself after the prompt, then its output lines appear one by one.
//
// - All text is already in the page; this only hides and reveals it.
// - Each section plays once, one at a time, in page order of appearance.
// - Full speed on the first visit; repeat visits play faster (TYPING.repeatSpeedup).
// - A click or any key finishes everything instantly.
// - Off for prefers-reduced-motion and for printing.
// - A language switch mid-typing shows the new language at once.

const Terminal = (() => {
  const SEEN_KEY = "creator-seen";
  let enabled = false;
  let speed = 1;             // delay divider: 1 on the first visit, faster on repeat visits
  let skipped = false;
  let generation = 0;        // bumped on every re-render to cancel running typing
  let playing = null;        // id of the section being typed
  const played = new Set();  // ids of sections already shown
  let queue = Promise.resolve();
  let observer = null;
  let onModeChange = () => {};

  const sleep = (ms) => (skipped ? Promise.resolve() : new Promise((r) => setTimeout(r, ms / speed)));

  function init(opts = {}) {
    onModeChange = opts.onModeChange || onModeChange;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    enabled = !reduced;
    if (localStorage.getItem(SEEN_KEY)) speed = TYPING.repeatSpeedup || 1;
    if (!enabled) document.documentElement.classList.remove("anim");
  }

  // Called after the intro: from now on sections type themselves when visible.
  let started = false;
  function start() {
    started = true;
    if (!enabled || skipped) return;
    // Any click or key finishes the animation (links and buttons still work).
    window.addEventListener("click", finishAll, { capture: true });
    window.addEventListener("keydown", finishAll, { capture: true });
    observe();
  }

  function markDone(section) {
    section.classList.add("done", "out-started");
    section.classList.remove("typing");
    const cmd = section.querySelector(".cmd-text");
    if (cmd) cmd.textContent = cmd.dataset.cmd;
  }

  async function play(section, gen) {
    if (played.has(section.id) || gen !== generation) return;
    played.add(section.id);
    playing = section.id;
    localStorage.setItem(SEEN_KEY, "1");
    onModeChange("INSERT");

    const cmd = section.querySelector(".cmd-text");
    const text = cmd.dataset.cmd;
    section.classList.add("typing");
    cmd.textContent = "";
    for (const ch of text) {
      if (gen !== generation || skipped) break;
      cmd.textContent += ch;
      await sleep(TYPING.charDelay);
    }
    cmd.textContent = text;
    section.classList.remove("typing");
    await sleep(TYPING.pauseAfterCommand);
    section.classList.add("out-started");

    for (const line of section.querySelectorAll("[data-ln]")) {
      if (gen !== generation) break;
      line.classList.add("shown");
      await sleep(TYPING.lineDelay);
    }
    if (gen === generation) markDone(section);
    playing = null;
    onModeChange("NORMAL");
  }

  function observe() {
    observer?.disconnect();
    if (!enabled || skipped || !started) return;
    const gen = generation;
    observer = new IntersectionObserver((entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((e) => {
          observer.unobserve(e.target);
          queue = queue.then(() => play(e.target, gen));
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".term-section").forEach((s) => {
      if (played.has(s.id)) markDone(s);
      else observer.observe(s);
    });
  }

  // Called by app.js right before the page content is replaced.
  function beforeRender() {
    generation += 1;
    if (playing) played.add(playing); // half-typed section shows fully in the new language
    playing = null;
    queue = Promise.resolve();
    onModeChange("NORMAL");
  }

  function afterRender() {
    if (!enabled || skipped) {
      document.querySelectorAll(".term-section").forEach(markDone);
      return;
    }
    document.querySelectorAll(".term-section").forEach((s) => { if (played.has(s.id)) markDone(s); });
    observe();
  }

  function finishAll() {
    if (!enabled || skipped) return;
    skipped = true;
    generation += 1;
    observer?.disconnect();
    document.querySelectorAll(".term-section").forEach((s) => { played.add(s.id); markDone(s); });
    document.documentElement.classList.remove("anim");
    window.removeEventListener("click", finishAll, { capture: true });
    window.removeEventListener("keydown", finishAll, { capture: true });
    onModeChange("NORMAL");
  }

  return { init, start, beforeRender, afterRender, finishAll };
})();
