/* =====================================================================
   nsr-anim.js — the three walkthroughs on setups/nine-sma-reversal.html.
   Needs /js/anim-kit.js first.

   Real NQ futures 2-minute bars (Databento 1-minute bars rolled up to 2
   minutes, New York time) with the 9-period simple moving average of the
   closes, overnight included, as on TradingView's NQ1! 2-minute chart.
   Rows: [time, open, high, low, close, 9 SMA]. Checks, entries, stops and
   exits are from our test (scripts/nine_sma_reversal/bt.py) and match
   pine/nine-sma-reversal.pine trade for trade.
   1. "nsr1" Nov 20, 2026: the 10:02 attention candle (81% above the SMA, low
      under it), first trigger 26,334.75 at 10:06, stop 26,402.50 (ours),
      2R target 26,199.25 hit at 10:14. Manny missed it and shorted the
      follow-up at 26,325.25 (10:12), out 26,141.25.
   2. "nsr2" Nov 23: the 12:26 candle is only 32% above the SMA, so it fails
      the 70% rule. Short 26,820.00 at 12:28, stopped 26,865.75 at 12:30.
   3. "nsr3" Nov 19: the 11:06 candle's low is 5.47 points above the SMA,
      0.47 too far for the 5 point touch. Short 27,222.75 at 11:08; Manny
      was out at 27,269.50 (-$93.50); our stop 27,308.50 is hit at 11:28.
   ===================================================================== */

(function () {
  "use strict";
  var A = [["09:46",26214.75,26300.0,26183.75,26296.75,26215.89],["09:48",26297.0,26315.0,26232.75,26252.75,26216.81],["09:50",26253.5,26301.25,26189.0,26255.75,26224.61],["09:52",26255.0,26308.25,26230.5,26302.5,26236.36],["09:54",26301.25,26404.5,26301.25,26401.5,26252.08],["09:56",26401.0,26451.25,26377.25,26428.0,26277.69],["09:58",26428.0,26444.75,26373.25,26432.0,26306.89],["10:00",26437.5,26504.25,26373.75,26384.0,26329.58],["10:02",26383.75,26402.25,26335.0,26377.25,26347.83],["10:04",26378.25,26414.75,26335.75,26361.0,26354.97],["10:06",26361.0,26396.75,26327.25,26386.0,26369.78],["10:08",26385.0,26393.75,26294.5,26308.0,26375.58],["10:10",26308.5,26323.0,26276.0,26311.5,26376.58],["10:12",26311.5,26340.0,26254.75,26264.25,26361.33],["10:14",26264.25,26269.25,26196.5,26212.25,26337.36],["10:16",26211.0,26224.25,26152.5,26156.0,26306.69],["10:18",26156.5,26158.5,26062.25,26063.5,26271.08],["10:20",26064.0,26151.5,26052.0,26076.0,26237.61],["10:22",26078.0,26091.0,26013.0,26018.25,26199.53]];
  var B = [["12:08",26838.25,26846.75,26818.25,26832.0,26841.25],["12:10",26832.0,26859.0,26823.0,26846.5,26848.08],["12:12",26847.0,26870.75,26838.75,26866.5,26850.39],["12:14",26867.25,26910.75,26865.75,26898.75,26856.58],["12:16",26899.25,26900.25,26872.25,26873.25,26857.28],["12:18",26872.5,26875.5,26843.0,26847.0,26857.0],["12:20",26847.75,26855.0,26809.75,26824.25,26854.36],["12:22",26825.5,26834.25,26802.0,26817.75,26849.36],["12:24",26818.0,26866.0,26817.5,26857.25,26851.47],["12:26",26857.75,26865.5,26820.25,26826.0,26850.81],["12:28",26825.25,26843.5,26814.25,26840.0,26850.08],["12:30",26840.5,26870.5,26840.5,26868.5,26850.31],["12:32",26868.0,26893.5,26858.25,26891.75,26849.53],["12:34",26892.0,26892.75,26856.5,26871.75,26849.36],["12:36",26871.0,26875.25,26855.75,26869.0,26851.81],["12:38",26867.5,26872.0,26837.5,26850.5,26854.72],["12:40",26850.0,26854.5,26785.0,26794.75,26852.17]];
  var D = [["10:52",27140.5,27176.0,27095.75,27143.25,27149.14],["10:54",27142.25,27163.25,27103.75,27139.5,27151.72],["10:56",27141.5,27234.25,27114.5,27223.25,27165.06],["10:58",27223.5,27267.0,27194.75,27263.25,27177.19],["11:00",27263.75,27267.5,27211.5,27236.75,27180.53],["11:02",27237.75,27310.0,27232.5,27305.25,27195.83],["11:04",27305.5,27319.75,27252.5,27273.25,27205.22],["11:06",27274.5,27308.25,27223.0,27234.5,27217.53],["11:08",27234.25,27239.0,27202.5,27214.5,27225.94],["11:10",27215.25,27298.25,27205.5,27274.0,27240.47],["11:12",27274.75,27306.75,27254.0,27270.0,27254.97],["11:14",27269.25,27283.0,27226.75,27236.0,27256.39],["11:16",27236.0,27274.5,27222.0,27253.5,27255.31],["11:18",27254.75,27275.5,27237.5,27251.0,27256.89],["11:20",27250.25,27285.0,27227.75,27262.0,27252.08],["11:22",27263.0,27282.25,27227.25,27282.25,27253.08],["11:24",27283.5,27302.0,27247.5,27267.25,27256.72],["11:26",27267.0,27296.5,27232.75,27291.25,27265.25],["11:28",27290.5,27323.75,27268.75,27322.25,27270.61],["11:30",27323.5,27343.0,27241.75,27248.25,27268.19],["11:32",27249.5,27285.5,27225.75,27263.0,27271.19]];

  function build(K, S, o) {
    var C = K.C, fade = K.fade, txt = K.txt, N = S.length;
    var bars = S.map(function (r) { return [r[1], r[2], r[3], r[4]]; });
    var G = K.geo({ yt: 60, yb: 440, pmin: o.pmin, pmax: o.pmax, x0: 110, dx: o.dx });
    var ac = o.ac, tI = o.trig, xI = o.exit;
    var TB = K.timeline(N, [[0, ac - 1, 0.3, o.per], [ac, ac, o.tAc, 0.9], [ac + 1, N - 1, o.tGo, o.per]]);
    function px(v) { return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function lbl(x, y, t, col, op) { return '<text x="' + x + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="12" font-weight="600" text-anchor="end" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>"; }
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), i;
      s += txt(110, 30, "NQ futures, 2-minute bars, New York time · real bars · " + o.when, C.faint, 12);
      for (var gp = o.gFrom; gp <= o.gTo + 1e-9; gp += o.gStep) s += K.hline(G, 112, 1150, gp, "rgba(255,255,255,0.05)", null, 1) + txt(104, G.y(gp) + 4, gp.toLocaleString("en-US"), C.faint, 11, "end");
      for (i = 0; i < N; i += 2) s += txt(G.x(i), 466, S[i][0], C.faint, 10.5, "middle");
      var up = Math.min(last, N - 1);
      if (up > 0) s += K.line(G, S.map(function (r) { return r[5]; }), 0, up, "#bf5af2", 2.2);
      if (up >= 0) s += lbl(G.x(up) + 40, G.y(S[up][5]) + (o.side < 0 ? 18 : -10), "9 SMA", "#bf5af2", 1);
      /* attention candle box */
      var aA = fade(T, o.tAc + 0.9, 0.4);
      if (aA > 0) {
        var r = S[ac], x1 = G.x(ac) - o.dx * 0.45, x2 = G.x(ac) + o.dx * 0.45;
        s += '<rect x="' + x1.toFixed(1) + '" y="' + (G.y(r[2]) - 6).toFixed(1) + '" width="' + (x2 - x1).toFixed(1) + '" height="' + (G.y(r[3]) - G.y(r[2]) + 12).toFixed(1) + '" rx="5" fill="none" stroke="' + C.gold + '" stroke-width="2" opacity="' + aA.toFixed(3) + '"/>';
        s += K.callout(o.cx, o.cy, o.acLines, o.acCol, aA, o.cRight);
      }
      for (i = 0; i < N; i++) { var pr = K.progress(T, TB, i); if (pr > 0) s += K.candle(G, i, bars[i], pr, o.dx * 0.6); }
      var aT = fade(T, o.tGo, 0.4);
      if (aT > 0) {
        var xs = G.x(ac);
        s += K.hline(G, xs, 1150, o.entry, C.ink, "3 3", 1.4, aT) + lbl(1148, G.y(o.entry) - 6, (o.side < 0 ? "short " : "long ") + px(o.entry), C.ink, aT);
        s += K.hline(G, xs, 1150, o.stop, C.dn, null, 2, aT) + lbl(1148, G.y(o.stop) - 6, "stop " + px(o.stop) + " (ours)", C.dn, aT);
        if (o.tgt != null && o.tgt > o.pmin) s += K.hline(G, xs, 1150, o.tgt, C.up, null, 2, aT) + lbl(1148, G.y(o.tgt) + 16, "2R target " + px(o.tgt) + " (ours)", C.up, aT);
      }
      if (last >= tI) { var aE = fade(T, TB[tI][1], 0.3); s += K.dot(G.x(tI), G.y(o.entry), 6, C.ink, aE); }
      if (o.his && last >= o.his.i) { var aH = fade(T, TB[o.his.i][1], 0.3); s += K.dot(G.x(o.his.i), G.y(o.his.p), 6, C.gold, aH) + (o.his.t ? lbl(G.x(o.his.i) - 10, G.y(o.his.p) + (o.his.below ? 20 : -10), o.his.t, C.gold, aH) : ""); }
      if (last >= xI) { var aX = fade(T, TB[xI][1], 0.3); s += K.dot(G.x(xI), G.y(o.xp), 7, o.xCol, aX); }
      return s;
    }
    return { frame: frame, focus: function (T) { return G.x(Math.max(0, Math.min(K.lastBar(T, TB), N - 1))) + 80; } };
  }

  AnimKit.mount("nsr1", function (K) {
    var o = { when: "Fri Nov 20, 2026", pmin: 26040, pmax: 26520, gFrom: 26050, gTo: 26500, gStep: 50, dx: 54, per: 0.42,
              ac: 8, trig: 10, exit: 14, side: -1, entry: 26334.75, stop: 26402.5, tgt: 26199.25, xp: 26199.25, xCol: "#30d158",
              cx: 250, cy: 330, cRight: false, acCol: "#f4b942", acLines: ["10:02 attention candle", "81% of it above the 9 SMA: passes", "low 12.83 under the SMA: touched", "trigger 26,334.75 (1 tick under its low)"],
              his: { i: 13, p: 26325.25, t: "his follow-up 26,325.25", below: false },
              tAc: 3.9, tGo: 6.0 };
    var b = build(K, A, o);
    return { end: 12.5, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "Price runs away from the 9 SMA", text: "Real NQ 2-minute bars from the video's Nov 20 example. From 9:46 price rips about 300 points above the purple 9 SMA. The 9 SMA reversal waits for price to come back to the average and turn through it." },
      { at: 3.9, title: "10:02: the attention candle", text: "The 10:02 candle stalls with 81% of its range still above the 9 SMA (the 70% rule wants at least 70% above for a short) and its low tags the average (the 5 point touch wants it within 5 points). It passes both checks." },
      { at: 6.0, title: "First trigger: 26,334.75", text: "The trigger is one tick under the attention candle's low: 26,334.75, the number on the video's chart. It fills at 10:06. The video gives no stop or target; ours are one tick over the candle's high (26,402.50) and 2R." },
      { at: 9.0, title: "He missed it and chased", text: "Manny missed the first trigger and shorted a follow-up at 26,325.25 at 10:12, so his review flagged it as a first trigger break, though it made $1,309. The first trigger hits our 2R target, 26,199.25, at 10:14." }
    ] };
  });

  AnimKit.mount("nsr2", function (K) {
    var o = { when: "Mon Nov 23, 2026", pmin: 26720, pmax: 26920, gFrom: 26725, gTo: 26900, gStep: 25, dx: 58, per: 0.42,
              ac: 9, trig: 10, exit: 11, side: -1, entry: 26820.0, stop: 26865.75, tgt: 26728.5, xp: 26865.75, xCol: "#ff453a",
              cx: 700, cy: 300, cRight: false, acCol: "#ff453a", acLines: ["12:26 attention candle", "only 32% of it above the 9 SMA", "fails the 70% rule (needs 70%)", "trigger 26,820.00 (1 tick under its low)"],
              tAc: 3.9, tGo: 6.0 };
    var b = build(K, B, o);
    return { end: 11, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "Price is sitting on the 9 SMA", text: "Real NQ 2-minute bars from the video's Nov 23 example. Price chops back and forth across the purple 9 SMA: no clean run away from it and back." },
      { at: 3.9, title: "12:26: only 32% above the SMA", text: "The 12:26 candle that set up Manny's short had only 32% of its range above the 9 SMA, the number on the video's chart. A short needs at least 70% above. This is one of the six trades that broke the 70% rule." },
      { at: 6.0, title: "Short 26,820.00, stopped two minutes later", text: "One tick under the candle's low triggers at 12:28. The 12:30 candle runs to 26,870.50 and takes out our stop at 26,865.75. All six of Manny's 70% rule breaks lost, -$1,415 together." }
    ] };
  });

  AnimKit.mount("nsr3", function (K) {
    var o = { when: "Thu Nov 19, 2026", pmin: 27040, pmax: 27360, gFrom: 27050, gTo: 27350, gStep: 50, dx: 49, per: 0.38,
              ac: 7, trig: 8, exit: 18, side: -1, entry: 27222.75, stop: 27308.5, tgt: 27051.25, xp: 27308.5, xCol: "#ff453a",
              cx: 600, cy: 300, cRight: false, acCol: "#f4b942", acLines: ["11:06 attention candle", "100% above the 9 SMA: passes 70%", "low 5.47 points above the SMA", "fails the 5 point touch by 0.47"],
              his: { i: 9, p: 27269.5, t: "", below: false },
              tAc: 3.2, tGo: 5.3 };
    var b = build(K, D, o);
    return { end: 12.5, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "A run up and away from the SMA", text: "Real NQ 2-minute bars from the video's Nov 19 example. From 10:56 price climbs well above the purple 9 SMA." },
      { at: 3.2, title: "11:06: 0.47 points too far", text: "The 11:06 candle is all above the SMA, so it passes the 70% rule, but its low (27,223.00) is 5.47 points above the SMA. The 5 point touch wants 5 or less, so it fails by 0.47, exactly as the video's chart says." },
      { at: 5.3, title: "Short 27,222.75 anyway", text: "Manny shorted one tick under the low at 11:08 and got out at 27,269.50 (the gold circle) for -$93.50. His review found the 5 point touch breaks made money overall (+$1,171.50 over 9 trades), so it isn't a rule he wants to be strict on yet." },
      { at: 9.0, title: "With our stop: -1R", text: "Our stop over the candle's high, 27,308.50, is hit at 11:28, before price breaks down. Our indicator skips this one with the touch check on and takes it with the check off." }
    ] };
  });
})();
