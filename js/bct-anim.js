/* =====================================================================
   bct-anim.js — the walkthroughs and the two-line calculator on
   break-curl-turn.html (SMB Capital: match the stop to the trade type).

     [data-bct-anim="model"|"desk"]  [data-bct-calc]

   Player and drawing helpers copied from br-anim.js. The $50 model uses
   the video's prices with made-up bars between them; the desk trades are
   real bars (CRWV and BA 1-minute, NVDA 5-minute).
   ===================================================================== */

(function () {
  "use strict";

  var REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var C = { up: "#30d158", dn: "#ff453a", blue: "#2997ff", cyan: "#64d2ff", gold: "#f4b942", orange: "#ff9f0a", purple: "#bf5af2", grey: "#8e8e93",
            ink: "#f5f5f7", dim: "#d1d1d6", faint: "#6e6e73", bg: "#1d1d1f", box: "#2c2c2e" };
  var NARROW_BELOW = 640;
  var FS = 1;

  /* ---------- shared drawing helpers ---------- */
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function fade(T, at, dur) { return clamp01((T - at) / (dur || 0.4)); }
  function ease(v) { v = clamp01(v); return v * v * (3 - 2 * v); }
  function lerp(a, b, m) { return a + (b - a) * m; }
  function win(T, a, b) { return fade(T, a, 0.4) * (b != null ? 1 - fade(T, b, 0.3) : 1); }
  function txt(x, y, s, col, size, anchor, weight, op) {
    if (op != null && op <= 0) return "";
    return '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" fill="' + col + '" font-size="' + ((size || 13) * FS).toFixed(1) + '" text-anchor="' + (anchor || "start") + '"' +
      (weight ? ' font-weight="' + weight + '"' : "") + (op != null ? ' opacity="' + op.toFixed(3) + '"' : "") + ">" + s + "</text>";
  }
  function line(x1, y1, x2, y2, col, w, dash, op) {
    if (op != null && op <= 0) return "";
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="' + (w || 1) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : "") + (op != null ? ' opacity="' + op.toFixed(3) + '"' : "") + "/>";
  }
  function rect(x, y, w, h, col, rx, op) {
    if (w <= 0 || h <= 0 || (op != null && op <= 0)) return "";
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + (rx || 0) + '" fill="' + col + '"' +
      (op != null ? ' opacity="' + op.toFixed(3) + '"' : "") + "/>";
  }
  function callout(x, y, lines, col, op) {
    if (op <= 0) return "";
    var w = 18 + Math.max.apply(null, lines.map(function (s) { return s.replace(/&[a-z]+;/g, "x").length; })) * 7.3 * FS, h = 10 + lines.length * 18 * FS;
    var s = '<g opacity="' + op.toFixed(3) + '"><rect x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + h.toFixed(0) + '" rx="8" fill="' + C.box + '" stroke="' + col + '" stroke-width="1"/>';
    lines.forEach(function (ln, k) { s += txt(x + 10, y + 21 * FS + k * 18 * FS, ln, k === 0 ? col : C.dim, 13, "start", k === 0 ? 600 : null); });
    return s + "</g>";
  }
  function pill(x, y, s, col, op, anchor) {
    if (op <= 0) return "";
    var w = s.length * 7.2 * FS + 18, h = 22 * FS, xa = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x;
    return '<g opacity="' + op.toFixed(3) + '"><rect x="' + xa.toFixed(1) + '" y="' + (y - h + 6).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + (h / 2).toFixed(1) + '" fill="' + col + '"/>' +
      txt(xa + w / 2, y - 1, s, "#000", 12, "middle", 700) + "</g>";
  }
  function tag(x, y, s, col, op, anchor) {
    if (op <= 0) return "";
    var w = s.replace(/&[a-z]+;/g, "x").length * 6.9 * FS + 14, h = 19 * FS, xa = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x;
    return '<g opacity="' + op.toFixed(3) + '"><rect x="' + xa.toFixed(1) + '" y="' + (y - h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="6" fill="' + C.bg + '" fill-opacity="0.92" stroke="' + col + '" stroke-opacity="0.5"/>' +
      txt(xa + w / 2, y + 4 * FS, s, col, 12, "middle", 700) + "</g>";
  }
  function dot(x, y, r, col, op, stroke) {
    if (op != null && op <= 0) return "";
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + (stroke ? "none" : col) + '"' + (stroke ? ' stroke="' + col + '" stroke-width="2.4"' : "") + (op != null ? ' opacity="' + op.toFixed(3) + '"' : "") + "/>";
  }
  function poly(pts, col, w, dash, op) {
    if (pts.length < 2 || (op != null && op <= 0)) return "";
    return '<polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 2.4) + '" stroke-linejoin="round"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : "") + (op != null ? ' opacity="' + op.toFixed(3) + '"' : "") + "/>";
  }
  function arrow(x1, y1, x2, y2, col, op, dash) {
    if (op <= 0) return "";
    var a = Math.atan2(y2 - y1, x2 - x1), h = 10;
    return line(x1, y1, x2, y2, col, 2.2, dash, op) +
      '<path d="M' + x2.toFixed(1) + "," + y2.toFixed(1) + " L" + (x2 - h * Math.cos(a - 0.45)).toFixed(1) + "," + (y2 - h * Math.sin(a - 0.45)).toFixed(1) +
      " L" + (x2 - h * Math.cos(a + 0.45)).toFixed(1) + "," + (y2 - h * Math.sin(a + 0.45)).toFixed(1) + 'Z" fill="' + col + '" opacity="' + op.toFixed(3) + '"/>';
  }
  function candle(x, yf, b, prog, wBody, op) {
    if (prog <= 0) return "";
    var o = b[0], h = b[1], l = b[2], c = b[3];
    var pth = c >= o ? [o, l, h, c] : [o, h, l, c], sg = clamp01(prog) * 3, idx = Math.min(2, Math.floor(sg)), f = sg - idx;
    var cur = prog >= 1 ? c : pth[idx] + (pth[idx + 1] - pth[idx]) * f;
    var hi = o, lo = o;
    for (var k = 0; k <= idx; k++) { hi = Math.max(hi, pth[k]); lo = Math.min(lo, pth[k]); }
    hi = Math.max(hi, cur); lo = Math.min(lo, cur);
    var col = cur >= o ? C.up : C.dn, top = yf(Math.max(o, cur)), bh = Math.max(1.5, Math.abs(yf(o) - yf(cur)));
    return '<g opacity="' + (op == null ? 1 : op) + '"><line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + yf(hi).toFixed(1) + '" y2="' + yf(lo).toFixed(1) + '" stroke="' + col + '" stroke-width="1.3"/>' +
      '<rect x="' + (x - wBody / 2).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + wBody.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="1.5" fill="' + col + '"/></g>';
  }
  function rng(seed) {
    return function () {
      seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function track(pts, T) {
    if (T <= pts[0][0]) return pts[0][1];
    for (var i = 1; i < pts.length; i++) if (T <= pts[i][0]) { var a = pts[i - 1], b = pts[i]; return lerp(a[1], b[1], (T - a[0]) / (b[0] - a[0] || 1)); }
    return pts[pts.length - 1][1];
  }
  function fmt(v, d) { return (+v).toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function usd(v, d) { return (v < 0 ? "−$" : "$") + fmt(Math.abs(v), d || 0); }
  function sgn(v, d) { return (v < 0 ? "−$" : "+$") + fmt(Math.abs(v), d || 0); }
  function kUSD(v) { return v === 0 ? "$0" : "$" + fmt(v / 1000, 0) + "k"; }
  function sizeStd(n) { return n ? { W: 440, H: 760 } : { W: 1180, H: 540 }; }
  function stamp(L, s) { return txt(L.W - 14, L.H - 10, s || "Illustrative · made-up numbers", C.faint, 11, "end"); }
  function hgrid(x0, x1, Y, lo, hi, step, fmtFn, op) {
    var s = "";
    for (var v = Math.ceil(lo / step - 1e-9) * step || 0; v <= hi + 1e-9; v += step) {
      var y = Y(v);
      s += line(x0, y, x1, y, "#2c2c2e", 1, null, op);
      s += txt(x1 + 6, y + 4, fmtFn(v), C.faint, 11, "start", null, op);
    }
    return s;
  }
  function nb(n, lines, col, op) { return n ? callout(14, 18, lines, col, op) : callout(822, 50, lines, col, op); }
  /* a chart area: index x (0..N-1), value y */
  function ctx(L, N, lo, hi, gg) {
    var n = L.narrow;
    var g = gg || (n ? { x0: 14, x1: L.W - 62, y0: 226, y1: L.H - 56 } : { x0: 46, x1: 750, y0: 60, y1: L.H - 56 });
    return {
      n: n, g: g, L: L, lo: lo, hi: hi, N: N,
      X: function (i) { return g.x0 + (i + 0.5) * (g.x1 - g.x0) / N; },
      Y: function (v) { return g.y1 - (v - lo) / (hi - lo) * (g.y1 - g.y0); },
      bw: (g.x1 - g.x0) / N * 0.6
    };
  }
  function lvl(c, v, col, label, op, dash, left, w) {
    if (op <= 0) return "";
    var y = c.Y(v);
    return line(c.g.x0, y, c.g.x1, y, col, w || 1.6, dash, op) +
      (label ? (left ? tag(c.g.x0 + 4, y - 13, label, col, op, "start") : tag(c.g.x1 - 2, y - 13, label, col, op, "end")) : "");
  }
  function title(c, s, short) { return txt(c.g.x0, c.g.y0 - 18, c.n ? (short || s) : s, C.faint, 12, "start", 600); }
  function notes(c, T, list) { var s = ""; list.forEach(function (q) { s += nb(c.n, q[0], q[1], win(T, q[2], q[3])); }); return s; }
  /* a line through values[0..], drawn up to a fractional count */
  function series(vals, X, Y, upto) {
    var out = [], full = Math.floor(upto);
    for (var i = 0; i < vals.length && i <= full; i++) out.push([X(i), Y(vals[i])]);
    if (upto > full && full + 1 < vals.length) { var f = upto - full; out.push([lerp(X(full), X(full + 1), f), Y(lerp(vals[full], vals[full + 1], f))]); }
    return out;
  }

  /* ---------- the player: captions, chips, play / replay, autoplay on view, responsive layout ---------- */
  function player(root, spec) {
    var svg = root.querySelector("svg");
    var cap = { n: root.querySelector(".anim-n"), t: root.querySelector(".anim-title"), b: root.querySelector(".anim-text") };
    var btnPlay = root.querySelector(".anim-play"), btnReplay = root.querySelector(".anim-replay"), chips = root.querySelector(".anim-chips");
    var box = root.querySelector(".anim-scroll") || svg.parentNode;
    var ST = spec.stages, END = spec.end, T = END, playing = false, lastNow = 0, raf = 0, shown = -1, L = null;
    function layout() {
      var narrow = box.clientWidth > 0 && box.clientWidth < NARROW_BELOW;
      if (L && L.narrow === narrow) return false;
      L = spec.size(narrow); L.narrow = narrow;
      svg.setAttribute("viewBox", "0 0 " + L.W + " " + L.H);
      root.classList.toggle("is-narrow", narrow);
      return true;
    }
    function stageAt(t) { var k = 0; ST.forEach(function (s, i) { if (t >= s.at) k = i; }); return k; }
    function caption() {
      var k = stageAt(T);
      if (k === shown) return;
      shown = k;
      cap.n.textContent = (k + 1) + " / " + ST.length;
      cap.t.textContent = ST[k].title;
      cap.b.textContent = ST[k].text;
      chips.querySelectorAll("button").forEach(function (b, i) { b.setAttribute("aria-current", i === k ? "step" : "false"); });
    }
    function draw() { FS = L.narrow ? 1.18 : 1; svg.innerHTML = '<rect width="' + L.W + '" height="' + L.H + '" fill="' + C.bg + '"/>' + spec.frame(T, L); caption(); }
    var seen = TMView(svg, function () { if (!playing) return; lastNow = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); });
    function tick(now) {
      if (!playing || !seen()) return;
      T += Math.min(0.1, (now - lastNow) / 1000); lastNow = now;
      if (T >= END) { T = END; setPlaying(false); }
      draw();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function setPlaying(on) {
      playing = on;
      btnPlay.textContent = on ? "Pause" : (T >= END ? "Play" : "Resume");
      btnPlay.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) { lastNow = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
    }
    chips.innerHTML = ST.map(function (s, i) { return '<button type="button" data-i="' + i + '">' + (i + 1) + ". " + s.title + "</button>"; }).join("");
    btnPlay.addEventListener("click", function () { if (playing) { setPlaying(false); return; } if (T >= END) T = 0; setPlaying(true); });
    btnReplay.addEventListener("click", function () { T = 0; draw(); setPlaying(true); });
    chips.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var k = +b.getAttribute("data-i");
      if (REDUCED) { T = k + 1 < ST.length ? Math.max(ST[k].at, ST[k + 1].at - 0.4) : END; draw(); return; }
      T = ST[k].at; draw(); setPlaying(true);
    });
    layout(); draw();
    var rt = 0;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (layout()) draw(); }, 120); });
    if (!REDUCED && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) {
        if (en.some(function (e) { return e.isIntersecting; })) { io.disconnect(); T = 0; draw(); setPlaying(true); }
      }, { threshold: 0.35 });
      io.observe(svg.parentNode || svg);
    }
  }
  /* real bars [open, high, low, close, session VWAP], RTH from 9:30 */
  var CRWV = [[55.97,56.83,55.13,56.61,56.19],[56.62,57.4,56.35,56.7,56.42],[56.69,56.76,55.19,55.74,56.3],[55.74,56.45,55.46,55.69,56.24],[55.72,55.76,54.66,54.75,56.07],[54.76,54.96,53.81,54.02,55.78],[54.03,54.82,53.89,54.43,55.65],[54.45,55.37,54.26,55.37,55.61],[55.36,55.77,55.0,55.71,55.6],[55.7,55.88,55.48,55.66,55.6],[55.65,56.5,55.65,56.18,55.64],[56.2,56.4,55.71,56.08,55.66],[56.11,56.99,55.96,56.75,55.72],[56.72,56.84,56.25,56.28,55.76],[56.28,56.88,56.02,56.13,55.78],[56.09,56.09,55.35,55.62,55.78],[55.63,55.93,54.8,55.22,55.76],[55.22,55.32,54.6,54.89,55.74],[54.9,55.16,54.49,54.63,55.71],[54.64,55.52,54.6,55.46,55.7],[55.45,55.79,55.18,55.7,55.7],[55.69,56.95,55.64,56.4,55.73],[56.39,56.89,56.21,56.39,55.76],[56.44,56.99,56.4,56.86,55.79],[56.87,57.2,56.78,57.16,55.85],[57.13,57.57,56.93,57.47,55.91],[57.47,57.98,57.15,57.17,55.98],[57.15,57.53,56.95,57.3,56.02],[57.26,57.31,56.42,56.42,56.03],[56.43,57.2,56.29,57.16,56.05],[57.14,57.66,56.9,57.65,56.08],[57.62,57.92,57.44,57.77,56.12],[57.8,58.47,57.74,58.23,56.2],[58.23,58.47,57.98,58.23,56.25],[58.21,58.83,58.17,58.82,56.31],[58.82,59.08,58.5,58.86,56.39],[58.83,58.94,58.42,58.75,56.44],[58.74,58.78,58.42,58.75,56.46],[58.75,58.79,58.4,58.52,56.49],[58.51,58.84,58.15,58.74,56.52],[58.74,58.85,58.02,58.29,56.54],[58.3,58.53,58.12,58.35,56.57],[58.34,58.34,57.88,58.09,56.59],[58.12,58.12,57.63,57.9,56.61],[57.89,58.19,57.85,57.98,56.62],[58.03,58.29,57.85,58.19,56.64],[58.19,58.44,58.17,58.23,56.66],[58.23,58.59,58.23,58.59,56.67],[58.59,58.84,58.38,58.59,56.7],[58.55,59.08,58.43,58.88,56.73],[58.88,59.13,58.75,58.97,56.75],[58.97,59.16,58.34,58.52,56.78],[58.53,58.82,58.49,58.69,56.79],[58.67,58.85,58.5,58.79,56.81],[58.8,58.85,58.36,58.48,56.82],[58.48,58.78,58.47,58.71,56.83],[58.72,58.77,58.38,58.72,56.84],[58.73,59.24,58.56,59.19,56.86],[59.21,59.4,59.15,59.23,56.89],[59.22,59.46,59.08,59.4,56.92],[59.4,59.45,59.19,59.23,56.94],[59.22,59.38,59.11,59.36,56.96],[59.38,59.41,59.02,59.12,56.98],[59.13,59.22,58.92,59.03,56.99],[59.04,59.26,59.02,59.21,57.0],[59.22,59.57,59.22,59.47,57.03],[59.46,59.51,59.02,59.08,57.05],[59.06,59.41,59.05,59.25,57.06],[59.23,59.59,59.23,59.45,57.08],[59.46,59.63,59.25,59.35,57.1],[59.37,59.38,59.0,59.08,57.11],[59.06,59.37,59.03,59.3,57.12],[59.3,59.45,58.96,59.08,57.14],[59.09,59.47,58.97,59.44,57.15],[59.45,59.45,59.2,59.25,57.16],[59.25,59.48,59.22,59.39,57.17],[59.4,59.41,59.14,59.34,57.18],[59.34,59.6,59.33,59.58,57.19],[59.58,59.75,59.49,59.64,57.21],[59.63,59.75,59.48,59.57,57.22],[59.55,59.78,59.5,59.55,57.25],[59.51,59.98,59.44,59.91,57.27],[59.92,59.96,59.79,59.8,57.29],[59.79,59.98,59.67,59.89,57.31],[59.9,60.2,59.85,60.2,57.35],[60.2,60.43,60.13,60.38,57.38],[60.37,60.44,60.2,60.34,57.4],[60.34,60.39,60.06,60.18,57.42],[60.18,60.23,60.03,60.21,57.44],[60.21,60.52,60.18,60.41,57.47],[60.4,60.42,59.98,60.24,57.49],[60.26,60.26,60.0,60.12,57.5],[60.13,60.41,60.1,60.27,57.51],[60.27,60.28,60.04,60.23,57.52],[60.23,60.41,60.07,60.4,57.54]]; /* 1-minute, Nov 11, 2026, 9:30-11:04 */
  var BA = [[165.0,165.7,164.65,165.57,165.31],[165.57,165.8,165.53,165.59,165.35],[165.73,166.6,165.73,166.33,165.51],[166.4,166.87,166.3,166.51,165.74],[166.63,166.63,166.11,166.21,165.77],[166.3,166.5,166.17,166.35,165.83],[166.31,166.95,166.31,166.74,165.91],[166.75,166.84,166.61,166.75,166.0],[166.85,167.19,166.81,167.07,166.09],[167.06,167.2,166.9,167.17,166.16],[167.15,167.53,167.15,167.5,166.27],[167.5,167.61,167.29,167.61,166.35],[167.58,167.6,167.35,167.35,166.41],[167.41,167.57,167.29,167.41,166.46],[167.5,168.05,167.5,167.53,166.55],[167.53,167.83,167.45,167.59,166.62],[167.61,167.62,167.4,167.48,166.65],[167.48,167.48,167.25,167.43,166.68],[167.3,167.55,167.28,167.47,166.71],[167.48,167.57,167.32,167.52,166.73],[167.48,167.6,167.2,167.6,166.75],[167.58,167.91,167.58,167.83,166.78],[167.72,167.74,167.59,167.67,166.79],[167.77,168.04,167.75,168.04,166.82],[167.96,168.1,167.75,168.05,166.88],[168.0,168.2,167.86,168.0,166.98],[168.0,168.0,167.77,167.79,167.0],[167.82,167.95,167.76,167.88,167.02],[167.88,167.92,167.71,167.86,167.03],[167.86,167.9,167.41,167.8,167.04],[167.78,167.88,167.49,167.69,167.06],[167.62,167.92,167.6,167.82,167.06],[167.85,167.93,167.72,167.79,167.08],[167.8,167.84,167.58,167.64,167.1],[167.63,167.65,167.43,167.51,167.1],[167.51,167.51,167.34,167.38,167.11],[167.37,167.48,167.26,167.28,167.11],[167.34,167.41,167.19,167.19,167.12],[167.24,167.47,167.15,167.3,167.12],[167.17,167.29,167.17,167.29,167.12],[167.22,167.29,167.15,167.24,167.12],[167.23,167.47,167.2,167.46,167.13],[167.42,167.55,167.32,167.38,167.13],[167.32,167.46,167.28,167.28,167.13],[167.28,167.29,166.98,167.07,167.13],[167.08,167.12,166.87,166.88,167.13],[166.82,166.82,166.58,166.64,167.13],[166.69,166.75,166.5,166.5,167.12],[166.49,166.51,166.27,166.27,167.11],[166.27,166.59,166.22,166.52,167.1],[166.47,166.51,166.35,166.44,167.1],[166.49,166.61,166.46,166.46,167.09],[166.51,166.67,166.45,166.62,167.09],[166.7,166.79,166.65,166.65,167.08],[166.72,166.75,166.57,166.57,167.08],[166.56,166.65,166.42,166.42,167.07],[166.5,166.59,166.38,166.58,167.06],[166.58,166.58,166.34,166.46,167.06],[166.46,166.52,166.38,166.38,167.06],[166.43,166.66,166.43,166.59,167.05],[166.56,166.66,166.42,166.49,167.05],[166.46,166.5,166.34,166.34,167.04],[166.32,166.5,166.26,166.38,167.03],[166.42,166.47,166.16,166.33,167.03],[166.41,166.41,166.25,166.25,167.02],[166.24,166.24,165.98,165.99,167.01],[165.98,165.98,165.66,165.72,166.99],[165.72,165.81,165.72,165.74,166.98],[165.75,165.86,165.67,165.79,166.97],[165.73,165.94,165.73,165.94,166.97],[165.89,165.89,165.6,165.62,166.96],[165.63,165.68,165.49,165.68,166.94],[165.62,165.73,165.56,165.59,166.93],[165.55,165.56,165.3,165.35,166.91],[165.32,165.52,165.3,165.45,166.89],[165.41,165.5,165.23,165.23,166.88],[165.28,165.28,164.9,164.95,166.85],[164.9,164.95,164.55,164.62,166.82],[164.62,164.81,164.62,164.73,166.79],[164.69,164.87,164.41,164.83,166.76],[164.82,165.06,164.81,164.82,166.74],[164.78,164.8,164.37,164.48,166.73],[164.43,164.47,164.27,164.31,166.71],[164.24,164.53,164.24,164.4,166.69],[164.38,164.62,164.25,164.43,166.66],[164.47,164.69,164.37,164.69,166.65],[164.76,165.11,164.68,165.03,166.63],[165.04,165.36,164.98,165.26,166.61],[165.26,165.38,165.19,165.26,166.6],[165.27,165.36,165.2,165.3,166.6]]; /* 1-minute, Nov 17, 2026, 9:30-10:59 */
  var NVDA = [[156.9,157.46,155.58,155.62,156.22],[155.61,156.23,154.76,155.37,155.87],[155.39,156.72,155.35,155.74,155.89],[155.77,156.13,155.13,155.75,155.85],[155.74,155.84,155.0,155.31,155.8],[155.3,156.0,154.99,155.78,155.78],[155.81,156.01,154.99,155.01,155.74],[155.02,155.17,153.87,154.47,155.57],[154.48,154.9,154.15,154.42,155.51],[154.41,154.52,153.44,153.85,155.37],[153.86,154.49,153.67,154.12,155.3],[154.12,154.45,153.59,153.66,155.23],[153.64,153.66,152.3,152.32,155.03],[152.31,152.77,151.96,152.09,154.84],[152.09,152.14,151.02,151.3,154.56],[151.31,151.38,150.4,150.82,154.29],[150.82,151.25,150.33,150.58,154.09],[150.57,153.71,150.5,153.69,153.94],[153.7,154.73,153.41,154.36,153.96],[154.35,155.29,153.89,154.8,154.0],[154.8,155.52,154.45,155.33,154.05],[155.34,155.63,154.73,155.35,154.1],[155.37,155.81,154.46,154.72,154.12],[154.73,155.18,154.35,154.6,154.14]]; /* 5-minute, Nov 17, 2026, 9:30-11:25 */

  /* =====================================================================
     1 · The video's $50 model (hypothetical, 5:22-8:00). Prices are the
     video's; the bars between them are made up to fit.
     ===================================================================== */
  function makeBars(seed, path, n, noise) {
    var r = rng(seed), out = [], prev = path[0][1];
    for (var i = 0; i < n; i++) {
      var c = track(path, i) + (r() - 0.5) * noise, o = prev;
      var h = Math.max(o, c) + r() * noise * 0.7, l = Math.min(o, c) - r() * noise * 0.7;
      out.push([o, h, l, c]); prev = c;
    }
    return out;
  }
  function ema(vals, len) { var k = 2 / (len + 1), e = vals[0]; return vals.map(function (v) { e = e + k * (v - e); return e; }); }
  var MODEL = (function () {
    /* turn: level 50.00 holds, long 50.10, stop 49.98, target 51.00 */
    var t = makeBars(11, [[0, 50.55], [5, 51.05], [8, 50.85], [15, 50.12]], 16, 0.12);
    t[15] = [50.18, 50.2, 50.0, 50.06];
    var tu = makeBars(12, [[0, 50.12], [6, 50.62], [10, 50.5], [14, 50.38], [19, 50.9]], 20, 0.1);
    tu[0] = [50.06, 50.24, 50.04, 50.2]; tu[19] = [50.86, 51.0, 50.82, 50.95];
    var turn = { bars: t.concat(tu), entryAt: 16, side: 1, entry: 50.10, stop: 49.98, target: 51.0, level: 50.0, lo: 49.8, hi: 51.3,
                 vwap: 51.0, step: 0.5, d: 2, risk: "12¢", reward: "90¢", rr: "7.5:1" };
    /* curl: drop to 48.80, curl back up to 50.00 with the 9 EMA, short 49.80 on the break, stop 50.02, target 48.80 (low of the move) */
    var c = makeBars(21, [[0, 50.95], [3, 50.5], [9, 48.95], [12, 49.0], [16, 49.45], [21, 49.85], [23, 49.92]], 24, 0.13);
    c[9] = [49.05, 49.1, 48.8, 48.92]; c[22] = [49.86, 50.0, 49.84, 49.95]; c[23] = [49.95, 49.97, 49.86, 49.9];
    var cu = makeBars(22, [[0, 49.78], [6, 49.4], [10, 49.5], [16, 49.05], [19, 48.84]], 20, 0.1);
    cu[0] = [49.9, 49.92, 49.7, 49.74]; cu[19] = [48.95, 48.98, 48.78, 48.82];
    var cb = c.concat(cu), ce = ema(cb.map(function (q) { return q[3]; }), 9);
    var curl = { bars: cb, ema: ce, entryAt: 24, side: -1, entry: 49.80, stop: 50.02, target: 48.80, lo: 48.5, hi: 51.2,
                 vwap: function (i) { return 50.62 - i * 0.004; }, step: 0.5, d: 2, risk: "22¢", reward: "$1.00", rr: "4.5:1" };
    /* break: range 50.00-51.00, long 51.10, stop 50.50 (halfway), target 53.00 (2x the range) */
    var b = makeBars(31, [[0, 50.5], [4, 50.15], [8, 50.6], [12, 50.85], [15, 50.3], [18, 50.75], [21, 50.4], [23, 50.9]], 24, 0.12);
    b[4] = [50.3, 50.34, 50.0, 50.12]; b[12] = [50.8, 51.0, 50.72, 50.88]; b[19] = [50.62, 51.0, 50.58, 50.7];
    b.forEach(function (q) { q[1] = Math.min(q[1], 51.0); q[2] = Math.max(q[2], 50.0); });
    var bu = makeBars(32, [[0, 51.15], [4, 51.7], [7, 51.45], [12, 51.9], [17, 52.15], [21, 52.6], [24, 52.95]], 25, 0.12);
    bu[0] = [50.92, 51.22, 50.88, 51.18]; bu[24] = [52.8, 53.0, 52.76, 52.94];
    bu.forEach(function (q, i) { if (i > 0) q[2] = Math.max(q[2], 50.62); });
    var brk = { bars: b.concat(bu), entryAt: 24, side: 1, entry: 51.10, stop: 50.50, target: 53.0, rangeHi: 51.0, rangeLo: 50.0, lo: 49.7, hi: 53.3,
                step: 0.5, d: 2, risk: "60¢", reward: "$1.90", rr: "3.2:1" };
    return { turn: turn, curl: curl, brk: brk };
  })();

  function rrBox(L, M, x, Y, op) {
    if (op <= 0) return "";
    var s = "", yE = Y(M.entry), yS = Y(M.stop), yT = Y(M.target), w = 70;
    s += rect(x, Math.min(yE, yT), w, Math.abs(yT - yE), C.up, 4, 0.28 * op);
    s += rect(x, Math.min(yE, yS), w, Math.abs(yS - yE), C.dn, 4, 0.4 * op);
    s += txt(x + w / 2, (yE + yT) / 2 - 6, M.rr, C.ink, 16, "middle", 800, op);
    s += txt(x + w / 2, (yE + yT) / 2 + 14, M.reward, C.up, 12, "middle", 700, op);
    s += txt(x + w / 2, (yE + yS) / 2 + 4, M.risk, C.ink, 12, "middle", 700, op);
    return s;
  }
  function modelChart(L, M, name, T, t0, t1, tEnd) {
    var op = win(T, t0, tEnd), s = "";
    if (op <= 0) return "";
    var n = L.narrow, N = M.bars.length;
    var g = n ? { x0: 14, x1: L.W - 140, y0: 130, y1: L.H - 60 } : { x0: 46, x1: 900, y0: 70, y1: L.H - 50 };
    var X = function (i) { return g.x0 + (i + 0.5) * (g.x1 - g.x0) / N; };
    var Y = function (v) { return g.y1 - (v - M.lo) / (M.hi - M.lo) * (g.y1 - g.y0); };
    var u = T < t1 ? lerp(0, M.entryAt + 0.75, ease(fade(T, t0 + 0.2, t1 - t0 - 1))) : lerp(M.entryAt + 0.75, N - 0.3, ease(fade(T, t1 + 0.2, (tEnd - t1) - 1.4)));
    var j = Math.min(N - 1, Math.floor(u)), bw = Math.max(3, (g.x1 - g.x0) / N * 0.6);
    s += '<g opacity="' + op.toFixed(3) + '">';
    s += txt(g.x0, g.y0 - 30, name, C.ink, 20, "start", 800) + txt(g.x0 + (n ? 0 : name.length * 12 + 14), g.y0 - (n ? 10 : 30), "Hypothetical example · the video's prices", C.faint, 12, "start");
    s += hgrid(g.x0, g.x1, Y, M.lo, M.hi, M.step, function (v) { return v.toFixed(2); });
    if (M.rangeHi) {
      s += line(g.x0, Y(M.rangeHi), g.x1, Y(M.rangeHi), C.gold, 1.3, "6 4") + line(g.x0, Y(M.rangeLo), g.x1, Y(M.rangeLo), C.gold, 1.3, "6 4");
      s += txt(g.x0 + 4, Y(M.rangeHi) - 6, "Range high 51.00", C.gold, 12, "start", 600) + txt(g.x0 + 4, Y(M.rangeLo) + 16, "Range low 50.00", C.gold, 12, "start", 600);
    }
    if (M.level) { s += line(g.x0, Y(M.level), g.x1, Y(M.level), C.gold, 1.3, "6 4") + tag(g.x0 + 4, Y(M.level) + 16, "Level 50.00", C.gold, 1, "start"); }
    if (M.vwap) {
      var vp = []; for (var i = 0; i <= j; i++) vp.push([X(i), Y(typeof M.vwap === "function" ? M.vwap(i) : M.vwap)]);
      s += poly(vp, "#ff6ec7", 1.8);
      if (j > 2) s += txt(X(j) - 4, Y(typeof M.vwap === "function" ? M.vwap(j) : M.vwap) - 7, "VWAP", "#ff6ec7", 11, "end", 600);
    }
    if (M.ema) { s += poly(series(M.ema, X, Y, Math.min(u, N - 1)), C.blue, 1.8); if (j > 2) s += txt(X(j) - 4, Y(M.ema[j]) + 16, "9 EMA", C.blue, 11, "end", 600); }
    for (var k = 0; k <= j; k++) s += candle(X(k), Y, M.bars[k], k < j ? 1 : Math.min(1, (u - j) * 1.4 + 0.3), bw);
    var oe = fade(T, t1 - 1.4, 0.4);
    if (oe > 0 && u >= M.entryAt - 0.5) {
      var xe = X(M.entryAt);
      s += line(xe, Y(M.entry), g.x1, Y(M.entry), M.side > 0 ? C.up : C.dn, 1.4, null, oe);
      s += line(xe, Y(M.stop), g.x1, Y(M.stop), C.dn, 2, null, oe);
      s += tag(g.x1 - 2, Y(M.stop) + (M.side > 0 ? 14 : -14), "Stop " + M.stop.toFixed(2), C.dn, oe, "end");
      s += tag(xe - 8, Y(M.entry) + (M.side > 0 ? 18 : -18), (M.side > 0 ? "Long " : "Short ") + M.entry.toFixed(2), M.side > 0 ? C.up : C.dn, oe, "end");
    }
    var ot = fade(T, t1 + 0.4, 0.4);
    if (ot > 0) { s += line(X(M.entryAt), Y(M.target), g.x1, Y(M.target), C.up, 1.4, "5 4", ot) + tag(X(M.entryAt) + 6, Y(M.target) + (M.side > 0 ? -12 : 14), "Target " + M.target.toFixed(2), C.up, ot, "start"); }
    s += rrBox(L, M, n ? L.W - 78 : 930, Y, fade(T, tEnd - 1.6, 0.5));
    return s + "</g>";
  }
  function modelSpec() {
    var ST = [
      { at: 0, title: "Turn: the level holds", text: "Price comes back down to $50 and buyers step in. Enter at 50.10. The stop sits two cents under the level, 49.98: \"the thesis completely dies the moment $50 breaks.\"" },
      { at: 3.6, title: "Turn: risk 12 cents to make 90", text: "The target is back up where it broke down from, about VWAP: $51. Twelve cents of risk for ninety cents of reward, 7.5 to 1." },
      { at: 7.4, title: "Curl: the bounce fails", text: "Price broke down, then curled back up toward VWAP with the 9 EMA turning up with it. When the curl breaks, short at 49.80. The stop sits two cents above the bounce high, 50.02." },
      { at: 11, title: "Curl: risk 22 cents to make a dollar", text: "The target is at least the low of the move, 48.80. Twenty-two cents of risk for a dollar, about 4.5 to 1." },
      { at: 14.8, title: "Break: out of a $1 range", text: "Price leaves the 50 to 51 range. Enter at 51.10. The break is wrong back inside the range: the stop goes to 50.50, halfway, or all the way to 50.00." },
      { at: 18.4, title: "Break: risk 60 cents to make 1.90", text: "The target is two times the range, $53. Sixty cents of risk for $1.90, about 3.2 to 1. The trending trade needs room to work." },
      { at: 22.2, title: "Similar reward to risk, three different stops", text: "12 cents, 22 cents, 60 cents. The stop isn't how much you want to risk. It's where each idea is wrong: tight on the turn, medium on the curl, looser on the break." }
    ];
    return {
      stages: ST, end: 27, size: function (n) { return n ? { W: 440, H: 780 } : { W: 1180, H: 560 }; },
      frame: function (T, L) {
        var s = "", n = L.narrow;
        s += modelChart(L, MODEL.turn, "Turn trade", T, 0, 3.6, 7.4);
        s += modelChart(L, MODEL.curl, "Curl trade", T, 7.4, 11, 14.8);
        s += modelChart(L, MODEL.brk, "Break trade", T, 14.8, 18.4, 22.2);
        var oa = fade(T, 22.2, 0.5);
        if (oa > 0) {
          var rows = [["Turn", "12¢", 0.12, "7.5:1", "just under the level"], ["Curl", "22¢", 0.22, "4.5:1", "just above the bounce high"], ["Break", "60¢", 0.60, "3.2:1", "back inside the range"]];
          s += txt(L.W / 2, n ? 60 : 70, "Risk to the invalidation, on the same $50 stock", C.ink, n ? 17 : 22, "middle", 800, oa);
          rows.forEach(function (r, i) {
            var cx = n ? 20 : 70 + i * 360, cy = n ? 100 + i * 220 : 170, cw = n ? L.W - 40 : 320, ch = n ? 200 : 210;
            s += rect(cx, cy, cw, ch, C.box, 14, 0.95 * oa);
            s += txt(cx + 20, cy + 40, r[0], C.ink, 22, "start", 800, oa);
            s += txt(cx + cw - 20, cy + 40, r[3], C.up, 18, "end", 800, oa);
            var bx = cx + 20, by = cy + (n ? 70 : 90), bwid = cw - 40, scale = bwid / 0.75;
            s += rect(bx, by, bwid, 26, "#3a3a3c", 6, oa);
            s += rect(bx, by, r[2] * scale * ease(fade(T, 22.6 + i * 0.4, 0.8)), 26, C.dn, 6, oa);
            s += txt(bx, by + 52, r[1] + " of risk", C.ink, 16, "start", 700, oa);
            s += txt(bx, by + 76, "Stop " + r[4], C.dim, 13, "start", null, oa);
          });
        }
        return s + stamp(L, "Hypothetical · the video's $50 model (5:22)");
      }
    };
  }

  /* =====================================================================
     2 · Real desk trades: CRWV break, BA curl, NVDA turn (real bars).
     ===================================================================== */
  function hmLabel(m) { var h = Math.floor(m / 60); return (h > 12 ? h - 12 : h) + ":" + ("0" + m % 60).slice(-2); }
  function deskChart(L, D, T, t0, t1, opts) {
    var op = win(T, t0, t1), s = "";
    if (op <= 0) return "";
    var n = L.narrow, N = D.length;
    var g = n ? { x0: 14, x1: L.W - 64, y0: 120, y1: L.H - 70 } : { x0: 46, x1: 1060, y0: 70, y1: L.H - 56 };
    var X = function (i) { return g.x0 + (i + 0.5) * (g.x1 - g.x0) / N; };
    var Y = function (v) { return g.y1 - (v - opts.lo) / (opts.hi - opts.lo) * (g.y1 - g.y0); };
    var u = lerp(0, N - 1, ease(fade(T, t0 + 0.2, opts.drawFor)));
    var j = Math.min(N - 1, Math.floor(u)), bw = Math.max(2, (g.x1 - g.x0) / N * 0.62);
    s += '<g opacity="' + op.toFixed(3) + '">';
    s += txt(g.x0, g.y0 - 30, opts.name, C.ink, 20, "start", 800) + txt(g.x0 + (n ? 0 : opts.name.length * 15 + 16), g.y0 - (n ? 10 : 30), opts.sub, C.faint, 12, "start");
    s += hgrid(g.x0, g.x1, Y, opts.lo, opts.hi, opts.step, function (v) { return v.toFixed(0); });
    var vp = []; for (var i = 0; i <= j; i++) vp.push([X(i), Y(D[i][4])]);
    s += poly(vp, "#ff6ec7", 1.8);
    if (j > 3) s += txt(X(j) + 6, Y(D[j][4]) + 4, "VWAP", "#ff6ec7", 11, "start", 600);
    for (var k = 0; k <= j; k++) s += candle(X(k), Y, D[k], k < j ? 1 : Math.min(1, (u - j) * 1.4 + 0.3), bw);
    (opts.ticks || []).forEach(function (q) { s += txt(X(q[0]), g.y1 + 22, q[1], C.faint, 11, "middle"); });
    s += opts.marks(X, Y, g, u, T);
    return s + "</g>";
  }
  function deskSpec() {
    var ST = [
      { at: 0, title: "CRWV, Nov 11: a break", text: "CRWV flushed to 53.81 right after the open, then came back and broke through the morning high. The video calls the level the pre-market high, 57.82; on our bars the morning high it broke was 57.40, and it never came back. The trader buys the break and sells 90% at $60." },
      { at: 5.2, title: "The break's stop: back inside the range", text: "A stop at the low of the day, about 54, risks three and a half to make two and a half. The video's stop zone is back inside the range: halfway (about 55.60 here) or VWAP, 70 cents to two points away. If you're nervous, use the low of the day, but don't put it right under the level." },
      { at: 10, title: "BA, Nov 17: a curl", text: "BA ran from the open, pulled back into VWAP, bounced to 167.55 and failed. As VWAP gave way, a desk trader shorted 100 shares at 166.94." },
      { at: 14.6, title: "The curl's stop: above the failed bounce", text: "The stop sits above the bounce high, 167.55, 61 cents away: \"the whole trade is the bounce failing.\" He covered at 164.85 into the 165 support, about $209 on 100 shares." },
      { at: 19.2, title: "NVDA, same morning: a turn", text: "NVDA broke its opening range and the trader shorted it down into support. Then the selling stopped at about 150.33. He flipped long at 151.64: a rubber-band bounce off the level." },
      { at: 23.8, title: "The turn's stop: just under the level", text: "The stop was 150.32, one cent under the low the bounce stands on: $1.32 a share. He sold all of it at VWAP, about 153.95. \"The break stop is the range, the curl stop is the bounce, the turn stop is the level.\"" }
    ];
    var crwvIn = 25, crwv60 = 84;  /* 9:55 break of 57.40; 10:54 first trade at 60 */
    var baSh = 45, baIn = 42;       /* 10:15 short; 10:12 bounce high */
    var nvIn = 17;                  /* 10:55 bar */
    return {
      stages: ST, end: 29, size: function (n) { return n ? { W: 440, H: 760 } : { W: 1180, H: 560 }; },
      frame: function (T, L) {
        var s = "";
        s += deskChart(L, CRWV, T, 0, 10, { name: "CRWV", sub: "1-minute · Nov 11, 2026 · real bars", lo: 53.5, hi: 61, step: 1, drawFor: 4.4,
          ticks: [[0, "9:30"], [30, "10:00"], [60, "10:30"], [90, "11:00"]],
          marks: function (X, Y, g, u, T) {
            var m = "", o1 = fade(T, 0.8, 0.4);
            m += line(g.x0, Y(57.40), g.x1, Y(57.40), C.gold, 1.3, "6 4", o1) + tag(g.x0 + 4, Y(57.40) - 12, "Morning high 57.40 (video: 57.82)", C.gold, o1, "start");
            if (u >= crwvIn) m += tag(X(crwvIn) - 6 < 140 ? X(crwvIn) + 6 : X(crwvIn) - 6, Y(57.41) + 20, "Buy the break", C.up, fade(T, 2.2, 0.4), X(crwvIn) - 6 < 140 ? "start" : "end");
            if (u >= crwv60) m += tag(X(crwv60), Y(60.2) - 16, "60: sell 90%", C.up, fade(T, 4.2, 0.4), "middle");
            var o2 = fade(T, 5.4, 0.5);
            if (o2 > 0) {
              m += line(X(crwvIn), Y(53.81), g.x1, Y(53.81), C.dn, 1.6, "5 4", o2) + tag(g.x1 - 2, Y(53.81) - 12, "Low of day 53.81: risk 3.6 to make 2.6", C.dn, o2, "end");
              m += rect(X(crwvIn), Y(57.40), g.x1 - X(crwvIn), Y(55.6) - Y(57.40), C.orange, 0, 0.16 * o2);
              m += tag(g.x1 - 2, Y(55.6) + 14, "Stop zone: halfway 55.60 up to the level", C.orange, o2, "end");
            }
            return m;
          } });
        s += deskChart(L, BA, T, 10, 19.2, { name: "BA", sub: "1-minute · Nov 17, 2026 · real bars", lo: 164, hi: 168.5, step: 1, drawFor: 4,
          ticks: [[0, "9:30"], [30, "10:00"], [60, "10:30"]],
          marks: function (X, Y, g, u, T) {
            var m = "";
            if (u >= baIn) m += tag(X(baIn), Y(167.55) - 14, "Bounce 167.55", C.dim, fade(T, 11.6, 0.4), "middle");
            if (u >= baSh) m += tag(X(baSh) + 8, Y(166.94) + 20, "Short 166.94", C.dn, fade(T, 12.4, 0.4), "start");
            var o2 = fade(T, 14.8, 0.5);
            if (o2 > 0) {
              m += line(X(baIn), Y(167.55), g.x1, Y(167.55), C.dn, 2, null, o2) + tag(g.x1 - 2, Y(167.55) - 12, "Stop 167.55 · 61¢", C.dn, o2, "end");
              m += line(X(baSh), Y(164.85), g.x1, Y(164.85), C.up, 1.4, "5 4", o2) + tag(g.x1 - 2, Y(164.85) + 14, "Cover 164.85 · +$2.09 a share", C.up, o2, "end");
            }
            return m;
          } });
        s += deskChart(L, NVDA, T, 19.2, 29, { name: "NVDA", sub: "5-minute · Nov 17, 2026 · real bars", lo: 149.5, hi: 158, step: 1, drawFor: 4,
          ticks: [[0, "9:30"], [6, "10:00"], [12, "10:30"], [18, "11:00"]],
          marks: function (X, Y, g, u, T) {
            var m = "", o0 = fade(T, 20, 0.4);
            m += line(g.x0, Y(157.46), X(5), Y(157.46), C.dim, 1, "4 4", o0) + line(g.x0, Y(154.76), X(9), Y(154.76), C.dim, 1, "4 4", o0);
            if (u >= 8) m += tag(X(7), Y(153.9) + 18, "Short the range break", C.dn, fade(T, 21, 0.4), "middle");
            if (u >= 16) m += tag(X(15), Y(150.33) + 22, "Selling stops ~150.33", C.gold, fade(T, 22.4, 0.4), "middle");
            if (u >= nvIn) m += tag(X(nvIn) + 10, Y(151.64), "Long 151.64", C.up, fade(T, 23, 0.4), "start");
            var o2 = fade(T, 24, 0.5);
            if (o2 > 0) {
              m += line(X(nvIn - 1), Y(150.32), g.x1, Y(150.32), C.dn, 2, null, o2) + tag(g.x1 - 2, Y(150.32) + 14, "Stop 150.32 · $1.32", C.dn, o2, "end");
              m += tag(X(18) + 10, Y(155.2), "Out at VWAP ~153.95", C.up, o2, "start");
            }
            return m;
          } });
        return s + stamp(L, "Real bars · trades as the video describes them");
      }
    };
  }

  /* =====================================================================
     3 · Calculator: write the two lines (type + what proves it wrong)
     ===================================================================== */
  var BUF = 0.02; /* the video: two cents past the level or the bounce high */
  var PRESETS = {
    turn: { type: "turn", side: "long", entry: 50.10, a: 50.00, b: "", target: 51.00 },
    curl: { type: "curl", side: "short", entry: 49.80, a: 50.00, b: "", target: 48.80 },
    brk: { type: "break", side: "long", entry: 51.10, a: 51.00, b: 50.00, target: 53.00 }
  };
  function initCalc(root) {
    var f = function (k) { return root.querySelector("[name=" + k + "]"); };
    var out = root.querySelector(".bct-out"), read = root.querySelector(".bct-read"), labA = root.querySelector(".bct-a"), labB = root.querySelector(".bct-b");
    function num(k) { var v = parseFloat(f(k).value); return isFinite(v) ? v : NaN; }
    function run() {
      var type = f("type").value, side = f("side").value === "long" ? 1 : -1, e = num("entry"), a = num("a"), b = num("b"), t = num("target");
      var stop = NaN, why = "", half = f("half").checked;
      labB.hidden = type !== "break";
      root.querySelector(".bct-half").hidden = type !== "break";
      if (type === "turn") { labA.firstChild.textContent = "Level the bounce stands on "; stop = a - side * BUF; why = "price trades " + (side > 0 ? "below " : "above ") + (isFinite(a) ? a.toFixed(2) : "the level"); }
      else if (type === "curl") { labA.firstChild.textContent = side < 0 ? "Bounce high " : "Pullback low "; stop = a + (side < 0 ? BUF : -BUF); why = "the bounce takes out " + (isFinite(a) ? a.toFixed(2) : "its high"); }
      else {
        labA.firstChild.textContent = side > 0 ? "Range high " : "Range low ";
        var far = b; stop = half ? (a + b) / 2 : far - side * 0.01;
        why = "price is back inside the range" + (half ? ", halfway, " + (isFinite(stop) ? stop.toFixed(2) : "") : ", through " + (isFinite(b) ? b.toFixed(2) : "the far side"));
      }
      var risk = side * (e - stop), rew = isFinite(t) ? side * (t - e) : NaN;
      var bad = !(risk > 0);
      out.innerHTML = [["Stop", bad || !isFinite(stop) ? "–" : stop.toFixed(2)], ["Risk a share", bad ? "–" : "$" + risk.toFixed(2)], ["Reward to risk", bad || !(rew > 0) ? "–" : (rew / risk).toFixed(1) + " to 1"]]
        .map(function (q) { return "<div><span>" + q[0] + "</span><b>" + q[1] + "</b></div>"; }).join("");
      read.textContent = bad ? "Check the numbers: the stop has to be on the other side of the entry." :
        "Line 1: this is a " + type + " trade, " + (side > 0 ? "long" : "short") + ". Line 2: it's wrong if " + why + ".";
    }
    root.addEventListener("input", run); root.addEventListener("change", run);
    root.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = PRESETS[btn.getAttribute("data-preset")];
        f("type").value = p.type; f("side").value = p.side; f("entry").value = p.entry.toFixed(2); f("a").value = p.a.toFixed(2);
        f("b").value = p.b === "" ? "" : p.b.toFixed(2); f("target").value = p.target.toFixed(2); f("half").checked = true;
        root.querySelectorAll("[data-preset]").forEach(function (x) { x.setAttribute("aria-pressed", x === btn ? "true" : "false"); x.classList.toggle("is-on", x === btn); });
        run();
      });
    });
    root.querySelector('[data-preset="turn"]').click();
  }

  var SPECS = { model: modelSpec, desk: deskSpec };
  document.querySelectorAll("[data-bct-anim]").forEach(function (root) {
    var fn = SPECS[root.getAttribute("data-bct-anim")];
    if (fn) player(root, fn());
  });
  document.querySelectorAll("[data-bct-calc]").forEach(initCalc);
})();
