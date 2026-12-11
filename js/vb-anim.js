/* =====================================================================
   vb-anim.js — the two walkthroughs on setups/volman-block-first-break.html.
   Needs /js/anim-kit.js first.

   Real NQ futures 1-minute bars (Databento, New York time) with the 21 EMA
   of the closes, overnight included. Rows: [time, open, high, low, close,
   21 EMA]. Blocks, entries, stops and exits are from our test
   (scripts/volman_breaks/bt.py) and pine/volman-block-first-break.pine.
   1. "vb1" Nov 18, 2026: a block break. Block 13:24-13:30 (27,175.50 to
      27,210.00, 7 bars, under 1.5 x ATR, EMA just under it, candles
      shrinking). Buy 27,210.25 at 13:31, stop 27,186.50 under the 13:30
      candle, 2R target 27,257.75 hit at 13:32.
   2. "vb2" Nov 23, 2026: a first break. Strong leg to 27,041.25 at 10:21,
      first pullback candle 10:22, buy 27,022.00 over its high at 10:23,
      stop 26,977.75 under its low; the same 10:23 candle trades down to
      26,972.00, so the test counts the stop (it can't see which came
      first inside the minute). Price then runs to 27,090.50 by 10:25.
   ===================================================================== */

(function () {
  "use strict";
  var A = [["13:10", 27127.5, 27131.25, 27105.0, 27106.75, 27151.23], ["13:11", 27106.25, 27114.0, 27088.5, 27091.75, 27145.83], ["13:12", 27092.0, 27109.25, 27092.0, 27099.25, 27141.59], ["13:13", 27100.0, 27111.5, 27096.75, 27110.25, 27138.74], ["13:14", 27111.25, 27115.0, 27102.0, 27111.0, 27136.22], ["13:15", 27110.75, 27157.75, 27110.5, 27145.75, 27137.09], ["13:16", 27146.0, 27157.5, 27140.0, 27151.0, 27138.35], ["13:17", 27151.5, 27156.5, 27143.75, 27149.0, 27139.32], ["13:18", 27148.5, 27156.75, 27134.5, 27139.25, 27139.31], ["13:19", 27139.25, 27164.5, 27135.75, 27160.0, 27141.19], ["13:20", 27160.0, 27179.25, 27154.25, 27172.75, 27144.06], ["13:21", 27173.0, 27177.0, 27156.0, 27169.0, 27146.33], ["13:22", 27168.5, 27187.5, 27163.25, 27176.0, 27149.03], ["13:23", 27176.25, 27191.25, 27171.5, 27183.25, 27152.14], ["13:24", 27184.25, 27204.0, 27183.25, 27193.75, 27155.92], ["13:25", 27193.75, 27209.0, 27184.5, 27196.0, 27159.56], ["13:26", 27195.75, 27196.5, 27175.5, 27183.0, 27161.7], ["13:27", 27182.75, 27205.75, 27180.75, 27195.5, 27164.77], ["13:28", 27195.25, 27210.0, 27189.25, 27200.5, 27168.02], ["13:29", 27200.0, 27200.0, 27186.5, 27193.5, 27170.33], ["13:30", 27193.0, 27209.0, 27186.75, 27207.5, 27173.71], ["13:31", 27207.25, 27257.0, 27203.75, 27256.0, 27181.19], ["13:32", 27256.0, 27263.5, 27244.5, 27252.25, 27187.65], ["13:33", 27253.75, 27253.75, 27234.5, 27242.0, 27192.59], ["13:34", 27241.75, 27247.75, 27216.75, 27227.5, 27195.77], ["13:35", 27227.75, 27234.0, 27215.25, 27222.0, 27198.15]];
  var B = [["10:05", 26802.5, 26848.75, 26772.25, 26774.5, 26728.66], ["10:06", 26774.0, 26843.5, 26723.0, 26831.0, 26737.96], ["10:07", 26831.75, 26832.5, 26777.75, 26812.0, 26744.69], ["10:08", 26812.25, 26829.5, 26754.0, 26760.0, 26746.08], ["10:09", 26760.0, 26764.5, 26710.75, 26723.5, 26744.03], ["10:10", 26724.25, 26830.5, 26724.25, 26792.0, 26748.39], ["10:11", 26792.0, 26837.5, 26774.5, 26823.75, 26755.24], ["10:12", 26825.75, 26846.0, 26804.25, 26845.0, 26763.4], ["10:13", 26846.0, 26866.75, 26828.5, 26856.5, 26771.87], ["10:14", 26856.75, 26869.0, 26833.75, 26858.25, 26779.72], ["10:15", 26859.25, 26887.0, 26837.25, 26876.75, 26788.54], ["10:16", 26876.5, 26895.25, 26856.75, 26878.5, 26796.72], ["10:17", 26879.0, 26924.0, 26869.5, 26917.0, 26807.65], ["10:18", 26917.5, 26948.5, 26901.25, 26946.0, 26820.23], ["10:19", 26946.5, 26950.75, 26908.25, 26930.0, 26830.21], ["10:20", 26930.75, 27012.5, 26920.0, 27007.25, 26846.3], ["10:21", 27006.75, 27041.25, 27000.0, 27018.5, 26861.96], ["10:22", 27017.75, 27021.75, 26978.0, 27001.75, 26874.67], ["10:23", 27002.75, 27022.0, 26972.0, 27019.5, 26887.83], ["10:24", 27019.25, 27045.0, 27008.0, 27042.75, 26901.92], ["10:25", 27042.75, 27090.5, 27039.75, 27086.25, 26918.67], ["10:26", 27085.5, 27090.5, 27054.75, 27080.5, 26933.39]];

  function build(K, S, o) {
    var C = K.C, fade = K.fade, txt = K.txt, N = S.length;
    var bars = S.map(function (r) { return [r[1], r[2], r[3], r[4]]; });
    var G = K.geo({ yt: 60, yb: 440, pmin: o.pmin, pmax: o.pmax, x0: 110, dx: o.dx });
    var TB = K.timeline(N, [[0, o.sig, 0.3, o.per], [o.sig + 1, N - 1, o.tGo, o.per]]);
    function px(v) { return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function lbl(x, y, t, col, op) { return '<text x="' + x + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="12" font-weight="600" text-anchor="end" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>"; }
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), i;
      s += txt(110, 30, "NQ futures, 1-minute bars, New York time · real bars · " + o.when, C.faint, 12);
      for (var gp = o.gFrom; gp <= o.gTo + 1e-9; gp += o.gStep) s += K.hline(G, 112, 1150, gp, "rgba(255,255,255,0.05)", null, 1) + txt(104, G.y(gp) + 4, gp.toLocaleString("en-US"), C.faint, 11, "end");
      for (i = 0; i < N; i += 2) s += txt(G.x(i), 466, S[i][0], C.faint, 10.5, "middle");
      var up = Math.min(last, N - 1);
      if (up > 0) s += K.line(G, S.map(function (r) { return r[5]; }), 0, up, "#ff9f0a", 2.2);
      if (up >= 0) s += lbl(G.x(up) + 46, G.y(S[up][5]) + 18, "21 EMA", "#ff9f0a", 1);
      /* the structure: block box or pullback candle */
      var aS = fade(T, o.tS, 0.4);
      if (aS > 0) {
        var x1 = G.x(o.s0) - o.dx * 0.5, x2 = G.x(o.s1) + o.dx * 0.5;
        s += '<rect x="' + x1.toFixed(1) + '" y="' + (G.y(o.sHi) - 4).toFixed(1) + '" width="' + (x2 - x1).toFixed(1) + '" height="' + (G.y(o.sLo) - G.y(o.sHi) + 8).toFixed(1) + '" rx="5" fill="rgba(41,151,255,0.08)" stroke="#2997ff" stroke-width="2" opacity="' + aS.toFixed(3) + '"/>';
        s += K.callout(o.cx, o.cy, o.lines, "#2997ff", aS, false);
      }
      if (o.peak != null && last >= o.peak) { var aP = fade(T, TB[o.peak][1], 0.3); s += lbl(G.x(o.peak) + 40, G.y(S[o.peak][2]) - 12, "new high", C.ink, aP); }
      for (i = 0; i < N; i++) { var pr = K.progress(T, TB, i); if (pr > 0) s += K.candle(G, i, bars[i], pr, o.dx * 0.6); }
      var aT = fade(T, o.tGo, 0.4);
      if (aT > 0) {
        var xs = G.x(o.s1);
        s += K.hline(G, xs, 1150, o.entry, C.ink, "3 3", 1.4, aT) + lbl(1148, G.y(o.entry) - 6, "buy stop " + px(o.entry), C.ink, aT);
        s += K.hline(G, xs, 1150, o.stop, C.dn, null, 2, aT) + lbl(1148, G.y(o.stop) + 16, "stop " + px(o.stop) + " (under the last candle)", C.dn, aT);
        s += K.hline(G, xs, 1150, o.tgt, C.up, null, 2, aT) + lbl(1148, G.y(o.tgt) - 6, "2R target " + px(o.tgt) + " (ours)", C.up, aT);
      }
      if (last >= o.sig + 1) { var aE = fade(T, TB[o.sig + 1][1], 0.3); s += K.dot(G.x(o.sig + 1), G.y(o.entry), 6, C.ink, aE); }
      if (last >= o.exit) { var aX = fade(T, TB[o.exit][1] + o.xDelay, 0.3); s += K.dot(G.x(o.exit), G.y(o.xp), 7, o.xCol, aX); }
      return s;
    }
    return { frame: frame, focus: function (T) { return G.x(Math.max(0, Math.min(K.lastBar(T, TB), N - 1))) + 80; } };
  }

  AnimKit.mount("vb1", function (K) {
    var o = { when: "Wed Nov 18, 2026", pmin: 27080, pmax: 27275, gFrom: 27100, gTo: 27275, gStep: 25, dx: 40, per: 0.3,
              sig: 20, exit: 22, xDelay: 0, s0: 14, s1: 20, sLo: 27175.5, sHi: 27210.0, peak: null,
              entry: 27210.25, stop: 27186.5, tgt: 27257.75, xp: 27257.75, xCol: "#30d158",
              cx: 150, cy: 110, lines: ["Block 13:24 to 13:30", "range 34.5 points, under 1.5 x ATR", "21 EMA just under it", "last 3 candles smaller than the first 3"],
              tS: 6.6, tGo: 8.0 };
    var b = build(K, A, o);
    return { end: 11.5, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "An uptrend along the 21 EMA", text: "Real NQ 1-minute bars, Nov 18, 2026. From 13:15 price climbs back over the orange 21 EMA, which turns up. The video's medium-term contraction comes after a move like this: no real pullback, just a pause." },
      { at: 6.6, title: "A tight block near the EMA", text: "From 13:24 to 13:30 price moves sideways in a 34.5 point box with the EMA right under it, and the candles get smaller. That's the video's block: tight, near the EMA, candles shrinking. The 1.5 x ATR size limit and the bar counts are ours." },
      { at: 8.0, title: "Block break: buy over the top", text: "The buy stop sits one tick over the block's top, 27,210.25. The stop goes under the low of the most recent candle, the 13:30 candle, at 27,186.50, the video's stop rule. The video gives no target; ours is 2R." },
      { at: 9.4, title: "Filled at 13:31, target at 13:32", text: "The 13:31 candle breaks out 47 points and the next candle tags the 2R target, 27,257.75. A clean one. Over 14 months of NQ, though, block breaks with these rules lost 0.14R a trade after costs." }
    ] };
  });

  AnimKit.mount("vb2", function (K) {
    var o = { when: "Mon Nov 23, 2026", pmin: 26700, pmax: 27130, gFrom: 26700, gTo: 27100, gStep: 50, dx: 46, per: 0.32,
              sig: 17, exit: 18, xDelay: 0.25, s0: 17, s1: 17, sLo: 26978.0, sHi: 27021.75, peak: 16,
              entry: 27022.0, stop: 26977.75, tgt: 27110.5, xp: 26977.75, xCol: "#ff453a",
              cx: 150, cy: 110, lines: ["10:22: first pullback candle", "lower high after the 10:21 new high", "leg 267 points, over 3 x ATR", "buy one tick over its high"],
              tS: 6.0, tGo: 6.4 };
    var b = build(K, B, o);
    return { end: 10.5, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "A strong leg up", text: "Real NQ 1-minute bars, Nov 23, 2026. From 10:09 NQ runs about 330 points, well above the rising 21 EMA, and makes a new high at 10:21. A strong directional move is what the first break needs first." },
      { at: 6.0, title: "The first pullback", text: "The 10:22 candle makes a lower high: the first pullback. It doesn't close under the EMA and has no big red body, so there's no strong push against the trend. The buy stop goes one tick over its high, 27,022.00, the stop one tick under its low." },
      { at: 7.6, title: "Filled and stopped in the same minute", text: "The 10:23 candle touches 27,022.00 and also trades down to 26,972.00. One-minute bars can't show which came first, so the test counts the stop: -1R." },
      { at: 8.6, title: "Then it went without you", text: "By 10:25 NQ is at 27,090.50. The stop under one small candle is tight for a 60-point-ATR market, and that is a big part of why first breaks lost 0.21R a trade in our test, worse than random entries." }
    ] };
  });
})();
