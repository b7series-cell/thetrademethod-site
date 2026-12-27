/* =====================================================================
   nev-anim.js — setups/nine-ema-vwap-strategy.html. Needs /js/anim-kit.js first.

     1. data-tm-anim="nev1"  the three steps on real NVDA 5-minute bars,
        Nov 10, 2026: sell 167.84 at the 14:20 close, half off, out 15:05, about +1.4R
     2. data-tm-anim="nev2"  the same steps, stopped out: Nov 13, 2026, -1R
     3. [data-nev-steps]     the six steps as a stepper, on the Nov 10 bars
     4. [data-nev-check]     type one candle: is it a trade, stop, target, size

   Both trades are the first (and only) signals of our TradingView indicator
   and of our backtest on those two days; they are not the video's trades,
   whose charts show no prices or dates.
   5-minute rows: [time, o, h, l, c, session VWAP, 9 EMA], regular hours.
   Daily rows:    [date, o, h, l, c, daily 9 EMA].
   ===================================================================== */
(function () {
  "use strict";
  var EMA = "#ffd60a", VW = "#bf5af2", RED = "#ff6961";
  var DAILY = [["Oct 20",215.98,218.46,212.77,216.48,221.33],["Oct 21",220.96,222.19,217.66,221.87,221.44],["Oct 22",217.13,218.88,211.26,212.29,219.61],["Oct 23",210.99,213.85,210.18,211.0,217.89],["Oct 26",213.1,217.75,212.61,215.97,217.5],["Oct 27",218.31,219.19,215.53,217.92,217.59],["Oct 28",219.91,219.99,214.47,215.39,217.15],["Oct 29",214.36,215.33,212.08,213.72,216.46],["Oct 30",208.94,209.06,200.92,204.81,214.13],["Nov 2",207.53,209.98,201.66,202.2,211.75],["Nov 3",207.96,209.14,205.93,206.56,210.71],["Nov 4",203.5,206.79,199.68,200.29,208.62],["Nov 5",196.07,196.25,181.46,181.59,203.22],["Nov 6",191.1,194.9,185.22,186.68,199.91],["Nov 9",173.06,179.92,170.24,178.6,195.65],["Nov 10",173.97,174.69,165.89,168.78,190.28],["Nov 11",172.8,177.54,170.77,173.85,186.99],["Nov 12",151.0,167.14,148.8,166.04,182.8]];
  var N10 = [["12:20",167.54,167.86,167.33,167.38,170.27,167.52],["12:25",167.37,168.04,167.27,167.53,170.24,167.52],["12:30",167.53,168.07,167.13,167.14,170.19,167.45],["12:35",167.12,167.18,166.46,166.56,170.13,167.27],["12:40",166.56,167.05,166.24,166.91,170.08,167.2],["12:45",166.9,167.14,166.65,167.1,170.05,167.18],["12:50",167.11,167.46,166.91,167.27,170.02,167.2],["12:55",167.27,167.89,167.2,167.72,169.99,167.3],["13:00",167.72,167.76,167.31,167.56,169.97,167.35],["13:05",167.57,168.09,167.52,168.01,169.95,167.48],["13:10",168.01,168.19,167.56,167.7,169.93,167.53],["13:15",167.7,168.0,167.3,167.38,169.9,167.5],["13:20",167.38,167.53,166.96,167.34,169.88,167.47],["13:25",167.33,167.61,167.2,167.6,169.86,167.49],["13:30",167.6,168.45,167.56,168.32,169.84,167.66],["13:35",168.33,168.71,168.11,168.11,169.82,167.75],["13:40",168.11,168.39,167.77,168.34,169.81,167.87],["13:45",168.34,168.56,168.22,168.31,169.8,167.96],["13:50",168.31,168.45,167.85,168.34,169.78,168.03],["13:55",168.34,168.52,167.83,167.88,169.77,168.0],["14:00",167.88,168.06,167.71,168.03,169.75,168.01],["14:05",168.05,168.82,167.9,168.68,169.73,168.14],["14:10",168.68,169.0,168.15,168.41,169.72,168.19],["14:15",168.41,168.59,167.94,168.1,169.71,168.18],["14:20",168.1,168.4,167.77,167.84,169.7,168.11],["14:25",167.83,168.05,167.56,167.62,169.68,168.01],["14:30",167.62,167.86,167.55,167.76,169.66,167.96],["14:35",167.75,167.78,166.77,166.86,169.63,167.74],["14:40",166.85,167.38,166.77,166.97,169.6,167.59],["14:45",166.97,167.52,166.87,167.46,169.58,167.56],["14:50",167.45,167.54,167.03,167.04,169.56,167.46],["14:55",167.04,167.08,166.7,166.91,169.53,167.35],["15:00",166.9,166.92,165.89,166.07,169.47,167.09],["15:05",166.07,167.48,166.04,167.34,169.43,167.14]];
  var N13 = [["11:00",159.92,159.95,158.76,158.81,162.27,159.91],["11:05",158.81,159.83,158.39,159.65,162.18,159.86],["11:10",159.65,160.09,158.91,158.99,162.1,159.68],["11:15",158.99,159.22,158.47,159.13,162.02,159.57],["11:20",159.13,159.79,158.62,159.78,161.97,159.62],["11:25",159.78,160.64,159.74,160.24,161.92,159.74],["11:30",160.23,160.72,159.92,160.34,161.89,159.86],["11:35",160.34,160.63,159.72,159.81,161.86,159.85],["11:40",159.81,160.29,159.6,159.79,161.82,159.84],["11:45",159.79,160.01,159.6,159.81,161.8,159.83],["11:50",159.81,160.29,159.33,160.09,161.77,159.89],["11:55",160.08,160.44,159.74,160.24,161.75,159.96],["12:00",160.24,160.4,159.8,160.4,161.73,160.04],["12:05",160.39,161.08,160.38,160.61,161.71,160.16],["12:10",160.61,160.85,159.93,160.46,161.69,160.22],["12:15",160.46,160.86,160.04,160.78,161.67,160.33],["12:20",160.78,160.99,160.56,160.92,161.66,160.45],["12:25",160.92,161.63,160.91,161.46,161.66,160.65],["12:30",161.45,161.45,160.91,161.13,161.65,160.75],["12:35",161.13,161.5,160.6,160.62,161.64,160.72],["12:40",160.61,161.0,160.31,160.93,161.63,160.76],["12:45",160.92,161.13,160.61,161.0,161.63,160.81],["12:50",161.0,161.25,160.69,161.11,161.62,160.87],["12:55",161.1,161.19,160.84,161.01,161.62,160.9],["13:00",161.01,161.1,160.56,160.78,161.61,160.88],["13:05",160.78,161.08,160.75,160.96,161.61,160.89],["13:10",160.97,161.03,160.72,160.79,161.6,160.87],["13:15",160.79,161.09,160.66,161.07,161.6,160.91],["13:20",161.06,161.22,160.8,160.96,161.59,160.92],["13:25",160.96,161.47,160.95,161.35,161.59,161.01],["13:30",161.34,161.74,161.2,161.63,161.59,161.13]];
  function ohlc(r) { return [r[1], r[2], r[3], r[4]]; }
  function col(rows, k) { return rows.map(function (r) { return r[k]; }); }

  /* ---------- 1 and 2: one trade on real bars ---------- */
  function trade(o) {
    return function (K) {
      var C = K.C, fade = K.fade, txt = K.txt, S = o.bars, N = S.length, D = DAILY.slice(0, o.days), ND = D.length;
      var G = K.geo({ yt: 58, yb: 462, pmin: o.pmin, pmax: o.pmax, x0: 456, dx: 624 / (N - 1) });
      var GD = K.geo({ yt: 92, yb: 440, pmin: o.dmin, pmax: 226, x0: 68, dx: 228 / (ND - 1) });
      var t1 = ND * 0.13 + 2.6, per = 0.2, tE = t1 + o.e * per, tL = tE + 7.6;          // daily, then bars to the signal, then the outcome
      var TD = K.timeline(ND, [[0, ND - 1, 0.2, 0.13]]);
      var TB = K.timeline(N, [[0, o.e, t1, per], [o.e + 1, N - 1, tL, 0.42]]);
      var bars = S.map(ohlc), e9 = col(S, 6), vw = col(S, 5), de = col(D, 5);
      function at(i) { return TB[i][0]; }
      function lbl(x, y, t, c, op, anchor, size) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + c + '" font-size="' + (size || 13) + '" font-weight="600" text-anchor="' + (anchor || "start") + '" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>"; }
      function daily(T, op) {
        if (op <= 0) return "";
        var s = '<g opacity="' + op.toFixed(3) + '">', last = K.lastBar(T, TD), k;
        s += txt(60, 34, "Daily chart", C.ink, 15, "start", 600) + txt(60, 54, "NVIDIA, to " + D[ND - 1][0], "#a1a1a6", 12);
        for (k = 0; k < ND; k++) { var p = K.progress(T, TD, k); if (p > 0) s += K.candle(GD, k, ohlc(D[k]), p, 8); }
        s += K.line(GD, de, 0, Math.min(last, ND - 1), EMA, 2.2);
        if (last >= ND - 1) {
          var a = fade(T, TD[ND - 1][1], 0.4);
          s += lbl(GD.x(ND - 1) + 12, GD.y(de[ND - 1]) - 2, "9 EMA", EMA, a) + lbl(GD.x(ND - 1) + 12, GD.y(de[ND - 1]) + 14, K.f2(de[ND - 1]), EMA, a, "start", 12);
          s += lbl(190, 488, "Close " + K.f2(D[ND - 1][4]) + " is below the 9 EMA: sells", RED, a, "middle", 14);
        }
        return s + "</g>";
      }
      /* the rejection candle, enlarged, in the left pane */
      function big(T, op) {
        if (op <= 0) return "";
        var b = bars[o.e], p = bars[o.e - 1], r = b[1] - b[2], GB = K.geo({ yt: 96, yb: 400, pmin: b[2] - r * 0.12, pmax: b[1] + r * 0.3, x0: 150, dx: 60 });
        var s = '<g opacity="' + op.toFixed(3) + '">';
        s += txt(60, 34, "The rejection candle", C.ink, 15, "start", 600) + txt(60, 54, S[o.e][0] + ", up close", "#a1a1a6", 12);
        s += K.candle(GB, 0, b, 1, 54);
        var a1 = fade(T, tE + 0.6), a2 = fade(T, tE + 1.7), a3 = fade(T, tE + 2.8);
        var top = GB.y(b[1]), bod = GB.y(Math.max(b[0], b[3]));
        s += '<path d="M192 ' + top.toFixed(1) + " h10 V" + bod.toFixed(1) + ' h-10" fill="none" stroke="' + C.gold + '" stroke-width="2" opacity="' + a1.toFixed(3) + '"/>' + lbl(210, (top + bod) / 2 - 2, "Wick " + o.wick + "%", C.gold, a1) + lbl(210, (top + bod) / 2 + 16, "needs 33%", "#a1a1a6", a1, "start", 12);
        s += K.hline(GB, 84, 330, e9[o.e], EMA, "5 4", 2, a2) + lbl(o.emaR ? 332 : 84, GB.y(e9[o.e]) + (o.emaR ? 16 : -7), "9 EMA " + K.f2(e9[o.e]), EMA, a2, o.emaR ? "end" : "start", 12);
        s += K.hline(GB, 84, 330, p[2], C.ink, "2 4", 1.6, a3) + lbl(332, GB.y(p[2]) + o.lowDy, "Low before " + K.f2(p[2]), C.ink, a3, "end", 12);
        s += lbl(190, 432, "Closes at " + K.f2(b[3]), RED, a3, "middle", 15) + lbl(190, 452, "under the 9 EMA, VWAP and that low", C.dim, a3, "middle", 13);
        return s + "</g>";
      }
      function frame(T) {
        var s = "", last = Math.min(K.lastBar(T, TB), N - 1), k;
        var sw = fade(T, tE, 0.5);
        s += daily(T, 1 - sw) + big(T, sw);
        s += '<line x1="368" x2="368" y1="20" y2="500" stroke="#3a3a3c" stroke-width="1"/>';
        s += txt(400, 34, "5-minute chart", C.ink, 15, "start", 600) + txt(400, 54, "NVIDIA, " + o.date + ", real bars, New York time", "#a1a1a6", 12);
        for (var p = Math.ceil(o.pmin); p < o.pmax; p++) s += K.hline(G, 400, 1100, p, "rgba(255,255,255,0.05)", null, 1) + txt(1108, G.y(p) + 4, String(p), "#98989d", 11);
        for (k = o.lab; k < N; k += 6) s += txt(G.x(k), 490, S[k][0], "#98989d", 11, "middle");
        if (last >= 0) {
          s += K.line(G, vw, 0, last, VW, 2.4) + K.line(G, e9, 0, last, EMA, 2.2);
          var a0 = fade(T, t1 + 0.4);
          s += lbl(G.x(0) - 10, G.y(vw[0]) + 5, "VWAP", VW, a0, "end") + lbl(G.x(0) - 10, G.y(e9[0]) + 5, "9 EMA", EMA, a0, "end");
        }
        for (k = 0; k < N; k++) { var pr = K.progress(T, TB, k); if (pr > 0) s += K.candle(G, k, bars[k], pr, 11); }
        var aP = fade(T, at(o.p), 0.4) * (1 - fade(T, tE, 0.4));
        if (aP > 0) s += '<rect x="' + (G.x(o.p) - 10).toFixed(1) + '" y="' + G.y(o.pTop).toFixed(1) + '" width="' + (G.x(o.e - 1) - G.x(o.p) + 20).toFixed(1) + '" height="' + (G.y(o.pBot) - G.y(o.pTop)).toFixed(1) + '" rx="8" fill="' + C.gold + '" opacity="' + (aP * 0.12).toFixed(3) + '"/>' + lbl(G.x(o.p), G.y(o.pLab || o.pTop) + (o.pLab ? 18 : -8), "Back at the 9 EMA: wait", C.gold, aP);
        if (T >= tE) {
          var aR = fade(T, tE + 0.3), xe = G.x(o.e);
          s += '<rect x="' + (xe - 11).toFixed(1) + '" y="' + (G.y(bars[o.e][1]) - 7).toFixed(1) + '" width="22" height="' + (G.y(bars[o.e][2]) - G.y(bars[o.e][1]) + 14).toFixed(1) + '" rx="6" fill="none" stroke="' + C.gold + '" stroke-width="2" opacity="' + aR.toFixed(3) + '"/>';
          var aS = fade(T, tE + 4.4), x2 = 1096;
          s += K.hline(G, xe, x2, o.entry, C.ink, null, 1.8, aS) + lbl(xe - 16, G.y(o.entry) + 5, "Sell " + K.f2(o.entry), C.ink, aS, "end", 14);
          s += K.hline(G, xe, x2, o.stop, RED, null, 1.8, aS) + lbl(x2, G.y(o.stop) + o.sDy, "Stop " + K.f2(o.stop), RED, aS, "end", 14);
          s += K.hline(G, xe, x2, o.target, C.up, "6 4", 1.8, aS) + lbl(xe - 16, G.y(o.target) + o.tDy, "2x the risk: " + K.f2(o.target), C.up, aS, "end", 14);
        }
        o.marks.forEach(function (m) {
          var a = fade(T, TB[m.i][1], 0.35);
          if (a > 0) s += K.dot(G.x(m.i), G.y(m.y), 7, m.c, a) + K.callout(m.x, m.cy, m.t, m.c, a, true);
        });
        return s;
      }
      var stages = o.stages(K.f2).map(function (q, i) { return { at: [0, t1, at(o.p), tE, tE + 4.4].concat(o.marks.map(function (m) { return TB[m.i][0]; }))[i], title: q[0], text: q[1] }; });
      return { end: TB[N - 1][1] + 1.2, frame: frame, stages: stages, focus: function (T) { if (T < t1) return 150; if (T >= tE && T < tE + 4.4) return 150; return G.x(Math.max(0, Math.min(K.lastBar(T, TB), N - 1))) + 90; } };
    };
  }
  AnimKit.mount("nev1", trade({
    bars: N10, days: 15, dmin: 166, date: "Nov 10, 2026", pmin: 164.2, pmax: 170.7, e: 24, p: 6, pTop: 169.08, pBot: 166.8, wick: 48, lab: 2, sDy: -7, lowDy: 16,
    entry: 167.84, stop: 168.41, target: 166.69, tDy: 5,
    marks: [
      { i: 32, y: 166.69, c: "#30d158", x: 856, cy: 384, t: ["Half off at 15:00", "2 times the risk"] },
      { i: 33, y: 167.34, c: "#ff9f0a", x: 1096, cy: 384, t: ["Rest out at 15:05, 167.34", "closed back over the 9 EMA", "Whole trade: +1.4x the risk"] }
    ],
    stages: function () { return [
      ["Step 1, daily chart: which side?", "NVIDIA closed Nov 9 at 178.60. Its daily 9 EMA was 195.65. The daily close is below the line, so the daily chart allows sells only."],
      ["Step 1, 5-minute chart: do they agree?", "The next day the 5-minute price is under VWAP (purple). Both charts point the same way, so sells are allowed. If they disagreed, there would be no trade."],
      ["Step 2: wait for the pullback", "Price drifts back up to the 9 EMA (yellow) and hangs around it for nearly an hour and a half. Touching the line isn't a signal. Several of these candles closed right through it."],
      ["Step 3: the rejection candle", "The 14:20 candle pushes over the 9 EMA to 168.40 and fails. The upper wick is 48% of the candle, and it closes at 167.84: under the 9 EMA, under VWAP and under the last candle's low of 167.94."],
      ["Entry, stop and first target", "Sell the close, 167.84 (167.835 exactly). Stop one cent past the wick, 168.41. The risk is 57.5 cents, so the 2x target is 166.69. The day's low was 166.24, so there was room."],
      ["Half off at twice the risk", "The 15:00 candle drops through 166.69. Half the position comes off. The stop on the other half stays where it was."],
      ["The rest leaves on a 9 EMA close", "The 15:05 candle closes at 167.34, back over the 9 EMA, so the rest is bought back there. The whole trade makes about 1.4 times the risk. One good trade proves nothing: the test below has 8,982."]
    ]; }
  }));
  AnimKit.mount("nev2", trade({
    bars: N13, days: 18, dmin: 146, date: "Nov 13, 2026", pmin: 158.1, pmax: 162.7, e: 19, p: 5, pTop: 161.72, pBot: 159.2, wick: 41, lab: 0, sDy: -21, emaR: true, pLab: 159.2, lowDy: -7,
    entry: 160.62, stop: 161.51, target: 158.84, tDy: 5,
    marks: [{ i: 30, y: 161.51, c: "#ff6961", x: 1040, cy: 330, t: ["Stopped at 13:30, 161.51", "minus 1x the risk"] }],
    stages: function () { return [
      ["Same side three days later", "NVIDIA closed Nov 12 at 166.04, under its daily 9 EMA of 182.80. The daily chart still allows sells only."],
      ["The 5-minute chart agrees", "Price is under VWAP all morning, so sells are allowed."],
      ["The pullback", "Price climbs back over the 9 EMA and almost reaches VWAP at 161.66."],
      ["A rejection candle that passes every rule", "The 12:35 candle reaches 161.50 and closes at 160.62. The upper wick is 41% of the candle, and the close is under the 9 EMA, under VWAP and under the last candle's low of 160.91."],
      ["Entry, stop and first target", "Sell 160.62, stop 161.51, risk 89 cents. Twice the risk is 158.84, and the day's low of 158.39 leaves room."],
      ["Stopped, by the same rules", "Price goes nowhere for 55 minutes, then the 13:30 candle trades through 161.51. Minus one times the risk. In our test two trades out of three lost money."]
    ]; }
  }));

  /* ---------- 3: the stepper ---------- */
  function stepper() {
    var root = document.querySelector("[data-nev-steps]"); if (!root) return;
    var K = window.AnimKit, C = K.C, steps = Array.prototype.slice.call(root.querySelectorAll(".stage")), NS = steps.length, cur = 0;
    var INFO = [
      { k: "Chart", c: "#64d2ff", tag: "Set up the chart" }, { k: "Side", c: "#ff6961", tag: "Which way?" }, { k: "Pullback", c: "#f4b942", tag: "Wait" },
      { k: "Rejection", c: "#ffd60a", tag: "The signal" }, { k: "Entry, stop", c: "#f5f5f7", tag: "Risk" }, { k: "Exits", c: "#30d158", tag: "Get paid" }
    ];
    root.classList.add("is-stepper");
    var bar = document.createElement("div"); bar.className = "gs-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "The six steps");
    bar.innerHTML = '<span class="gs-line"><i></i></span>' + INFO.map(function (s, i) { return '<button type="button" class="gs-step" data-i="' + i + '"><b>' + (i + 1) + "</b><span>" + s.k + "</span></button>"; }).join("");
    var body = document.createElement("div"); body.className = "gs-body";
    var left = document.createElement("div"), tg = document.createElement("p"), nav = document.createElement("div"), fig = document.createElement("div");
    tg.className = "gs-tag"; nav.className = "gs-nav"; fig.className = "gs-chart";
    nav.innerHTML = '<button type="button" class="pill gs-prev">&lsaquo; Back</button><button type="button" class="pill pill-buy gs-next"></button>';
    fig.innerHTML = '<svg viewBox="0 0 560 340" role="img" aria-label="NVIDIA 5-minute bars, Nov 10, 2026, with VWAP and the 9 EMA; the current step is highlighted"></svg>';
    left.appendChild(tg); steps.forEach(function (s) { left.appendChild(s); }); left.appendChild(nav);
    body.appendChild(left); body.appendChild(fig); root.appendChild(bar); root.appendChild(body);
    var svg = fig.querySelector("svg"), B = N10.slice(8), N = B.length, E = 16, SF = 1;
    /* what each step shows: bars from..to, spacing, price range */
    var VIEW = [[0, 15, 34, 166.2, 170.3], [0, 15, 34, 165.9, 170.3], [0, 15, 34, 166.1, 170.3], [10, 16, 40, 167.3, 169.95], [10, 16, 40, 166.4, 169.95], [10, 25, 26, 165.6, 169.95]];
    function t(x, y, s, c, a, z) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + c + '" font-size="' + ((z || 15) * SF).toFixed(1) + '" font-weight="600" text-anchor="' + (a || "start") + '" stroke="#141416" stroke-width="4" paint-order="stroke">' + s + "</text>"; }
    function chart(k) {
      var q = VIEW[k], G = K.geo({ yt: 40, yb: 326, pmin: q[3], pmax: q[4], x0: 28 - q[0] * q[2], dx: q[2] }), w = q[2] * 0.6, LH = 20 * SF, i;
      var s = t(20, 24, "NVIDIA, 5-minute, Nov 10, 2026, real bars", "#a1a1a6", "start", 13), xe = G.x(E), xr = 548;
      if (k === 2) s += '<rect x="10" y="' + G.y(169.08).toFixed(1) + '" width="' + (G.x(15) + 8).toFixed(1) + '" height="' + (G.y(166.85) - G.y(169.08)).toFixed(1) + '" rx="8" fill="#f4b942" opacity="0.13"/>';
      for (i = q[0]; i <= q[1]; i++) s += K.candle(G, i, ohlc(B[i]), 1, w, k === 3 && i !== E && i !== E - 1 ? 0.35 : 1);
      s += K.line(G, col(B, 5), q[0], q[1], VW, k < 2 ? 3.4 : 2.2) + K.line(G, col(B, 6), q[0], q[1], EMA, k === 0 || k === 2 ? 3.4 : 2.2);
      if (k === 0) s += t(24, G.y(169.9) + LH + 6, "VWAP, starts over each day", VW) + t(24, G.y(166.5) + 6, "9 EMA, hugs the price", EMA);
      if (k === 1) s += t(24, G.y(169.9) + LH + 6, "Price is under VWAP", RED) + t(24, G.y(166.72), "Daily close is under its 9 EMA", RED) + t(24, G.y(166.72) + LH, "Both agree: sells only", C.ink);
      if (k === 2) s += t(24, G.y(166.85) + LH, "Back at the 9 EMA. Touching isn't a signal", "#f4b942");
      if (k === 3) s += '<rect x="' + (xe - 18) + '" y="' + (G.y(168.4) - 7).toFixed(1) + '" width="36" height="' + (G.y(167.77) - G.y(168.4) + 14).toFixed(1) + '" rx="7" fill="none" stroke="' + EMA + '" stroke-width="2.4"/>' + t(xe + 30, G.y(168.32), "Wick 48% of the candle", EMA) + t(xe + 30, G.y(168.32) + LH * 1.5, "Closes at 167.84, under", C.ink) + t(xe + 30, G.y(168.32) + LH * 2.5, "both lines and under", C.ink) + t(xe + 30, G.y(168.32) + LH * 3.5, "the low before it", C.ink);
      if (k >= 4) {
        s += K.hline(G, xe, xr, 168.41, RED, null, 2) + K.hline(G, xe, xr, 167.84, C.ink, null, 2) + K.hline(G, xe, xr, 166.69, C.up, "6 4", 2);
        s += t(xr, G.y(168.41) - 7, k === 4 ? "Stop 168.41, past the wick" : "Stop stays at 168.41", RED, "end");
        if (k === 4) s += t(xr, G.y(167.84) + LH, "Sell 167.84, risk 57.5 cents", C.ink, "end") + t(xr, G.y(166.69) + LH, "2x the risk: 166.69", C.up, "end");
        else s += t(xe - 12, G.y(167.35), "Sell 167.84", C.ink, "end") + K.dot(G.x(24), G.y(166.69), 7, C.up, 1) + K.dot(G.x(25), G.y(167.34), 7, "#ff9f0a", 1) + t(G.x(24) - 16, G.y(166.69) + LH, "Half off 166.69", C.up, "end") + t(G.x(25) + 14, G.y(167.34) + 2, "Rest out", "#ff9f0a") + t(G.x(25) + 14, G.y(167.34) + LH, "167.34", "#ff9f0a");
      }
      return s;
    }
    function show(k, focus) {
      cur = k;
      steps.forEach(function (s, i) { s.hidden = i !== k; });
      bar.querySelectorAll(".gs-step").forEach(function (b, i) {
        b.classList.toggle("is-done", i < k); b.classList.toggle("is-on", i === k);
        if (i === k) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
        b.querySelector("b").textContent = i < k ? "✓" : String(i + 1);
      });
      bar.querySelector(".gs-line i").style.width = (k / (NS - 1) * 100) + "%";
      root.style.setProperty("--gs", INFO[k].c);
      tg.textContent = "Step " + (k + 1) + " of " + NS + " · " + INFO[k].tag;
      nav.querySelector(".gs-prev").disabled = k === 0;
      nav.querySelector(".gs-next").innerHTML = k < NS - 1 ? "Next: " + INFO[k + 1].k + " &rsaquo;" : "Start over &rsaquo;";
      SF = svg.clientWidth > 0 && svg.clientWidth < 440 ? 1.3 : 1;
      svg.innerHTML = chart(k);
      if (focus) bar.querySelectorAll(".gs-step")[k].focus();
    }
    bar.addEventListener("click", function (e) { var b = e.target.closest(".gs-step"); if (b) show(+b.getAttribute("data-i")); });
    bar.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" && cur < NS - 1) { e.preventDefault(); show(cur + 1, true); }
      if (e.key === "ArrowLeft" && cur > 0) { e.preventDefault(); show(cur - 1, true); }
    });
    nav.querySelector(".gs-prev").addEventListener("click", function () { if (cur > 0) show(cur - 1); });
    nav.querySelector(".gs-next").addEventListener("click", function () { show(cur < NS - 1 ? cur + 1 : 0); });
    show(0);
  }

  /* ---------- 4: the candle checker ---------- */
  function checker() {
    var root = document.querySelector("[data-nev-check]"); if (!root) return;
    var out = root.querySelector(".nev-out"), F = root.querySelector("form");
    function v(n) { return parseFloat(F.elements[n].value); }
    function m(x) { return x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 3 }); }
    function row(k, x, c) { return '<div class="row"><span>' + k + "</span><b" + (c ? ' class="' + c + '"' : "") + ">" + x + "</b></div>"; }
    function run() {
      var o = v("o"), h = v("h"), l = v("l"), c = v("c"), pe = v("prev"), e = v("ema"), w = v("vwap"), x = v("ext"), n = v("x"), risk = v("risk"), sell = F.elements.side.value === "sell";
      if (![o, h, l, c, pe, e, w, x, n, risk].every(isFinite) || h < Math.max(o, c, l) || l > Math.min(o, c) || h === l || risk <= 0) { out.innerHTML = '<p class="nev-v no">Check the numbers: the high must be the highest and the low the lowest.</p>'; return; }
      var d = sell ? -1 : 1, wick = (sell ? h - Math.max(o, c) : Math.min(o, c) - l) / (h - l) * 100;
      var stop = sell ? h + 0.01 : l - 0.01, r = Math.abs(c - stop), tgt = c + d * 2 * r;
      var room = sell ? !(x < c && x > tgt) : !(x > c && x < tgt);
      var T = [
        ["5-minute close " + (sell ? "under" : "over") + " VWAP", d * (c - w) > 0],
        ["Touched the 9 EMA and closed back " + (sell ? "under" : "over") + " it", (sell ? h >= e : l <= e) && d * (c - e) > 0],
        [(sell ? "Upper" : "Lower") + " wick " + Math.round(wick) + "% of the candle (needs 33%)", wick >= 33.3],
        ["Close " + (sell ? "under the low" : "over the high") + " of the candle before", d * (c - pe) > 0],
        ["Room to the day's " + (sell ? "low" : "high") + " for 2x the risk", room],
        ["VWAP crosses today: " + n + " (our limit is 4)", n <= 4]
      ];
      var ok = T.every(function (q) { return q[1]; }), sh = Math.floor(risk / r);
      out.innerHTML = '<p class="nev-v ' + (ok ? "ok" : "no") + '">' + (ok ? "It passes every rule" : "No trade: " + T.filter(function (q) { return !q[1]; }).length + " of 6 checks fail") + "</p>" +
        T.map(function (q) { return row(q[0], q[1] ? "Yes" : "No", q[1] ? "pos" : "neg"); }).join("") +
        (ok ? row("Entry, the close", m(c)) + row("Stop, one cent past the wick", m(stop)) + row("Risk a share", m(r)) + row("Half off at 2x the risk", m(tgt)) + row("Shares for $" + risk.toLocaleString("en-US") + " of risk", sh.toLocaleString("en-US")) : "");
    }
    function labels() {
      var s = F.elements.side.value === "sell";
      F.querySelector("[data-l=prev]").textContent = s ? "Low before" : "High before"; F.querySelector("[data-l=ext]").textContent = s ? "Day's low" : "Day's high";
    }
    F.addEventListener("submit", function (ev) { ev.preventDefault(); });
    F.addEventListener("input", function () { labels(); run(); });
    labels(); run();
  }
  function go() { stepper(); checker(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
