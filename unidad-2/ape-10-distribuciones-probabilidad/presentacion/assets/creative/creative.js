// Creative layer for the APE 10 deck (screen only). Load after assets/anim/anim.js.
// Remove the <link>/<script> of assets/creative/ to disable it; the deck keeps working.
// Print (?print) and reduced motion skip everything, so the PDF shows the final static state.
"use strict";
(() => {
  if (typeof PRINT !== "undefined" && PRINT) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const INK = "#1A1A1A", RED = "#E63322", BLUE = "#1D4DB6", YELLOW = "#F5C400", PAPER = "#F2EBDD";
  const OK = "#2F9E44", NO = "#9A968C";
  const FONT = '"Space Grotesk", sans-serif';

  // Same generator as the program (LCG), so every run looks identical.
  function lcg(seed) {
    let x = seed;
    return () => { x = (1664525 * x + 1013904223) % 4294967296; return x / 4294967296; };
  }
  const wait = (ms, run) => new Promise((resolve) => setTimeout(() => resolve(run.alive), ms));
  const ease = (p) => 1 - Math.pow(1 - p, 3);

  // ---------------------------------------------------------------- count-up of the big numbers
  function countUp(el, run, delay) {
    const final = el.dataset.crFinal || (el.dataset.crFinal = el.textContent);
    const match = final.match(/[\d.,]+/);
    if (!match) return;
    run.restore.push(() => { el.textContent = final; });
    const decimals = (match[0].split(",")[1] || "").length;
    const target = parseFloat(match[0].replace(/\./g, "").replace(",", "."));
    el.textContent = final.replace(match[0], (0).toFixed(decimals).replace(".", ","));
    const t0 = performance.now() + delay, duration = 1500;
    const step = (t) => {
      if (!run.alive) return;
      const p = Math.max(0, Math.min(1, (t - t0) / duration));
      el.textContent = final.replace(match[0], (target * ease(p)).toFixed(decimals).replace(".", ","));
      if (p < 1) requestAnimationFrame(step); else el.textContent = final;
    };
    requestAnimationFrame(step);
  }

  // ---------------------------------------------------------------- formula constants and example line
  const PULSE = new Set(["uniforme", "exponencial", "gamma", "normal", "johnson"]);  // slides whose digits are real parameters
  function markFormula(slide) {
    if (PULSE.has(slide.id)) slide.querySelectorAll(".tex .mord").forEach((el, i) => {
      if (/^\d+$/.test(el.textContent.trim())) { el.classList.add("cr-pulse"); el.style.setProperty("--cr-d", (0.9 + i * 0.08) + "s"); }
    });
    slide.querySelectorAll(".lead").forEach((lead) => {
      if (lead.dataset.crSplit || !lead.textContent.startsWith("Ejemplo:") || !lead.textContent.includes("→")) return;
      const [input, output] = lead.textContent.split("→");
      lead.dataset.crSplit = "1";
      lead.textContent = "";
      const a = document.createElement("span"); a.className = "cr-in"; a.textContent = input;
      const b = document.createElement("span"); b.className = "cr-out"; b.textContent = "→" + output;
      lead.append(a, b);
    });
  }

  // ---------------------------------------------------------------- canvas over the figure
  function overlay(slide, run) {
    const fit = slide.querySelector(".sheet-frame .fit");
    if (!fit) return null;
    const canvas = document.createElement("canvas");
    canvas.className = "cr-canvas";
    const w = fit.clientWidth, h = fit.clientHeight;
    canvas.width = w * 2; canvas.height = h * 2;
    fit.appendChild(canvas);
    run.restore.push(() => canvas.remove());
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    return { canvas, ctx, w, h };
  }

  async function fadeOut(layer, run) {
    if (!(await wait(10, run))) return;
    layer.canvas.classList.add("cr-gone");
    await wait(750, run);
    layer.canvas.remove();
  }

  // Accept/reject rain: x from the proposal, height uniform under the "techo", accepted if under the curve.
  const RAIN = {
    triangular: { x0: 1, x1: 8, f: (x) => (x <= 3 ? (x - 1) / 2 : (8 - x) / 5), env: () => 1,
      draw: (r) => r * 7 + 1 },
    beta: { x0: 0, x1: 1, f: (x) => (x * Math.pow(1 - x, 4)) / 0.08192, env: () => 1,
      draw: (r) => r },
    gamma: { x0: 0, x1: 14, f: (y) => (y > 0 ? Math.pow(y, 1.5) * Math.exp(-y) / 1.32934 : 0), env: (y) => 1.6587 * Math.exp(-y / 2.5) / 2.5,
      draw: (r) => -2.5 * Math.log(1 - r) },
    normal: { x0: -4.5, x1: 4.5, f: (x) => Math.sqrt(2 / Math.PI) * Math.exp(-x * x / 2) / 2, env: (x) => 1.3155 * Math.exp(-Math.abs(x)) / 2,
      draw: (r, rnd) => (rnd() < 0.5 ? -1 : 1) * -Math.log(1 - r) },
  };

  async function rain(slide, run, spec) {
    const layer = overlay(slide, run);
    if (!layer) return;
    const { ctx, w, h } = layer;
    const pad = 28, base = h - 34, top = 70;
    let peak = 0;
    for (let i = 0; i <= 300; i++) { const x = spec.x0 + (spec.x1 - spec.x0) * i / 300; peak = Math.max(peak, spec.env(x), spec.f(x)); }
    const X = (x) => pad + (x - spec.x0) / (spec.x1 - spec.x0) * (w - 2 * pad);
    const Y = (v) => base - v / peak * (base - top);
    const finalText = (slide.querySelector(".stat-rows li:nth-child(2) .big") || {}).dataset?.crFinal
      || (slide.querySelector(".stat-rows li:nth-child(2) .big") || {}).textContent || "";
    const rnd = lcg(12345), dots = [];
    let tried = 0, kept = 0;
    const curve = (fn, stroke, fill, dash) => {
      ctx.beginPath();
      for (let i = 0; i <= 300; i++) { const x = spec.x0 + (spec.x1 - spec.x0) * i / 300; const px = X(x), py = Y(fn(x)); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      if (fill) { ctx.lineTo(X(spec.x1), base); ctx.lineTo(X(spec.x0), base); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
      ctx.setLineDash(dash || []); ctx.lineWidth = 3; ctx.strokeStyle = stroke; ctx.stroke(); ctx.setLineDash([]);
    };
    const frame = (label) => {
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
      curve(spec.f, INK, "rgba(47, 158, 68, .10)");
      curve(spec.env, BLUE, null, [10, 8]);
      ctx.fillStyle = INK; ctx.fillRect(pad, base, w - 2 * pad, 3);
      for (const d of dots) {
        const age = Math.min(1, (performance.now() - d.t) / 260);
        ctx.globalAlpha = age; ctx.fillStyle = d.ok ? OK : NO;
        ctx.beginPath(); ctx.arc(d.x, d.y - (1 - age) * 26, 4.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.font = `700 26px ${FONT}`; ctx.fillStyle = INK; ctx.textBaseline = "top";
      ctx.fillText(label, pad, 18);
      ctx.font = `500 20px ${FONT}`; ctx.fillStyle = BLUE; ctx.textAlign = "right";
      ctx.fillText("- - techo", w - pad, 22); ctx.textAlign = "left";
    };
    if (!(await wait(500, run))) return;
    const total = 640, perFrame = 4;
    await new Promise((resolve) => {
      const tick = () => {
        if (!run.alive) return resolve();
        for (let k = 0; k < perFrame && tried < total; k++) {
          const x = spec.draw(rnd(), rnd), v = rnd() * spec.env(x), ok = v <= spec.f(x);
          tried++; if (ok) kept++;
          if (x >= spec.x0 && x <= spec.x1) dots.push({ x: X(x), y: Y(v), ok, t: performance.now() });
        }
        frame(`aceptados: ${(100 * kept / tried).toFixed(1).replace(".", ",")} %  (${kept} de ${tried})`);
        if (tried < total) requestAnimationFrame(tick); else resolve();
      };
      requestAnimationFrame(tick);
    });
    if (!run.alive) return;
    frame(`con 10 000 valores: ${finalText} aceptados`);
    if (!(await wait(1400, run))) return;
    await fadeOut(layer, run);
  }

  // Poisson: cumulative probabilities stack until they pass U = 0,3; k = 3 lights up.
  async function poissonStack(slide, run) {
    const layer = overlay(slide, run);
    if (!layer) return;
    const { ctx, w, h } = layer;
    const probs = [0.0183, 0.0733, 0.1465, 0.1954], U = 0.3;
    const colX = w * 0.30, colW = w * 0.18, base = h - 40, top = 60, scale = (base - top) / 0.5;
    const draw = (shown, grow, hit) => {
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
      let acc = 0;
      for (let k = 0; k < shown; k++) {
        const part = k === shown - 1 ? grow : 1, hgt = probs[k] * scale * part;
        ctx.fillStyle = [RED, BLUE, YELLOW, RED][k];
        if (hit && k === 3) ctx.fillStyle = OK;
        ctx.fillRect(colX, base - acc * scale - hgt, colW, hgt);
        ctx.fillStyle = INK; ctx.font = `600 22px ${FONT}`; ctx.textBaseline = "middle";
        if (part === 1) ctx.fillText(`+ P(${k})  → ${(acc + probs[k]).toFixed(3).replace(".", ",")}`, colX + colW + 18, base - (acc + probs[k]) * scale);
        acc += probs[k] * part;
      }
      ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.setLineDash([12, 8]);
      ctx.beginPath(); ctx.moveTo(colX - 60, base - U * scale); ctx.lineTo(w - 30, base - U * scale); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = RED; ctx.font = `700 24px ${FONT}`; ctx.fillText("U = 0,3", 24, base - U * scale);
      ctx.fillStyle = INK; ctx.fillRect(colX - 30, base, colW + 60, 3);
      if (hit) { ctx.fillStyle = OK; ctx.font = `700 44px ${FONT}`; ctx.fillText("k = 3", 24, top + 10); }
    };
    draw(0, 0, false);
    if (!(await wait(500, run))) return;
    for (let k = 1; k <= probs.length; k++) {
      const t0 = performance.now();
      await new Promise((resolve) => {
        const tick = (t) => {
          if (!run.alive) return resolve();
          const p = Math.min(1, (t - t0) / 450);
          draw(k, ease(p), false);
          p < 1 ? requestAnimationFrame(tick) : resolve();
        };
        requestAnimationFrame(tick);
      });
      if (!(await wait(180, run))) return;
    }
    draw(4, 1, true);
    if (!(await wait(1500, run))) return;
    await fadeOut(layer, run);
  }

  // Slide 2: the seed appears, a few U values tick, U = 0,5 lands and the value 4 pops.
  async function generator(slide, run) {
    const lbls = slide.querySelectorAll(".pipeline-flow .lbl");
    if (lbls.length < 3) return;
    const [, u, value] = lbls;
    const finalU = u.textContent;
    run.restore.push(() => { u.textContent = finalU; value.style.opacity = ""; value.classList.remove("cr-pop"); });
    value.style.opacity = "0"; value.classList.remove("cr-pop");
    const rnd = lcg(12345);
    if (!(await wait(900, run))) return;
    for (let i = 0; i < 12; i++) {
      u.textContent = rnd().toFixed(4).replace(".", ",");
      if (!(await wait(85, run))) return;
    }
    u.textContent = finalU;
    u.classList.remove("cr-pop"); void u.offsetWidth; u.classList.add("cr-pop");
    if (!(await wait(450, run))) return;
    value.style.opacity = ""; value.classList.add("cr-pop");
  }

  // Demo: the command is typed with a blinking cursor.
  async function typeCommand(slide, run) {
    const code = slide.querySelector(".demo-cmd pre code");
    if (!code) return;
    const prompt = code.querySelector("b");
    const text = code.dataset.crFinal || (code.dataset.crFinal = code.textContent.replace(prompt ? prompt.textContent : "", ""));
    const html = code.dataset.crHtml || (code.dataset.crHtml = code.innerHTML);
    run.restore.push(() => { code.innerHTML = html; });
    const typed = document.createTextNode(""), cursor = document.createElement("span");
    cursor.className = "cr-cursor";
    code.innerHTML = ""; if (prompt) code.append(prompt.cloneNode(true)); code.append(typed, cursor);
    if (!(await wait(700, run))) return;
    for (let i = 1; i <= text.length; i++) { typed.data = text.slice(0, i); if (!(await wait(55, run))) return; }
  }

  // ---------------------------------------------------------------- per-slide runs, replayed on every visit
  const runs = new Map();
  function start(slide) {
    stop(slide);
    const run = { alive: true, restore: [] };
    runs.set(slide, run);
    slide.querySelectorAll(".stat-rows .big").forEach((el, i) => countUp(el, run, 600 + i * 250));
    markFormula(slide);
    const id = slide.id;
    if (id === "generador") generator(slide, run);
    else if (RAIN[id]) rain(slide, run, RAIN[id]);
    else if (id === "poisson") poissonStack(slide, run);
    else if (id === "demo") typeCommand(slide, run);
  }
  function stop(slide) {
    const run = runs.get(slide);
    if (!run) return;
    run.alive = false;
    run.restore.forEach((fn) => fn());
    runs.delete(slide);
  }

  const observer = new MutationObserver((records) => {
    for (const r of records) {
      const slide = r.target, on = slide.classList.contains("active"), was = (r.oldValue || "").split(/\s+/).includes("active");
      if (on && !was) start(slide);
      else if (!on && was) stop(slide);
    }
  });
  slides.forEach((slide) => observer.observe(slide, { attributes: true, attributeFilter: ["class"], attributeOldValue: true }));
  const first = slides.find((s) => s.classList.contains("active"));
  if (first) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => start(first));
})();
