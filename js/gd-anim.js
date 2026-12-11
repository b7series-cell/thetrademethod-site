/* =====================================================================
   gd-anim.js — the two walkthroughs on setups/ema-20-50-200.html.
   Needs /js/anim-kit.js first.

   The video's own two examples on real monthly bars (TradingView,
   FX_IDC:CADJPY and DFM:EMAAR), with the 20, 50 and 200 EMAs of the
   closes. Rows: [month, open, high, low, close, EMA 20, EMA 50, EMA 200].
   Anchors, bases, limits and exits are from pine/good-deal-ema.pine
   (same rules as our test, scripts ufx_backtest.py).
   1. "gd1" CADJPY: base 87.44 (Dec 2021), anchor 110.59 (Sep 2022),
      30% limit 103.65 placed when the anchor is confirmed (Dec 2022);
      Jan 2023 opens at 96.75, under the limit, so it fills there; stop
      at the base (ours); target 110.59 hit Sep 2023: +1.49R.
   2. "gd2" EMAAR (Dubai): base 5.08 (Mar 2023), anchor 8.45 (Oct 2023),
      limit 7.44 placed Jan 2024, filled Feb 2024 (the video's "let's say
      $7.50"); target 8.45 hit Mar 2024: +0.43R.
   ===================================================================== */

(function () {
  "use strict";
  var CAD = [["Jan '21",81.1,82.2,80.6,81.9,80.7,82.8,88.5],["Feb '21",81.9,85.1,81.6,83.6,81.0,82.8,88.5],["Mar '21",83.6,88.2,83.6,88.1,81.7,83.1,88.5],["Apr '21",88.1,89.0,85.4,88.9,82.4,83.3,88.5],["May '21",88.9,91.2,88.4,90.8,83.2,83.6,88.5],["Jun '21",90.8,91.2,88.0,89.6,83.8,83.8,88.5],["Jul '21",89.6,90.2,85.4,87.9,84.2,84.0,88.5],["Aug '21",87.9,88.5,84.7,87.2,84.5,84.1,88.5],["Sep '21",87.2,88.3,84.9,87.7,84.8,84.2,88.5],["Oct '21",87.7,93.0,87.2,92.0,85.5,84.5,88.5],["Nov '21",92.0,92.5,88.0,88.5,85.8,84.7,88.5],["Dec '21",88.5,91.3,87.4,91.0,86.3,85.0,88.5],["Jan '22",91.0,92.2,89.6,90.5,86.7,85.2,88.6],["Feb '22",90.5,91.7,89.2,90.7,87.1,85.4,88.6],["Mar '22",90.7,100.2,89.7,97.3,88.0,85.9,88.7],["Apr '22",97.3,103.0,97.3,101.0,89.3,86.4,88.8],["May '22",100.9,102.0,97.8,101.7,90.4,87.0,88.9],["Jun '22",101.7,107.2,101.7,105.4,91.9,87.8,89.1],["Jul '22",105.4,107.6,103.4,104.1,93.0,88.4,89.2],["Aug '22",104.1,106.8,101.4,105.9,94.3,89.1,89.4],["Sep '22",105.9,110.6,104.6,104.6,95.2,89.7,89.6],["Oct '22",104.6,110.4,104.5,109.2,96.6,90.5,89.7],["Nov '22",109.2,109.3,101.4,102.9,97.2,91.0,89.9],["Dec '22",102.9,102.9,95.9,96.7,97.1,91.2,89.9],["Jan '23",96.7,99.1,94.6,97.7,97.2,91.4,90.0],["Feb '23",97.7,100.9,96.1,99.8,97.4,91.8,90.1],["Mar '23",99.8,100.6,94.1,98.2,97.5,92.0,90.2],["Apr '23",98.2,100.7,97.1,100.6,97.8,92.4,90.3],["May '23",100.6,103.6,98.4,102.6,98.3,92.8,90.4],["Jun '23",102.6,109.5,102.4,108.9,99.3,93.4,90.6],["Jul '23",108.9,109.4,104.2,107.9,100.1,94.0,90.8],["Aug '23",107.8,108.3,105.8,107.7,100.8,94.5,91.0],["Sep '23",107.7,111.2,106.7,110.0,101.7,95.1,91.1],["Oct '23",110.0,110.4,107.5,109.2,102.4,95.7,91.3]];
  var EMR = [["Oct '22",5.75,6.26,5.22,6.06,5.1,4.85,5.2],["Nov '22",6.08,6.38,5.84,6.08,5.19,4.9,5.2],["Dec '22",6.05,6.3,5.7,5.86,5.26,4.93,5.21],["Jan '23",5.9,5.94,5.55,5.56,5.28,4.96,5.21],["Feb '23",5.57,5.85,5.25,5.6,5.31,4.98,5.22],["Mar '23",5.56,5.82,5.08,5.6,5.34,5.01,5.22],["Apr '23",5.62,6.18,5.62,5.93,5.4,5.04,5.23],["May '23",5.96,6.15,5.76,6.15,5.47,5.09,5.24],["Jun '23",6.1,6.61,6.0,6.41,5.56,5.14,5.25],["Jul '23",6.43,6.92,6.42,6.76,5.67,5.2,5.26],["Aug '23",6.72,7.15,6.72,7.06,5.81,5.27,5.28],["Sep '23",7.04,8.07,6.96,8.04,6.02,5.38,5.31],["Oct '23",8.05,8.45,6.2,6.69,6.08,5.43,5.32],["Nov '23",6.73,7.59,6.57,7.59,6.23,5.52,5.35],["Dec '23",7.57,7.96,7.14,7.92,6.39,5.61,5.37],["Jan '24",7.9,8.04,7.33,7.43,6.49,5.68,5.39],["Feb '24",7.49,8.23,7.37,8.12,6.64,5.78,5.42],["Mar '24",8.12,8.53,8.04,8.17,6.79,5.87,5.45],["Apr '24",8.14,8.64,8.06,8.21,6.92,5.97,5.47]];

  function build(K, S, o) {
    var C = K.C, fade = K.fade, txt = K.txt, N = S.length;
    var bars = S.map(function (r) { return [r[1], r[2], r[3], r[4]]; });
    var G = K.geo({ yt: 60, yb: 440, pmin: o.pmin, pmax: o.pmax, x0: 110, dx: o.dx });
    var arm = o.piv + 3;
    var TB = K.timeline(N, [[0, arm, 0.3, o.per], [arm + 1, N - 1, o.tGo, o.per]]);
    var EMA = [["EMA 20", "#ffd60a", 5, 1.6], ["EMA 50", "#ff9f0a", 6, 2.2], ["EMA 200", "#bf5af2", 7, 2.2]];
    function px(v) { return v.toFixed(o.dp); }
    function lbl(x, y, t, col, op, anchor) { return '<text x="' + x + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="12" font-weight="600" text-anchor="' + (anchor || "end") + '" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>"; }
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), i;
      s += txt(110, 30, o.head, C.faint, 12);
      for (var gp = o.gFrom; gp <= o.gTo + 1e-9; gp += o.gStep) s += K.hline(G, 112, 1150, gp, "rgba(255,255,255,0.05)", null, 1) + txt(104, G.y(gp) + 4, gp.toFixed(o.gdp), C.faint, 11, "end");
      for (i = 0; i < N; i += o.xEvery) s += txt(G.x(i), 466, S[i][0], C.faint, 10.5, "middle");
      var up = Math.min(last, N - 1);
      EMA.forEach(function (e) {
        if (up > 0) s += K.line(G, S.map(function (r) { return r[e[2]]; }), 0, up, e[1], e[3]);
        if (up >= 0) s += lbl(G.x(up) + 14, G.y(S[up][e[2]]) + (e[2] === 7 ? 16 : e[2] === 6 ? 4 : -8), e[0], e[1], 1, "start");
      });
      /* 1) the fast rise: base low to anchor high */
      var aR = fade(T, o.tRise, 0.4);
      if (aR > 0) {
        var xr = G.x(o.bi) + (o.arrowR ? 0.7 : -0.7) * o.dx;
        s += '<line x1="' + xr.toFixed(1) + '" x2="' + xr.toFixed(1) + '" y1="' + G.y(o.L).toFixed(1) + '" y2="' + G.y(o.H).toFixed(1) + '" stroke="#64d2ff" stroke-width="2.5" marker-end="url(#gdArr)" opacity="' + aR.toFixed(3) + '"/>';
        s += '<defs><marker id="gdArr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#64d2ff"/></marker></defs>';
        s += K.dot(G.x(o.bi), G.y(o.L), 5, "#64d2ff", aR);
        s += K.callout(o.cx, o.cy, o.lines, "#64d2ff", aR, false);
      }
      /* 2) anchor, base and the discount */
      var aA = fade(T, o.tAnchor, 0.4);
      if (aA > 0) {
        var xa = G.x(o.piv) - o.dx * 0.4;
        s += K.hline(G, xa, 1150, o.H, C.up, null, 2, aA) + lbl(xa - 8, G.y(o.H) + 4, "anchor " + px(o.H) + " = target", C.up, aA);
        s += K.hline(G, G.x(o.bi) - o.dx * 0.4, 1150, o.L, C.dn, null, 2, aA) + lbl(1148, G.y(o.L) + 17, "base " + px(o.L) + " = stop (ours)", C.dn, aA);
      }
      var aE = fade(T, o.tLimit, 0.4);
      if (aE > 0) s += K.hline(G, G.x(arm) - o.dx * 0.4, 1150, o.E, "#2997ff", "5 4", 2, aE) + lbl(1148, G.y(o.E) - 7, "buy limit " + px(o.E) + " (30% off the move)", "#2997ff", aE);
      for (i = 0; i < N; i++) { var pr = K.progress(T, TB, i); if (pr > 0) s += K.candle(G, i, bars[i], pr, o.dx * 0.6); }
      if (last >= o.fi) { var aF = fade(T, TB[o.fi][1], 0.3); s += K.dot(G.x(o.fi), G.y(o.fill), 7, C.ink, aF) + lbl(G.x(o.fi) + 12, G.y(o.fill) + 22, "filled " + px(o.fill), C.ink, aF, "start"); }
      if (last >= o.xi) { var aX = fade(T, TB[o.xi][1], 0.3); s += K.dot(G.x(o.xi), G.y(o.H), 8, C.up, aX) + lbl(G.x(o.xi) - 12, G.y(o.H) - 14, o.xText, C.up, aX); }
      return s;
    }
    return { frame: frame, focus: function (T) { return G.x(Math.max(0, Math.min(K.lastBar(T, TB), N - 1))) + 120; } };
  }

  AnimKit.mount("gd1", function (K) {
    var o = { head: "CAD/JPY, monthly bars · real bars (TradingView FX_IDC) · the video's first example", pmin: 78, pmax: 114, gFrom: 80, gTo: 112, gStep: 4, gdp: 0, dp: 2, dx: 30, per: 0.22, xEvery: 3,
              piv: 20, bi: 11, H: 110.59, L: 87.44, E: 103.65, fi: 24, fill: 96.75, xi: 32, xText: "target 110.59 · +1.49R",
              cx: 130, cy: 70, lines: ["Fast rise: 87.44 to 110.59", "Dec 2021 to Sep 2022, 9 months", "23.15 yen, 4.8 x the monthly ATR", "20, 50 and 200 EMAs all rising"],
              tRise: 5.4, tAnchor: 6.6, tLimit: 7.4, tGo: 8.4 };
    var b = build(K, CAD, o);
    return { end: 12.4, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "Something people want", text: "CAD/JPY on monthly bars, the video's first chart. In March 2022 it breaks out of the 90 area and climbs fast. The video: \"the shorter the time span, it means people must be crazy for this.\"" },
      { at: 5.4, title: "Measure the rise", text: "From the low of the last 10 bars, 87.44 in December 2021, to the September 2022 high, 110.59: 23 yen in 9 months, with the 20, 50 and 200 EMAs all rising and price above them. The video rounds it to about 90 up to about 105, where the monthly closes stalled." },
      { at: 6.6, title: "The anchor is the target", text: "Where the rise stops is the anchor: what people already paid. The plan is to buy it cheaper and sell it back there. The video gives no stop; we put it at the base, where the whole run would be gone." },
      { at: 7.4, title: "Wait for the discount", text: "The video wants \"at least 30%\" off. Our limit sits 30% of the move under the anchor, 103.65, placed once the high is confirmed three bars later, at the end of December 2022." },
      { at: 8.4, title: "Filled under the limit", text: "January 2023 opens at 96.75, already under the limit, so the order fills there: a deeper discount. Risk to the base is 9.31 yen. It dips to 94.10 in March, still far above the stop." },
      { at: 10.6, title: "Sold back at the anchor", text: "In September 2023 CAD/JPY trades 111.20 and the target at 110.59 fills: +13.84 yen, +1.49R, eight months after the entry." }
    ] };
  });

  AnimKit.mount("gd2", function (K) {
    var o = { head: "Emaar Properties (Dubai), monthly bars, AED · real bars (TradingView DFM) · the video's second example", pmin: 4.6, pmax: 8.9, gFrom: 5, gTo: 8.5, gStep: 0.5, gdp: 2, dp: 2, dx: 52, per: 0.3, xEvery: 2,
              piv: 12, bi: 5, H: 8.45, L: 5.08, E: 7.44, fi: 16, fill: 7.44, xi: 17, xText: "target 8.45 · +0.43R",
              arrowR: true, cx: 130, cy: 70, lines: ["Fast rise: 5.08 to 8.45", "Mar to Oct 2023, 7 months", "3.37 AED, 4.4 x the monthly ATR", "EMAs stacked and rising"],
              tRise: 4.8, tAnchor: 5.9, tLimit: 6.7, tGo: 7.6 };
    var b = build(K, EMR, o);
    return { end: 10.4, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "A Dubai stock getting aggressive", text: "Emaar Properties on monthly bars, the video's second chart. From 5.08 in March 2023 it runs to 8.45 by October. The video: \"would you say the prices are getting aggressive?\"" },
      { at: 4.8, title: "Measure the rise", text: "The rise is 3.37 AED in seven months. The video anchors around $8 after a run from $5. The 20, 50 and 200 EMAs are stacked and rising, so it qualifies." },
      { at: 5.9, title: "Anchor and base", text: "The October high, 8.45, is the anchor and the target. The base, 5.08, is our stop. The video argues against stops here: if it falls to 7, 6.70, 6, that's \"more discount\"." },
      { at: 6.7, title: "The 30% limit", text: "30% of the move under the anchor is 7.44. The order goes in at the end of January 2024, once the high is three bars old." },
      { at: 7.6, title: "Filled near the video's $7.50", text: "February 2024 trades down to 7.37 and the limit fills at 7.44, next to the video's \"let's say $7.50\" entry. In March it trades 8.53 and the target at 8.45 fills: +1.01 AED, +0.43R. A small win for a big risk, which is the pattern in our test." }
    ] };
  });
})();
