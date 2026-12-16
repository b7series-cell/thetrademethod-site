/* =====================================================================
   filter-anim.js — the two walkthroughs and the contract calculator on
   setups/vwap-volume-profile-strategy.html. Needs /js/anim-kit.js first.

   Real NQ futures bars (Databento; MNQ trades at the same prices), times
   New York. Entries, stops and targets are the ones on the video's chart;
   the fills are checked on our bars.
   A: 1-minute, Nov 3, 2026. [time,o,h,l,c,session VWAP]
      buy on the touch 28,182.50, stop 28,168.50: hit 04:33 (low 28,167.00)
      buy after the close 28,180.50, stop 28,164.00, target 28,242.75: hit 05:00
   B: 5-minute, Nov 4, 2026.
      short 28,518.25, stop 28,609.00, target 28,310 (read off the chart): hit 07:52
      buy 28,717.00, stop 28,631.00, target 28,910.50: hit 10:12
      buy 28,587.50, stop 28,465.25, target 28,948: trailed out at 28,698.50
   ===================================================================== */
(function () {
  "use strict";
  var A = [["04:06",28171.0,28206.75,28170.0,28202.0,28168.42],["04:07",28204.5,28205.5,28184.5,28187.0,28168.53],["04:08",28186.0,28194.75,28181.5,28189.75,28168.58],["04:09",28191.0,28197.75,28188.25,28191.75,28168.62],["04:10",28190.5,28204.5,28189.0,28202.75,28168.67],["04:11",28201.0,28205.75,28187.5,28191.75,28168.73],["04:12",28191.75,28204.75,28188.5,28199.0,28168.78],["04:13",28198.75,28198.75,28190.5,28193.5,28168.81],["04:14",28192.75,28193.75,28180.75,28181.75,28168.84],["04:15",28182.0,28193.25,28179.75,28192.75,28168.87],["04:16",28195.0,28203.5,28190.5,28202.0,28168.92],["04:17",28203.25,28203.25,28195.5,28202.0,28168.97],["04:18",28203.0,28210.0,28203.0,28206.75,28169.02],["04:19",28205.75,28211.5,28201.5,28205.0,28169.09],["04:20",28205.5,28207.25,28185.25,28192.25,28169.15],["04:21",28193.0,28205.5,28189.75,28200.0,28169.18],["04:22",28202.25,28210.25,28201.5,28205.5,28169.22],["04:23",28206.0,28207.5,28200.0,28202.75,28169.26],["04:24",28202.0,28204.0,28190.25,28193.0,28169.31],["04:25",28197.5,28205.75,28197.5,28199.5,28169.35],["04:26",28196.0,28198.25,28190.5,28193.75,28169.37],["04:27",28191.25,28191.25,28182.5,28186.75,28169.4],["04:28",28183.25,28190.5,28175.75,28182.75,28169.42],["04:29",28182.25,28189.5,28180.5,28184.0,28169.45],["04:30",28182.25,28188.0,28179.0,28188.0,28169.46],["04:31",28186.5,28190.25,28183.25,28186.25,28169.48],["04:32",28187.25,28189.75,28178.5,28178.75,28169.49],["04:33",28178.25,28178.25,28167.0,28170.25,28169.49],["04:34",28169.0,28180.5,28168.75,28180.25,28169.5],["04:35",28181.25,28184.75,28172.5,28184.75,28169.52],["04:36",28187.0,28197.75,28185.5,28196.75,28169.55],["04:37",28195.0,28202.25,28192.75,28196.0,28169.61],["04:38",28195.0,28202.25,28193.75,28202.25,28169.63],["04:39",28202.5,28203.5,28195.5,28197.25,28169.66],["04:40",28197.25,28203.0,28196.0,28196.0,28169.69],["04:41",28195.5,28201.0,28195.0,28197.0,28169.72],["04:42",28196.0,28201.5,28190.5,28199.75,28169.77],["04:43",28199.0,28213.25,28198.0,28212.0,28169.85],["04:44",28213.25,28218.5,28209.5,28212.0,28169.93],["04:45",28211.5,28212.0,28201.25,28208.5,28169.98],["04:46",28209.75,28209.75,28201.75,28205.5,28170.03],["04:47",28204.75,28213.25,28201.75,28212.75,28170.05],["04:48",28212.25,28215.0,28208.75,28214.25,28170.09],["04:49",28213.75,28217.25,28208.5,28208.5,28170.16],["04:50",28208.75,28216.5,28204.0,28214.75,28170.2],["04:51",28216.5,28227.5,28216.5,28226.0,28170.35],["04:52",28226.0,28227.0,28219.25,28223.0,28170.43],["04:53",28222.5,28232.5,28221.5,28221.5,28170.56],["04:54",28221.0,28224.75,28220.5,28223.0,28170.6],["04:55",28221.75,28232.75,28219.0,28228.75,28170.69],["04:56",28228.75,28230.5,28225.0,28226.5,28170.77],["04:57",28227.0,28236.0,28227.0,28233.0,28170.89],["04:58",28233.25,28239.0,28233.0,28237.5,28170.97],["04:59",28237.25,28239.5,28232.5,28237.5,28171.06],["05:00",28238.0,28244.5,28236.0,28241.0,28171.21],["05:01",28240.25,28241.0,28235.0,28237.0,28171.29],["05:02",28237.25,28243.0,28232.25,28242.5,28171.38],["05:03",28241.75,28264.0,28240.75,28260.75,28171.78],["05:04",28260.25,28263.0,28256.25,28262.5,28172.0]];
  var B = [["05:00",28462.5,28481.0,28457.0,28476.75,28062.5],["05:05",28475.0,28518.0,28468.75,28516.25,28065.9],["05:10",28514.75,28544.75,28497.5,28532.0,28069.3],["05:15",28531.5,28577.25,28529.75,28541.0,28074.5],["05:20",28540.5,28564.25,28533.5,28557.75,28076.8],["05:25",28558.75,28586.0,28554.0,28584.5,28080.6],["05:30",28585.5,28662.0,28585.5,28633.25,28088.8],["05:35",28633.75,28651.0,28567.75,28575.25,28093.5],["05:40",28575.0,28592.25,28553.0,28554.75,28096.6],["05:45",28555.25,28564.0,28535.0,28550.75,28099.4],["05:50",28550.75,28589.5,28550.75,28588.75,28101.5],["05:55",28587.75,28593.5,28564.75,28583.0,28103.8],["06:00",28580.75,28601.25,28559.25,28566.5,28106.8],["06:05",28566.75,28586.75,28560.5,28582.25,28108.7],["06:10",28579.0,28599.5,28564.0,28568.25,28110.4],["06:15",28567.25,28585.75,28567.25,28577.0,28111.9],["06:20",28579.0,28584.25,28553.25,28574.25,28114.0],["06:25",28574.75,28585.5,28570.0,28577.5,28115.5],["06:30",28576.75,28585.0,28564.5,28568.0,28117.2],["06:35",28565.75,28582.0,28556.0,28566.25,28118.5],["06:40",28565.75,28585.0,28557.0,28578.75,28119.7],["06:45",28578.0,28585.5,28567.75,28579.5,28120.8],["06:50",28580.0,28596.25,28572.25,28585.5,28122.3],["06:55",28585.0,28589.5,28562.75,28571.5,28124.2],["07:00",28571.25,28571.25,28504.0,28504.75,28128.4],["07:05",28503.5,28510.75,28423.75,28434.75,28132.5],["07:10",28433.75,28440.5,28367.0,28370.25,28137.0],["07:15",28369.5,28423.0,28326.0,28420.0,28140.9],["07:20",28419.75,28436.25,28385.75,28411.0,28143.2],["07:25",28411.0,28440.25,28404.0,28420.0,28144.9],["07:30",28420.25,28474.0,28410.0,28437.25,28147.0],["07:35",28438.0,28454.5,28416.5,28429.0,28148.4],["07:40",28428.5,28433.5,28385.25,28390.25,28149.8],["07:45",28392.0,28399.5,28336.5,28337.25,28151.7],["07:50",28336.75,28351.25,28262.25,28285.0,28153.7],["07:55",28286.75,28304.0,28267.0,28269.0,28155.4],["08:00",28269.5,28331.25,28263.5,28285.75,28157.3],["08:05",28286.25,28382.25,28283.75,28376.0,28159.2],["08:10",28376.5,28398.0,28349.5,28363.25,28160.9],["08:15",28360.25,28367.75,28336.25,28357.25,28162.1],["08:20",28357.25,28377.75,28342.0,28367.5,28163.3],["08:25",28367.0,28417.75,28363.5,28410.0,28165.0],["08:30",28408.0,28421.0,28345.0,28412.75,28168.1],["08:35",28413.25,28439.75,28404.75,28423.25,28170.4],["08:40",28421.75,28455.0,28413.25,28434.5,28172.6],["08:45",28433.75,28444.0,28392.0,28400.75,28175.0],["08:50",28400.0,28421.75,28385.75,28410.5,28177.2],["08:55",28410.25,28438.5,28400.0,28411.0,28179.0],["09:00",28410.0,28411.0,28359.75,28392.75,28181.3],["09:05",28392.0,28422.75,28389.75,28414.0,28183.1],["09:10",28413.5,28421.25,28380.0,28414.25,28184.9],["09:15",28413.75,28448.75,28410.75,28439.5,28186.8],["09:20",28440.25,28468.0,28439.25,28450.0,28189.0],["09:25",28450.5,28469.75,28416.0,28430.75,28192.5],["09:30",28429.75,28554.25,28405.0,28415.5,28211.6],["09:35",28416.25,28652.25,28416.0,28651.0,28228.9],["09:40",28650.5,28808.75,28643.25,28805.25,28251.6],["09:45",28807.75,28868.5,28770.25,28821.25,28278.0],["09:50",28820.5,28821.75,28729.75,28737.75,28298.8],["09:55",28738.0,28819.5,28690.0,28810.75,28312.0],["10:00",28817.75,28888.75,28788.25,28859.75,28329.9],["10:05",28859.75,28900.0,28840.25,28888.0,28342.4],["10:10",28889.5,28944.75,28837.75,28938.5,28357.1],["10:15",28940.25,28969.0,28882.5,28893.5,28369.4],["10:20",28893.75,28911.75,28785.25,28801.0,28381.0],["10:25",28801.5,28818.5,28743.5,28816.75,28389.9],["10:30",28816.75,28819.5,28737.5,28765.75,28396.9],["10:35",28765.25,28839.75,28733.75,28794.25,28403.1],["10:40",28794.5,28811.25,28671.75,28693.0,28409.8],["10:45",28693.0,28696.25,28626.75,28632.0,28415.4],["10:50",28632.75,28652.25,28570.0,28629.25,28420.4],["10:55",28629.5,28678.0,28591.25,28629.0,28424.1],["11:00",28628.75,28675.0,28555.0,28572.75,28428.0],["11:05",28573.25,28599.25,28481.25,28595.0,28430.2],["11:10",28596.5,28662.0,28590.75,28620.5,28433.0],["11:15",28620.75,28654.5,28601.75,28635.25,28435.1],["11:20",28635.75,28637.25,28527.25,28537.5,28436.9],["11:25",28535.0,28554.5,28474.0,28517.5,28437.9],["11:30",28518.5,28603.75,28513.25,28595.0,28439.9],["11:35",28595.25,28610.0,28551.25,28587.5,28441.5],["11:40",28588.5,28693.0,28573.75,28683.5,28444.5],["11:45",28683.0,28704.0,28661.0,28691.5,28446.8],["11:50",28692.25,28780.0,28684.0,28768.0,28450.0],["11:55",28768.0,28792.0,28743.5,28759.0,28452.9],["12:00",28760.0,28761.75,28667.5,28674.5,28456.0],["12:05",28674.75,28717.0,28666.25,28697.5,28457.8],["12:10",28698.0,28706.5,28648.25,28682.5,28459.4],["12:15",28683.75,28699.25,28669.75,28687.0,28460.6],["12:20",28686.5,28753.75,28685.5,28735.75,28463.1],["12:25",28735.25,28768.5,28726.0,28759.0,28464.7]];
  function n(v) { return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function lab(K, x, y, t, col, op, anchor) {
    if (op <= 0) return "";
    return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="13" font-weight="600" text-anchor="' + (anchor || "start") + '" stroke="' + K.C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>";
  }
  function box(G, x0, x1, p0, p1, col, op) {
    if (op <= 0) return "";
    var a = G.y(Math.max(p0, p1)), b = G.y(Math.min(p0, p1));
    return '<rect x="' + x0.toFixed(1) + '" y="' + a.toFixed(1) + '" width="' + Math.max(0, x1 - x0).toFixed(1) + '" height="' + (b - a).toFixed(1) + '" fill="' + col + '" opacity="' + (op * 0.16).toFixed(3) + '"/>';
  }
  function idx(S, t) { for (var i = 0; i < S.length; i++) if (S[i][0] >= t) return i; return S.length - 1; }

  AnimKit.mount("filter1", function (K) {
    var C = K.C, N = A.length, G = K.geo({ yt: 60, yb: 462, pmin: 28120, pmax: 28280, x0: 100, dx: 14.6 });
    var t1 = idx(A, "04:28"), st = idx(A, "04:33"), t2 = idx(A, "04:34"), hit = idx(A, "05:00");
    var TB = K.timeline(N, [[0, t1, 0.3, 0.12], [t1 + 1, st, 5.6, 0.5], [t2, t2, 11, 0.8], [t2 + 1, N - 1, 15, 0.14]]);
    var bars = A.map(function (r) { return r.slice(1, 5); }), vw = A.map(function (r) { return r[5]; }), xr = G.x(N - 1) + 8;
    function frame(T) {
      var last = K.lastBar(T, TB), s = K.txt(100, 32, "NQ futures, 1-minute bars, Nov 3, 2026, New York time \u00b7 real bars \u00b7 prices from the video's chart", "#a1a1a6", 13), k;
      for (k = 28130; k <= 28270; k += 20) s += K.hline(G, 94, 1110, k, "rgba(255,255,255,0.05)", null, 1) + K.txt(88, G.y(k) + 4, k.toLocaleString("en-US"), "#a1a1a6", 12, "end");
      for (k = 0; k < N; k += 9) s += K.txt(G.x(k), 492, A[k][0], "#a1a1a6", 12, "middle");
      var a1 = K.fade(T, TB[t1][1], 0.4) * (1 - 0.75 * K.fade(T, 10.4, 0.5)), a2 = K.fade(T, TB[t2][1], 0.4);
      s += box(G, G.x(t1), G.x(st), 28182.5, 28168.5, C.dn, a1);
      s += box(G, G.x(t2), G.x(hit), 28180.5, 28242.75, C.up, a2) + box(G, G.x(t2), G.x(hit), 28180.5, 28164, C.dn, a2);
      if (last > 0) s += K.line(G, vw, 0, last, C.blue, 2.4);
      s += lab(K, G.x(0), G.y(vw[0]) + 20, "Session VWAP", C.blue, K.fade(T, 0.6, 0.4));
      for (k = 0; k < N; k++) { var p = K.progress(T, TB, k); if (p > 0) s += K.candle(G, k, bars[k], p, 9); }
      s += K.hline(G, G.x(t1), G.x(st), 28182.5, C.ink, "4 4", 1.4, a1) + lab(K, G.x(t1) - 8, G.y(28182.5) + 4, "buy the touch 28,182.50", C.ink, a1, "end");
      s += K.hline(G, G.x(t1), G.x(st), 28168.5, "#ff6961", null, 2, a1) + lab(K, G.x(t1) - 8, G.y(28168.5) + 17, "stop 28,168.50", "#ff6961", a1, "end");
      s += K.dot(G.x(st), G.y(28168.5), 7, "#ff6961", K.fade(T, TB[st][1], 0.3));
      s += K.callout(G.x(st) - 60, G.y(28150), ["Stopped at 04:33", "14 points lost: $28 on 1 MNQ"], "#ff6961", K.fade(T, TB[st][1], 0.4) * (1 - K.fade(T, 14.4, 0.5)), true);
      s += K.hline(G, G.x(t2), xr, 28242.75, C.up, null, 2, a2) + lab(K, G.x(t2) + 8, G.y(28242.75) - 8, "target: point of control 28,242.75", C.up, a2);
      s += K.hline(G, G.x(t2), xr, 28164, "#ff6961", null, 2, a2) + lab(K, xr, G.y(28164) + 18, "stop 28,164.00", "#ff6961", a2, "end");
      s += K.hline(G, G.x(t2), xr, 28180.5, C.ink, "4 4", 1.4, a2) + lab(K, xr, G.y(28180.5) - 7, "buy after the close 28,180.50", C.ink, a2, "end");
      s += K.dot(G.x(hit), G.y(28242.75), 7, C.up, K.fade(T, TB[hit][1], 0.3));
      s += K.callout(G.x(hit) - 60, G.y(28278), ["Target hit at 05:00", "+62.25 points, 3.8 times the risk"], C.up, K.fade(T, TB[hit][1], 0.4), true);
      return s;
    }
    return { end: TB[N - 1][1] + 1.4, frame: frame, focus: function (T) { return G.x(Math.max(0, K.lastBar(T, TB))) + 60; }, stages: [
      { at: 0, title: "Price heads back to VWAP", text: "Real NQ bars from the video's example, Nov 3, 2026. Price pushed over the session VWAP and is now pulling back to it. VWAP is one of her six levels, so a long is worth planning here." },
      { at: TB[t1][0], title: "Mistake: buy before the reaction", text: "Buy at 28,182.50 as price nears VWAP, stop at 28,168.50. Price getting to the level doesn't say who is in control there." },
      { at: TB[st][0], title: "Stopped by a dip through the level", text: "The 04:33 candle trades down to 28,167.00, just under VWAP at 28,169.49, and takes the stop. The idea was right and the timing was wrong." },
      { at: TB[t2][0], title: "Wait for the 1-minute close", text: "The next candle closes at 28,180.25, back over VWAP. That close is the trigger. Buy at 28,180.50 with the stop at 28,164.00, under the dip." },
      { at: TB[t2 + 1][0], title: "The next level is the target", text: "Her target is the point of control on her chart, 28,242.75. Price gets there at 05:00. Nearly the same entry price as the first try; the difference is the wait." }
    ] };
  });

  AnimKit.mount("filter2", function (K) {
    var C = K.C, N = B.length, G = K.geo({ yt: 58, yb: 462, pmin: 28220, pmax: 29010, x0: 100, dx: 11.2 });
    var r0 = idx(B, "05:30"), r1 = idx(B, "06:55"), r2 = idx(B, "07:50"), b0 = idx(B, "09:40"), b1 = idx(B, "10:10"), c0 = idx(B, "11:35"), c1 = idx(B, "12:00");
    var TB = K.timeline(N, [[0, r0, 0.3, 0.12], [r0 + 1, r1, 2.4, 0.14], [r1 + 1, r2, 7.2, 0.16], [r2 + 1, b0, 11, 0.08], [b0 + 1, b1, 15, 0.3], [b1 + 1, c0, 19, 0.12], [c0 + 1, N - 1, 23.4, 0.3]]);
    var bars = B.map(function (r) { return r.slice(1, 5); });
    function trade(T, i0, i1, e, sp, tg) {
      var a = K.fade(T, TB[i0][1], 0.4), x0 = G.x(i0), x1 = G.x(i1);
      return box(G, x0, x1, e, tg, C.up, a) + box(G, x0, x1, e, sp, C.dn, a) + K.hline(G, x0, x1, e, C.ink, "4 4", 1.4, a) + K.hline(G, x0, x1, sp, "#ff6961", null, 2, a) + K.hline(G, x0, x1, tg, C.up, null, 2, a);
    }
    function frame(T) {
      var last = K.lastBar(T, TB), s = K.txt(100, 32, "NQ futures, 5-minute view, Nov 4, 2026, New York time \u00b7 real bars \u00b7 trade prices from the video's 1-minute chart", "#a1a1a6", 13), k;
      for (k = 28300; k <= 28900; k += 100) s += K.hline(G, 94, 1110, k, "rgba(255,255,255,0.05)", null, 1) + K.txt(88, G.y(k) + 4, k.toLocaleString("en-US"), "#a1a1a6", 12, "end");
      for (k = 0; k < N; k += 12) s += K.txt(G.x(k), 492, B[k][0], "#a1a1a6", 12, "middle");
      s += trade(T, r1, r2, 28518.25, 28609, 28310) + trade(T, b0, b1, 28717, 28631, 28910.5) + trade(T, c0, N - 1, 28587.5, 28465.25, 28948);
      var aH = K.fade(T, TB[r0][1], 0.4);
      s += K.hline(G, G.x(r0), G.x(c0), 28662, C.blue, "6 4", 1.6, aH) + lab(K, G.x(r0) + 4, G.y(28662) - 8, "Overnight high 28,662.00", C.blue, aH);
      var aO = K.fade(T, TB[idx(B, "09:30")][0], 0.4), xo = G.x(idx(B, "09:30")) - 5.6;
      s += '<line x1="' + xo + '" x2="' + xo + '" y1="52" y2="466" stroke="#8e8e93" stroke-dasharray="3 4" opacity="' + (aO * 0.7).toFixed(3) + '"/>' + lab(K, xo - 6, 64, "9:30 open", "#a1a1a6", aO, "end");
      for (k = 0; k < N; k++) { var p = K.progress(T, TB, k); if (p > 0) s += K.candle(G, k, bars[k], p, 7); }
      s += lab(K, G.x(r1) - 8, G.y(28518.25) + 22, "1. Reversal: sell 28,518.25", C.ink, K.fade(T, TB[r1][1], 0.4), "end");
      s += K.dot(G.x(r2), G.y(28310), 7, C.up, K.fade(T, TB[r2][1], 0.3)) + lab(K, G.x(r2) - 14, G.y(28310) + 20, "target about 28,310, hit 07:52", C.up, K.fade(T, TB[r2][1], 0.4), "end");
      s += lab(K, G.x(b0) - 8, G.y(28717) - 4, "2. Breakout: buy 28,717.00", C.ink, K.fade(T, TB[b0][1], 0.4), "end");
      s += K.dot(G.x(b1), G.y(28910.5), 7, C.up, K.fade(T, TB[b1][1], 0.3)) + lab(K, G.x(b0) - 8, G.y(28910.5) + 4, "target 28,910.50, hit 10:12", C.up, K.fade(T, TB[b1][1], 0.4), "end");
      s += lab(K, G.x(c0) - 8, G.y(28465.25) + 4, "3. Continuation: buy 28,587.50", C.ink, K.fade(T, TB[c0][1], 0.4), "end");
      s += K.hline(G, G.x(c0 + 4), G.x(N - 1), 28698.5, C.gold, null, 2, K.fade(T, TB[c1][0], 0.4)) + lab(K, G.x(N - 1), G.y(28850), "trailed out 28,698.50", C.gold, K.fade(T, TB[c1][1], 0.4), "end");
      s += lab(K, G.x(N - 1), G.y(28948) - 8, "target: value area high 28,948", C.up, K.fade(T, TB[c0][1], 0.4), "end");
      return s;
    }
    return { end: TB[N - 1][1] + 1.4, frame: frame, focus: function (T) { return G.x(Math.max(0, K.lastBar(T, TB))) + 60; }, stages: [
      { at: 0, title: "Overnight: an uptrend into a high", text: "Nov 4, 2026, before the New York open. London pushes NQ to 28,662.00, which becomes the overnight high, one of the six levels." },
      { at: TB[r0 + 1][0], title: "Reversal: rejected, then a lower low", text: "Buyers can't hold the high. Price slips under the point of control and prints a lower low: her change of character. She sells 28,518.25 with the stop over the point of control at 28,609.00." },
      { at: TB[r1 + 1][0], title: "Target: the London low", text: "The next level under the trade is the London low, about 28,310 on her chart. On our bars price gets there at 07:52." },
      { at: TB[r2 + 1][0], title: "Breakout: closes over the overnight high", text: "The New York open runs at 28,662.00 and candles close beyond it. She buys 28,717.00 with the stop back under the level at 28,631.00. The target, 28,910.50, is hit at 10:12." },
      { at: TB[b1 + 1][0], title: "Continuation: pullback to the point of control", text: "Price comes all the way back to the point of control, which has moved up to about 28,578. It holds, and she buys 28,587.50 with the stop under the swing low." },
      { at: TB[c0 + 1][0], title: "Refine: a high volume node in the way", text: "Aiming for the value area high near 28,948, she tightens the stop as price stalls at a high volume node and is out at 28,698.50: +111 points, $222 on one MNQ, well short of the full target." }
    ] };
  });

  /* contracts = dollar risk / (stop distance x dollars a point), rounded down */
  function calc() {
    var r = document.querySelector("[data-filter-size]"); if (!r) return;
    var f = {}, out = r.querySelector(".fl-out");
    r.querySelectorAll("input").forEach(function (i) { f[i.name] = i; i.addEventListener("input", go); });
    function row(a, b, c) { return '<div class="row' + (c || "") + '"><span>' + a + "</span><b>" + b + "</b></div>"; }
    function go() {
      var e = +f.entry.value, s = +f.stop.value, t = +f.target.value, k = +f.risk.value, pv = +f.pv.value, d = Math.abs(e - s), w = Math.abs(t - e);
      if (!(d > 0 && k > 0 && pv > 0) || (t - e) * (e - s) <= 0) { out.innerHTML = '<p>Put the stop on one side of the entry and the target on the other, with a risk over zero.</p>'; return; }
      var q = Math.floor(k / (d * pv)), rr = w / d;
      out.innerHTML = row("Stop distance", n(d) + " points") + row("Risk per contract", "$" + n(d * pv)) + row("Reward to risk", rr.toFixed(2) + " to 1" + (rr < 2 ? " \u00b7 under 2, skip" : " \u00b7 passes")) +
        row("Loss if stopped", "$" + n(q * d * pv)) + row("Contracts", q ? String(q) : "0 \u00b7 the stop is too wide for this risk", " tot");
    }
    go();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", calc); else calc();
})();
