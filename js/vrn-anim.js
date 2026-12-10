/* =====================================================================
   vrn-anim.js — the two walkthroughs on setups/volume-reclaim-nodes.html.
   Needs /js/anim-kit.js first.

   Real EUR/USD 1-hour bars (Massive forex feed), New York time.
   Rows: [label, o, h, l, c, Andean bullish, bearish, signal (x 10,000 = pips)].
   Craters, rectangle, entries and exits are from our test (scripts/vrn_backtest.py):
   1. "vrn1"  the video's second example: crater 1.09769 (Fri Nov 20 03:00), rectangle
      1.09560 to 1.10070 (36 bars), close 1.09451 under it on Mon Nov 23 07:00 with the
      red Andean line over the orange; short 1.09457 at the 08:00 open, target 1.09050
      (one rectangle height under the support) hit at 10:00; stop 1.10070. +0.65R.
   2. "vrn2"  the video's first example: crater 1.09666 (Thu Nov 26 02:00; TradingView's
      FXCM feed puts it at 1.09748), rectangle 1.09406 to 1.09900, Fri Nov 27 10:00 close
      1.09400 with the red line over the orange; short 1.09399 at 11:00, target 1.08912 hit
      Mon Nov 30 08:00. +0.95R.
   ===================================================================== */

(function () {
  "use strict";
  var A = [["Thu 19 12:00",1.09799,1.0983,1.0971,1.09783,16.1,8.5,16.1],["Thu 19 13:00",1.0978,1.0984,1.0975,1.09795,15.9,9.4,16.1],["Thu 19 14:00",1.09794,1.098,1.0968,1.09738,15.6,10.7,16.0],["Thu 19 15:00",1.09739,1.0978,1.0972,1.09756,15.4,11.5,15.9],["Thu 19 16:00",1.09756,1.0976,1.0964,1.09667,0.0,13.0,15.3],["Thu 19 17:00",1.09667,1.0971,1.09647,1.09674,0.0,14.0,15.0],["Thu 19 18:00",1.09678,1.0972,1.0965,1.09676,0.2,14.9,15.0],["Thu 19 19:00",1.09672,1.09763,1.0966,1.09722,1.1,15.3,15.1],["Thu 19 20:00",1.09722,1.0975,1.0961,1.09622,0.0,16.3,15.3],["Thu 19 21:00",1.09624,1.0973,1.096,1.09704,0.0,16.6,15.6],["Thu 19 22:00",1.09705,1.0978,1.0967,1.09753,2.5,16.6,15.8],["Thu 19 23:00",1.09757,1.09801,1.0972,1.09799,4.1,16.4,15.9],["Fri 20 00:00",1.09801,1.0982,1.0974,1.09779,4.9,16.3,16.0],["Fri 20 01:00",1.09781,1.0989,1.0976,1.09848,6.3,16.0,16.0],["Fri 20 02:00",1.09845,1.099,1.0981,1.09838,7.1,15.8,16.0],["Fri 20 03:00",1.09838,1.0985,1.0963,1.09663,7.0,16.2,16.0],["Fri 20 04:00",1.09664,1.0978,1.0962,1.09712,6.9,16.2,16.0],["Fri 20 05:00",1.09712,1.09763,1.0956,1.09603,0.0,16.9,16.2],["Fri 20 06:00",1.09598,1.09654,1.0956,1.09583,0.0,17.5,16.5],["Fri 20 07:00",1.09583,1.09835,1.0957,1.09821,0.0,17.2,16.6],["Fri 20 08:00",1.09818,1.1,1.0981,1.09943,7.0,0.0,14.7],["Fri 20 09:00",1.09939,1.09944,1.0977,1.09811,8.0,0.0,13.3],["Fri 20 10:00",1.09809,1.09972,1.0976,1.09824,8.9,2.2,12.5],["Fri 20 11:00",1.09828,1.09864,1.0977,1.09803,9.5,3.4,11.9],["Fri 20 12:00",1.09803,1.09831,1.097,1.09727,9.5,5.1,11.4],["Fri 20 13:00",1.0973,1.09736,1.0962,1.09687,9.4,6.8,11.0],["Fri 20 14:00",1.09684,1.09732,1.0962,1.09699,9.3,7.8,10.7],["Fri 20 15:00",1.09701,1.0971,1.0961,1.09652,9.1,9.1,10.4],["Fri 20 16:00",1.09654,1.0969,1.096,1.09664,9.0,10.0,10.3],["Sun 22 17:00",1.09754,1.09757,1.09644,1.09711,8.9,10.3,10.3],["Sun 22 18:00",1.09704,1.09762,1.09685,1.0971,8.9,10.6,10.4],["Sun 22 19:00",1.09719,1.09802,1.09713,1.09787,9.2,10.6,10.4],["Sun 22 20:00",1.09787,1.0986,1.0976,1.09836,9.7,10.4,10.4],["Sun 22 21:00",1.09837,1.09884,1.0979,1.09829,10.1,10.2,10.4],["Sun 22 22:00",1.09829,1.0987,1.0979,1.0982,10.4,10.0,10.4],["Sun 22 23:00",1.09819,1.09823,1.0976,1.09809,10.6,9.9,10.4],["Mon 23 00:00",1.09808,1.0995,1.0979,1.09931,11.5,0.0,10.6],["Mon 23 01:00",1.09931,1.1003,1.0991,1.09978,12.7,0.0,11.0],["Mon 23 02:00",1.09979,1.1007,1.0995,1.09972,13.6,0.0,11.5],["Mon 23 03:00",1.09971,1.1001,1.0986,1.09903,13.8,1.5,12.0],["Mon 23 04:00",1.09901,1.0991,1.09732,1.09735,13.6,4.9,12.3],["Mon 23 05:00",1.09733,1.0976,1.0962,1.09644,0.0,7.9,11.4],["Mon 23 06:00",1.09645,1.0966,1.0956,1.09603,0.0,10.3,11.2],["Mon 23 07:00",1.09601,1.09645,1.09289,1.09452,0.0,13.8,11.7],["Mon 23 08:00",1.09457,1.09493,1.09065,1.09316,0.0,18.0,13.0],["Mon 23 09:00",1.09315,1.09468,1.0925,1.09275,0.0,21.3,14.7],["Mon 23 10:00",1.09276,1.0928,1.0891,1.08971,0.0,27.3,17.2],["Mon 23 11:00",1.08973,1.0902,1.0881,1.08928,0.0,32.0,20.1],["Mon 23 12:00",1.08922,1.08939,1.0879,1.08844,0.0,36.5,23.4]];
  var B = [["Wed 25 10:00",1.09394,1.095,1.0933,1.09481,28.0,15.3,30.0],["Wed 25 11:00",1.09484,1.0979,1.0942,1.09784,28.8,0.0,29.8],["Wed 25 12:00",1.0978,1.0989,1.0977,1.0983,29.7,0.0,29.7],["Wed 25 13:00",1.09835,1.0993,1.098,1.09849,30.5,0.0,29.9],["Wed 25 14:00",1.09849,1.09881,1.0977,1.0979,30.9,0.0,30.1],["Wed 25 15:00",1.09787,1.09809,1.0974,1.09755,31.0,1.8,30.3],["Wed 25 16:00",1.09757,1.0977,1.0972,1.09738,31.0,2.7,30.4],["Wed 25 17:00",1.09738,1.0979,1.09666,1.09744,31.0,3.3,30.6],["Wed 25 18:00",1.09745,1.0977,1.0968,1.09699,30.8,4.2,30.6],["Wed 25 19:00",1.097,1.09746,1.0967,1.0972,30.6,4.6,30.6],["Wed 25 20:00",1.09736,1.09741,1.0963,1.09659,30.3,5.6,30.5],["Wed 25 21:00",1.09659,1.0971,1.0963,1.0966,29.9,6.3,30.4],["Wed 25 22:00",1.09658,1.09666,1.0956,1.09604,29.4,7.4,30.2],["Wed 25 23:00",1.09606,1.0963,1.0957,1.09596,28.9,8.3,29.9],["Thu 26 00:00",1.09593,1.0962,1.0956,1.09604,28.4,9.0,29.6],["Thu 26 01:00",1.09606,1.09658,1.0958,1.09648,28.0,9.2,29.3],["Thu 26 02:00",1.09645,1.0978,1.0962,1.09734,27.8,9.1,29.0],["Thu 26 03:00",1.09728,1.098,1.0966,1.09695,27.5,9.1,28.7],["Thu 26 04:00",1.09698,1.0982,1.0967,1.09714,27.2,9.0,28.4],["Thu 26 05:00",1.0971,1.0977,1.0966,1.09734,27.0,8.9,28.1],["Thu 26 06:00",1.09731,1.09762,1.0966,1.09695,26.6,8.8,27.8],["Thu 26 07:00",1.09694,1.0978,1.0967,1.09778,26.5,0.0,27.6],["Thu 26 08:00",1.09774,1.0986,1.097,1.09847,26.6,0.0,27.4],["Thu 26 09:00",1.09847,1.099,1.0975,1.09797,26.5,0.0,27.2],["Thu 26 10:00",1.09798,1.09831,1.0969,1.09725,26.2,2.4,27.0],["Thu 26 11:00",1.09727,1.0975,1.0967,1.09706,25.8,3.5,26.7],["Thu 26 12:00",1.09706,1.0972,1.0967,1.09707,25.4,4.3,26.5],["Thu 26 13:00",1.09707,1.0972,1.0967,1.09704,25.0,4.9,26.2],["Thu 26 14:00",1.09703,1.0973,1.0967,1.097,24.6,5.4,25.9],["Thu 26 15:00",1.09716,1.0973,1.0967,1.09692,24.2,5.8,25.5],["Thu 26 16:00",1.09689,1.0971,1.0967,1.09685,23.7,6.3,25.2],["Thu 26 17:00",1.09685,1.0976,1.09406,1.09719,23.4,6.4,24.8],["Thu 26 18:00",1.09716,1.09732,1.0967,1.09693,23.0,6.7,24.4],["Thu 26 19:00",1.09691,1.0971,1.0959,1.09627,22.5,7.4,24.1],["Thu 26 20:00",1.09623,1.09724,1.0959,1.09724,22.2,7.4,23.7],["Thu 26 21:00",1.09721,1.09838,1.097,1.09799,22.0,0.0,23.4],["Thu 26 22:00",1.098,1.0984,1.0974,1.09764,21.8,0.0,23.0],["Thu 26 23:00",1.09761,1.0977,1.0969,1.0971,21.4,1.7,22.7],["Fri 27 00:00",1.0971,1.0987,1.0969,1.09784,21.2,1.7,22.4],["Fri 27 01:00",1.09783,1.09825,1.0973,1.09769,20.9,1.8,22.1],["Fri 27 02:00",1.09769,1.09821,1.0968,1.0976,20.6,1.9,21.8],["Fri 27 03:00",1.09762,1.09779,1.096,1.09641,0.0,3.5,18.2],["Fri 27 04:00",1.09638,1.09673,1.0955,1.09619,0.0,4.7,15.5],["Fri 27 05:00",1.09609,1.0965,1.0954,1.09644,0.0,5.3,13.4],["Fri 27 06:00",1.09647,1.0967,1.0958,1.09666,1.1,5.7,11.9],["Fri 27 07:00",1.09669,1.09705,1.096,1.09657,1.4,6.0,10.7],["Fri 27 08:00",1.09656,1.09659,1.0941,1.09493,0.0,7.9,10.1],["Fri 27 09:00",1.09499,1.0955,1.0943,1.09498,0.1,9.2,10.0],["Fri 27 10:00",1.09494,1.09505,1.0933,1.094,0.0,11.3,10.2],["Fri 27 11:00",1.09399,1.0941,1.0933,1.09377,0.0,13.0,10.8],["Fri 27 12:00",1.09376,1.0941,1.0932,1.0937,0.0,14.4,11.5],["Fri 27 13:00",1.09368,1.0938,1.0931,1.09326,0.0,16.0,12.4],["Fri 27 14:00",1.09326,1.0937,1.093,1.09355,0.0,16.9,13.3],["Fri 27 15:00",1.09357,1.0936,1.0932,1.09339,0.3,17.8,14.2],["Fri 27 16:00",1.09339,1.0936,1.0929,1.0933,0.3,18.7,15.1],["Sun 29 17:00",1.09413,1.09416,1.09311,1.09331,0.3,19.3,15.9],["Sun 29 18:00",1.09331,1.09397,1.09299,1.09325,0.0,19.9,16.7],["Sun 29 19:00",1.09327,1.09327,1.0923,1.09246,0.0,20.8,17.5],["Sun 29 20:00",1.09245,1.0926,1.0905,1.09074,0.0,22.9,18.6],["Sun 29 21:00",1.09071,1.092,1.0902,1.0916,0.0,24.0,19.7],["Sun 29 22:00",1.09157,1.09194,1.0912,1.09187,2.3,24.7,20.7],["Sun 29 23:00",1.09186,1.0925,1.0914,1.09249,4.0,24.9,21.5],["Mon 30 00:00",1.09243,1.0925,1.0913,1.09188,4.4,25.4,22.3],["Mon 30 01:00",1.09186,1.092,1.091,1.09141,4.5,26.0,23.0],["Mon 30 02:00",1.09138,1.09209,1.0911,1.09149,4.6,26.5,23.7],["Mon 30 03:00",1.09143,1.09233,1.0909,1.09174,4.7,26.7,24.3],["Mon 30 04:00",1.09168,1.09253,1.0897,1.09019,0.0,27.7,25.0],["Mon 30 05:00",1.09021,1.0908,1.0896,1.09035,0.3,28.5,25.7],["Mon 30 06:00",1.09038,1.09092,1.0897,1.0904,0.5,29.0,26.4],["Mon 30 07:00",1.09054,1.09102,1.0897,1.08993,0.0,29.7,27.0],["Mon 30 08:00",1.08989,1.09028,1.0887,1.08934,0.0,30.6,27.8],["Mon 30 09:00",1.08932,1.08955,1.0882,1.08851,0.0,31.9,28.6],["Mon 30 10:00",1.0885,1.08914,1.08726,1.08795,0.0,33.2,29.5]];

  function build(K, S, o) {
    var C = K.C, fade = K.fade, txt = K.txt, N = S.length;
    var bars = S.map(function (r) { return [r[1], r[2], r[3], r[4]]; });
    var G = K.geo({ yt: 64, yb: 330, pmin: o.pmin, pmax: o.pmax, x0: 96, dx: o.dx });
    var GA = K.geo({ yt: 380, yb: 470, pmin: 0, pmax: o.amax, x0: 96, dx: o.dx });
    var sI = o.sig, eI = sI + 1, xI = o.exit;
    var TB = K.timeline(N, [[0, o.cr, 0.3, o.per], [o.cr + 1, sI - 1, o.tCr, o.per], [sI, sI, o.tSig, 0.9], [eI, N - 1, o.tGo, o.per]]);
    var bh = o.hi - o.lo, tgt = o.lo - bh;
    function px(v) { return v.toFixed(4); }
    /* right-edge label with a halo so candles never cover it */
    function lbl(x, y, t, col, op) { return '<text x="' + x + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="11.5" font-weight="600" text-anchor="end" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>"; }
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), i;
      s += txt(96, 30, "EUR/USD 1-hour bars, New York time \u00b7 real bars (Massive forex feed) \u00b7 " + o.when, C.faint, 12);
      for (var gp = o.gFrom; gp <= o.gTo + 1e-9; gp += 0.0025) s += K.hline(G, 100, 1110, gp, "rgba(255,255,255,0.05)", null, 1) + txt(90, G.y(gp) + 4, gp.toFixed(4), C.faint, 11, "end");
      for (i = 0; i < N; i += o.lab) s += txt(G.x(i), 352, S[i][0], C.faint, 10.5, "middle");
      /* rectangle */
      var aR = fade(T, o.tBox, 0.5);
      if (aR > 0) {
        var x1 = G.x(sI - 36) - o.dx / 2, x2 = G.x(sI) - o.dx / 2;
        s += '<rect x="' + x1.toFixed(1) + '" y="' + G.y(o.hi).toFixed(1) + '" width="' + (x2 - x1).toFixed(1) + '" height="' + (G.y(o.lo) - G.y(o.hi)).toFixed(1) + '" fill="#2997ff" opacity="' + (0.08 * aR).toFixed(3) + '" stroke="#2997ff" stroke-opacity="' + (0.5 * aR).toFixed(3) + '"/>';
        s += txt(x1 + 6, G.y(o.hi) - 6, "Rectangle " + px(o.lo) + " to " + px(o.hi) + " \u00b7 last 36 bars", C.blue, 11.5, "start", 600, aR);
      }
      /* crater */
      var aC = fade(T, o.tCr, 0.5);
      if (aC > 0) {
        var cx = G.x(o.cr), rx = 40 * o.dx, ry = Math.abs(G.y(o.crater + o.cry) - G.y(o.crater));
        s += '<defs><clipPath id="' + o.id + 'clip"><rect x="100" y="40" width="1010" height="300"/></clipPath></defs>';
        s += '<ellipse clip-path="url(#' + o.id + 'clip)" cx="' + cx.toFixed(1) + '" cy="' + G.y(o.crater).toFixed(1) + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="#30d158" fill-opacity="' + (0.13 * aC).toFixed(3) + '" stroke="#30d158" stroke-opacity="' + (0.7 * aC).toFixed(3) + '"/>';
        s += K.hline(G, cx, 1110, o.crater, "#30d158", "5 4", 1.2, 0.8 * aC);
        s += lbl(1108, G.y(o.crater) - 6, "crater " + px(o.crater), C.up, aC);
      }
      for (i = 0; i < N; i++) { var pr = K.progress(T, TB, i); if (pr > 0) s += K.candle(G, i, bars[i], pr, o.dx * 0.62); }
      /* Andean pane */
      s += txt(96, 374, "Andean Oscillator (50, 9) \u00b7 green bullish, red bearish, orange signal", C.faint, 11);
      var up = Math.min(last, N - 1);
      if (up > 0) {
        s += K.line(GA, S.map(function (r) { return r[5]; }), 0, up, "#30d158", 1.6);
        s += K.line(GA, S.map(function (r) { return r[6]; }), 0, up, "#ff453a", 1.8);
        s += K.line(GA, S.map(function (r) { return r[7]; }), 0, up, "#ff9f0a", 1.8);
      }
      /* signal, entry, stop, target */
      var aS = fade(T, o.tSig + 0.9, 0.4);
      if (aS > 0) {
        s += K.dot(G.x(sI), G.y(S[sI][4]), 6, C.dn, aS);
        s += K.dot(GA.x(sI), GA.y(S[sI][6]), 5, C.dn, aS);
        s += K.hline(G, G.x(sI - 36) - o.dx / 2, 1110, o.lo, C.dn, "3 3", 1.2, 0.8 * aS);
      }
      var aT = fade(T, o.tGo, 0.4);
      if (aT > 0) {
        s += K.hline(G, G.x(eI), 1110, o.hi, C.dn, null, 2, aT) + lbl(1108, G.y(o.hi) - 6, "stop " + px(o.hi) + " (ours)", C.dn, aT);
        s += K.hline(G, G.x(eI), 1110, tgt, C.up, null, 2, aT) + lbl(1108, G.y(tgt) + 16, "target " + px(tgt), C.up, aT);
        s += K.hline(G, G.x(eI), 1110, o.entry, C.ink, "2 3", 1.2, aT) + lbl(1108, G.y(o.entry) - 6, "short " + px(o.entry), C.ink, aT);
      }
      var aX = last >= xI ? fade(T, TB[xI][1], 0.4) : 0;
      if (aX > 0) s += K.dot(G.x(xI), G.y(tgt), 7, C.up, aX);
      return s;
    }
    return { frame: frame, focus: function (T) { return G.x(Math.max(0, Math.min(K.lastBar(T, TB), N - 1))) + 80; } };
  }

  AnimKit.mount("vrn1", function (K) {
    var o = { id: "vrn1", when: "Thu Nov 19 to Mon Nov 23, 2026", pmin: 1.0870, pmax: 1.1020, gFrom: 1.0875, gTo: 1.1000, dx: 20.5, lab: 6, amax: 40,
              cr: 15, crater: 1.09769, cry: 0.00066, sig: 43, exit: 46, hi: 1.10070, lo: 1.09560, entry: 1.09457,
              per: 0.17, tCr: 3.4, tBox: 8.6, tSig: 9.6, tGo: 13.0 };
    var b = build(K, A, o);
    return { end: 15.5, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "The market goes flat", text: "Real EUR/USD 1-hour bars, the video's second example. Price stops trending and swings inside a range. On the Andean Oscillator the orange signal line rises above both the green and the red line: the video's sign of a flat market." },
      { at: 3.4, title: "A crater: price keeps coming back to 1.0977", text: "Price leaves 1.0977 and comes back, again and again, and volume builds on the returns. Zeiierman's Volume Reclaim Nodes confirms a crater there at 3:00 on Friday, Nov 20. On TradingView's FXCM chart it sits in the same spot." },
      { at: 8.6, title: "The rectangle: two highs, two lows", text: "The video wants a crater inside a consolidation: at least two highs for resistance and two lows for support. Our coded version measures the last 36 bars: 1.0956 to 1.1007, with the crater inside it. The 36 bars are ours; the video draws it by eye." },
      { at: 9.6, title: "Mon 7:00: closes below, red over orange", text: "The 7:00 candle closes at 1.0945, under the rectangle's low, and the red bearish line closes above the orange signal line. That's the video's confirmation (screen values 0.00000 / 0.00138 / 0.00118 match this candle). Short at the next candle's open." },
      { at: 13.0, title: "Target: one rectangle height down", text: "Short 1.0946 at the 8:00 open. The video's target is the rectangle's height taken off the breakout level: 1.0956 minus 0.0051 = 1.0905, hit at 10:00. The video gives no stop; ours is the rectangle top, 1.1007, so this trade made +0.65R." }
    ] };
  });

  AnimKit.mount("vrn2", function (K) {
    var o = { id: "vrn2", when: "Wed Nov 25 to Mon Nov 30, 2026", pmin: 1.0860, pmax: 1.1000, gFrom: 1.0875, gTo: 1.1000, dx: 14, lab: 8, amax: 40,
              cr: 16, crater: 1.09666, cry: 0.00072, sig: 48, exit: 70, hi: 1.09900, lo: 1.09406, entry: 1.09399,
              per: 0.13, tCr: 2.6, tBox: 6.9, tSig: 7.6, tGo: 11.2 };
    var b = build(K, B, o);
    return { end: 15.5, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "A rally, then a flat stretch", text: "The video's first example. EUR/USD jumps on Wednesday Nov 25, then goes sideways near 1.097 for more than a day. The orange Andean line sits above the other two: flat." },
      { at: 2.6, title: "The crater forms inside the range", text: "Returns to about 1.0967 stack up volume and Volume Reclaim Nodes confirms a crater there at 2:00 on Thursday. TradingView's FXCM feed puts it at 1.0975; the two feeds count volume differently, so the row it picks moves a little." },
      { at: 6.9, title: "The rectangle and its floor", text: "Our 36-bar rectangle runs 1.0941 to 1.0990. In the video the support is the floor of the flat stretch; Friday's selling takes price down to it." },
      { at: 7.6, title: "Fri 10:00: below the floor, red over orange", text: "On TradingView the long red candle closes under support at 8:00 and the red Andean line crosses the orange at 10:00, the candle the video points at. On our feed both happen at 10:00, close 1.0940. Short at the 11:00 open." },
      { at: 11.2, title: "One rectangle height down", text: "Short 1.0940, target 1.0941 minus 0.0049 = 1.0891, stop 1.0990 (ours). Price drifts lower through the Sunday open and hits the target at 8:00 on Monday Nov 30: +0.95R." }
    ] };
  });
})();
