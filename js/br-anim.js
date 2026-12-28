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
  /* 5-minute bars, 9:30-3:55 (78 bars), from Bryant's download. Nov 9: % from the open; W = weighted breadth. */
  var NOV9 = {"SMH":[0.7,1.2,1.88,2.61,2.88,3.27,2.87,3.1,3.63,3.6,3.33,3.6,3.76,3.4,3.76,4.01,4.37,4.85,4.51,4.26,4.04,4.07,3.94,3.57,3.39,3.58,3.88,4.18,4.25,4.16,4.3,4.55,4.53,4.4,4.34,4.34,4.53,4.45,4.32,4.42,4.27,4.27,4.1,4.12,4.18,4.01,4.01,4.18,4.26,4.2,4.29,4.54,4.43,4.36,4.21,4.15,4.03,4.0,4.03,3.91,4.06,4.81,4.65,4.51,4.38,4.59,4.53,4.64,5.07,5.17,5.24,5.34,5.3,5.29,5.16,5.21,4.56,4.82],"XLK":[0.47,0.78,1.26,1.8,1.83,2.02,1.88,1.88,2.19,2.29,2.19,2.43,2.5,2.28,2.43,2.57,2.83,3.13,2.85,2.75,2.6,2.62,2.54,2.28,2.19,2.25,2.46,2.63,2.71,2.72,2.78,2.94,2.97,2.94,2.94,2.98,3.03,2.94,2.87,2.93,2.83,2.8,2.71,2.71,2.76,2.61,2.6,2.7,2.73,2.74,2.83,3.0,2.92,2.9,2.87,2.86,2.82,2.76,2.78,2.67,2.78,3.31,3.23,3.12,3.04,3.18,3.16,3.23,3.46,3.47,3.54,3.6,3.49,3.47,3.38,3.46,3.15,3.18],"XLY":[0.89,1.36,1.45,1.09,1.25,1.14,1.24,1.04,0.89,0.96,0.94,0.81,0.88,1.08,0.92,1.04,1.04,1.06,0.89,0.98,0.91,0.94,0.96,0.94,0.91,0.98,1.08,1.04,0.96,1.04,1.09,1.19,1.18,1.15,1.17,1.22,1.26,1.24,1.23,1.27,1.29,1.34,1.33,1.31,1.29,1.3,1.27,1.27,1.33,1.3,1.29,1.37,1.36,1.37,1.36,1.34,1.37,1.27,1.26,1.25,1.29,1.62,1.6,1.58,1.53,1.67,1.64,1.65,1.72,1.68,1.65,1.7,1.59,1.57,1.52,1.47,1.33,1.07],"XLC":[0.47,0.89,1.05,0.84,0.7,0.55,0.77,0.75,0.83,0.79,0.84,0.74,0.75,0.75,0.68,0.77,0.81,0.95,0.93,0.86,0.77,0.69,0.73,0.68,0.64,0.67,0.78,0.7,0.64,0.69,0.72,0.8,0.78,0.81,0.82,0.79,0.84,0.74,0.74,0.82,0.85,0.83,0.87,0.79,0.86,0.83,0.73,0.78,0.83,0.83,0.82,0.81,0.82,0.88,0.91,0.97,1.03,0.94,0.96,0.96,1.01,1.17,1.11,1.11,1.08,1.1,1.19,1.18,1.27,1.31,1.35,1.28,1.08,1.18,1.03,1.18,1.22,1.0],"XLF":[-0.45,-0.54,-0.29,-0.34,-0.2,-0.29,-0.03,-0.04,-0.09,-0.08,0.02,-0.18,-0.18,0.01,-0.09,0.0,0.11,0.1,0.1,0.18,0.23,0.31,0.25,0.37,0.37,0.36,0.4,0.42,0.34,0.4,0.46,0.5,0.51,0.56,0.56,0.6,0.61,0.63,0.62,0.64,0.67,0.73,0.81,0.81,0.84,0.87,0.79,0.76,0.8,0.82,0.79,0.83,0.85,0.82,0.81,0.76,0.79,0.67,0.67,0.56,0.61,0.81,0.87,0.84,0.77,0.88,0.84,0.82,0.85,0.82,0.8,0.74,0.74,0.75,0.68,0.62,0.54,0.42],"XLV":[-0.33,-0.29,-0.42,-0.32,-0.04,-0.13,0.04,-0.13,-0.26,-0.12,0.07,-0.03,-0.05,0.1,0.13,0.21,0.22,0.1,0.13,0.19,0.2,0.24,0.24,0.35,0.46,0.48,0.58,0.59,0.57,0.56,0.52,0.5,0.52,0.63,0.64,0.66,0.67,0.68,0.77,0.81,0.86,0.9,0.97,1.09,1.19,1.24,1.15,1.2,1.2,1.18,1.14,1.2,1.2,1.18,1.2,1.13,1.18,1.14,1.11,1.09,1.15,1.24,1.23,1.23,1.15,1.23,1.25,1.27,1.24,1.14,1.19,1.17,1.09,1.14,1.06,1.06,1.09,1.03],"XLI":[-0.01,0.48,0.65,0.69,0.84,0.62,1.06,0.95,1.04,1.09,1.05,1.12,1.13,1.22,1.23,1.29,1.34,1.44,1.5,1.43,1.47,1.59,1.56,1.65,1.63,1.62,1.76,1.77,1.7,1.74,1.79,1.84,1.85,1.8,1.76,1.83,1.85,1.73,1.76,1.82,1.85,1.88,1.9,1.89,1.89,1.97,1.92,1.97,2.03,2.0,1.95,2.0,2.01,2.0,1.94,1.89,1.84,1.76,1.79,1.73,1.77,2.15,2.12,2.09,2.07,2.23,2.23,2.3,2.33,2.27,2.32,2.34,2.17,2.1,2.02,1.96,1.86,1.88],"XLP":[-0.14,0.02,-0.17,-0.33,-0.3,-0.22,-0.14,-0.11,-0.19,-0.1,-0.11,-0.14,-0.15,0.06,0.02,0.11,0.04,-0.07,-0.04,-0.02,0.0,0.09,0.03,0.15,0.24,0.22,0.27,0.28,0.24,0.22,0.28,0.37,0.32,0.26,0.28,0.32,0.34,0.41,0.49,0.48,0.54,0.6,0.65,0.64,0.68,0.73,0.74,0.77,0.79,0.81,0.8,0.81,0.81,0.81,0.84,0.88,0.9,0.86,0.84,0.81,0.8,0.81,0.77,0.8,0.79,0.77,0.77,0.8,0.8,0.77,0.8,0.79,0.77,0.78,0.84,0.91,0.88,0.75],"XLE":[-0.09,-0.11,0.75,0.69,0.66,0.51,0.73,0.78,0.91,0.76,0.86,0.86,0.8,0.7,0.83,0.81,0.95,1.15,1.23,1.18,1.21,1.33,1.44,1.49,1.49,1.5,1.52,1.67,1.52,1.38,1.31,1.41,1.45,1.51,1.58,1.61,1.57,1.53,1.46,1.43,1.45,1.46,1.45,1.37,1.39,1.22,1.17,1.12,1.14,1.0,1.05,0.96,0.91,0.9,0.94,0.92,1.03,0.96,1.01,0.92,1.0,0.65,0.29,0.34,0.43,0.37,0.49,0.48,0.64,0.75,1.0,1.0,1.14,1.18,1.19,1.23,1.22,1.17],"XLU":[-1.05,-0.69,-0.66,-0.54,-0.55,-0.58,-0.29,-0.3,-0.47,-0.43,-0.39,-0.32,-0.29,-0.06,-0.05,0.05,0.13,0.0,0.1,0.13,0.2,0.33,0.32,0.35,0.45,0.39,0.47,0.47,0.35,0.37,0.45,0.5,0.49,0.46,0.4,0.45,0.52,0.6,0.58,0.56,0.64,0.68,0.7,0.72,0.81,0.81,0.74,0.72,0.65,0.74,0.68,0.7,0.7,0.74,0.77,0.8,0.76,0.76,0.77,0.69,0.66,0.69,0.62,0.58,0.61,0.66,0.66,0.72,0.68,0.68,0.71,0.69,0.56,0.49,0.46,0.41,0.47,0.37],"XLRE":[-0.28,0.26,0.0,-0.14,-0.04,0.0,0.29,0.36,0.16,0.35,0.43,0.52,0.44,0.63,0.63,0.72,0.68,0.58,0.54,0.55,0.65,0.65,0.64,0.64,0.71,0.73,0.79,0.75,0.71,0.71,0.73,0.82,0.8,0.74,0.65,0.66,0.75,0.78,0.8,0.83,0.96,0.99,1.06,1.06,1.11,1.07,1.02,1.03,1.07,1.08,1.0,1.01,1.05,0.99,0.99,0.92,0.93,0.82,0.8,0.77,0.82,0.85,0.84,0.91,0.83,0.94,0.92,0.99,0.92,0.83,0.84,0.85,0.78,0.64,0.64,0.71,0.66,0.49],"XLB":[-0.27,0.07,0.11,0.0,-0.06,-0.19,0.16,-0.02,-0.05,0.06,0.15,0.03,0.04,0.22,0.15,0.19,0.17,0.17,0.26,0.3,0.31,0.41,0.37,0.43,0.43,0.38,0.54,0.51,0.44,0.51,0.54,0.56,0.57,0.54,0.55,0.58,0.64,0.64,0.67,0.67,0.73,0.77,0.81,0.85,0.88,0.93,0.95,0.99,1.0,0.94,0.85,0.9,0.91,0.93,0.87,0.85,0.88,0.79,0.8,0.77,0.78,1.06,1.04,1.04,0.99,1.14,1.11,1.06,1.11,1.02,1.07,1.11,0.9,0.76,0.72,0.65,0.48,0.38],"SPY":[0.19,0.4,0.63,0.69,0.77,0.78,0.88,0.83,0.91,0.97,0.96,0.97,1.02,1.01,1.05,1.12,1.21,1.31,1.18,1.16,1.08,1.11,1.08,1.03,1.02,1.05,1.17,1.22,1.21,1.24,1.28,1.37,1.38,1.38,1.38,1.42,1.45,1.4,1.38,1.43,1.41,1.41,1.41,1.41,1.44,1.39,1.34,1.38,1.41,1.41,1.43,1.52,1.49,1.47,1.47,1.46,1.46,1.4,1.4,1.34,1.4,1.67,1.62,1.58,1.52,1.62,1.61,1.65,1.75,1.74,1.77,1.78,1.7,1.69,1.62,1.66,1.52,1.44],"W":[0.166,0.429,0.676,0.813,0.884,0.888,0.982,0.933,1.024,1.089,1.085,1.12,1.151,1.158,1.183,1.285,1.405,1.521,1.415,1.392,1.337,1.38,1.344,1.283,1.261,1.291,1.419,1.48,1.464,1.491,1.53,1.623,1.635,1.635,1.632,1.667,1.703,1.657,1.643,1.687,1.672,1.684,1.679,1.678,1.721,1.676,1.632,1.683,1.713,1.712,1.724,1.81,1.782,1.773,1.763,1.745,1.748,1.673,1.684,1.616,1.681,1.983,1.936,1.892,1.837,1.938,1.937,1.972,2.076,2.063,2.106,2.118,2.022,2.018,1.944,1.971,1.827,1.759]};
  /* Aug 28: SPY [o,h,l,c] (the 3:05 bar's 774.18 high is one stray print, far off every bar around it: drawn to 769.40); XLK and SMH % from the open */
  var AUG28 = {"bars":[[771.76,772.09,771.47,772.0],[772.02,772.44,771.73,772.24],[772.26,772.84,772.16,772.58],[772.58,772.87,771.99,772.14],[772.19,772.19,771.67,771.72],[771.73,772.37,771.63,771.78],[771.79,773.13,771.25,771.75],[771.74,771.79,770.62,771.0],[770.99,771.1,769.77,770.28],[770.24,771.74,770.12,771.43],[771.41,772.23,770.98,771.59],[771.59,771.69,770.59,771.3],[771.3,772.16,770.9,772.14],[772.14,772.72,772.0,772.33],[772.33,773.56,772.3,773.39],[773.43,773.86,773.2,773.86],[773.86,774.7,773.78,774.54],[774.53,775.04,774.46,774.96],[774.98,775.3,774.76,774.91],[774.9,775.04,774.1,774.24],[774.24,774.44,773.82,774.2],[774.19,774.67,774.19,774.3],[774.31,774.9,774.3,774.83],[774.82,775.22,774.73,774.95],[774.97,775.0,774.45,774.46],[774.46,774.61,773.57,773.65],[773.66,773.66,772.67,772.82],[772.82,773.03,772.17,772.29],[772.29,772.49,771.47,772.1],[772.1,772.13,770.83,771.07],[771.09,771.23,770.46,770.81],[770.8,771.65,770.75,771.56],[771.54,771.59,770.95,770.98],[770.99,771.23,769.75,770.18],[770.18,770.36,769.13,769.5],[769.47,769.88,769.31,769.6],[769.6,770.52,769.58,769.64],[769.65,770.62,769.64,770.34],[770.33,770.36,769.54,769.67],[769.68,770.61,769.65,770.42],[770.41,770.7,769.83,769.94],[769.93,770.1,769.68,769.69],[769.68,769.71,768.66,769.0],[769.0,769.01,768.47,768.49],[768.48,769.35,768.31,769.35],[769.35,769.41,768.94,769.13],[769.13,769.22,768.58,768.98],[768.98,769.33,768.77,768.82],[768.84,769.46,768.72,769.34],[769.34,769.5,768.6,768.66],[768.66,769.16,768.64,769.07],[769.05,769.73,768.89,769.66],[769.66,769.74,769.42,769.5],[769.5,769.58,769.08,769.54],[769.56,769.8,769.34,769.52],[769.5,769.75,769.34,769.57],[769.58,769.78,769.2,769.22],[769.23,769.53,769.14,769.41],[769.41,769.57,768.93,769.07],[769.06,769.33,768.89,769.06],[769.05,769.48,769.0,769.37],[769.38,769.58,769.06,769.11],[769.11,769.39,769.03,769.32],[769.27,769.3,768.72,768.77],[768.76,768.76,768.31,768.56],[768.52,768.79,768.37,768.68],[768.68,768.95,768.47,768.8],[768.79,769.4,768.71,769.35],[769.34,769.38,768.99,769.24],[769.22,769.28,769.0,769.21],[769.22,769.52,769.15,769.32],[769.31,769.59,769.29,769.51],[769.51,769.51,769.18,769.4],[769.4,769.58,769.13,769.54],[769.55,769.79,769.53,769.62],[769.6,769.69,769.02,769.24],[769.25,769.78,769.11,769.36],[769.35,769.88,769.07,769.34]],"XLK":[-0.25,0.03,0.1,-0.11,-0.27,-0.24,-0.29,-0.56,-0.71,-0.4,-0.24,-0.2,-0.07,-0.09,0.07,0.05,0.14,0.29,0.18,0.02,0.03,0.07,0.13,0.17,0.09,-0.09,-0.31,-0.47,-0.54,-0.82,-0.97,-0.67,-0.83,-1.04,-1.0,-1.08,-1.14,-0.99,-1.08,-0.83,-0.95,-0.95,-1.16,-1.24,-1.1,-1.11,-1.18,-1.16,-1.03,-1.16,-1.12,-0.92,-0.91,-0.95,-0.99,-1.03,-1.07,-1.04,-1.1,-1.09,-1.03,-1.13,-1.15,-1.21,-1.3,-1.29,-1.29,-1.19,-1.24,-1.2,-1.23,-1.2,-1.17,-1.16,-1.15,-1.19,-1.26,-1.27],"SMH":[-0.46,-0.13,-0.0,-0.36,-0.54,-0.42,-0.47,-0.83,-1.07,-0.76,-0.53,-0.43,-0.34,-0.4,-0.33,-0.43,-0.44,-0.29,-0.5,-0.71,-0.79,-0.79,-0.83,-0.78,-0.95,-1.1,-1.35,-1.61,-1.68,-2.2,-2.38,-1.95,-2.24,-2.46,-2.44,-2.5,-2.62,-2.46,-2.51,-2.17,-2.25,-2.33,-2.6,-2.73,-2.6,-2.56,-2.58,-2.61,-2.44,-2.55,-2.49,-2.26,-2.24,-2.3,-2.47,-2.46,-2.5,-2.47,-2.51,-2.52,-2.43,-2.57,-2.59,-2.69,-2.8,-2.78,-2.72,-2.58,-2.63,-2.58,-2.6,-2.5,-2.54,-2.59,-2.56,-2.58,-2.66,-2.75]};
  function hm(i) { var m = 570 + i * 5; return Math.floor(m / 60) + ":" + ("0" + m % 60).slice(-2); }
  function hm12(i) { var m = 570 + i * 5, h = Math.floor(m / 60); return (h > 12 ? h - 12 : h) + ":" + ("0" + m % 60).slice(-2); }
  function timeAxis(X, y, N, op, n) {
    var s = "";
    (n ? [0, 18, 42, 66] : [0, 6, 18, 30, 42, 54, 66, 77]).forEach(function (i) { if (i < N) s += txt(X(i), y, i === 77 ? "3:55" : hm12(i), C.faint, 11, "middle", null, op); });
    return s;
  }
  function pcAxis(x0, x1, Y, lo, hi, step, op) { return hgrid(x0, x1, Y, lo, hi, step, function (v) { return (v > 0 ? "+" : "") + v.toFixed(1) + "%"; }, op); }

  /* =====================================================================
     2 · November 9: broad, then the line stalls (real 5-minute bars)
     ===================================================================== */
  function broadSpec() {
    var D = NOV9, N = D.SPY.length, PEAK = 17, MARK = 23, BACK = 29;
    var ST = [
      { at: 0, title: "9:30 to 10:55: the lines rise", text: "Semis and tech led from the open; industrials, energy and consumer discretionary were up 1% or more by 10:55. Financials, health care, staples and utilities stayed near their open. The white weighted line reached +1.52% and SPY +1.31%." },
      { at: 4.8, title: "10:55 to noon: the line stalls", text: "The weighted line stopped making new highs. Our flatten rule (no new high for 30 minutes) fires at 11:25, with SPY at +1.03% from the open. This is the stall the video points to." },
      { at: 8.8, title: "The afternoon: it kept grinding up", text: "The video says SPY chopped the rest of the day. On the real 5-minute bars the line made new highs after noon and SPY closed +1.44% from its open, 0.41% above the 11:25 flatten mark." },
      { at: 12.6, title: "What 824 days say", text: "Our test marked the first stall like this on 824 of 1,254 days. From the mark to the close SPY averaged +0.05%, about the same as days still making new highs at the same time (+0.04%). A stall didn't mean the move was over." }
    ];
    function upto(T) { return T < 4.8 ? lerp(0, PEAK, ease(fade(T, 0.3, 4))) : T < 8.8 ? lerp(PEAK, BACK, ease(fade(T, 5, 3))) : lerp(BACK, N - 1, ease(fade(T, 9, 3.2))); }
    return {
      stages: ST, end: 16.5, size: function (n) { return n ? { W: 440, H: 780 } : { W: 1180, H: 580 }; },
      frame: function (T, L) {
        var n = L.narrow, s = "", u = upto(T);
        var x0 = n ? 14 : 46, x1 = n ? L.W - 100 : 1070;
        var X = function (i) { return x0 + (i + 0.5) * (x1 - x0) / N; };
        var top = n ? { y0: 50, y1: 200 } : { y0: 54, y1: 170 }, bot = n ? { y0: 262, y1: L.H - 70 } : { y0: 226, y1: L.H - 62 };
        var Ys = function (v) { return top.y1 - (v + 0.2) / 2.2 * (top.y1 - top.y0); };
        var Yb = function (v) { return bot.y1 - (v + 0.5) / 6.5 * (bot.y1 - bot.y0); };
        s += txt(x0, top.y0 - 20, "SPY, % from the open", C.faint, 12, "start", 600);
        s += pcAxis(x0, x1, Ys, 0, 2, 1);
        s += txt(x0, bot.y0 - 20, n ? "Sectors + weighted line, % from open" : "Sector ETFs (thicker = bigger weight) and the weighted breadth line, % from the open", C.faint, 12, "start", 600);
        s += pcAxis(x0, x1, Yb, 0, 6, 2);
        s += timeAxis(X, bot.y1 + 22, N, 1, n);
        /* stall band */
        var ob = fade(T, 5.2, 0.5);
        if (ob > 0) {
          s += rect(X(PEAK), top.y0 - 6, X(BACK) - X(PEAK), bot.y1 - top.y0 + 6, C.orange, 6, 0.09 * ob);
          if (!n || T < 8.8) s += txt((X(PEAK) + X(BACK)) / 2, top.y0 + 6, "stall", C.orange, 12, "middle", 700, ob);
        }
        var oa = fade(T, 12.6, 0.4), dim = 1 - 0.55 * oa;
        /* SPY line */
        s += poly(series(D.SPY, X, Ys, u), C.blue, 2.4, null, dim);
        /* sector lines */
        ["XLY", "XLC", "XLF", "XLV", "XLI", "XLP", "XLE", "XLU", "XLRE", "XLB"].forEach(function (k) {
          s += poly(series(D[k], X, Yb, u), C.grey, 0.8 + W[k] / 6, null, 0.45 * dim);
        });
        s += poly(series(D.SMH, X, Yb, u), C.purple, 1.8, null, 0.85 * dim);
        s += poly(series(D.XLK, X, Yb, u), C.cyan, 0.8 + 36 / 6, null, 0.75 * dim);
        s += poly(series(D.W, X, Yb, u), C.ink, 3, null, dim);
        var j = Math.min(N - 1, Math.floor(u));
        [["SMH", C.purple], ["XLK", C.cyan], ["W", C.ink]].forEach(function (q, z) {
          var v = D[q[0]][j], y = Yb(v) + (q[0] === "SMH" ? -6 : q[0] === "W" ? 12 : 4);
          s += txt(X(j) + 8, y, (q[0] === "W" ? (n ? "Wtd " : "Weighted ") : q[0] + " ") + pc(v), q[1], 12, "start", 700, dim);
        });
        s += txt(X(j) + 8, Ys(D.SPY[j]) + 4, "SPY " + pc(D.SPY[j]), C.blue, 12, "start", 700, dim);
        /* the flatten mark */
        var om = fade(T, 6.6, 0.4);
        if (om > 0 && u >= MARK) {
          s += dot(X(MARK), Yb(D.W[MARK]), 6, C.orange, om, C.bg);
          s += dot(X(MARK), Ys(D.SPY[MARK]), 5, C.orange, om, C.bg);
          s += line(X(MARK), Ys(D.SPY[MARK]), X(MARK), Yb(D.W[MARK]), C.orange, 1, "3 4", om);
          s += tag(X(MARK) + 10, Yb(D.W[MARK]) + (n ? 26 : 22), "11:25 flatten mark (ours)", C.orange, om, "start");
        }
        var oc = fade(T, 10.8, 0.5) * (1 - oa);
        if (oc > 0) s += tag(X(N - 1), Ys(D.SPY[N - 1]) - 22, "+0.41% after the mark", C.up, oc, "end");
        if (oa > 0) {
          var cx = n ? 20 : 300, cy = n ? 300 : 250, cw = n ? L.W - 40 : 580, ch = n ? 250 : 190;
          s += rect(cx, cy, cw, ch, C.box, 12, 0.96 * oa);
          s += txt(cx + 20, cy + 34, "First stall of the day, 2021-2026", C.dim, 14, "start", 700, oa);
          var rows = [["Days with a stall mark", "824 of 1,254"], ["SPY, mark to close", "+0.05%"], ["Still expanding, same time", "+0.04%"], ["Random up-line bar to close", "−0.21%"]];
          rows.forEach(function (r, i) {
            var y = cy + 72 + i * (n ? 40 : 30);
            s += txt(cx + 20, y, r[0], C.faint, 13, "start", null, oa);
            s += txt(cx + cw - 20, y, r[1], i === 1 ? C.ink : C.dim, 15, "end", 700, oa);
          });
        }
        return s + stamp(L, "Real 5-minute bars · Nov 9, 2026");
      }
    };
  }

  /* =====================================================================
     3 · August 28: the breakout tech didn't join (real 5-minute bars)
     ===================================================================== */
  function breakoutSpec() {
    var D = AUG28, N = D.bars.length, HI = 772.355, POKE = 2, PUSH = 18, UNDER = 27;
    var ST = [
      { at: 0, title: "The level: August 27's high, 772.36", text: "SPY opened at 771.76, just under the prior day's high. It poked above at 9:40 (close 772.58) and slipped back. Tech and semis were at or below their open." },
      { at: 4.2, title: "10:40 to 11:00: the breakout", text: "SPY pushed through the level and reached 775.30 at 11:00, up 0.46% from the open. Underneath, semis never got above their open, and tech barely did (+0.29% at best) while still red on the day." },
      { at: 8.2, title: "11:45: back under", text: "The 11:45 bar closed at 772.29, under the August 27 high, as tech and semis rolled over. The video's \"by 11:45\" matches the real bars." },
      { at: 11.2, title: "The close", text: "SPY closed at 769.34, down 0.23% on the day. Tech closed down 1.55% and semis down 3.47%." },
      { at: 13.8, title: "What 316 breakouts say", text: "Our test: when SPY first closed above the prior day's high without both XLK and SMH above their open, it closed back under 44% of the time, against 36% with them. A real but small gap (81 cases)." }
    ];
    var lo = 768, hi = 776;
    function upto(T) {
      return T < 4.2 ? lerp(0, 12, ease(fade(T, 0.3, 3.4))) : T < 8.2 ? lerp(12, PUSH + 1, ease(fade(T, 4.4, 3))) :
             T < 11.2 ? lerp(PUSH + 1, UNDER, ease(fade(T, 8.4, 2.2))) : lerp(UNDER, N - 1, ease(fade(T, 11.4, 2.2)));
    }
    return {
      stages: ST, end: 17.8, size: function (n) { return n ? { W: 440, H: 780 } : { W: 1180, H: 580 }; },
      frame: function (T, L) {
        var n = L.narrow, s = "", u = upto(T), j = Math.min(N - 1, Math.floor(u));
        var x0 = n ? 14 : 46, x1 = n ? L.W - 100 : 1070;
        var X = function (i) { return x0 + (i + 0.5) * (x1 - x0) / N; };
        var top = n ? { y0: 50, y1: 420 } : { y0: 54, y1: 330 }, bot = n ? { y0: 482, y1: L.H - 70 } : { y0: 384, y1: L.H - 62 };
        var Y = function (v) { return top.y1 - (v - lo) / (hi - lo) * (top.y1 - top.y0); };
        var Yb = function (v) { return bot.y1 - (v + 3) / 3.6 * (bot.y1 - bot.y0); };
        s += txt(x0, top.y0 - 20, "SPY, 5-minute", C.faint, 12, "start", 600);
        s += hgrid(x0, x1, Y, lo, hi, 2, function (v) { return v.toFixed(0); });
        s += line(x0, Y(HI), x1, Y(HI), C.gold, 1.4, "6 4");
        s += txt(x0 + 4, Y(HI) - 8, "Aug 27 high 772.36", C.gold, 12, "start", 600);
        var bw = Math.max(2.2, (x1 - x0) / N * 0.62);
        for (var i = 0; i <= j; i++) s += candle(X(i), Y, D.bars[i], i < j ? 1 : Math.min(1, (u - j) * 1.4 + 0.3), bw);
        /* lower panel */
        s += txt(x0, bot.y0 - 20, n ? "XLK and SMH, % from the open" : "XLK (tech) and SMH (semis), % from the open", C.faint, 12, "start", 600);
        s += pcAxis(x0, x1, Yb, -2, 0, 1);
        s += line(x0, Yb(0), x1, Yb(0), C.dim, 1.2, null, 0.6);
        s += poly(series(D.XLK, X, Yb, u), C.cyan, 2.6);
        s += poly(series(D.SMH, X, Yb, u), C.purple, 2.6);
        s += txt(X(j) + 8, Yb(D.XLK[j]) - 4, "XLK " + pc(D.XLK[j]), C.cyan, 12, "start", 700);
        s += txt(X(j) + 8, Yb(D.SMH[j]) + 14, "SMH " + pc(D.SMH[j]), C.purple, 12, "start", 700);
        s += timeAxis(X, bot.y1 + 22, N, 1, n);
        var op = fade(T, 1.6, 0.4) * (1 - fade(T, 4.2, 0.3));
        if (op > 0) s += tag(X(POKE), Y(D.bars[POKE][1]) - 16, "9:40 poke", C.dim, op, "middle");
        var ob = fade(T, 6.6, 0.4) * (1 - fade(T, 8.2, 0.3));
        if (ob > 0) {
          s += tag(X(PUSH), Y(775.3) - 16, "775.30 at 11:00", C.up, ob, "middle");
          s += rect(X(12), bot.y0 - 4, X(PUSH + 1) - X(12), bot.y1 - bot.y0 + 8, C.orange, 6, 0.1 * ob);
          s += tag(X(PUSH + 1) + 6, Yb(-1.8), n ? "semis never above open" : "semis never above their open", C.purple, ob, "start");
        }
        var ou = fade(T, 9.6, 0.4);
        if (ou > 0 && u >= UNDER) {
          s += dot(X(UNDER), Y(D.bars[UNDER][3]), 6, C.dn, ou, C.bg);
          s += n ? tag(x1, Y(D.bars[UNDER][3]) + 46, "11:45 close 772.29: back under", C.dn, ou, "end") : tag(X(UNDER) + 10, Y(D.bars[UNDER][3]) + 22, "11:45 close 772.29: back under", C.dn, ou, "start");
        }
        var oc = fade(T, 12.8, 0.5);
        if (oc > 0) s += tag(X(N - 1), Y(D.bars[N - 1][3]) - 20, "Close 769.34 · −0.23% on the day", C.dn, oc * (1 - fade(T, 13.8, 0.3)), "end");
        var oa = fade(T, 13.8, 0.4);
        if (oa > 0) {
          var cx = n ? 20 : 300, cy = n ? 150 : 110, cw = n ? L.W - 40 : 580, ch = n ? 270 : 200;
          s += rect(cx, cy, cw, ch, C.box, 12, 0.96 * oa);
          s += txt(cx + 20, cy + 34, "First close over the prior day's high, 2021-2026", C.dim, n ? 13 : 14, "start", 700, oa);
          s += txt(cx + cw * 0.62, cy + 64, "closed under", C.faint, 12, "end", null, oa);
          s += txt(cx + cw - 20, cy + 64, "to the close", C.faint, 12, "end", null, oa);
          var rows = [["All 316", "38%", "+0.04%"], ["Tech + semis with it (235)", "36%", "+0.08%"], ["Without them (81)", "44%", "−0.08%"]];
          rows.forEach(function (r, i) {
            var y = cy + 100 + i * (n ? 46 : 34), hl = i === 2;
            s += txt(cx + 20, y, r[0], hl ? C.ink : C.faint, 13, "start", hl ? 700 : null, oa);
            s += txt(cx + cw * 0.62, y, r[1], hl ? C.dn : C.dim, 15, "end", 700, oa);
            s += txt(cx + cw - 20, y, r[2], hl ? C.dn : C.dim, 15, "end", 700, oa);
          });
        }
        return s + stamp(L, "Real 5-minute bars · Aug 28, 2026");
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
