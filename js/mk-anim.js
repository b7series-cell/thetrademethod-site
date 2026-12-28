/* =====================================================================
   mk-anim.js — the walkthroughs, calculator and stepper on
   markov-regime.html (Lewis Jackson's Markov regime video):

     [data-mk-anim="label"|"matrix"|"power"]
     [data-mk-calc="signal"]   [data-mk-steps="method"]

   Player, drawing helpers and stepper copied from ph-anim.js (each chart
   redraws in a narrow layout on a phone). The price path is made up; the
   3x3 counts are the video's on-screen teaching numbers (7:13); the
   powers of the table are our math.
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
     1 · Label every day from its 20-day return (made-up price path)
     ===================================================================== */
  var STC = { 2: C.up, 1: C.grey, 0: C.dn };
  var STN = { 2: "Bull", 1: "Sideways", 0: "Bear" };
  function pricePath() {
    var r = rng(7), p = 100, out = [];
    var legs = [[30, 0.0004, 0.009], [22, 0.0042, 0.008], [14, 0.0002, 0.009], [22, -0.0075, 0.009], [16, 0.001, 0.009]];
    legs.forEach(function (lg) { for (var i = 0; i < lg[0]; i++) { p *= 1 + lg[1] + (r() - 0.5) * 2 * lg[2]; out.push(p); } });
    return out;
  }
  function labelSpec() {
    var PX = pricePath(), N = PX.length, R20 = [], LAB = [];
    for (var i = 0; i < N; i++) {
      if (i < 20) { R20.push(null); LAB.push(null); continue; }
      var v = PX[i] / PX[i - 20] - 1; R20.push(v * 100); LAB.push(v > 0.05 ? 2 : v < -0.05 ? 0 : 1);
    }
    var lo = Math.min.apply(null, PX) * 0.97, hi = Math.max.apply(null, PX) * 1.02;
    var rlo = -14, rhi = 14;
    var PICK = 0; for (var k = 20; k < N; k++) if (LAB[k] === 2 && R20[k] > 7) { PICK = k; break; }
    var ST = [
      { at: 0, title: "One price, one day at a time", text: "Start with a daily chart. The video uses Bitcoin; any asset works. This price path is made up." },
      { at: 3.2, title: "Add up the last 20 days", text: "For each day, take the return over the last 20 days. The video's examples: twenty days of +1% is about +20%; fifteen up 1% and five down 1% is about +10%. Both are Bull." },
      { at: 7, title: "Over +5%: Bull", text: "A 20-day return above +5% labels the day Bull (the video says 5% or more; its code uses more than 5%)." },
      { at: 9.6, title: "Under −5%: Bear", text: "A 20-day return below −5% labels the day Bear." },
      { at: 12, title: "Everything between: Sideways", text: "Anything between −5% and +5% is Sideways. Every day from the 20th on now has a label. The first 20 days can't be labelled yet." }
    ];
    return {
      stages: ST, end: 15.5, size: function (n) { return n ? { W: 440, H: 680 } : { W: 1180, H: 560 }; },
      frame: function (T, L) {
        var n = L.narrow, s = "";
        var g1 = n ? { x0: 14, x1: L.W - 52, y0: 150, y1: 380 } : { x0: 46, x1: 760, y0: 60, y1: 300 };
        var g2 = n ? { x0: 14, x1: L.W - 52, y0: 450, y1: L.H - 50 } : { x0: 46, x1: 760, y0: 360, y1: L.H - 50 };
        var X = function (i) { return g1.x0 + (i + 0.5) * (g1.x1 - g1.x0) / N; };
        var Y = function (v) { return g1.y1 - (v - lo) / (hi - lo) * (g1.y1 - g1.y0); };
        var Y2 = function (v) { return g2.y1 - (v - rlo) / (rhi - rlo) * (g2.y1 - g2.y0); };
        var bw = (g1.x1 - g1.x0) / N;
        s += txt(g1.x0, g1.y0 - 18, n ? "Price, daily (made up)" : "Price, daily bars (made-up path)", C.faint, 12, "start", 600);
        // ribbon of labels under the price
        var shown = { 2: fade(T, 7, 0.6), 0: fade(T, 9.6, 0.6), 1: fade(T, 12, 0.6) };
        for (var i = 20; i < N; i++) {
          var o = shown[LAB[i]];
          if (o > 0) s += rect(X(i) - bw / 2, g1.y0, bw + 0.4, g1.y1 - g1.y0, STC[LAB[i]], 0, 0.16 * o);
        }
        var cp = track([[0, 0], [0.3, 0], [2.8, N - 1]], T);
        s += poly(series(PX, X, Y, cp), C.ink, 2.2);
        // 20-day bracket
        var ob = win(T, 3.4, 7);
        if (ob > 0 && PICK) {
          s += rect(X(PICK - 20), g1.y0, X(PICK) - X(PICK - 20), g1.y1 - g1.y0, C.blue, 0, 0.12 * ob);
          s += line(X(PICK - 20), Y(PX[PICK - 20]), X(PICK), Y(PX[PICK]), C.blue, 2, "5 4", ob);
          s += dot(X(PICK - 20), Y(PX[PICK - 20]), 5, C.blue, ob) + dot(X(PICK), Y(PX[PICK]), 5, C.blue, ob);
          s += tag(X(PICK), Y(PX[PICK]) - 20, "20 days: +" + R20[PICK].toFixed(1) + "%", C.blue, ob, "middle");
        }
        // lower panel: the 20-day return
        var o2 = fade(T, 3.2, 0.5);
        if (o2 > 0) {
          s += txt(g2.x0, g2.y0 - 14, "20-day return", C.faint, 12, "start", 600, o2);
          s += rect(g2.x0, Y2(rhi), g2.x1 - g2.x0, Y2(5) - Y2(rhi), C.up, 0, 0.08 * o2);
          s += rect(g2.x0, Y2(-5), g2.x1 - g2.x0, Y2(rlo) - Y2(-5), C.dn, 0, 0.08 * o2);
          [[5, "+5%", C.up], [0, "0%", C.faint], [-5, "−5%", C.dn]].forEach(function (q) {
            s += line(g2.x0, Y2(q[0]), g2.x1, Y2(q[0]), q[2], 1, q[0] ? "5 4" : null, o2);
            s += txt(g2.x1 + 6, Y2(q[0]) + 4, q[1], q[2], 11, "start", null, o2);
          });
          var rp = track([[3.2, 20], [6.6, N - 1]], T), pts = [];
          for (var j = 20; j < N && j <= rp; j++) pts.push([X(j), Y2(Math.max(rlo, Math.min(rhi, R20[j])))]);
          s += poly(pts, C.blue, 2.2, null, o2);
          for (var m = 20; m < N && m <= rp; m++) {
            var om = shown[LAB[m]];
            if (om > 0) s += dot(X(m), Y2(Math.max(rlo, Math.min(rhi, R20[m]))), 2.6, STC[LAB[m]], om);
          }
          s += txt(X(10), Y2(10), n ? "no label yet" : "first 20 days: no label yet", C.faint, 11, "middle", null, o2);
        }
        // legend
        var lx = n ? 14 : 800, ly = n ? 30 : 70;
        if (!n) {
          s += notes({ n: false }, T, [
            [["A daily chart", "Bitcoin in the video;", "any asset works."], C.ink, 0.3, 3.2],
            [["Last 20 days", "Up more than 5%: Bull.", "Down more than 5%: Bear."], C.blue, 3.4, 7],
            [["Bull", "20-day return over +5%."], C.up, 7.2, 9.6],
            [["Bear", "20-day return under −5%."], C.dn, 9.8, 12],
            [["Every day labelled", "Bull, Sideways or Bear,", "from day 20 on."], C.grey, 12.2, null]
          ]);
        } else {
          var k = 0; [[2, 7], [1, 12], [0, 9.6]].forEach(function (q) {
            var o = fade(T, q[1], 0.5); if (o <= 0) return;
            s += tag(lx + k * 140, ly + 10, STN[q[0]], STC[q[0]], o, "start"); k++;
          });
        }
        return s + stamp(L, n ? "Made-up price path" : "Made-up price path · the video's rule: 20 days, ±5%");
      }
    };
  }

  /* =====================================================================
     2 · Counts into a 3x3 table (the video's teaching numbers, 7:13)
     rows = today, columns = tomorrow, order Bull, Sideways, Bear
     ===================================================================== */
  var CNT = [[16, 3, 1], [4, 10, 6], [1, 4, 15]];
  var ORD = [2, 1, 0];
  function matrixSpec() {
    var ST = [
      { at: 0, title: "Count every change", text: "Go through the history and count what happened the day after each state. The video's on-screen example: after 20 Bull days, 16 were Bull again, 3 Sideways and 1 Bear." },
      { at: 4, title: "Counts become odds", text: "Divide each row by its total. Each row now adds up to 100%, because tomorrow has to be one of the three." },
      { at: 7.5, title: "The diagonal: how sticky each state is", text: "The cells from top left to bottom right are the odds of staying put: 80% Bull to Bull, 50% Sideways to Sideways, 75% Bear to Bear. Trends tend to persist." },
      { at: 11, title: "Read only today's row", text: "If today is Bull, tomorrow is 80% Bull, 15% Sideways, 5% Bear. That's the Markov idea: only today's state decides the odds." }
    ];
    return {
      stages: ST, end: 14.5, size: function (n) { return n ? { W: 440, H: 640 } : { W: 1180, H: 520 }; },
      frame: function (T, L) {
        var n = L.narrow, s = "";
        var x0 = n ? 96 : 230, y0 = n ? 120 : 110, cw = n ? 108 : 150, ch = n ? 92 : 100, gap = 8;
        var toPct = ease(fade(T, 4.2, 1.2)), diag = fade(T, 7.6, 0.5), row = fade(T, 11.1, 0.5);
        s += txt(x0 + 1.5 * (cw + gap), y0 - 46, "Tomorrow", C.faint, 12, "middle", 600);
        s += txt(n ? 18 : x0 - 120, y0 - 46, "Today", C.faint, 12, "start", 600);
        ORD.forEach(function (st, c) { s += txt(x0 + c * (cw + gap) + cw / 2, y0 - 16, STN[st], STC[st], 14, "middle", 700); });
        ORD.forEach(function (from, r) {
          var y = y0 + r * (ch + gap), tot = CNT[r][0] + CNT[r][1] + CNT[r][2];
          var dimRow = row > 0 && r !== 0 ? 1 - 0.65 * row : 1;
          s += txt(x0 - 14, y + ch / 2 + 5, STN[from], STC[from], 14, "end", 700, dimRow);
          ORD.forEach(function (to, c) {
            var x = x0 + c * (cw + gap), isD = r === c;
            s += rect(x, y, cw, ch, isD && diag > 0 ? STC[from] : C.box, 10, (isD ? 0.25 * diag + (1 - diag) : 1) * dimRow);
            var cnt = CNT[r][c], pct = Math.round(cnt / tot * 100);
            var o1 = 1 - toPct, o2 = toPct;
            if (o1 > 0) s += txt(x + cw / 2, y + ch / 2 + 8, String(cnt), C.ink, 26, "middle", 700, o1 * dimRow);
            if (o2 > 0) {
              s += txt(x + cw / 2, y + ch / 2 + 4, pct + "%", isD && diag > 0 ? C.ink : C.dim, 26, "middle", 800, o2 * dimRow);
              s += txt(x + cw / 2, y + ch - 12, "n=" + cnt, C.faint, 11, "middle", null, o2 * dimRow);
            }
          });
          var sumO = fade(T, 5.2, 0.5) * dimRow;
          if (!n) s += txt(x0 + 3 * (cw + gap) + 14, y + ch / 2 + 5, (toPct > 0.5 ? "= 100%" : "= " + tot + " days"), C.faint, 13, "start", 600, Math.max(0.6, sumO));
        });
        if (!n) {
          s += notes({ n: false }, T, [
            [["Count the days after", "After 20 Bull days:", "16 Bull, 3 Sideways, 1 Bear."], C.ink, 0.3, 4],
            [["Rows add to 100%", "16 of 20 = 80%.", "Something has to happen."], C.blue, 4.2, 7.5],
            [["Stickiness", "Staying put: 80%, 50%, 75%.", "Bull and Bear are sticky."], C.up, 7.7, 11],
            [["Today is Bull", "Tomorrow: 80% Bull,", "15% Sideways, 5% Bear."], C.up, 11.2, null]
          ]);
        } else {
          var cap = T < 4 ? "Counts of the next day" : T < 7.5 ? "Each row ÷ its total = odds" : T < 11 ? "Diagonal = stickiness" : "Today Bull: 80 / 15 / 5";
          s += txt(L.W / 2, 50, cap, C.ink, 15, "middle", 700);
        }
        return s + stamp(L, n ? "Video's teaching numbers (7:13)" : "The video's on-screen teaching numbers (7:13), not a real market");
      }
    };
  }

  /* =====================================================================
     3 · Multiply the table by itself: n-day odds fade to the long-run mix
     ===================================================================== */
  function matMul(A, B) { var R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) for (var k = 0; k < 3; k++) R[i][j] += A[i][k] * B[k][j]; return R; }
  function matPow(P, n) { var R = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]; for (var i = 0; i < n; i++) R = matMul(R, P); return R; }
  var PT = CNT.map(function (r) { var t = r[0] + r[1] + r[2]; return r.map(function (x) { return x / t; }); });
  function powerSpec() {
    var STEPS = [1, 2, 3, 5, 10, 28];
    var M = STEPS.map(function (k) { return matPow(PT, k); });
    var ST = [
      { at: 0, title: "1 day ahead: today's row", text: "Same table as above. Starting Bull, tomorrow is 80% Bull. Starting Bear, 75% Bear. The three bars look very different." },
      { at: 3.5, title: "2 days: square the table", text: "Bull in two days is 67%, not the 64% on the video's slide. 0.8 × 0.8 = 0.64 only counts staying Bull both days; Bull → Sideways → Bull and Bull → Bear → Bull add 3.25%." },
      { at: 7.5, title: "3, 5 and 10 days: the edge fades", text: "Multiply again and again. By 10 days the three starting points look alike: today's state hardly matters any more." },
      { at: 11, title: "28 days: the long-run mix", text: "By 28 days every row is the same: about 36% Bull, 26% Sideways, 38% Bear. That's the stationary distribution, the share of days each state gets in the long run. It isn't tiny 0.2% odds, as the video says; it just stops depending on today." }
    ];
    var at = [0, 3.5, 7.5, 8.7, 9.9, 11];
    return {
      stages: ST, end: 15, size: function (n) { return n ? { W: 440, H: 640 } : { W: 1180, H: 500 }; },
      frame: function (T, L) {
        var n = L.narrow, s = "";
        var k = 0; for (var q = 0; q < at.length; q++) if (T >= at[q]) k = q;
        var m = ease(fade(T, at[k], 0.9)), A = M[Math.max(0, k - 1)], B = M[k];
        var x0 = n ? 20 : 200, x1 = n ? L.W - 20 : 780, y0 = n ? 170 : 120, bh = n ? 70 : 62, gap = n ? 70 : 44;
        s += txt(n ? L.W / 2 : x0, n ? 70 : 64, STEPS[k] + (STEPS[k] === 1 ? " day ahead" : " days ahead"), C.ink, n ? 26 : 30, n ? "middle" : "start", 800);
        if (!n) s += txt(x1, 64, "table × itself " + STEPS[k] + (STEPS[k] === 1 ? " time" : " times"), C.faint, 13, "end", 600);
        ORD.forEach(function (from, r) {
          var y = y0 + r * (bh + gap), x = x0, ri = r;
          s += txt(x0, y - 10, "Today " + STN[from] + " →", STC[from], 13, "start", 700);
          ORD.forEach(function (to, c) {
            var v = lerp(A[ri][c], B[ri][c], m), w = (x1 - x0) * v;
            s += rect(x, y, Math.max(0, w - 2), bh, STC[to], 6, 0.85);
            if (w > 44) s += txt(x + w / 2, y + bh / 2 + 6, Math.round(v * 100) + "%", "#000", 15, "middle", 800);
            x += w;
          });
        });
        var o3 = fade(T, 11.3, 0.6);
        if (o3 > 0) {
          var yy = y0 + 3 * (bh + gap) - (n ? 26 : 14);
          s += txt(n ? L.W / 2 : x0, yy, "Every row: about 36% Bull · 26% Sideways · 38% Bear", C.gold, 14, n ? "middle" : "start", 700, o3);
        }
        if (!n) {
          s += notes({ n: false }, T, [
            [["Tomorrow", "Each row is today's", "row of the table."], C.ink, 0.3, 3.5],
            [["Two days: 67%", "0.8 × 0.8 = 64% is one path.", "Two more paths add 3.25%."], C.gold, 3.7, 7.5],
            [["The edge fades", "The rows drift together", "as the days pile up."], C.blue, 7.7, 11],
            [["Long-run mix", "Same answer from any start:", "36% / 26% / 38%."], C.gold, 11.2, null]
          ]);
        }
        return s + stamp(L, n ? "Video's teaching table · our math" : "The video's teaching table (7:13) · the powers are our math");
      }
    };
  }

  var SPECS = { label: labelSpec, matrix: matrixSpec, power: powerSpec };
  document.querySelectorAll("[data-mk-anim]").forEach(function (root) {
    var f = SPECS[root.getAttribute("data-mk-anim")];
    if (f) player(root, f());
  });

  /* =====================================================================
     Calculator: Bull minus Bear, and what it means for size
     ===================================================================== */
  function num(root, n) { var el = root.querySelector("[name=" + n + "]"); return el ? parseFloat(el.value) : NaN; }
  function cells(list) { return '<div class="calc-out">' + list.map(function (q) { return "<div><span>" + q[0] + "</span><b" + (q[2] ? ' class="' + q[2] + '"' : "") + ">" + q[1] + "</b></div>"; }).join("") + "</div>"; }
  document.querySelectorAll("[data-mk-calc]").forEach(function (root) {
    var out = root.querySelector("[data-calc-out]");
    function run() {
      var bu = num(root, "bull"), be = num(root, "bear"), acct = num(root, "acct");
      if (![bu, be, acct].every(isFinite) || bu < 0 || be < 0 || acct <= 0) { out.innerHTML = '<p class="calc-note">Fill in every box.</p>'; return; }
      if (bu + be > 100) { out.innerHTML = '<p class="calc-note">Bull and Bear odds can\'t add up to more than 100%.</p>'; return; }
      var sd = 100 - bu - be, sig = bu - be, bias = sig > 0 ? "Long" : sig < 0 ? "Short" : "Flat";
      var full = sig === 0 ? "$0" : usd(acct), prop = usd(Math.abs(sig) / 100 * acct);
      out.innerHTML = cells([["Sideways (the rest)", fmt(sd) + "%"], ["Signal: Bull − Bear", (sig > 0 ? "+" : sig < 0 ? "−" : "") + fmt(Math.abs(sig)) + "%", sig > 0 ? "pos" : sig < 0 ? "neg" : ""],
        ["Direction", bias, sig > 0 ? "pos" : sig < 0 ? "neg" : ""], ["Size if scaled by the signal", sig === 0 ? "$0" : prop + " " + (sig > 0 ? "long" : "short")]]) +
        '<p class="calc-note">' + (sig === 0 ? "Equal odds: no trade. " : "") +
        "The video's code takes the direction only: " + (sig === 0 ? "flat" : full + " " + bias.toLowerCase()) + " for the next day. The video says a bigger number means more money but gives no formula, so the scaled size (signal × account) is ours.</p>";
    }
    root.querySelectorAll("[data-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        var vals = JSON.parse(b.getAttribute("data-preset"));
        Object.keys(vals).forEach(function (k) { var el = root.querySelector("[name=" + k + "]"); if (el) el.value = vals[k]; });
        root.querySelectorAll("[data-preset]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        run();
      });
    });
    root.addEventListener("input", run);
    run();
  });

  /* =====================================================================
     The playbook as a click-through stepper
     ===================================================================== */
  var STEPSETS = {
    method: { label: "The Markov method in five steps", info: [
      { k: "Label", c: C.ink, tag: "Bull, Sideways or Bear, from the 20-day return", fig: { rows: [["Bull", "over +5%"], ["Sideways", "between"], ["Bear", "under −5%"]] } },
      { k: "Count", c: C.blue, tag: "Today → tomorrow, every day of history", fig: { big: "3 × 3", sub: "rows = today, columns = tomorrow, each row 100%", col: C.blue } },
      { k: "Read today", c: C.up, tag: "Only today's row matters", fig: { big: "80 / 15 / 5", sub: "the video's example: today Bull", col: C.up } },
      { k: "Signal", c: C.gold, tag: "Bull odds minus Bear odds", fig: { big: "+45%", sub: "65% Bull − 20% Bear: long (the video's example)", col: C.gold } },
      { k: "Walk forward", c: C.purple, tag: "Rebuild the table every day, past data only", fig: { big: "no peeking", sub: "test it the way you would have traded it", col: C.purple } }
    ] }
  };

  document.querySelectorAll("[data-mk-steps]").forEach(function (root) {
    var set = STEPSETS[root.getAttribute("data-mk-steps")];
    var steps = Array.prototype.slice.call(root.querySelectorAll(".stage"));
    if (!set || steps.length !== set.info.length) return;
    var INFO = set.info, LAST = INFO.length - 1;
    root.classList.add("is-stepper");
    var bar = document.createElement("div"); bar.className = "gs-bar"; bar.setAttribute("role", "tablist"); bar.setAttribute("aria-label", set.label);
    bar.innerHTML = '<span class="gs-line"><i></i></span>' + INFO.map(function (s, i) {
      return '<button type="button" role="tab" class="gs-step" data-i="' + i + '"><b>' + (i + 1) + "</b><span>" + s.k + "</span></button>";
    }).join("");
    var body = document.createElement("div"); body.className = "gs-body";
    var left = document.createElement("div"); left.className = "gs-left";
    var tg = document.createElement("p"); tg.className = "gs-tag";
    var nav = document.createElement("div"); nav.className = "gs-nav";
    nav.innerHTML = '<button type="button" class="pill gs-prev">&lsaquo; Back</button><button type="button" class="pill pill-buy gs-next"></button>';
    var fig = document.createElement("div"); fig.className = "gs-chart";
    fig.innerHTML = '<svg viewBox="0 0 560 300" role="img" aria-label="A small picture of the current step"></svg>';
    left.appendChild(tg);
    steps.forEach(function (st) { left.appendChild(st); });
    left.appendChild(nav);
    body.appendChild(left); body.appendChild(fig);
    root.innerHTML = ""; root.appendChild(bar); root.appendChild(body);
    var svg = fig.querySelector("svg");

    function chartAt(k) {
      var narrow = fig.clientWidth > 0 && fig.clientWidth < 460, W = 560, H = narrow ? 420 : 300, s = "", F = narrow ? 1.45 : 1, f = INFO[k].fig;
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      function t(x, y, str, col, size, anchor, weight) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="' + (size * F).toFixed(1) + '" font-weight="' + (weight || 600) + '" text-anchor="' + (anchor || "start") + '">' + str + "</text>"; }
      function bx(x, y, w, h, col, op) { return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.max(0, w).toFixed(1) + '" height="' + Math.max(0, h).toFixed(1) + '" rx="8" fill="' + col + '"' + (op != null ? ' opacity="' + op + '"' : "") + "/>"; }
      var top = 26, bot = H - 30;
      if (f.big) {
        s += t(W / 2, (top + bot) / 2 - (narrow ? 10 : 0), f.big, f.col, narrow ? 34 : 44, "middle", 800);
        var words = f.sub.split(" "), l1 = f.sub, l2 = "";
        if (narrow && f.sub.length > 30) { var half = Math.ceil(words.length / 2); l1 = words.slice(0, half).join(" "); l2 = words.slice(half).join(" "); }
        s += t(W / 2, (top + bot) / 2 + (narrow ? 56 : 44), l1, C.dim, 14, "middle", 500);
        if (l2) s += t(W / 2, (top + bot) / 2 + 56 + 22 * F, l2, C.dim, 14, "middle", 500);
      } else if (f.rows) {
        var rh = (bot - top) / f.rows.length;
        f.rows.forEach(function (r, i) {
          var y = top + i * rh;
          s += bx(24, y + 4, W - 48, rh - 10, "#2c2c2e");
          if (narrow) {
            s += t(42, y + rh * 0.42, r[0], INFO[k].c, 14, "start", 700);
            s += t(42, y + rh * 0.42 + 24, r[1], C.ink, 12, "start", 500);
          } else {
            s += t(44, y + rh / 2 + 1, r[0], INFO[k].c, 15, "start", 700);
            s += t(W - 44, y + rh / 2 + 1, r[1], C.ink, 13.5, "end", 500);
          }
        });
      } else if (f.bars) {
        var mx = Math.max.apply(null, f.bars.map(function (b) { return b[1]; })), bh = (bot - top - 20) / f.bars.length, lw = narrow ? 0 : 170;
        f.bars.forEach(function (b, i) {
          var y = top + i * bh, x0 = 24 + lw, w = (W - 48 - lw - 60) * b[1] / mx;
          if (narrow) { s += t(24, y + 16, b[0], C.dim, 12, "start", 600); s += bx(24, y + 24, (W - 110) * b[1] / mx, bh - 34, b[2], 0.85); }
          else { s += t(24, y + bh / 2 + 5, b[0], C.dim, 13, "start", 600); s += bx(x0, y + 6, w, bh - 14, b[2], 0.85); }
          if (f.cap === "P/E, consumer goods") s += t(narrow ? 24 + (W - 110) * b[1] / mx + 8 : x0 + w + 10, narrow ? y + 24 + (bh - 34) / 2 + 6 : y + bh / 2 + 5, String(b[1]), b[2], 14, "start", 800);
        });
        s += t(24, bot + 8, f.cap, C.faint, 11, "start", 500);
      }
      s += t(W - 14, H - 8, "Illustrative", C.faint, 10, "end", 400);
      return s;
    }
    function show(k, focus) {
      steps.forEach(function (st, i) { st.hidden = i !== k; });
      bar.querySelectorAll(".gs-step").forEach(function (b, i) {
        b.classList.toggle("is-done", i < k); b.classList.toggle("is-on", i === k);
        b.setAttribute("aria-selected", i === k ? "true" : "false");
        b.querySelector("b").textContent = i < k ? "✓" : String(i + 1);
      });
      bar.querySelector(".gs-line i").style.width = (k / LAST * 100) + "%";
      root.style.setProperty("--gs", INFO[k].c);
      tg.textContent = "Step " + (k + 1) + " of " + INFO.length + " · " + INFO[k].tag;
      nav.querySelector(".gs-prev").disabled = k === 0;
      nav.querySelector(".gs-next").innerHTML = k < LAST ? "Next: " + INFO[k + 1].k + " &rsaquo;" : "Back to 1 &rsaquo;";
      svg.innerHTML = chartAt(k);
      root.dataset.cur = k;
      if (focus) bar.querySelectorAll(".gs-step")[k].focus();
    }
    bar.addEventListener("click", function (e) { var b = e.target.closest(".gs-step"); if (b) show(+b.getAttribute("data-i")); });
    bar.addEventListener("keydown", function (e) {
      var k = +root.dataset.cur;
      if (e.key === "ArrowRight") { e.preventDefault(); show(Math.min(LAST, k + 1), true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(Math.max(0, k - 1), true); }
    });
    nav.querySelector(".gs-prev").addEventListener("click", function () { show(Math.max(0, +root.dataset.cur - 1)); });
    nav.querySelector(".gs-next").addEventListener("click", function () { var k = +root.dataset.cur; show(k < LAST ? k + 1 : 0); });
    var rt = 0;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { svg.innerHTML = chartAt(+root.dataset.cur); }, 150); });
    show(0);

  });
})();
