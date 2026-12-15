/* =====================================================================
   hurst-anim.js — the walkthrough on setups/hurst-exponent-strategy.html.
   Needs /js/anim-kit.js first.

   Real NQ futures 15-minute bars (Databento, back-adjusted to the Dec 2026
   contract, then shifted -293.25 so prices read like the video's MNQ1!
   B-ADJ chart, recorded before the Sep 2026 roll). Times are the video's
   chart time, UTC-5 (add an hour for New York).
   Rows: [time, o, h, l, c, adapted Hurst (ours, fitted), autocorrelation
   (ours, fitted), previous 5-bar high].
   Jul 21, 2026: the 00:30 bar closes 29,086.50 over the prior five-bar high
   29,077.25 with Hurst 59.6 (video 59.40) and autocorrelation -0.20 (video
   -0.2): buy 29,086.75 (close + 1 tick). ATR(20) 42.99 (simple average of
   true range): target +5 ATR 29,301.69, trailing stop 4 ATR under the
   highest close. The 10:15 bar reaches 29,320.00: target, +214.9 points,
   +1.25R, the same bar as on the video's chart.
   ===================================================================== */
(function () {
  "use strict";
  var S = [["20:30",28891.75,28920.5,28866.5,28873.25,45.7,0.5,28912.5],["20:45",28875.5,28911.75,28870.0,28885.25,47.9,0.5,28920.5],["21:00",28885.25,28937.75,28877.75,28885.5,50.6,0.5,28920.5],["21:15",28885.25,28920.25,28859.0,28894.5,49.4,0.5,28937.75],["21:30",28894.5,28955.25,28894.25,28949.0,50.6,0.4,28937.75],["21:45",28948.75,28956.75,28928.25,28955.0,50.5,0.3,28955.25],["22:00",28954.0,28981.75,28951.25,28976.0,55.7,0.3,28956.75],["22:15",28973.75,28997.5,28971.0,28996.25,57.4,0.3,28981.75],["22:30",28996.25,29049.25,28992.0,29034.5,61.6,0.3,28997.5],["22:45",29034.0,29078.0,29033.75,29072.5,63.6,0.4,29049.25],["23:00",29073.0,29089.5,29057.75,29066.5,65.7,0.3,29078.0],["23:15",29066.5,29077.25,29055.75,29064.0,66.8,0.3,29089.5],["23:30",29065.25,29076.75,29056.25,29064.25,66.8,0.2,29089.5],["23:45",29061.5,29076.75,29048.0,29054.0,68.3,0.1,29089.5],["00:00",29055.75,29061.0,29033.75,29036.0,69.7,0.0,29089.5],["00:15",29035.75,29071.25,29016.5,29066.75,61.6,-0.1,29089.5],["00:30",29066.0,29093.5,29039.75,29086.5,59.6,-0.2,29077.25],["00:45",29086.25,29105.0,29071.5,29098.25,61.4,-0.3,29093.5],["01:00",29096.25,29143.5,29096.25,29132.5,64.5,-0.3,29105.0],["01:15",29133.0,29141.5,29109.0,29112.25,64.8,-0.3,29143.5],["01:30",29113.25,29155.0,29113.25,29153.0,66.6,-0.2,29143.5],["01:45",29153.5,29155.5,29130.25,29146.5,67.3,-0.3,29155.0],["02:00",29147.75,29162.0,29118.0,29131.5,68.7,-0.3,29155.5],["02:15",29130.75,29130.75,29092.5,29103.0,65.6,-0.4,29162.0],["02:30",29102.0,29127.0,29088.0,29112.0,62.1,-0.4,29162.0],["02:45",29112.75,29120.75,29091.0,29117.25,58.5,-0.3,29162.0],["03:00",29118.0,29154.0,29104.0,29151.5,54.4,-0.4,29162.0],["03:15",29151.0,29168.0,29140.25,29168.0,51.6,-0.5,29162.0],["03:30",29167.5,29176.75,29156.0,29167.5,50.1,-0.55,29168.0],["03:45",29166.75,29175.0,29149.75,29167.0,51.0,-0.55,29176.75],["04:00",29168.0,29181.0,29162.5,29172.0,52.5,-0.45,29176.75],["04:15",29172.25,29195.25,29163.5,29166.75,54.8,-0.45,29181.0],["04:30",29165.5,29179.25,29151.25,29164.75,54.5,-0.45,29195.25],["04:45",29164.5,29185.5,29153.5,29155.0,54.3,-0.4,29195.25],["05:00",29155.25,29198.5,29154.75,29172.75,54.1,-0.3,29195.25],["05:15",29171.25,29187.25,29164.75,29173.25,51.1,-0.2,29198.5],["05:30",29174.25,29207.0,29164.0,29173.0,46.3,-0.1,29198.5],["05:45",29172.0,29186.25,29155.5,29166.25,42.1,0.0,29207.0],["06:00",29167.75,29184.0,29133.25,29158.0,42.0,0.1,29207.0],["06:15",29158.25,29158.5,29119.5,29129.75,41.6,0.0,29207.0],["06:30",29129.0,29173.25,29126.0,29166.0,41.4,0.0,29207.0],["06:45",29167.5,29182.0,29145.25,29154.25,40.9,0.1,29207.0],["07:00",29153.5,29195.25,29146.0,29179.0,40.6,0.1,29186.25],["07:15",29178.75,29179.25,29133.25,29134.25,40.3,0.2,29195.25],["07:30",29133.0,29143.0,29111.5,29135.0,39.8,0.2,29195.25],["07:45",29135.25,29186.75,29134.5,29171.5,34.8,0.2,29195.25],["08:00",29173.5,29183.0,29156.25,29162.25,33.3,0.3,29195.25],["08:15",29163.0,29225.0,29155.75,29221.5,37.2,0.4,29195.25],["08:30",29222.5,29246.25,29129.5,29144.5,38.9,0.45,29225.0],["08:45",29144.5,29178.0,29092.5,29152.75,41.0,0.45,29246.25],["09:00",29153.5,29188.5,29064.25,29131.5,42.9,0.35,29246.25],["09:15",29129.5,29218.25,29067.0,29207.25,39.2,0.35,29246.25],["09:30",29207.25,29236.0,29162.0,29224.5,37.8,0.45,29246.25],["09:45",29224.75,29256.5,29209.75,29237.5,39.2,0.4,29246.25],["10:00",29237.25,29297.5,29181.0,29291.75,43.7,0.4,29256.5],["10:15",29292.0,29320.0,29271.75,29307.5,46.1,0.3,29297.5],["10:30",29307.0,29308.5,29257.0,29261.5,45.9,0.2,29320.0],["10:45",29260.5,29301.25,29256.25,29259.25,45.5,0.1,29320.0],["11:00",29259.25,29324.75,29254.25,29301.75,45.6,0.1,29320.0],["11:15",29302.0,29337.75,29301.25,29312.5,47.3,0.2,29324.75],["11:30",29313.0,29336.0,29302.0,29318.75,47.6,0.2,29337.75]];
  var E = 16, X = 55, ENTRY = 29086.75, ATR = 42.99, TGT = 29301.69;
  AnimKit.mount("hurst1", function (K) {
    var C = K.C, fade = K.fade, txt = K.txt, N = S.length, dx = 16.6, w = 9;
    var G = K.geo({ yt: 54, yb: 262, pmin: 28840, pmax: 29370, x0: 96, dx: dx });
    var GH = K.geo({ yt: 296, yb: 372, pmin: 30, pmax: 75, x0: 96, dx: dx });
    var GA = K.geo({ yt: 398, yb: 468, pmin: -0.6, pmax: 0.6, x0: 96, dx: dx });
    var TB = K.timeline(N, [[0, E, 0.3, 0.16], [E + 1, N - 1, 0.3 + (E + 1) * 0.16 + 2.4, 0.1]]);
    function at(i) { return TB[i][1]; }
    var bars = S.map(function (r) { return [r[1], r[2], r[3], r[4]]; });
    var hu = S.map(function (r) { return r[5]; }), ac = S.map(function (r) { return r[6]; }), h5 = S.map(function (r) { return r[7]; });
    var trail = [], hc = 0;
    for (var i = 0; i < N; i++) { if (i < E) { trail.push(null); continue; } trail.push(i <= X ? Math.max(ENTRY - 4 * ATR, hc - 4 * ATR) : null); hc = Math.max(hc, S[i][4]); }
    function lbl(x, y, t, col, op, anchor) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="12" font-weight="600" text-anchor="' + (anchor || "end") + '" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>"; }
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), k, j;
      s += txt(96, 30, "NQ futures, 15-minute bars, Jul 20 to 21, 2026 · real bars · prices as on the video's MNQ1! chart \u00b7 blue: previous 5-bar high", C.faint, 12);
      for (var p = 28900; p <= 29300; p += 100) s += K.hline(G, 90, 1110, p, "rgba(255,255,255,0.05)", null, 1) + txt(84, G.y(p) + 4, p.toLocaleString("en-US"), C.faint, 11, "end");
      /* panes */
      s += K.hline(GH, 90, 1110, 50, C.gold, "4 4", 1, 0.8) + txt(84, GH.y(50) + 4, "50", C.gold, 11, "end") + txt(84, GH.y(70) + 4, "70", C.faint, 11, "end") + txt(84, GH.y(30) + 4, "30", C.faint, 11, "end");
      s += txt(96, 290, "Adapted Hurst (0 to 100) · needs more than 50", C.dim, 12);
      s += K.hline(GA, 90, 1110, 0, "rgba(255,255,255,0.12)", null, 1) + K.hline(GA, 90, 1110, -0.1, C.gold, "4 4", 1, 0.8) + txt(84, GA.y(-0.1) + 4, "−0.1", C.gold, 11, "end") + txt(84, GA.y(0.4) + 4, "0.4", C.faint, 11, "end") + txt(84, GA.y(-0.4) + 4, "−0.4", C.faint, 11, "end");
      s += txt(96, 392, "Autocorrelation, 20 bars, lag 5 · needs −0.1 or lower", C.dim, 12);
      for (k = 0; k < N; k += 8) s += txt(G.x(k), 500, S[k][0], C.faint, 10.5, "middle");
      var upto = Math.min(last, N - 1);
      if (upto >= 1) {
        s += K.line(GH, hu, 0, upto, "#ff6961", 1.8);
        s += K.line(GA, ac, 0, upto, "#30d158", 1.8);
        s += K.line(G, h5, 0, upto, C.blue, 1.4, 0.9);
      }
      
      for (k = 0; k < N; k++) { var pr = K.progress(T, TB, k); if (pr > 0) s += K.candle(G, k, bars[k], pr, w); }
      if (last >= 14) { var a0 = fade(T, at(14), 0.4); s += K.dot(GH.x(14), GH.y(hu[14]), 6, C.gold, a0) + lbl(GH.x(14) - 10, GH.y(hu[14]) + 20, "69.7 · persistent", C.gold, a0); }
      if (last >= E) {
        var aE = fade(T, at(E), 0.4), xe = G.x(E);
        s += '<line x1="' + xe + '" x2="' + xe + '" y1="48" y2="472" stroke="' + C.ink + '" stroke-width="1" stroke-dasharray="3 3" opacity="' + (aE * 0.5).toFixed(3) + '"/>';
        s += K.dot(GH.x(E), GH.y(hu[E]), 6, C.ink, aE) + lbl(GH.x(E) + 10, GH.y(hu[E]) + 18, "59.6 (video 59.40) ✓", C.ink, aE, "start");
        s += K.dot(GA.x(E), GA.y(ac[E]), 6, C.ink, aE) + lbl(GA.x(E) + 10, GA.y(ac[E]) + 16, "−0.20 (video −0.2) ✓", C.ink, aE, "start");
        s += K.arrow(xe, G.y(S[E][3]) - 30, false, C.up, aE) + lbl(xe, G.y(S[E][3]) - 44, "close 29,086.50 over 29,077.25 ✓", C.up, aE, "middle");
      }
      if (last >= E + 1) {
        var aT = fade(T, at(E + 1), 0.4), xs = G.x(E);
        s += K.hline(G, xs, 1110, TGT, C.up, null, 2, aT) + lbl(940, G.y(TGT) - 6, "target +5 ATR · 29,301.69", C.up, aT);
        s += K.hline(G, xs, 1110, ENTRY, C.ink, "3 3", 1.2, aT * 0.8) + lbl(1108, G.y(ENTRY) + 16, "buy 29,086.75", C.ink, aT);
        s += K.line(G, trail, E, Math.min(upto, X), "#ff6961", 2, aT);
        s += lbl(G.x(E) + 4, G.y(trail[E]) + 16, "trailing stop 4 ATR under the highest close", "#ff6961", aT, "start");
      }
      if (last >= X) s += K.dot(G.x(X), G.y(TGT), 7, C.up, fade(T, at(X), 0.3)) + K.callout(600, 214, ["Target hit at 10:15, as on his chart", "+214.9 points, +1.25R", "1 MNQ: about +$430"], C.up, fade(T, at(X) + 0.2, 0.4), false);
      return s;
    }
    return { end: at(N - 1) + 1.4, frame: frame, focus: function (T) { return G.x(Math.max(0, Math.min(K.lastBar(T, TB), N - 1))) + 60; }, stages: [
      { at: 0, title: "The regime: Hurst over 50", text: "Real NQ 15-minute bars from the video's example night. NQ climbs into midnight and the adapted Hurst (red) rises from about 46 to 69.7: price is moving more persistently than its usual volatility. Condition one is the line over 50." },
      { at: at(14), title: "Inside the trend, a short rotation", text: "Price stalls for five bars under 29,089.50. The autocorrelation (green) slides from +0.5 to 0: the last 20 candles' colors stop repeating what happened 5 candles earlier. Condition two needs −0.1 or lower." },
      { at: at(E), title: "The trigger: close over the 5-bar high", text: "The 00:30 bar (1:30 AM New York) closes at 29,086.50, over the previous five bars' high of 29,077.25, with Hurst 59.6 and autocorrelation −0.20. The video read 59.40 and −0.2 on this bar. Buy at the close." },
      { at: at(E + 1), title: "The objective exit: 5 ATR and 4 ATR", text: "ATR(20), a simple 20-bar average, was 42.99 points. Target 5 × 42.99 = 214.9 points over the entry, fixed. Stop 4 × 42.99 = 172.0 points under the highest close since the entry, so it climbs as price closes higher and never moves down." },
      { at: at(X), title: "Target hit", text: "The trailing stop climbed to 29,119.80 and was never touched (the 09:00 low was 29,064.25). The 10:15 bar reached 29,320 and filled the target, the same bar as on the video's chart: +214.9 points, +1.25R, about $430 on one micro contract. One trade proves nothing; the test below has 1,856." }
    ] };
  });
})();
