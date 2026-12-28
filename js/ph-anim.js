/* =====================================================================
   ph-anim.js — the walkthroughs, calculator and stepper on
   portfolio-hedging.html (Options With Ryan's hedge playbook):

     [data-ph-anim="fire"|"zones"|"payoff"|"reset"|"sell"]
     [data-ph-calc="hedge"]   [data-ph-steps="hedge"]

   Player, drawing helpers and stepper copied from bx-anim.js (each chart
   redraws in a narrow layout on a phone). Numbers are the video's unless
   a stage says made up or ours; the VXN closes are real (Cboe, read from
   TradingView, Sep 25 to Nov 27, 2026).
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
     1 · Fire insurance: $1,000,000 tracking the Nasdaq, Oct 6 to Nov 25, 2026
     The video's numbers: −20%, about −$200,000; 2% ($20,000) in puts at the
     top, worth 2x a quarter of the way down, 5x halfway, about 13x at the low
     ($257,000). The path between those points is made up.
     ===================================================================== */
  function fireSpec() {
    var N = 35;
    var PK = [[0, 1], [4, 0.985], [9, 0.95], [12, 0.962], [17, 0.9], [21, 0.918], [26, 0.86], [30, 0.83], [34, 0.8]];
    var MK = [[0, 1], [4, 1.3], [9, 2], [12, 1.7], [17, 5], [21, 4.1], [26, 8], [30, 10.2], [34, 12.85]];
    function at(K, i) { for (var j = 1; j < K.length; j++) if (i <= K[j][0]) { var a = K[j - 1], b = K[j]; return lerp(a[1], b[1], (i - a[0]) / (b[0] - a[0])); } return K[K.length - 1][1]; }
    var PORT = [], HEDGE = [], BOTH = [];
    for (var i = 0; i < N; i++) { PORT.push(1000 * at(PK, i)); HEDGE.push(20 * at(MK, i)); BOTH.push(980 * at(PK, i) + 20 * at(MK, i)); }
    var ST = [
      { at: 0, title: "The fire", text: "Oct 6 to Nov 25, 2026: the Nasdaq fell 20%. A $1,000,000 portfolio that tracks it is down about $200,000." },
      { at: 3.6, title: "2% of insurance, bought calm", text: "The same portfolio with 2% spent on puts at the top: $20,000 of insurance, bought before anyone was scared." },
      { at: 7, title: "2x, then 5x", text: "A quarter of the way down the puts were worth about 2x ($40,000). Halfway down, about 5x ($100,000). The puts gain from the drop and from the fear itself." },
      { at: 10.5, title: "About 13x at the low", text: "At the low the same $20,000 of puts was worth about 13x, $257,000 in the video: more than the $200,000 the portfolio lost. By that day's close it was about 10.5x. Nobody sells the exact low." }
    ];
    return {
      stages: ST, end: 14.5, size: sizeStd,
      frame: function (T, L) {
        var c = ctx(L, N, 0, 1100), s = "", n = c.n;
        s += hgrid(c.g.x0, c.g.x1, c.Y, 0, 1000, 250, function (v) { return v === 0 ? "$0" : "$" + fmt(v) + "k"; });
        s += title(c, "$1,000,000 tracking the Nasdaq · Oct 6 to Nov 25, 2026", "$1M tracking the Nasdaq · Oct 6 to Nov 25");
        s += txt(c.X(0), c.g.y1 + 22, "Oct 6", C.faint, 11, "middle") + txt(c.X(N - 1), c.g.y1 + 22, "Nov 25", C.faint, 11, "middle");
        var cp = track([[0, 0], [0.4, 0], [3.2, N - 1]], T);
        s += poly(series(PORT, c.X, c.Y, cp), C.dn, 3);
        s += tag(c.X(0) + 6, c.Y(1000) - 16, "$1,000,000", C.ink, fade(T, 0.3, 0.3), "start");
        s += tag(c.X(N - 1) - 6, c.Y(800) - 18, "−$200,000 (−20%)", C.dn, fade(T, 3.2, 0.4), "end");
        if (T >= 3.6) {
          var ch = T < 7 ? 0 : track([[7, 0], [10.2, 17], [10.5, 17], [13.2, N - 1]], T);
          s += poly(series(HEDGE, c.X, c.Y, ch), C.purple, 3);
          s += dot(c.X(0), c.Y(20), 6, C.purple, fade(T, 3.8, 0.3));
          s += tag(c.X(0) + 10, c.Y(20) - 18, n ? "puts: $20,000" : "2% in puts: $20,000", C.purple, fade(T, 3.9, 0.3) * (n ? 1 - fade(T, 8.5, 0.3) : 1), "start");
          [[9, "2x · $40,000", 8.7], [17, "5x · $100,000", 10.2], [N - 1, "about 13x · $257,000", 13.2]].forEach(function (q) {
            var o = fade(T, q[2], 0.4); if (o <= 0) return;
            s += dot(c.X(q[0]), c.Y(HEDGE[q[0]]), 6, C.purple, o);
            s += tag(c.X(q[0]) + (q[0] === N - 1 ? -10 : 8), c.Y(HEDGE[q[0]]) - 18, q[1], C.purple, o, q[0] === N - 1 ? "end" : "start");
          });
        }
        var ob = fade(T, 13.4, 0.5);
        if (ob > 0) {
          s += poly(series(BOTH, c.X, c.Y, N - 1), C.up, 2.4, "7 5", ob);
          s += tag(c.X(N - 1) - 6, c.Y(BOTH[N - 1]) - 20, n ? "together: ≈$1,041k" : "stocks + puts together: about $1,041,000", C.up, ob, "end");
        }
        s += notes(c, T, [
          [["Nasdaq −20%", "$1,000,000 tracking it", "is down about $200,000."], C.dn, 0.3, 3.6],
          [["Fire insurance", "2% of the portfolio", "in puts, at the top."], C.purple, 3.8, 7],
          [["It pays as it falls", "2x a quarter of the way,", "5x halfway down."], C.purple, 7.2, 10.5],
          [["About 13x at the low", "$257,000 vs the $200,000", "lost. Hindsight: about", "10.5x by that close."], C.up, 10.7, null]
        ]);
        return s + stamp(L, n ? "Video's numbers · path made up" : "Video's numbers · path between them made up · the green line is our math");
      }
    };
  }

  /* =====================================================================
     2 · The four zones on real VXN daily closes, Sep 25 to Nov 27, 2026
     (Cboe's Nasdaq-100 volatility index, read from TradingView)
     ===================================================================== */
  var VXN = [["Sep 25", 20.87], ["Sep 28", 22.13], ["Sep 29", 22.07], ["Sep 30", 22.46], ["Oct 1", 22.51], ["Oct 2", 21.2], ["Oct 5", 21.7], ["Oct 6", 21.15], ["Oct 7", 21], ["Oct 8", 21.98],
    ["Oct 9", 20.55], ["Oct 12", 20.84], ["Oct 13", 21.14], ["Oct 14", 22.7], ["Oct 15", 22.89], ["Oct 16", 27.13], ["Oct 19", 25.56], ["Oct 20", 25.22], ["Oct 21", 24.42], ["Oct 22", 28.72],
    ["Oct 23", 28.3], ["Oct 26", 26.4], ["Oct 27", 24.91], ["Oct 28", 23.78], ["Oct 29", 25.18], ["Oct 30", 28.5], ["Nov 2", 30.89], ["Nov 3", 30.53], ["Nov 4", 25.08], ["Nov 5", 38.26],
    ["Nov 6", 34.02], ["Nov 9", 28.97], ["Nov 10", 28.57], ["Nov 11", 26.74], ["Nov 12", 28.55], ["Nov 13", 29.38], ["Nov 16", 32.9], ["Nov 17", 34.44], ["Nov 18", 33.12], ["Nov 19", 36.48],
    ["Nov 20", 45.25], ["Nov 23", 36.31], ["Nov 24", 36.42], ["Nov 25", 38.53], ["Nov 27", 33.34]];
  var ZONES = [[0, 22, "Calm", C.purple, "buy long puts"], [22, 25, "Uneasy", C.gold, "spreads or PSQ"], [25, 35, "Stressed", C.orange, "hold, take profits"], [35, 50, "Crisis", C.dn, "sell into the panic"]];
  function zonesSpec() {
    var N = VXN.length, V = VXN.map(function (q) { return q[1]; });
    function idx(d) { for (var i = 0; i < N; i++) if (VXN[i][0] === d) return i; return 0; }
    var ST = [
      { at: 0, title: "Four zones on one gauge", text: "VXN is the Nasdaq-100's fear gauge: how much traders pay for Nasdaq puts. Under 22 is Calm, 22 to 25 Uneasy, 25 to 35 Stressed, over 35 Crisis." },
      { at: 4, title: "Calm: buy the insurance", text: "Oct 6 closed at 21.15, in Calm. Puts are cheap because nobody wants them. This is when the video buys long puts." },
      { at: 7.5, title: "Uneasy, then Stressed", text: "Oct 14 closed at 22.70 (Uneasy: spreads or PSQ, not plain puts) and Oct 16 at 27.13 (Stressed: don't chase, hold what you own, start taking profits on hedges)." },
      { at: 11, title: "Crisis: sell into the panic", text: "Nov 5 closed at 38.26 and Nov 20 at 45.25, the highest close here (the video says it reached about 48). Over 35, buy nothing new and sell the last hedges." },
      { at: 14.5, title: "Back down: rebuild later", text: "Nov 27 closed at 33.34, Stressed again. The hedges are sold. They get rebuilt when the gauge is calm again." }
    ];
    return {
      stages: ST, end: 18, size: sizeStd,
      frame: function (T, L) {
        var c = ctx(L, N, 15, 50), s = "", n = c.n;
        ZONES.forEach(function (z, k) {
          var y0 = c.Y(Math.min(50, z[1])), y1 = c.Y(Math.max(15, z[0])), o = fade(T, 0.3 + k * 0.5, 0.4);
          s += rect(c.g.x0, y0, c.g.x1 - c.g.x0, y1 - y0, z[3], 0, 0.11 * o);
          s += txt(k === 0 ? c.g.x1 - 8 : c.g.x0 + 8, (y0 + y1) / 2 + 5, z[2] + (n ? "" : " · " + z[4]), z[3], 12, k === 0 ? "end" : "start", 700, o);
        });
        [22, 25, 35].forEach(function (v) { s += line(c.g.x0, c.Y(v), c.g.x1, c.Y(v), C.faint, 1, "4 4"); s += txt(c.g.x1 + 6, c.Y(v) + 4, String(v), C.dim, 11); });
        s += txt(c.g.x1 + 6, c.Y(50) + 10, "50", C.faint, 11) + txt(c.g.x1 + 6, c.Y(15) + 4, "15", C.faint, 11);
        s += title(c, "VXN daily close · Sep 25 to Nov 27, 2026", "VXN daily close · Sep 25 to Nov 27");
        (n ? ["Oct 1", "Nov 2", "Nov 27"] : ["Oct 1", "Oct 16", "Nov 2", "Nov 16", "Nov 27"]).forEach(function (d) { s += txt(c.X(idx(d)), c.g.y1 + 22, d, C.faint, 11, "middle"); });
        var cnt = track([[0, 0], [2.2, 0], [3.8, idx("Oct 6")], [4.4, idx("Oct 6")], [7.2, idx("Oct 13")], [7.6, idx("Oct 13")], [10.6, idx("Nov 4")], [11.1, idx("Nov 4")], [14.2, idx("Nov 25")], [14.6, idx("Nov 25")], [15.4, N - 1]], T);
        s += poly(series(V, c.X, c.Y, cnt), C.ink, 2.4);
        function mark(d, lab, col, t0, below) {
          var i = idx(d), o = fade(T, t0, 0.4); if (o <= 0) return "";
          return dot(c.X(i), c.Y(V[i]), 6, col, o) + tag(c.X(i), c.Y(V[i]) + (below ? 24 : -20), lab, col, o, "middle");
        }
        s += mark("Oct 6", n ? "21.15 · buy" : "Oct 6 · 21.15 · buy puts", C.purple, 4, true);
        s += mark("Oct 14", "22.70", C.gold, 8, true);
        s += mark("Oct 16", n ? "27.13" : "Oct 16 · 27.13", C.orange, 8.6, false);
        s += mark("Nov 5", "38.26", C.dn, 11.2, false);
        s += mark("Nov 20", n ? "45.25" : "Nov 20 · 45.25 · sell", C.dn, 11.8, false);
        s += mark("Nov 27", "33.34", C.orange, 15.4, true);
        s += notes(c, T, [
          [["The Nasdaq fear gauge", "Calm < 22 · Uneasy 22–25", "Stressed 25–35 · Crisis > 35"], C.ink, 0.3, 4],
          [["Calm: 21.15", "Insurance is cheap.", "Buy long puts now."], C.purple, 4.2, 7.5],
          [["Stressed: 27.13", "Don't chase. Hold,", "start taking profits."], C.orange, 7.7, 11],
          [["Crisis: 45.25", "Buy nothing new.", "Sell into the panic."], C.dn, 11.2, 14.5],
          [["Hedges sold", "Rebuild them when", "the gauge is calm again."], C.ink, 14.7, null]
        ]);
        return s + stamp(L, n ? "Real VXN closes · Cboe via TradingView" : "Real VXN daily closes (Cboe, via TradingView) · zones are the video's");
      }
    };
  }

  /* =====================================================================
     3 · The two option hedges at the end date: the video's slide examples
     ETF $100 · buy the $90 put for $2 · or buy the $90 / sell the $80 for $1 net
     ===================================================================== */
  function payoffSpec() {
    var LO = 60, HI = 110;
    function put(p) { return Math.max(0, 90 - p) * 100 - 200; }
    function spr(p) { return (Math.max(0, 90 - p) - Math.max(0, 80 - p)) * 100 - 100; }
    var ST = [
      { at: 0, title: "The long put", text: "The ETF is at $100. Buy the $90 put for $2, $200 a contract. Above $90 at the end date it expires worthless and you lose the $200, the most you can lose." },
      { at: 3.6, title: "ETF drops to $75", text: "The put is worth $90 − $75 = $15, $1,500 a contract, against the $200 you paid. It keeps growing the further the ETF falls." },
      { at: 7.2, title: "The bear put spread", text: "Buy the $90 put for $2 and sell the $80 put for $1. Net cost $1, $100: half the price. The put you sell pays for part of the one you buy." },
      { at: 10.8, title: "Half the cost, capped", text: "At $80 or lower the spread is worth $10, $1,000, and no more. At $75 the put shows +$1,300 and the spread +$900. Both can only lose what you paid." }
    ];
    return {
      stages: ST, end: 14.5, size: sizeStd,
      frame: function (T, L) {
        var c = ctx(L, HI - LO + 1, -500, 3200), s = "", n = c.n;
        function X(p) { return c.X(p - LO); }
        s += hgrid(c.g.x0, c.g.x1, c.Y, -500, 3000, 500, function (v) { return v === 0 ? "$0" : sgn(v); });
        s += line(c.g.x0, c.Y(0), c.g.x1, c.Y(0), C.dim, 1.2);
        s += title(c, "Profit or loss at the end date · one contract · ETF at $100 today", "P&L at the end date · ETF at $100");
        [60, 70, 75, 80, 90, 100, 110].forEach(function (p) { s += txt(X(p), c.g.y1 + 22, "$" + p, C.faint, 11, "middle"); });
        s += line(X(100), c.g.y0, X(100), c.g.y1, C.faint, 1, "3 4");
        s += txt(X(100), c.g.y0 - 4, "today", C.faint, 11, "middle");
        function curve(f, upto) { var out = []; for (var p = HI; p >= upto - 1e-9; p -= 0.5) out.push([X(p), c.Y(f(p))]); return out; }
        var pp = track([[0, HI], [0.3, HI], [3, LO]], T);
        s += poly(curve(put, pp), C.purple, 3);
        s += tag(X(96), c.Y(-200) + 22, "−$200", C.purple, fade(T, 1.5, 0.3), "middle");
        s += line(X(90), c.g.y0, X(90), c.g.y1, C.purple, 1, "4 4", fade(T, 0.6, 0.3));
        s += txt(X(90), c.g.y1 - 6, n ? "$90" : "$90 strike", C.purple, 11, "middle", 600, fade(T, 0.6, 0.3));
        var o75 = fade(T, 3.8, 0.4);
        if (o75 > 0) {
          s += line(X(75), c.g.y0, X(75), c.g.y1, C.ink, 1, "3 4", o75);
          s += dot(X(75), c.Y(put(75)), 7, C.purple, o75);
          s += tag(X(75) - 10, c.Y(put(75)) - 6, n ? "worth $1,500" : "worth $15 · $1,500", C.purple, o75, "end");
        }
        if (T >= 7.2) {
          var sp = track([[7.2, HI], [7.5, HI], [10, LO]], T);
          s += poly(curve(spr, sp), C.gold, 3);
          s += line(X(80), c.g.y0, X(80), c.g.y1, C.gold, 1, "4 4", fade(T, 7.6, 0.3));
          s += txt(X(80), c.g.y1 - 6, n ? "$80" : "sell $80", C.gold, 11, "middle", 600, fade(T, 7.6, 0.3));
          s += tag(X(104), c.Y(-100) - 18, "−$100", C.gold, fade(T, 8.4, 0.3), "middle");
          var oc = fade(T, 10.9, 0.4);
          s += tag(X(66), c.Y(900) + 22, n ? "capped: $1,000" : "capped: worth $1,000 (+$900)", C.gold, oc, "middle");
          s += dot(X(75), c.Y(spr(75)), 7, C.gold, oc);
        }
        s += notes(c, T, [
          [["Long put", "$90 put for $2 ($200).", "Most you can lose: $200."], C.purple, 0.3, 3.6],
          [["ETF to $75", "Put worth $15: $1,500", "for $200 paid."], C.purple, 3.8, 7.2],
          [["Bear put spread", "Buy $90, sell $80.", "Net $1: $100."], C.gold, 7.4, 10.8],
          [["Half the cost, capped", "At $75: put +$1,300,", "spread +$900 (max)."], C.gold, 11, null]
        ]);
        return s + stamp(L, "The video's slide examples · prices at the end date");
      }
    };
  }

  /* =====================================================================
     4 · Inverse ETFs reset every day: the video's two-day table
     ===================================================================== */
  function resetSpec() {
    var ROWS = [["QQQ", [100, 110, 100], C.blue], ["PSQ (−1x)", [100, 90, 98.18], C.purple], ["SQQQ (−3x)", [100, 70, 89.09], C.orange]];
    var ST = [
      { at: 0, title: "The Nasdaq goes nowhere", text: "QQQ starts at $100, rises 10% to $110, then falls 9.1% back to $100. Flat after two days." },
      { at: 3.5, title: "PSQ: −1x each day", text: "PSQ falls 10% to $90, then gains 9.1% to $98.18. The Nasdaq is flat. PSQ is down 1.8%." },
      { at: 7, title: "SQQQ: −3x each day", text: "SQQQ falls 30% to $70, then gains 27.3% to $89.09: down 10.9% on a flat market. Leverage makes the leak bigger." },
      { at: 10.5, title: "Short holds only", text: "They match the market one day at a time, so a choppy market drains them. The video: PSQ for weeks, not months. SQQQ for days, not weeks." }
    ];
    return {
      stages: ST, end: 14, size: sizeStd,
      frame: function (T, L) {
        var c = ctx(L, 3, 60, 116), s = "", n = c.n;
        s += hgrid(c.g.x0, c.g.x1, c.Y, 60, 110, 10, function (v) { return "$" + fmt(v); });
        s += title(c, "$100 in each · two days · the video's example", "$100 in each · two days");
        ["Start", n ? "Day 1 +10%" : "Day 1 · Nasdaq +10%", n ? "Day 2 −9.1%" : "Day 2 · Nasdaq −9.1%"].forEach(function (d, i) { s += txt(c.X(i), c.g.y1 + 22, d, C.faint, 11, "middle"); });
        s += line(c.g.x0, c.Y(100), c.g.x1, c.Y(100), C.faint, 1.2, "4 4");
        ROWS.forEach(function (r, k) {
          var t0 = k * 3.5, upto = track([[t0, 0], [t0 + 0.4, 0], [t0 + 2.6, 2]], T);
          if (T < t0) return;
          s += poly(series(r[1], c.X, c.Y, upto), r[2], 3);
          for (var i = 0; i <= Math.min(2, Math.floor(upto + 1e-9)); i++) s += dot(c.X(i), c.Y(r[1][i]), 5, r[2]);
          var oe = fade(T, t0 + 2.7, 0.3);
          var lab = (n ? r[0].split(" ")[0] + " " : r[0] + " ") + "$" + fmt(r[1][2], r[1][2] % 1 ? 2 : 0) + (k === 0 ? " · flat" : k === 1 ? " · −1.8%" : " · −10.9%");
          if (n) s += tag(c.X(2) - 10, c.Y(r[1][2]) + (k === 0 ? -18 : k === 1 ? 20 : 30), lab, r[2], oe, "end");
          else s += tag(c.X(2) + 10, c.Y(r[1][2]) + (k === 0 ? -16 : k === 1 ? 0 : 16), lab, r[2], oe, "start");
          s += tag(c.X(1), c.Y(r[1][1]) + (r[1][1] > 100 ? -18 : 22), "$" + fmt(r[1][1]), r[2], fade(T, t0 + 1.5, 0.3), "middle");
        });
        s += notes(c, T, [
          [["Flat Nasdaq", "$100 → $110 → $100."], C.blue, 0.3, 3.5],
          [["PSQ", "$100 → $90 → $98.18.", "Down 1.8% on a flat market."], C.purple, 3.7, 7],
          [["SQQQ", "$100 → $70 → $89.09.", "Down 10.9%."], C.orange, 7.2, 10.5],
          [["Short holds", "PSQ: weeks, not months.", "SQQQ: days, not weeks."], C.ink, 10.7, null]
        ]);
        return s + stamp(L, "The video's two-day example · math checked");
      }
    };
  }

  /* =====================================================================
     5 · When to sell: the 2x to 5x zone, and a hedge held too long
     The value path is made up. The pieces (thirds at 2x, 3.5x, 5x) are ours:
     the video says "sell in pieces, not all at once".
     ===================================================================== */
  function sellSpec() {
    var N = 61;
    var K = [[0, 1], [6, 0.8], [12, 1.4], [18, 2.05], [24, 3.55], [30, 4.25], [34, 4.6], [38, 3.9], [44, 2.2], [50, 1.1], [56, 0.3], [60, 0]];
    function at(i) { for (var j = 1; j < K.length; j++) if (i <= K[j][0]) { var a = K[j - 1], b = K[j]; return lerp(a[1], b[1], (i - a[0]) / (b[0] - a[0])); } return 0; }
    var V = []; for (var i = 0; i < N; i++) V.push(at(i));
    var SELLS = [[18, "2x"], [24, "3.5x"]];
    var ST = [
      { at: 0, title: "Under 2x: hold", text: "You paid $2 a share, $200 a contract. Under 2x, hold and let the insurance work. Selling too early leaves you under-hedged if the market has another 10% to fall." },
      { at: 4, title: "2x to 5x: sell in pieces", text: "Between $400 and $1,000 (2x to 5x), sell it in pieces, not all at once. Here a third at 2x and a third at 3.5x, with the last third at 5x or into the panic, whichever comes first. Those pieces are our example: the video doesn't say how many." },
      { at: 8, title: "Or the panic decides", text: "VXN closes over 35 before the last third reaches 5x: sell it into the panic. Holding PSQ or SQQQ? Same rule: sell when the panic hits, in the Crisis zone." },
      { at: 11.5, title: "Never hold to the end date", text: "Markets bounce. The same hedge, never sold, melts from 4.6x back to $0 at the end date. A winning hedge can melt back to zero." }
    ];
    return {
      stages: ST, end: 15, size: sizeStd,
      frame: function (T, L) {
        var c = ctx(L, N, 0, 6), s = "", n = c.n;
        var ob = fade(T, 4.2, 0.4);
        s += rect(c.g.x0, c.Y(5), c.g.x1 - c.g.x0, c.Y(2) - c.Y(5), C.purple, 0, 0.13 * ob);
        s += txt(c.g.x0 + 8, n ? c.Y(2) - 10 : c.Y(5) + 18, n ? "sell zone 2x–5x" : "sell zone · 2x to 5x · $400 to $1,000", C.purple, 12, "start", 700, ob);
        s += hgrid(c.g.x0, c.g.x1, c.Y, 0, 5, 1, function (v) { return v + "x · $" + fmt(v * 200); });
        s += title(c, "What one $200 put is worth · made-up path", "One $200 put · made up");
        s += txt(c.g.x0, c.g.y1 + 22, "bought", C.faint, 11, "start") + txt(c.g.x1, c.g.y1 + 22, "end date", C.faint, 11, "end");
        var cnt = track([[0, 0], [0.3, 0], [3.6, 16], [4.2, 16], [7.4, 34], [11.5, 34], [14.2, N - 1]], T);
        s += poly(series(V, c.X, c.Y, Math.min(cnt, 34)), C.purple, 3);
        if (cnt > 34) s += poly(series(V, c.X, c.Y, cnt).slice(34), C.dn, 3, "6 5");
        SELLS.forEach(function (q, k) {
          var o = fade(T, 4.6 + k * 0.9, 0.3); if (o <= 0) return;
          s += dot(c.X(q[0]), c.Y(V[q[0]]), 7, C.up, o);
          s += tag(c.X(q[0]), c.Y(V[q[0]]) + 24, "sell ⅓ at " + q[1], C.up, o, "middle");
        });
        var oc = fade(T, 8.2, 0.4);
        if (oc > 0) s += dot(c.X(34), c.Y(V[34]), 7, C.dn, oc) + tag(c.X(34), c.Y(V[34]) - 18, n ? "VXN > 35: sell the last ⅓" : "VXN over 35: sell the last third", C.dn, oc, "middle");
        var oz = fade(T, 14.2, 0.3);
        s += tag(c.X(N - 1) - 6, c.Y(0) - 18, n ? "never sold: $0" : "never sold: back to $0", C.dn, oz, "end");
        s += notes(c, T, [
          [["Paid $200", "Under 2x: hold.", "Let the insurance work."], C.purple, 0.3, 4],
          [["2x to 5x", "Sell in pieces,", "not all at once."], C.up, 4.2, 8],
          [["Crisis", "Sell the last third", "into the panic."], C.dn, 8.2, 11.5],
          [["Held too long", "4.6x melts back to $0", "at the end date."], C.dn, 11.7, null]
        ]);
        return s + stamp(L, n ? "Made-up path · pieces are ours" : "Made-up path · thirds are our example · 2x to 5x is the video's");
      }
    };
  }

  var SPECS = { fire: fireSpec, zones: zonesSpec, payoff: payoffSpec, reset: resetSpec, sell: sellSpec };
  document.querySelectorAll("[data-ph-anim]").forEach(function (root) {
    var f = SPECS[root.getAttribute("data-ph-anim")];
    if (f) player(root, f());
  });

  /* =====================================================================
     Calculator: size a hedge the video's way
     ===================================================================== */
  function num(root, n) { var el = root.querySelector("[name=" + n + "]"); return el ? parseFloat(el.value) : NaN; }
  function sel(root, n) { var el = root.querySelector("[name=" + n + "]"); return el ? el.value : ""; }
  function cells(list) { return '<div class="calc-out">' + list.map(function (q) { return "<div><span>" + q[0] + "</span><b" + (q[2] ? ' class="' + q[2] + '"' : "") + ">" + q[1] + "</b></div>"; }).join("") + "</div>"; }
  function zoneOf(v) { return v < 22 ? 0 : v < 25 ? 1 : v < 35 ? 2 : 3; }
  var ZACT = ["Calm: insurance is cheap. Buy long puts.", "Uneasy: puts cost more. Use a bear put spread, or PSQ.", "Stressed: don't chase. Buy nothing new; hold and start taking profits.", "Crisis: buy nothing new. Sell your hedges into the panic."];
  var CALCS = {
    hedge: function (root, out) {
      var pv = num(root, "pv"), bp = num(root, "bp"), q = num(root, "q"), vx = num(root, "vx"), pr = num(root, "pr"), kind = sel(root, "kind");
      if (![pv, bp, q, vx, pr].every(isFinite) || pv <= 0 || bp <= 0 || q <= 0 || pr <= 0) { out.innerHTML = '<p class="calc-note">Fill in every box.</p>'; return; }
      var z = zoneOf(vx), bud = pv * bp / 100, per = pr * 100, n = Math.floor(bud / per), cost = n * per;
      var kL = Math.round(q * (1 - 50 / 650) / 5) * 5, kS = Math.round(q * (1 - 100 / 650) / 5) * 5;
      var leg = kind === "spread" ? "Buy the " + kL + " put, sell the " + kS + " put" : "The " + kL + " put";
      out.innerHTML = cells([["Zone (VXN " + fmt(vx, 2) + ")", ["Calm", "Uneasy", "Stressed", "Crisis"][z], z === 0 ? "pos" : z >= 2 ? "neg" : ""], ["Budget", usd(bud)], ["Contracts", n > 0 ? fmt(n) + " · " + usd(cost) : "0"], ["Sell zone, all of them", n > 0 ? usd(cost * 2) + " to " + usd(cost * 5) : "n/a", "pos"]]) +
        '<p class="calc-note"><b>' + ZACT[z] + "</b> " + (z >= 2 ? "The video doesn't buy new hedges here. " : "") +
        "Strike guide: " + leg + (kind === "spread" ? ", towards 90 days out (about 50 and 100 points under QQQ at 650, so 7.7% and 15.4% under the price, rounded to $5). " : ", 60 to 90 days out (about 50 points under QQQ at 650, so 7.7% under the price, rounded to $5). ") +
        "At $" + fmt(pr, 2) + " a share each contract costs " + usd(per, per % 1 ? 2 : 0) + "; sell in pieces between " + usd(per * 2, (per * 2) % 1 ? 2 : 0) + " and " + usd(per * 5, (per * 5) % 1 ? 2 : 0) + " a contract. Most you can lose: the " + usd(cost) + " you pay.</p>";
    }
  };
  document.querySelectorAll("[data-ph-calc]").forEach(function (root) {
    var f = CALCS[root.getAttribute("data-ph-calc")], out = root.querySelector("[data-calc-out]");
    if (!f || !out) return;
    function run() { f(root, out); }
    root.querySelectorAll("[data-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        var vals = JSON.parse(b.getAttribute("data-preset"));
        Object.keys(vals).forEach(function (k) { var el = root.querySelector("[name=" + k + "]"); if (el) el.value = vals[k]; });
        root.querySelectorAll("[data-preset]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        run();
      });
    });
    root.addEventListener("input", run);
    root.addEventListener("change", run);
    run();
  });

  /* =====================================================================
     The playbook as a click-through stepper
     ===================================================================== */
  var STEPSETS = {
    hedge: { label: "The hedge playbook in five steps", info: [
      { k: "Read VXN", c: C.ink, tag: "Which zone are we in?", fig: { rows: [["Calm", "under 22"], ["Uneasy", "22 to 25"], ["Stressed", "25 to 35"], ["Crisis", "over 35"]] } },
      { k: "Calm", c: C.purple, tag: "Buy long puts", fig: { big: "600 put", sub: "QQQ at 650: about 50 points under, 60 to 90 days", col: C.purple } },
      { k: "Uneasy", c: C.gold, tag: "Spreads, or PSQ", fig: { big: "600 / 550", sub: "buy the 600, sell the 550, towards 90 days", col: C.gold } },
      { k: "Stressed", c: C.orange, tag: "Don't chase. Take profits", fig: { big: "2x to 5x", sub: "sell in pieces, not all at once", col: C.orange } },
      { k: "Crisis", c: C.dn, tag: "Sell the rest into the panic", fig: { big: "VXN > 35", sub: "buy nothing new; rebuild when it's calm again", col: C.dn } }
    ] }
  };

  document.querySelectorAll("[data-ph-steps]").forEach(function (root) {
    var set = STEPSETS[root.getAttribute("data-ph-steps")];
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
