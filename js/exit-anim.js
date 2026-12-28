/* =====================================================================
   exit-anim.js — the walkthroughs and the reasons-to-exit checker on
   when-to-exit-a-trade.html (SMB Capital: six reasons to exit a winner).

     [data-ex-anim="rddt"|"clock"]  [data-ex-check]

   Player and drawing helpers copied from bct-anim.js. The Reddit trade is
   real 5-minute bars (Oct 30, 2026); the shot clock is made-up bars.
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
  /* real 5-minute bars, RDDT, Oct 30, 2026, 9:30-15:55: [open, high, low, close, session VWAP, volume in thousands] */
  var RD = [[100.25,101.98,96.12,97.66,97.71,2346],[97.58,98.36,95.45,96.65,97.35,1084],[96.69,97.97,95.79,97.25,97.27,790],[97.24,97.41,95.0,96.55,97.04,857],[96.51,97.79,96.4,97.16,97.05,560],[97.22,98.29,96.69,98.29,97.07,485],[98.21,99.46,97.8,99.27,97.2,593],[99.28,99.32,97.72,98.01,97.27,512],[97.97,98.1,97.0,97.49,97.28,343],[97.39,97.49,96.17,96.2,97.26,326],[96.2,96.27,95.45,95.48,97.16,577],[95.42,95.87,95.0,95.87,97.06,546],[95.82,96.86,95.74,96.18,97.03,478],[96.18,96.44,95.61,96.05,97.0,260],[95.93,96.09,95.0,95.12,96.94,417],[95.22,96.02,95.12,96.0,96.88,398],[95.94,96.19,95.32,95.66,96.86,230],[95.63,95.96,95.6,95.61,96.84,157],[95.64,95.67,94.5,94.51,96.73,686],[94.52,94.82,94.25,94.81,96.65,463],[94.67,94.97,94.17,94.32,96.6,266],[94.32,94.6,94.0,94.34,96.55,279],[94.39,94.44,93.51,93.8,96.46,436],[93.8,93.82,93.08,93.12,96.37,393],[93.12,93.23,92.62,92.73,96.25,476],[92.72,93.17,92.3,92.92,96.15,423],[92.95,93.35,92.75,93.29,96.09,290],[93.26,93.55,92.91,93.04,96.02,357],[93.07,93.64,93.0,93.28,95.98,235],[93.28,93.54,92.91,92.99,95.95,192],[92.93,92.94,92.15,92.16,95.81,638],[92.23,92.26,91.57,91.71,95.7,472],[91.71,91.98,91.41,91.55,95.61,357],[91.58,92.02,91.3,91.94,95.54,296],[91.94,92.03,91.51,91.63,95.5,177],[91.68,92.12,91.6,91.98,95.45,242],[91.99,92.09,91.8,91.82,95.43,134],[91.82,91.82,91.52,91.62,95.39,167],[91.62,91.84,91.53,91.78,95.34,256],[91.78,91.86,91.38,91.6,95.3,186],[91.62,91.62,91.05,91.46,95.23,330],[91.41,91.65,91.25,91.29,95.19,181],[91.25,91.27,90.9,91.04,95.13,282],[91.03,91.22,90.75,90.76,95.09,212],[90.76,90.8,90.36,90.62,95.03,239],[90.62,91.18,90.6,90.86,94.98,229],[90.9,91.05,90.61,90.7,94.94,196],[90.68,90.76,90.55,90.64,94.91,158],[90.62,90.62,90.11,90.2,94.85,252],[90.21,90.5,89.96,90.46,94.76,400],[90.46,90.92,90.43,90.86,94.71,291],[90.86,91.0,90.41,90.61,94.67,182],[90.62,90.63,90.05,90.05,94.64,166],[90.04,90.09,89.75,89.85,94.59,233],[89.88,89.88,89.47,89.51,94.53,237],[89.52,90.0,89.28,89.95,94.47,274],[89.93,90.34,89.82,90.02,94.42,264],[90.09,90.21,89.9,90.0,94.37,272],[90.03,90.21,89.69,90.11,94.34,177],[90.1,90.45,90.01,90.19,94.3,224],[90.14,90.52,89.96,90.29,94.26,221],[90.32,90.86,90.13,90.69,94.22,206],[90.76,90.85,90.21,90.26,94.19,205],[90.31,90.45,89.8,90.21,94.15,225],[90.22,90.22,89.86,89.97,94.14,104],[90.02,90.68,90.0,90.63,94.1,229],[90.64,90.81,90.12,90.49,94.07,220],[90.52,91.2,90.52,90.94,94.03,327],[90.92,91.21,90.86,91.04,94.0,197],[91.02,91.25,90.69,91.06,93.98,210],[91.12,91.24,90.84,91.16,93.95,264],[91.17,91.54,91.05,91.15,93.92,327],[91.16,91.49,91.0,91.3,93.88,320],[91.29,91.66,91.17,91.51,93.85,302],[91.57,92.06,91.45,91.72,93.82,404],[91.72,92.51,91.3,92.28,93.78,565]];
  function hm(i) { var m = 570 + 5 * i, h = Math.floor(m / 60); return (h > 12 ? h - 12 : h) + ":" + ("0" + m % 60).slice(-2); }
  var ENTRY = 94.99, STOP = 95.99, IN_I = 18, ADD_I = 20, COVER_I = 42, LOW_I = 55;

  /* =====================================================================
     1 · The video's Reddit short on real bars
     ===================================================================== */
  function rddtSpec() {
    var ST = [
      { at: 0, title: "Earnings gap, then a base", text: "Reddit beat on earnings per share but missed on daily active users with weak guidance. It closed at 129.60 on Oct 29, 2026 and opened at 100.25. From 10:30 to 11:00 it built a 30-minute base that held 95.00 twice." },
      { at: 4.5, title: "Short the break, add on the retest", text: "The break under 95.00 came at 11:02. Short at about 94.99 with the video's tight $1 stop, 95.99. At 11:10 price bounced to 94.97 and got stuffed under 95: that's where Thomas added 50% more." },
      { at: 9, title: "Midday chop: the cover at 91", text: "He was up about 4R on his first shares, but he had lost money three days in a row and needed a green day. Price first traded at 91 at 1:00 PM. He covered the whole short there." },
      { at: 13.5, title: "Then it fell to 89.28", text: "Reddit kept going down to 89.28 at 2:05 PM, the same low the video shows. From a 94.99 short with a $1 stop, that's about 5.7R on the first shares." },
      { at: 17.5, title: "The six questions at 91", text: "Capitulation? Bid absorption? A 30-minute base breakout? Breaking news? A shot clock violation? A core trail break? None of them at 91, so the checklist says hold. Losing days are never a reason to exit." },
      { at: 22, title: "What our coded rules did", text: "Our versions of the rules, on these bars (our numbers, not the video's): a 5-minute bar trail covered at 93.29 (+1.7R), the 15-minute trail at 91.04 (+4.0R), all the codable reasons together at 90.59 (+4.4R) when a base broke at 2:38 PM. Reddit closed near 91.70." }
    ];
    var END = 28;
    return {
      stages: ST, end: END, size: function (n) { return n ? { W: 440, H: 780 } : { W: 1180, H: 560 }; },
      frame: function (T, L) {
        var N = RD.length, c = ctx(L, N, 88.5, 101, null), g = c.g, X = c.X, Y = c.Y, s = "";
        s += title(c, "RDDT · 5-minute · Oct 30, 2026 · real bars", "RDDT · 5-min · Oct 30, 2026 · real");
        s += hgrid(g.x0, g.x1, Y, 89, 101, c.n ? 2 : 1, function (v) { return v.toFixed(0); });
        [[0, "9:30"], [18, "11:00"], [42, "1:00"], [66, "3:00"]].forEach(function (q) { s += txt(X(q[0]), g.y1 + 22, q[1], C.faint, 11, "middle"); });
        var upto = T < 4.5 ? lerp(1, 18, ease(T / 4)) : T < 9 ? lerp(18, 22, ease((T - 4.5) / 3)) : T < 13.5 ? lerp(22, 43, ease((T - 9) / 3.5)) : T < 17.5 ? lerp(43, 56, ease((T - 13.5) / 3)) : lerp(56, N, ease((T - 17.5) / 3.5));
        /* VWAP bends with price */
        s += poly(series(RD.map(function (b) { return b[4]; }), X, Y, upto - 1), "#ff6ec7", 1.6, null, 0.85);
        if (upto > 6) s += txt(X(Math.min(upto - 1, N - 1)) + 4, Y(RD[Math.min(Math.floor(upto - 1), N - 1)][4]) - 8, "VWAP", "#ff6ec7", 11, "end", 600);
        for (var i = 0; i < N && i < upto; i++) s += candle(X(i), Y, RD[i], clamp01(upto - i), c.bw);
        var ob = fade(T, 2.2, 0.6);
        if (ob > 0) { s += rect(X(12) - c.bw, Y(96.86), X(17) - X(12) + 2 * c.bw, Y(95.0) - Y(96.86), C.blue, 3, 0.18 * ob); s += tag(X(12) - c.bw, Y(96.86) - 14, "30-minute base · 95.00 holds", C.blue, ob, "start"); }
        var oi = fade(T, 5, 0.5);
        if (oi > 0) {
          s += line(X(IN_I), Y(STOP), g.x1, Y(STOP), C.dn, 1.6, "5 4", oi) + tag(g.x1 - 2, Y(STOP) - 12, "Stop 95.99 ($1)", C.dn, oi, "end");
          s += dot(X(IN_I), Y(ENTRY), 5, C.dn, oi) + tag(X(IN_I) + 10, Y(ENTRY) + 22, "Short 94.99", C.dn, oi, "start");
        }
        var oa = fade(T, 7, 0.5);
        if (oa > 0) s += dot(X(ADD_I), Y(94.97), 9, C.gold, oa, true) + tag(X(ADD_I) + 12, Y(94.97) - 16, "Retest 94.97 stuffed · add 50%", C.gold, oa, "start");
        var oc = fade(T, 11, 0.5);
        if (oc > 0) { s += line(X(IN_I), Y(91), g.x1, Y(91), C.orange, 1.4, "4 4", oc) + dot(X(COVER_I), Y(91), 6, C.orange, oc) + tag(X(COVER_I), Y(91) - 16, "Covered all at 91 · about +4R", C.orange, oc, "middle"); }
        var ol = fade(T, 15, 0.5);
        if (ol > 0) s += dot(X(LOW_I), Y(89.28), 9, C.up, ol, true) + tag(X(LOW_I), Y(89.28) + 22, "Low 89.28 · about 5.7R", C.up, ol, "middle");
        var ok = win(T, 18, 22);
        if (ok > 0) {
          var items = ["Capitulation", "Bid absorption", "30-min base break", "Breaking news", "Shot clock", "Core trail break"];
          var bx = c.n ? 14 : 822, by = c.n ? 18 : 60, w = c.n ? 412 : 330;
          s += rect(bx, by, w, c.n ? 190 : 240, C.box, 12, 0.96 * ok);
          s += txt(bx + 14, by + 26, "Reasons to cover at 91?", C.ink, 14, "start", 700, ok);
          items.forEach(function (t, k) {
            var col2 = c.n ? (k % 2) * 200 : 0, row = c.n ? Math.floor(k / 2) : k;
            var oo = fade(T, 18.4 + k * 0.45, 0.3) * ok;
            s += dot(bx + 22 + col2, by + 52 + row * (c.n ? 30 : 28), 7, C.faint, oo, true) + txt(bx + 38 + col2, by + 57 + row * (c.n ? 30 : 28), t, C.dim, 13, "start", null, oo);
          });
          s += pill(bx + 14, by + (c.n ? 178 : 228), "0 of 6 · hold", C.cyan, fade(T, 21, 0.4) * ok, "start");
        }
        var oe = fade(T, 22.6, 0.5);
        if (oe > 0) {
          [[26, 93.29, "5-min trail 93.29 · +1.7R", C.purple], [61, 90.59, "All codable reasons 90.59 · +4.4R", C.up], [69, 91.04, "15-min trail 91.04 · +4.0R", C.cyan]].forEach(function (q, k) {
            var o3 = fade(T, 22.6 + k * 1.2, 0.4);
            /* exits marked by colour on the bars, named in a key at the top right, where the chart is empty */
            s += dot(X(q[0]), Y(q[1]), 6, q[3], o3) + dot(X(q[0]), Y(q[1]), 10, q[3], o3 * 0.6, true) +
              tag(g.x1 - 6, Y(100.4) + k * 24 * FS, q[2], q[3], o3, "end");
          });
        }
        return s + stamp(L, "Real bars · R from a 94.99 short with a 95.99 stop, before costs");
      }
    };
  }

  /* =====================================================================
     2 · The shot clock (made-up bars; the +2 points in 90 seconds is the
     video's example)
     ===================================================================== */
  var CK = (function () {
    var r = rng(11), b = [], p = 100.0;
    var path = [0.18, 0.12, -0.05, 0.08, -0.06, 0.03, -0.02, 0.01, -0.04, 0.02, -0.03, 0.01, -0.08, -0.1, -0.12, -0.09, -0.15, -0.11, -0.14, -0.1];
    path.forEach(function (d) { var o = p, cl = o + d + (r() - 0.5) * 0.04; b.push([o, Math.max(o, cl) + r() * 0.08, Math.min(o, cl) - r() * 0.08, cl]); p = cl; });
    return b;
  })();
  function clockSpec() {
    var ST = [
      { at: 0, title: "Set the clock before you enter", text: "The video's example: on an explosive momentum breakout, the stock should be about 2 points higher within 90 seconds, with buyers lifting the offer right away. The clock starts with the entry." },
      { at: 4, title: "The clock runs, the tape dies", text: "A quick pop, then nothing. No new highs, no buyers lifting the offer. The stall itself is information: the best trades work right away." },
      { at: 8.5, title: "Time's up: scratch near flat", text: "90 seconds pass and the stock isn't where it should be. Get flat. A scratch near flat lifts your win rate and frees your money, focus and patience for the next trade." },
      { at: 12.5, title: "Time proved it wrong first", text: "Here the price stop would have been hit later for a full loss. A trade can prove you wrong through time long before it touches your stop. You can always re-enter if real volume comes back." }
    ];
    var END = 17;
    return {
      stages: ST, end: END, size: function (n) { return n ? { W: 440, H: 720 } : { W: 1180, H: 520 }; },
      frame: function (T, L) {
        var N = CK.length, c = ctx(L, N + 1, 98.8, 102.4, null), g = c.g, X = c.X, Y = c.Y, s = "";
        s += title(c, "Momentum breakout · 15-second bars · made-up", "Breakout · 15-sec bars · made-up");
        s += hgrid(g.x0, g.x1, Y, 99, 102, 0.5, function (v) { return v.toFixed(1); });
        var upto = T < 8.5 ? lerp(0.5, 6, ease(T / 8.5)) : T < 12.5 ? 6 : lerp(6, N, ease((T - 12.5) / 3.5));
        for (var i = 0; i < N && i < upto; i++) s += candle(X(i), Y, CK[i], clamp01(upto - i), c.bw);
        var o0 = fade(T, 0.6, 0.5);
        s += line(X(0), Y(102), g.x1, Y(102), C.up, 1.4, "5 4", o0) + tag(g.x1 - 2, Y(102) - 12, "+2 points: where it should be", C.up, o0, "end");
        s += line(X(0), Y(99.0), g.x1, Y(99.0), C.dn, 1.4, "5 4", o0) + tag(g.x1 - 2, Y(99.0) + 14, "Price stop (ours)", C.dn, o0, "end");
        s += dot(X(0) - c.bw, Y(100), 5, C.blue, o0) + tag(X(0), Y(100) + 24, "Entry 100.00", C.blue, o0, "start");
        /* the clock */
        var secs = Math.max(0, 90 - Math.min(90, Math.max(0, T - 0.6) / 7.9 * 90));
        var cx = c.n ? L.W - 70 : 900, cy = c.n ? 110 : 150, R0 = c.n ? 48 : 64, oc = fade(T, 0.3, 0.4);
        if (oc > 0) {
          var a = (1 - secs / 90) * Math.PI * 2;
          s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R0 + '" fill="none" stroke="#3a3a3c" stroke-width="8" opacity="' + oc.toFixed(2) + '"/>';
          if (a > 0.001) s += '<path d="M' + cx + ',' + (cy - R0) + ' A' + R0 + ',' + R0 + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + (cx + R0 * Math.sin(a)).toFixed(1) + ',' + (cy - R0 * Math.cos(a)).toFixed(1) + '" fill="none" stroke="' + (secs <= 0 ? C.orange : C.cyan) + '" stroke-width="8" stroke-linecap="round" opacity="' + oc.toFixed(2) + '"/>';
          var q = Math.ceil(secs); s += txt(cx, cy + 8, Math.floor(q / 60) + ":" + ("0" + q % 60).slice(-2), C.ink, 22, "middle", 700, oc);
          s += txt(cx, cy + R0 + 24, "Shot clock · 90 s", C.dim, 12, "middle", 600, oc);
        }
        var os = fade(T, 9, 0.4);
        if (os > 0) s += pill(X(5), Y(CK[5][3]) - 26, "Time's up · scratch " + (CK[5][3] - 100 >= 0 ? "+" : "−") + Math.abs(CK[5][3] - 100).toFixed(2), C.orange, os, "middle");
        var ost = fade(T, 15.5, 0.4);
        if (ost > 0) s += tag(X(N - 1), Y(99.0) - 16, "Stop hit later: a full loss", C.dn, ost, "end");
        return s + stamp(L, "Illustrative · made-up bars · the 2 points in 90 seconds is the video's example");
      }
    };
  }

  /* =====================================================================
     3 · Reasons-to-exit checker (the video's rule set, no numbers of ours)
     ===================================================================== */
  function initCheck(root) {
    var out = root.querySelector(".ex-out"), boxes = root.querySelectorAll("input[type=checkbox]");
    function run() {
      var st = root.querySelector("[name=stopHit]").checked, need = root.querySelector("[name=needWin]").checked;
      var on = [].filter.call(boxes, function (b) { return b.checked && b.name !== "stopHit" && b.name !== "needWin"; }).map(function (b) { return b.getAttribute("data-label"); });
      var cls = "hold", head, body;
      if (st) { cls = "out"; head = "Exit. No checklist."; body = "Price hit your stop. Don't hope, don't move the stop, don't turn a day trade into an investment. Get out."; }
      else if (on.length) { cls = "cover"; head = "Cover: " + on.length + " reason" + (on.length > 1 ? "s" : "") + " to exit"; body = on.join(", ") + (on.length > 1 ? ". These are planned reasons" : ". This is a planned reason") + ", so take it." + (on.indexOf("Capitulation") > -1 ? " Pay yourself into the extreme move." : ""); }
      else { head = "Hold. 0 of 6."; body = need ? "Needing a green day is never a reason to exit. Nothing on the list is there, so let the trade work." : "None of the six reasons is there. Let the trade work and keep watching the tape."; }
      out.className = "ex-out is-" + cls;
      out.innerHTML = "<b>" + head + "</b><span>" + body + "</span>";
    }
    root.addEventListener("change", run); run();
  }

  var SPECS = { rddt: rddtSpec, clock: clockSpec };
  document.querySelectorAll("[data-ex-anim]").forEach(function (root) {
    var fn = SPECS[root.getAttribute("data-ex-anim")];
    if (fn) player(root, fn());
  });
  document.querySelectorAll("[data-ex-check]").forEach(initCheck);
})();
