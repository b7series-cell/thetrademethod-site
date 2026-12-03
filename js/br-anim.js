/* =====================================================================
   br-anim.js — the walkthroughs, weights chart and day checker on
   sector-breadth.html (Nick Salvatore, SMB Capital: S&P 500 sector breadth).

     [data-br-anim="narrow"|"broad"|"breakout"]  [data-br-fig="weights"]  [data-br-calc="check"]

   Player and drawing helpers copied from mk-anim.js. Every number is real:
   daily closes and 5-minute bars, checked against the video's screens.
   Ours: the weights for XLF, XLV, XLI, XLP, XLE and the 0.10% flat band.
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
    function tick(now) {
      if (!playing) return;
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

  /* =====================================================================
     Data: real closes from the daily and 5-minute bars (checked against
     the video's on-screen numbers). Weights: the video's for XLK, XLY, XLC,
     XLU, XLRE, XLB; ours for XLF, XLV, XLI, XLP, XLE.
     ===================================================================== */
  var SECT = ["XLK", "XLY", "XLC", "XLF", "XLV", "XLI", "XLP", "XLE", "XLU", "XLRE", "XLB"];
  var NAME = { XLK: "Technology", SMH: "Semis", XLY: "Cons. Disc.", XLC: "Communication", XLF: "Financials", XLV: "Health Care",
               XLI: "Industrials", XLP: "Staples", XLE: "Energy", XLU: "Utilities", XLRE: "Real Estate", XLB: "Materials" };
  var W = { XLK: 36, XLY: 9.6, XLC: 8.8, XLF: 13, XLV: 9, XLI: 8, XLP: 5, XLE: 3, XLU: 2, XLRE: 2, XLB: 2 };
  var OURS = { XLF: 1, XLV: 1, XLI: 1, XLP: 1, XLE: 1 };
  /* daily change from the prior close, % (SPY, RSP, 11 sectors, SMH) */
  var DAYS = {
    aug27: { label: "Aug 27, 2026", SPY: 0.66, RSP: -0.30, XLK: 3.16, SMH: 3.10, XLE: -0.22, XLF: -0.65, XLU: -0.76, XLB: -0.82, XLI: -0.85, XLRE: -0.95, XLC: -1.07, XLY: -1.09, XLV: -1.13, XLP: -1.38 },
    aug28: { label: "Aug 28, 2026", SPY: -0.23, RSP: -0.34, XLK: -1.55, SMH: -3.47, XLE: 0.63, XLF: 0.38, XLU: -1.04, XLB: -0.09, XLI: -0.93, XLRE: -0.40, XLC: 1.42, XLY: 1.15, XLV: -0.24, XLP: 0.43 },
    jul30: { label: "Jul 30, 2026", SPY: 1.68, RSP: -0.16, XLK: 5.50, SMH: 6.88, XLE: 0.53, XLF: 0.56, XLU: -0.56, XLB: -0.19, XLI: 0.98, XLRE: -1.44, XLC: -2.68, XLY: 0.70, XLV: -1.64, XLP: -2.16 },
    nov9:  { label: "Nov 9, 2026",  SPY: 2.37, RSP: 2.27, XLK: 3.73, SMH: 5.05, XLE: 0.52, XLF: 1.45, XLU: 1.53, XLB: 1.91, XLI: 3.82, XLRE: 1.45, XLC: 2.45, XLY: 2.92, XLV: 1.91, XLP: 0.90 }
  };
  /* SPY daily bars [date, o, h, l, c] */
  var SPYD = [["8/20", 765.96, 768.15, 762.04, 762.6], ["8/21", 766.05, 767.85, 764.17, 765.72], ["8/24", 764.78, 765.22, 762.08, 763.47],
              ["8/25", 766.16, 766.78, 763.05, 765.91], ["8/26", 764.73, 767.35, 763.93, 766.08], ["8/27", 768.5, 772.36, 767.16, 771.1],
              ["8/28", 771.76, 775.3, 768.31, 769.35], ["8/31", 767.33, 768.0, 764.72, 767.05], ["9/1", 762.01, 764.67, 759.48, 761.78]];
  function wavg(d) { var n = 0, s = 0; SECT.forEach(function (k) { if (isFinite(d[k])) { n += W[k] * d[k]; s += W[k]; } }); return s ? n / s : NaN; }
  function pc(v, d) { return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(d == null ? 2 : d) + "%"; }
  function colOf(v) { return v > 0 ? C.up : v < 0 ? C.dn : C.grey; }

  /* =====================================================================
     Figure: the sector weights
     ===================================================================== */
  function drawWeights(fig) {
    var svg = fig.querySelector("svg");
    function draw() {
      var narrow = fig.clientWidth > 0 && fig.clientWidth < 640, Wd = narrow ? 440 : 1180, H = narrow ? 620 : 470, s = "", F = narrow ? 1.2 : 1;
      svg.setAttribute("viewBox", "0 0 " + Wd + " " + H);
      var rows = SECT.slice().sort(function (a, b) { return W[b] - W[a]; });
      var top = narrow ? 20 : 26, rh = (H - top - 30) / rows.length, lx = narrow ? 14 : 24, bx = narrow ? 14 : 300, bw = Wd - bx - (narrow ? 70 : 120);
      s += '<rect width="' + Wd + '" height="' + H + '" fill="' + C.bg + '"/>';
      rows.forEach(function (k, i) {
        var y = top + i * rh, ours = OURS[k], w = bw * W[k] / 36, col = ours ? C.grey : C.cyan;
        if (narrow) {
          s += '<text x="' + lx + '" y="' + (y + 14).toFixed(1) + '" fill="' + C.dim + '" font-size="' + (12 * F).toFixed(1) + '" font-weight="600">' + k + " · " + NAME[k] + (ours ? " (ours)" : "") + "</text>";
          s += '<rect x="' + bx + '" y="' + (y + 20).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (rh - 30).toFixed(1) + '" rx="4" fill="' + col + '" opacity="' + (ours ? 0.45 : 0.9) + '"/>';
          s += '<text x="' + (bx + w + 8).toFixed(1) + '" y="' + (y + 20 + (rh - 30) / 2 + 5).toFixed(1) + '" fill="' + (ours ? C.dim : C.ink) + '" font-size="' + (13 * F).toFixed(1) + '" font-weight="700">' + (k === "XLU" || k === "XLRE" || k === "XLB" ? "~" : "") + W[k] + "%</text>";
        } else {
          s += '<text x="' + lx + '" y="' + (y + rh / 2 + 5).toFixed(1) + '" fill="' + C.dim + '" font-size="14" font-weight="600">' + k + '<tspan fill="' + C.faint + '" font-weight="400"> · ' + NAME[k] + (ours ? " (ours)" : "") + "</tspan></text>";
          s += '<rect x="' + bx + '" y="' + (y + 6).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (rh - 12).toFixed(1) + '" rx="5" fill="' + col + '" opacity="' + (ours ? 0.45 : 0.9) + '"/>';
          s += '<text x="' + (bx + w + 10).toFixed(1) + '" y="' + (y + rh / 2 + 5).toFixed(1) + '" fill="' + (ours ? C.dim : C.ink) + '" font-size="15" font-weight="700">' + (k === "XLU" || k === "XLRE" || k === "XLB" ? "~" : "") + W[k] + "%</text>";
        }
      });
      s += '<text x="' + (Wd - 14) + '" y="' + (H - 10) + '" fill="' + C.faint + '" font-size="11" text-anchor="end">Video: XLK, XLY, XLC, XLU, XLRE, XLB · ours: the faded five</text>';
      svg.innerHTML = s;
    }
    draw();
    var rt = 0; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(draw, 150); });
  }

  /* =====================================================================
     1 · August 27: green index, red market (real daily closes)
     ===================================================================== */
  function narrowSpec() {
    var D = DAYS.aug27;
    var ORDER = ["XLK", "SMH", "XLE", "XLF", "XLU", "XLB", "XLI", "XLRE", "XLC", "XLY", "XLV", "XLP"];
    var CAND = { SPY: { pc: 766.08, b: [768.5, 772.36, 767.16, 771.1] }, RSP: { pc: 222.11, b: [221.56, 222.11, 221.24, 221.45] } };
    var ST = [
      { at: 0, title: "SPY: a clean green candle", text: "August 27, 2026. SPY closed at 771.10, up 0.66% from the prior close. On its own, you'd call it a strong day and want to be long." },
      { at: 3.4, title: "RSP: the same stocks, counted equally", text: "The equal-weight S&P closed down 0.30%. Same 500 stocks, but if everyone counts the same, the market was actually weak." },
      { at: 6.8, title: "Pull up the sectors", text: "Tech +3.16%, semis +3.10%. Every other sector ETF was red, from energy −0.22% to staples −1.38%." },
      { at: 10.6, title: "One sector held up the index", text: "10 of the 11 sectors were red. Staples, health care, consumer discretionary: all down. Tech, a third of the index, carried it." },
      { at: 13.4, title: "The next three sessions", text: "SPY gave back 1.21% over the next three sessions, from 771.10 to 761.78 on September 1." }
    ];
    return {
      stages: ST, end: 17.5, size: function (n) { return n ? { W: 440, H: 800 } : { W: 1180, H: 560 }; },
      frame: function (T, L) {
        var n = L.narrow, s = "", oA = 1 - fade(T, 13.1, 0.4), oB = fade(T, 13.4, 0.5);
        /* part A: the two candles + the sector bars */
        if (oA > 0) {
          s += '<g opacity="' + oA.toFixed(3) + '">';
          var cw = n ? { SPY: [20, 210], RSP: [230, 420] } : { SPY: [30, 210], RSP: [230, 410] };
          var cy0 = n ? 40 : 60, cy1 = n ? 290 : 430;
          ["SPY", "RSP"].forEach(function (k, j) {
            var o = fade(T, j ? 3.4 : 0.2, 0.6); if (o <= 0) return;
            var c = CAND[k], lo = Math.min(c.pc, c.b[2]), hi = Math.max(c.pc, c.b[1]), pad = (hi - lo) * 0.25;
            var Y = function (v) { return cy1 - 30 - (v - (lo - pad)) / (hi - lo + 2 * pad) * (cy1 - cy0 - 60); };
            var x0 = cw[k][0], x1 = cw[k][1], xm = (x0 + x1) / 2, chgv = D[k];
            s += txt(xm, cy0 + 4, k, C.ink, 17, "middle", 700, o);
            s += txt(xm, cy0 + 22, k === "SPY" ? "cap weight" : "equal weight", C.faint, 12, "middle", null, o);
            s += line(x0 + 6, Y(c.pc), x1 - 6, Y(c.pc), C.faint, 1, "4 4", o) + txt(x1 - 6, Y(c.pc) - 6, "prior close " + c.pc.toFixed(2), C.faint, 11, "end", null, o);
            s += candle(xm, Y, c.b, ease(fade(T, (j ? 3.4 : 0.2) + 0.2, 1.4)), n ? 34 : 40, o);
            s += txt(xm, cy1 + 6, pc(chgv), colOf(chgv), n ? 24 : 30, "middle", 800, fade(T, (j ? 3.4 : 0.2) + 1.4, 0.5));
          });
          var gx0 = n ? 20 : 470, gx1 = n ? L.W - 20 : L.W - 30, gy0 = n ? 392 : 50, gy1 = n ? L.H - 40 : L.H - 40;
          var ob = fade(T, 6.8, 0.5);
          if (ob > 0) {
            var rh = (gy1 - gy0) / ORDER.length, lw = n ? 120 : 160, lw = n ? 70 : lw, zx = gx0 + lw + (gx1 - gx0 - lw) * (n ? 0.6 : 0.52), sc = (gx1 - gx0 - lw) * (n ? 0.27 : 0.44) / 3.5;
            s += line(zx, gy0 - 6, zx, gy1, C.faint, 1, null, ob);
            ORDER.forEach(function (k, i) {
              var v = D[k], y = gy0 + i * rh, g = ease(fade(T, 7 + i * 0.18, 0.6)), w = Math.abs(v) * sc * g;
              var hl = fade(T, 10.6, 0.5) * (v < 0 ? 1 : 0);
              if (hl > 0 && k !== "SMH") s += rect(gx0 - 4, y + 2, gx1 - gx0 + 8, rh - 4, C.dn, 6, 0.08 * hl * ob);
              s += txt(gx0, y + rh / 2 + 5, k, C.ink, 13, "start", 700, ob);
              if (!n) s += txt(gx0 + 48, y + rh / 2 + 5, NAME[k], C.faint, 12, "start", null, ob);
              s += rect(v >= 0 ? zx : zx - w, y + 5, w, rh - 10, colOf(v), 3, ob);
              s += txt(v >= 0 ? zx + w + 6 : zx - w - 6, y + rh / 2 + 5, pc(v), colOf(v), 12.5, v >= 0 ? "start" : "end", 700, ob * g);
            });
            s += txt(gx0, gy0 - 16, "Sector ETFs, change from the prior close", C.faint, 12, "start", 600, ob);
          }
          var oc = fade(T, 10.6, 0.5);
          if (oc > 0) s += pill(n ? L.W / 2 : 220, n ? 346 : 500, "10 of 11 sectors red: NARROW", C.orange, oc, "middle");
          s += "</g>";
        }
        /* part B: SPY's next three sessions */
        if (oB > 0) {
          var g = n ? { x0: 20, x1: L.W - 60, y0: 110, y1: L.H - 80 } : { x0: 50, x1: 1080, y0: 80, y1: L.H - 70 };
          var lo = 758, hi = 777, N = SPYD.length;
          var X = function (i) { return g.x0 + (i + 0.5) * (g.x1 - g.x0) / N; }, Y = function (v) { return g.y1 - (v - lo) / (hi - lo) * (g.y1 - g.y0); };
          s += '<g opacity="' + oB.toFixed(3) + '">';
          s += txt(g.x0, g.y0 - 30, "SPY, daily", C.faint, 12, "start", 600);
          s += hgrid(g.x0, g.x1, Y, lo, hi, 5, function (v) { return v.toFixed(0); }, 1);
          s += rect(X(5.5), g.y0 - 10, X(8.5) - X(5.5), g.y1 - g.y0 + 10, C.dn, 8, 0.1);
          s += line(g.x0, Y(771.1), g.x1, Y(771.1), C.gold, 1.2, "5 4");
          s += txt(g.x0 + 4, Y(771.1) - 8, "Aug 27 close 771.10", C.gold, 12, "start", 600);
          SPYD.forEach(function (b, i) {
            var p = i <= 5 ? 1 : ease(fade(T, 13.6 + (i - 5) * 0.8, 0.7));
            s += candle(X(i), Y, b.slice(1), p, n ? 18 : 34);
            s += txt(X(i), g.y1 + 22, b[0], i === 5 ? C.ink : C.faint, 12, "middle", i === 5 ? 700 : null);
          });
          s += txt((X(5.5) + X(8.5)) / 2, g.y0 + 18, "−1.21%", C.dn, n ? 24 : 30, "middle", 800, fade(T, 16, 0.5));
          s += txt((X(5.5) + X(8.5)) / 2, g.y0 + 40, "next 3 sessions", C.dim, 12, "middle", null, fade(T, 16, 0.5));
          s += "</g>";
        }
        return s + stamp(L, "Real closes · Aug 2026");
      }
    };
  }

  /* =====================================================================
     Checker: broad or narrow? (the video's two free checks + the line)
     ===================================================================== */
  var FLAT = 0.10; /* ours: RSP within +0.10% counts as flat */
  function initCalc(root) {
    var inBox = root.querySelector(".sb-in"), out = root.querySelector(".sb-out"), read = root.querySelector(".sb-read");
    var KEYS = ["SPY", "RSP", "XLK", "SMH", "XLC", "XLY", "XLF", "XLV", "XLI", "XLP", "XLE", "XLU", "XLRE", "XLB"];
    inBox.innerHTML = '<div class="calc-in sb-grid">' + KEYS.map(function (k) {
      return '<label>' + k + (NAME[k] ? " · " + NAME[k] : k === "SPY" ? " · cap weight" : " · equal weight") + ' (%)<input type="number" step="0.01" inputmode="decimal" name="' + k + '"></label>';
    }).join("") + "</div>";
    function val(k) { var v = parseFloat(root.querySelector("[name=" + k + "]").value); return isFinite(v) ? v : NaN; }
    function run() {
      var d = {}; KEYS.forEach(function (k) { d[k] = val(k); });
      var green = 0, have = 0; SECT.forEach(function (k) { if (isFinite(d[k])) { have++; if (d[k] > 0) green++; } });
      var wl = wavg(d), spy = d.SPY, rsp = d.RSP, mood = "–", cls = "";
      if (isFinite(spy) && isFinite(rsp)) {
        if (spy > 0 && rsp <= FLAT) { mood = "Narrow up"; cls = "sb-w"; }
        else if (spy > 0) { mood = "Broad up"; cls = "sb-p"; }
        else if (spy < 0 && rsp >= -FLAT) { mood = "Narrow down"; cls = "sb-w"; }
        else if (spy < 0) { mood = "Broad down"; cls = "sb-n"; }
        else mood = "Flat";
      }
      var heavy = ["XLK", "SMH", "XLC"].filter(function (k) { return isFinite(d[k]); });
      var hUp = heavy.filter(function (k) { return d[k] > 0; }).length;
      out.innerHTML = [["SPY vs RSP", mood, cls], ["Sectors green", have ? green + " of " + have : "–", ""], ["Weighted breadth", isFinite(wl) ? pc(wl) : "–", wl > 0 ? "sb-p" : wl < 0 ? "sb-n" : ""]]
        .map(function (q) { return "<div><span>" + q[0] + "</span><b" + (q[2] ? ' class="' + q[2] + '"' : "") + ">" + q[1] + "</b></div>"; }).join("");
      var msg = "";
      if (mood === "Narrow up") msg = "The index is green but the equal-weight version isn't: a few big names are carrying it. Trust it less and size down; it isn't an automatic short.";
      else if (mood === "Broad up") msg = green >= 9 ? "Broad: the index and the equal-weight version are up together and most sectors are green. The move has support. You still need your setup." : "SPY and RSP are up together, but only " + green + " sectors are green. Check whether the heavy ones are confirming.";
      else if (mood === "Narrow down") msg = "The index is red but the equal-weight version isn't: the selling is in a few big names (our mirror of the video's rule).";
      else if (mood === "Broad down") msg = "Broad selling: the index and the equal-weight version are both down.";
      if (heavy.length === 3) msg += " Heavy three (XLK, SMH, XLC): " + hUp + " of 3 green.";
      read.textContent = msg;
    }
    inBox.addEventListener("input", run);
    root.querySelectorAll("[data-day]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = DAYS[b.getAttribute("data-day")];
        KEYS.forEach(function (k) { root.querySelector("[name=" + k + "]").value = d[k].toFixed(2); });
        root.querySelectorAll("[data-day]").forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        run();
      });
    });
    root.querySelector('[data-day="aug27"]').click();
  }

  var SPECS = { narrow: narrowSpec };
  if (typeof broadSpec === "function") SPECS.broad = broadSpec;
  if (typeof breakoutSpec === "function") SPECS.breakout = breakoutSpec;
  document.querySelectorAll("[data-br-anim]").forEach(function (root) {
    var f = SPECS[root.getAttribute("data-br-anim")];
    if (f) player(root, f());
  });
  document.querySelectorAll("[data-br-fig=weights]").forEach(drawWeights);
  document.querySelectorAll("[data-br-calc]").forEach(initCalc);
})();
