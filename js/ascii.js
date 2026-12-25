// ASCII art helpers: draw something on an off-screen canvas, then turn its
// pixels into characters. Works for any script (Latin, Cyrillic, Armenian)
// because the browser draws the text with the page font first.

const Ascii = (() => {
  const RAMP = " .:-=+*#%@"; // light → dark, plain ASCII (always in the page font)

  // Convert canvas pixels to text. cols × rows character cells; chars are
  // about twice as tall as wide, hence the 0.5 row factor done by the caller.
  function toText(ctx, w, h, cols, rows, mode = "shade") {
    const data = ctx.getImageData(0, 0, w, h).data;
    const cw = w / cols, ch = h / rows;
    const lines = [];
    for (let r = 0; r < rows; r++) {
      let line = "";
      for (let c = 0; c < cols; c++) {
        let sum = 0, n = 0;
        for (let y = Math.floor(r * ch); y < Math.floor((r + 1) * ch); y += 2) {
          for (let x = Math.floor(c * cw); x < Math.floor((c + 1) * cw); x += 2) {
            sum += data[(y * w + x) * 4 + 3] / 255; n++;
          }
        }
        const v = n ? sum / n : 0;
        if (mode === "solid") line += v > 0.42 ? "#" : v > 0.18 ? "*" : " ";
        else line += RAMP[Math.min(RAMP.length - 1, Math.round(v * (RAMP.length - 1)))];
      }
      lines.push(line.replace(/\s+$/, ""));
    }
    // trim empty rows at top and bottom
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    return lines.join("\n");
  }

  // Big ASCII text, one word per line, at most maxCols wide.
  function text(words, maxCols) {
    const font = '800 80px "Creator Mono", ui-monospace, monospace';
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.font = font;
    const widest = Math.max(...words.map((w) => ctx.measureText(w).width));
    const lineH = 92;
    canvas.width = Math.ceil(widest) + 8;
    canvas.height = lineH * words.length + 8;
    ctx.font = font;
    ctx.textBaseline = "top";
    ctx.fillStyle = "#000";
    words.forEach((w, i) => ctx.fillText(w, 4, 4 + i * lineH));
    const cols = Math.max(20, Math.min(maxCols, 110));
    const rows = Math.round((cols * canvas.height) / canvas.width * 0.5);
    return toText(ctx, canvas.width, canvas.height, cols, rows, "solid");
  }

  // Generic portrait: head and shoulders with soft shading (no real photo).
  function portrait(cols = 30) {
    const w = 240, h = 260;
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const shade = (x, y, r) => {
      const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
      g.addColorStop(0, "rgba(0,0,0,0.35)");
      g.addColorStop(1, "rgba(0,0,0,1)");
      return g;
    };
    // shoulders
    ctx.fillStyle = shade(120, 270, 150);
    ctx.beginPath(); ctx.ellipse(120, 262, 112, 78, 0, Math.PI, 0); ctx.fill();
    // neck
    ctx.fillStyle = "rgba(0,0,0,0.8)";
    ctx.fillRect(100, 150, 40, 40);
    // head
    ctx.fillStyle = shade(120, 100, 62);
    ctx.beginPath(); ctx.ellipse(120, 100, 52, 64, 0, 0, Math.PI * 2); ctx.fill();
    // hair
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.beginPath(); ctx.ellipse(120, 60, 56, 34, 0, Math.PI, 0); ctx.fill();
    // collar (V-neck)
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.moveTo(96, 190); ctx.lineTo(120, 232); ctx.lineTo(144, 190); ctx.closePath(); ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    const rows = Math.round((cols * h) / w * 0.5);
    return toText(ctx, w, h, cols, rows, "shade");
  }

  // Scramble effect: non-space cells show random letters of `alphabet`,
  // then settle into the final text in random order over `ms`.
  function scramble(el, finalText, alphabet, ms) {
    return new Promise((resolve) => {
      const chars = [...finalText];
      const cells = chars.map((c, i) => (c === "\n" || c === " " ? -1 : i)).filter((i) => i >= 0);
      const settleAt = new Map(cells.map((i) => [i, Math.random() * ms * 0.85]));
      const start = performance.now();
      const pick = () => alphabet[Math.floor(Math.random() * alphabet.length)];
      function frame(now) {
        const t = now - start;
        el.textContent = chars.map((c, i) => (settleAt.has(i) && t < settleAt.get(i) ? pick() : c)).join("");
        if (t < ms) requestAnimationFrame(frame);
        else { el.textContent = finalText; resolve(); }
      }
      if (ms <= 0) { el.textContent = finalText; resolve(); } else requestAnimationFrame(frame);
    });
  }

  const ALPHABETS = {
    en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
    ru: "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЭЮЯ0123456789",
    hy: "ԱԲԳԴԵԶԷԸԹԺԻԼԽԾԿՀՁՂՃՄՅՆՇՈՉՊՋՌՍՎՏՐՑՒՓՔՕՖ",
  };

  return { text, portrait, scramble, ALPHABETS };
})();
