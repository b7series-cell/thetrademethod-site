/* =====================================================================
   coc-anim.js — setups/change-of-character-strategy.html. Needs /js/anim-kit.js first.

     1. data-tm-anim="coc1"  the video's Dec 11, 2026 buy (MNQ, 1-minute):
        buy 25,708, stop 25,662, previous day low 25,896 = 4.1x the risk
     2. data-tm-anim="coc2"  the same rules, stopped out: a sell from our own
        test on NQ, Nov 18, 2026
     3. [data-coc-steps]     the six steps as a stepper, on the Dec 11 bars
     4. [data-coc-calc]      the order, the size and the 1-to-4 check

   DEC11: 1-minute bars read off the video's own chart (pixel position against
   its price scale), so single prices can be a point or so out. The prices
   stated or that the chart labels (order, stop, gap, low, targets) are exact.
   NOV18: real NQ 1-minute bars from our test data.
   Rows: [New York time, open, high, low, close].
   ===================================================================== */
(function () {
  "use strict";
  var RED = "#ff6961", VIO = "#bf5af2", CY = "#64d2ff", OR = "#ff9f0a", GREY = "#a1a1a6";
  var DEC11 = [["3:03",25736.25,25739.25,25700,25704.75],["3:04",25705,25726.5,25705,25721.5],["3:05",25721.75,25741.25,25715.75,25717.25],["3:06",25717.75,25731.75,25712.5,25731.5],["3:07",25731.25,25750,25721.75,25736],["3:08",25736.75,25748,25734,25746],["3:09",25746.25,25751.25,25719.75,25722.25],["3:10",25722.5,25733.25,25708,25716.25],["3:11",25716,25727,25711.75,25725.5],["3:12",25725.75,25741.75,25714.5,25740.25],["3:13",25739.5,25740,25724.25,25729],["3:14",25729,25744.5,25726.5,25729],["3:15",25729.5,25732,25720.5,25728.75],["3:16",25729.25,25729.25,25709.25,25715],["3:17",25717.25,25725.75,25689.25,25691.25],["3:18",25691.25,25697.25,25683.75,25684],["3:19",25683.5,25685,25663.75,25668.75],["3:20",25668.75,25687,25668.75,25677.25],["3:21",25677.5,25691.25,25676.25,25682.25],["3:22",25682,25687,25676.5,25685.75],["3:23",25685.5,25703,25676.5,25680.75],["3:24",25680.5,25684.5,25663.25,25666.75],["3:25",25666.75,25669,25637.5,25643],["3:26",25642.5,25659.5,25640,25652.25],["3:27",25652.75,25668.75,25650.25,25667.75],["3:28",25668.25,25683,25660.25,25682.5],["3:29",25682.75,25694.5,25681.25,25687],["3:30",25687,25727,25685.75,25724.25],["3:31",25725.5,25740.75,25717,25720.25],["3:32",25719,25725.75,25712.25,25717.75],["3:33",25717.25,25757.25,25716.5,25742.5],["3:34",25742.5,25758.75,25734.25,25758.75],["3:35",25758.25,25777.5,25753,25776.75],["3:36",25776.5,25785.5,25772.25,25775.75],["3:37",25775.25,25796,25773.25,25786],["3:38",25787.5,25790.25,25764.5,25766.25],["3:39",25765.25,25771.25,25744.25,25746.5],["3:40",25745.5,25745.75,25731.25,25733.25],["3:41",25733.25,25743,25725.5,25740.75],["3:42",25741.25,25755.25,25740.75,25747.5],["3:43",25748.75,25757.5,25741.25,25741.75],["3:44",25741.75,25761.25,25738.75,25760.5],["3:45",25760.5,25777.5,25756,25764.25],["3:46",25762.75,25784.75,25762.25,25782.5],["3:47",25783.25,25790,25768.5,25768.75],["3:48",25769.5,25776.5,25761.75,25769.25],["3:49",25770,25770,25753.5,25754],["3:50",25753.25,25757.5,25741.25,25745.75],["3:51",25745.5,25748.75,25728.75,25729.25],["3:52",25730.75,25743.25,25727.5,25733.5],["3:53",25734.5,25746.5,25734.25,25741.25],["3:54",25742.5,25745.75,25736,25743],["3:55",25743,25743,25725.25,25729.75],["3:56",25726.75,25730.75,25719.5,25722.5],["3:57",25721.5,25724.5,25711.25,25721.25],["3:58",25721.25,25724.5,25702.5,25711],["3:59",25711.25,25712.75,25698.25,25700],["4:00",25701.25,25718.25,25690.25,25707.5],["4:01",25705.25,25709.25,25686.75,25699],["4:02",25698.25,25714.5,25690.5,25706],["4:03",25706,25715.75,25704,25710.5],["4:04",25710.5,25715.25,25690.5,25690.75],["4:05",25690.5,25692.25,25676.5,25677],["4:06",25677.25,25703.5,25675.25,25701.75],["4:07",25700.75,25712.75,25695.5,25706],["4:08",25706,25717,25705.25,25709.25],["4:09",25709.25,25714.5,25686.25,25693.25],["4:10",25692.5,25699.25,25681.25,25691.25],["4:11",25690.5,25691.75,25673,25679.25],["4:12",25679.25,25695.75,25678.5,25689.75],["4:13",25688.75,25712.5,25683,25712],["4:14",25712,25720.75,25709.5,25711.75],["4:15",25711.5,25738.5,25706.5,25732],["4:16",25732.25,25743.25,25730,25741.75],["4:17",25740.75,25758.75,25737.75,25750.75],["4:18",25751.5,25777.25,25751.25,25776.25],["4:19",25776,25792.75,25775.5,25785],["4:20",25785.75,25792,25778.75,25781.5],["4:21",25782.5,25790.25,25769,25789.75],["4:22",25790,25808.5,25787.25,25801.25],["4:23",25800.75,25820.5,25799.25,25808.5],["4:24",25808.25,25810,25785.25,25787.75],["4:25",25787.75,25787.75,25764.25,25776.75],["4:26",25776,25783,25768.75,25775.5],["4:27",25775.5,25788.5,25769.5,25784.75],["4:28",25785,25788.25,25771.5,25771.75],["4:29",25771.25,25776.25,25756.25,25763],["4:30",25763.5,25791.25,25761.75,25775.25],["4:31",25778,25778.25,25754,25755.5],["4:32",25756.25,25772.75,25753.5,25770.25],["4:33",25770.75,25774,25764.5,25766.75],["4:34",25766.75,25775,25764.5,25772],["4:35",25772.75,25794.75,25772.25,25793],["4:36",25793,25807.5,25791.5,25799.5],["4:37",25799.75,25810.75,25796.5,25801],["4:38",25801,25804,25782,25797.5],["4:39",25797.25,25799.25,25782.75,25797],["4:40",25797,25811.75,25795.5,25808.25],["4:41",25809.75,25831.75,25807.5,25830],["4:42",25830.5,25833.25,25818.25,25820.75],["4:43",25820.5,25823.5,25803.75,25806.75],["4:44",25806.5,25820.5,25805.75,25808.25],["4:45",25807.5,25835.75,25805.5,25834],["4:46",25834.25,25839.25,25818.5,25836.5],["4:47",25836.75,25848.75,25835,25839],["4:48",25838.5,25851.25,25827.5,25846.75],["4:49",25847,25856.25,25845,25855.5],["4:50",25855.5,25874.25,25852.5,25857],["4:51",25856.5,25873.25,25849.25,25867.5],["4:52",25867.5,25893,25866,25874.5],["4:53",25874.75,25902,25873.25,25896.5]];
  var NOV18 = [["14:32",27155.25,27162,27146.25,27157.5],["14:33",27157,27175,27155.25,27172],["14:34",27172.5,27172.75,27156,27163],["14:35",27163.25,27164.5,27131,27134.5],["14:36",27133.75,27150.75,27117,27146.5],["14:37",27146.5,27148.5,27123.75,27138.75],["14:38",27138.25,27164.75,27136.25,27150],["14:39",27150.5,27150.75,27131,27133.5],["14:40",27133.5,27154.5,27130,27138.5],["14:41",27139.75,27148.5,27131,27138.5],["14:42",27138.25,27163.5,27136.25,27159.25],["14:43",27159.75,27176.5,27158.25,27166.5],["14:44",27165.75,27169.25,27154,27163.5],["14:45",27163.25,27163.25,27129.25,27130.5],["14:46",27130,27135.5,27113.5,27126],["14:47",27126.5,27137.5,27123.25,27132.75],["14:48",27133,27142,27114.75,27138],["14:49",27137.5,27151.25,27131.25,27138.25],["14:50",27137.75,27141.75,27105.5,27111.75],["14:51",27111.25,27119.75,27105.75,27114.75],["14:52",27114.5,27129,27114.5,27126.75],["14:53",27127.25,27138.25,27124.75,27130.25],["14:54",27130,27157.75,27123.25,27152],["14:55",27152,27152,27129.5,27130],["14:56",27129.5,27145.5,27128.25,27142],["14:57",27140.5,27164.25,27138.5,27157.75],["14:58",27157.75,27166.75,27147.5,27148],["14:59",27148.5,27153.75,27139.25,27143.25],["15:00",27141.75,27145.75,27127.25,27134.25],["15:01",27135.75,27153,27134.5,27147.75],["15:02",27149,27158,27143.5,27149.25],["15:03",27149.25,27172,27148,27161.75],["15:04",27162.5,27174.25,27155.5,27156.25],["15:05",27157.25,27177.25,27152.25,27172],["15:06",27172,27190.75,27171,27189],["15:07",27189.25,27191.75,27161.75,27171.25],["15:08",27171.25,27178.5,27160.75,27164],["15:09",27163.75,27166.25,27154.75,27166],["15:10",27165.25,27170.5,27159,27163.25],["15:11",27161.25,27177.25,27155.75,27155.75],["15:12",27157.25,27159.75,27144.75,27158.5],["15:13",27158,27168,27154,27162.5],["15:14",27161.75,27172,27155.5,27170],["15:15",27168.5,27180.5,27163.5,27168.75],["15:16",27167.25,27174,27155.5,27171.75],["15:17",27172.25,27180.5,27164.75,27177.5],["15:18",27178,27181,27156.5,27160.5],["15:19",27160.25,27161,27137.5,27139],["15:20",27139.25,27143,27121.5,27128.25],["15:21",27128.25,27146.75,27125.25,27140.5],["15:22",27140.25,27148,27112,27115.75],["15:23",27117.25,27118,27091.5,27099.25],["15:24",27099.5,27117.75,27097.75,27111.75],["15:25",27112.5,27125.25,27109.75,27115.75],["15:26",27116,27143.5,27111.75,27142],["15:27",27139,27147,27135,27144.5],["15:28",27144.25,27152,27129.25,27129.5],["15:29",27130.25,27136.25,27115,27118.25],["15:30",27118,27119.25,27095.75,27119],["15:31",27119.5,27130.75,27109,27129.75],["15:32",27129.25,27152,27119.5,27150.75],["15:33",27151,27152.75,27134.25,27135.75],["15:34",27135.5,27137.5,27123.75,27132.25],["15:35",27131,27165.75,27127.5,27160.25],["15:36",27159.5,27167.75,27147.5,27154.25],["15:37",27154.75,27165.25,27154.5,27161.25],["15:38",27160.5,27180,27154.75,27179.5],["15:39",27178.25,27189.75,27169,27183.25],["15:40",27183.5,27197.5,27179,27179]];
  function ohlc(r) { return r.slice(1); }
  function idx(rows, t) { for (var i = 0; i < rows.length; i++) if (rows[i][0] === t) return i; return -1; }
  function px(v) { return v.toLocaleString("en-US", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function box(G, x1, x2, top, bot, col, op, fill) {
    if (op <= 0) return "";
    return '<rect x="' + x1.toFixed(1) + '" y="' + G.y(top).toFixed(1) + '" width="' + (x2 - x1).toFixed(1) + '" height="' + (G.y(bot) - G.y(top)).toFixed(1) + '" fill="' + col + '" fill-opacity="' + (fill || 0.16) + '" stroke="' + col + '" stroke-opacity="0.55" opacity="' + op.toFixed(3) + '"/>';
  }

  /* ---------- 1 and 2: one trade, bar by bar ---------- */
  function trade(o) {
    return function (K) {
      var C = K.C, fade = K.fade, txt = K.txt, S = o.bars, N = S.length, bars = S.map(ohlc);
      var G = K.geo({ yt: 66, yb: 478, pmin: o.pmin, pmax: o.pmax, x0: 34, dx: o.dx });
      var t = {}; Object.keys(o.t).forEach(function (k) { t[k] = idx(S, o.t[k]); });
      /* quick up to each event, a pause on it, then on */
      var ev = [t.turn, t.choch, t.line, t.fill, o.mid ? t.mid : -1, N - 1].filter(function (v, i, a) { return v >= 0 && a.indexOf(v) === i; });
      var segs = [], at = 0.3, from = 0;
      ev.forEach(function (e) { var per = e <= t.line ? 0.13 : 0.1; segs.push([from, e, at, per]); at += (e - from + 1) * per + o.hold; if (e === t.line) at += 3.4; from = e + 1; });
      var TB = K.timeline(N, segs), END = at + 0.6;
      function done(i) { return TB[i][1]; }
      function lbl(x, y, s, c, op, anchor, size) { return op <= 0 ? "" : '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + c + '" font-size="' + (size || 13) + '" font-weight="600" text-anchor="' + (anchor || "start") + '" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + s + "</text>"; }
      function frame(T) {
        var s = "", k, W0 = 1096, tO = done(t.line) + 0.6;
        s += txt(30, 32, o.name, C.ink, 15, "start", 600) + txt(30, 52, o.sub, GREY, 12);
        for (var p = Math.ceil(o.pmin / 50) * 50; p < o.pmax; p += 50) s += K.hline(G, 20, W0, p, "rgba(255,255,255,0.05)", null, 1) + txt(1104, G.y(p) + 4, px(p), "#98989d", 11);
        for (k = o.lab; k < N; k += 15) s += txt(G.x(k).toFixed(1), 506, S[k][0], "#98989d", 11, "middle");
        /* the 15-minute level */
        var a0 = fade(T, 0.4);
        s += box(G, 20, W0, o.zone[0], o.zone[1], CY, a0, 0.1) + (o.dir > 0 ? lbl(W0 - 6, G.y(o.zone[1]) + 17, o.zoneT, CY, a0, "end") : lbl(26, G.y(o.zone[0]) - 8, o.zoneT, CY, a0));
        if (o.goal) s += K.hline(G, 20, W0, o.goal, CY, "2 5", 1.6, a0) + lbl(26, G.y(o.goal) - 8, o.goalT, CY, a0);
        /* the gap, the order */
        var aG = fade(T, tO), aO = fade(T, tO + 1.4);
        s += box(G, G.x(t.choch - 1), G.x(t.fill) + 8, o.gap[0], o.gap[1], C.gold, aG, 0.22);
        /* swing level and trend line */
        var aC = fade(T, done(t.choch) - 0.05);
        s += '<g opacity="' + aC.toFixed(3) + '">' + K.hline(G, G.x(t.swing), G.x(t.choch) + 6, o.level, VIO, "5 4", 2) + "</g>" + lbl(G.x(t.choch) + 14, G.y(o.level) + 5, "Change of character", VIO, aC * (1 - aG));
        var aL = fade(T, Math.max(1.4, done(t.turn) - 1.2)), li = t.line + 3;
        s += '<line x1="' + G.x(o.ln[0]).toFixed(1) + '" y1="' + G.y(o.ln[1]).toFixed(1) + '" x2="' + G.x(li).toFixed(1) + '" y2="' + G.y(o.ln[1] + o.ln[2] * (li - o.ln[0])).toFixed(1) + '" stroke="' + OR + '" stroke-width="2.2" opacity="' + aL.toFixed(3) + '"/>' + lbl(G.x(o.lnL) , G.y(o.ln[1] + o.ln[2] * (o.lnL - o.ln[0])) + (o.dir > 0 ? -12 : 22), "Trend line", OR, aL);
        for (k = 0; k < N; k++) { var pr = K.progress(T, TB, k); if (pr > 0) s += K.candle(G, k, bars[k], pr, o.dx * 0.66); }
        var aT = fade(T, done(t.turn)) * (1 - fade(T, tO + 1.4));
        s += K.dot(G.x(t.turn), G.y(o.turn), 7, CY, aT) + lbl(G.x(t.turn) + 14, G.y(o.turn) + (o.dir > 0 ? 14 : -10), "The turn, " + px(o.turn), CY, aT);
        var aB = fade(T, done(t.line)) * (1 - fade(T, done(t.line) + 4.6));
        s += lbl(G.x(t.line) + 12, G.y(bars[t.line][3]) + (o.dir > 0 ? -4 : 14), "Line broken", OR, aB);
        s += lbl(G.x(t.choch) + 14, G.y((o.gap[0] + o.gap[1]) / 2) + 5, "1-minute gap", C.gold, aG * (1 - aO));
        s += K.hline(G, G.x(t.line), W0, o.entry, C.ink, null, 1.8, aO) + lbl(W0 - 6, G.y(o.entry) + (o.dir > 0 ? -7 : 17), (o.dir > 0 ? "Buy limit " : "Sell limit ") + px(o.entry), C.ink, aO, "end", 14);
        s += K.hline(G, G.x(t.line), W0, o.stop, RED, null, 1.8, aO) + lbl(W0 - 6, G.y(o.stop) + (o.dir > 0 ? 18 : -8), "Stop " + px(o.stop), RED, aO, "end", 14);
        s += K.hline(G, G.x(t.line), W0, o.target, C.up, "6 4", 1.8, aO) + lbl(W0 - 6, G.y(o.target) + (o.dir > 0 ? -8 : -8), o.targetT, C.up, aO, "end", 14);
        o.marks.forEach(function (m) {
          var i = idx(S, m.t), a = fade(T, done(i), 0.35);
          s += K.dot(G.x(i), G.y(m.y), 7, m.c, a) + K.callout(m.x, m.cy, m.text, m.c, a, m.right);
        });
        return s;
      }
      var times = [0, TB[Math.max(0, t.turn - 3)][0], TB[t.choch][0], TB[t.line][0], done(t.line) + 0.6].concat(o.marks.map(function (m) { return TB[Math.max(0, idx(S, m.t) - 2)][0]; }));
      return { end: END, frame: frame, stages: o.stages.map(function (q, i) { return { at: times[i], title: q[0], text: q[1] }; }),
        focus: function (T) { return G.x(Math.max(0, K.lastBar(T, TB))) + 120; } };
    };
  }
  AnimKit.mount("coc1", trade({
    bars: DEC11, dir: 1, dx: 9.4, pmin: 25622, pmax: 25912, lab: 12, hold: 1.7, mid: true,
    name: "Micro Nasdaq futures, 1-minute, Fri Dec 11, 2026", sub: "The video's buy, London hours. Bars read off its chart, New York time",
    t: { turn: "3:25", swing: "3:23", choch: "3:30", line: "3:33", fill: "3:58", mid: "4:22" },
    zone: [25699, 25677], zoneT: "15-minute gap", goal: 25896, goalT: "Previous day low, 25,896",
    gap: [25717, 25694.5], level: 25702, ln: [0, 25767.5, -1.5], lnL: 13, turn: 25637.5,
    entry: 25708, stop: 25662, target: 25896, targetT: "4.1x the risk",
    marks: [
      { t: "3:58", y: 25708, c: "#f5f5f7", x: 560, cy: 440, text: ["Filled about 3:58", "low 25,673.50, stop not touched"] },
      { t: "4:22", y: 25801, c: "#ff9f0a", x: 756, cy: 78, right: true, text: ["Break of structure", "stop to entry"] },
      { t: "4:53", y: 25896, c: "#30d158", x: 962, cy: 300, right: true, text: ["25,896 reached at 4:53", "188 points for 46 risked"] }
    ],
    stages: [
      ["A 15-minute level comes first", "The blue band is a gap on the 15-minute chart. Price is falling into it. That alone is not a trade. Above, the previous day's low is where price could go."],
      ["The turn", "Price drops under the 3:19 low to 25,637.50 and bounces. The falling highs give the trend line. Still nothing to do."],
      ["Change of character", "The 3:30 candle closes above the last swing high, about 25,702. For the first time on the way down, a high gives way."],
      ["The trend line breaks too", "Three minutes later a candle closes above the falling line. Now both conditions are in."],
      ["The gap sets the order", "The break left a gap from 25,694.50 to 25,717. The bid goes in at 25,708, just above its middle. The stop goes to 25,662, under the low that was swept. The risk is 46 points, so 25,896 pays 4.1 times that."],
      ["Filled, and it hurts first", "Price comes back about 25 minutes later, fills the order, then falls through the whole gap to 25,673.50. The stop is 11.5 points lower and holds."],
      ["Break of structure", "Price closes above the high it made before the pullback. The rule: the stop now moves to the entry."],
      ["The first area", "Price reaches the previous day's low at 4:53, 4.1 times the risk. The video keeps holding, and the replay order fills at 26,056.50 for $1,394 on $184 of risk."]
    ]
  }));
  AnimKit.mount("coc2", trade({
    bars: NOV18, dir: -1, dx: 13.6, pmin: 27006, pmax: 27204, lab: 13, hold: 1.7, mid: false,
    name: "Nasdaq futures (NQ), 1-minute, Wed Nov 18, 2026", sub: "A sell from our own test, real bars, New York time",
    t: { turn: "15:18", swing: "15:12", choch: "15:19", line: "15:20", fill: "15:28" },
    zone: [27185, 27156], zoneT: "15-minute gap",
    gap: [27156.5, 27143], level: 27144.75, ln: [18, 27105.5, 1.784], lnL: 25, turn: 27181,
    entry: 27148.5, stop: 27181.25, target: 27014.75, targetT: "4.1x the risk: 27,014.75",
    marks: [
      { t: "15:28", y: 27148.5, c: "#f5f5f7", x: 700, cy: 352, text: ["Filled at 15:28"] },
      { t: "15:39", y: 27181.25, c: "#ff6961", x: 1070, cy: 384, right: true, text: ["Stopped at 15:39", "minus 1x the risk"] }
    ],
    stages: [
      ["The mirror image: a sell", "Price climbs into a gap on the 15-minute chart, 27,156 to 27,185. For a sell, that gap sits above price."],
      ["The turn", "The highs stall at 27,181, inside the gap. The rising lows give the trend line."],
      ["Change of character", "The 15:19 candle closes at 27,139, under the last swing low of 27,144.75. It closes under the trend line as well."],
      ["The gap is confirmed", "The next candle leaves a gap between 27,143 and 27,156.50. Every condition is met."],
      ["The order", "Sell limit 27,148.50, just under the middle. Stop 27,181.25, one tick past the turn. The next 15-minute level down is 27,014.75, 4.1 times the risk."],
      ["Filled", "Price falls away without the order, then comes back and fills it at 15:28."],
      ["Stopped out", "Eleven minutes later price trades through the turn. A clean setup, a full loss. In our test 59 of 100 trades ended like this."]
    ]
  }));

  /* ---------- 3: the stepper ---------- */
  function stepper() {
    var root = document.querySelector("[data-coc-steps]"); if (!root) return;
    var K = window.AnimKit, C = K.C, steps = Array.prototype.slice.call(root.querySelectorAll(".stage")), NS = steps.length, cur = 0;
    var INFO = [
      { k: "Level", c: CY, tag: "15-minute chart" }, { k: "Character", c: VIO, tag: "1-minute chart" }, { k: "Line", c: OR, tag: "Second break" },
      { k: "Gap", c: "#f4b942", tag: "The entry" }, { k: "Stop, target", c: "#f5f5f7", tag: "Risk" }, { k: "Manage", c: "#30d158", tag: "After the fill" }
    ];
    root.classList.add("is-stepper");
    var bar = document.createElement("div"); bar.className = "gs-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "The six steps");
    bar.innerHTML = '<span class="gs-line"><i></i></span>' + INFO.map(function (s, i) { return '<button type="button" class="gs-step" data-i="' + i + '"><b>' + (i + 1) + "</b><span>" + s.k + "</span></button>"; }).join("");
    var body = document.createElement("div"); body.className = "gs-body";
    var left = document.createElement("div"), tg = document.createElement("p"), nav = document.createElement("div"), fig = document.createElement("div");
    tg.className = "gs-tag"; nav.className = "gs-nav"; fig.className = "gs-chart";
    nav.innerHTML = '<button type="button" class="pill gs-prev">&lsaquo; Back</button><button type="button" class="pill pill-buy gs-next"></button>';
    fig.innerHTML = '<svg viewBox="0 0 560 340" role="img" aria-label="Micro Nasdaq futures 1-minute bars, Dec 11, 2026; the current step is highlighted"></svg>';
    left.appendChild(tg); steps.forEach(function (s) { left.appendChild(s); }); left.appendChild(nav);
    body.appendChild(left); body.appendChild(fig); root.appendChild(bar); root.appendChild(body);
    var svg = fig.querySelector("svg"), B = DEC11, SF = 1;
    /* bars from..to, price range */
    var VIEW = [[0, 26, 25620, 25765], [10, 29, 25625, 25755], [6, 32, 25625, 25780], [18, 32, 25628, 25782], [16, 32, 25640, 25925], [28, 110, 25650, 25915]];
    function t(x, y, s, c, a, z) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + c + '" font-size="' + ((z || 15) * SF).toFixed(1) + '" font-weight="600" text-anchor="' + (a || "start") + '" stroke="#141416" stroke-width="4" paint-order="stroke">' + s + "</text>"; }
    function chart(k) {
      var q = VIEW[k], dx = 520 / (q[1] - q[0] + (k === 5 ? 1 : 2)), G = K.geo({ yt: 40, yb: 328, pmin: q[2], pmax: q[3], x0: 24 - q[0] * dx, dx: dx }), i, LH = 20 * SF, X2 = 548;
      var s = t(20, 24, "MNQ, 1-minute, Dec 11, 2026, from the video", GREY, "start", 13);
      if (k <= 1) s += box(G, 10, X2, 25699, 25677, CY, 1, k === 0 ? 0.22 : 0.1);
      if (k >= 3) s += box(G, G.x(26), k === 5 ? G.x(56) : X2, 25717, 25694.5, "#f4b942", 1, 0.22);
      for (i = q[0]; i <= q[1]; i++) s += K.candle(G, i, ohlc(B[i]), 1, dx * 0.62, 1);
      if (k === 0) s += t(20, G.y(25677) + LH, "15-minute gap", CY) + t(X2 - 4, G.y(25637.5) + 20, "Price reaches it: wait", C.ink, "end");
      if (k === 1) s += K.hline(G, G.x(20), X2, 25702, VIO, "5 4", 2.4) + t(G.x(20) - 8, G.y(25702) - 8, "Last swing high", VIO, "end") + t(G.x(26), G.y(25735), "3:30 closes above it", C.ink, "end");
      if (k === 2) s += '<line x1="' + G.x(6).toFixed(1) + '" y1="' + G.y(25758.5).toFixed(1) + '" x2="' + G.x(32).toFixed(1) + '" y2="' + G.y(25719.5).toFixed(1) + '" stroke="' + OR + '" stroke-width="3"/>' + t(G.x(29), G.y(25762), "3:33 closes above the line", OR, "end");
      if (k === 3) s += t(24, G.y(25717) - 10, "Gap 25,694.50 to 25,717", "#f4b942") + K.hline(G, G.x(20), X2, 25708, C.ink, null, 2.2) + t(24, G.y(25708) + 5, "Buy 25,708", C.ink);
      if (k === 4) s += K.hline(G, G.x(24), X2, 25708, C.ink, null, 2) + K.hline(G, G.x(24), X2, 25662, RED, null, 2) + K.hline(G, G.x(16), X2, 25896, C.up, "6 4", 2) + t(20, G.y(25896) - 8, "Previous day low 25,896: 4.1x the risk", C.up) + t(X2 - 4, G.y(25662) + LH, "Stop 25,662, 46 points", RED, "end") + K.dot(G.x(16), G.y(25663.75), 6, RED, 1) + t(G.x(16) + 2, G.y(25663.75) + LH + 4, "Swept low", RED);
      if (k === 5) s += K.hline(G, G.x(30), G.x(79), 25662, RED, null, 2) + K.hline(G, G.x(55), X2, 25708, C.ink, null, 2) + t(G.x(83), G.y(25708) + LH, "Stop moves to 25,708", OR) + K.dot(G.x(79), G.y(25801), 6, OR, 1) + t(G.x(77), G.y(25806), "Break of structure", OR, "end") + K.dot(G.x(110), G.y(25896), 6, C.up, 1) + t(G.x(107), G.y(25898), "First target", C.up, "end") + t(G.x(50), G.y(25662) + LH - 4, "Stop 25,662", RED, "middle");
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
      SF = svg.clientWidth > 0 && svg.clientWidth < 440 ? 1.2 : 1;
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

  /* ---------- 4: the order and the 1-to-4 check ---------- */
  function calc() {
    var root = document.querySelector("[data-coc-calc]"); if (!root) return;
    var out = root.querySelector(".nev-out"), F = root.querySelector("form"), TK = 0.25;
    function v(n) { return parseFloat(F.elements[n].value); }
    function usd(x) { return "$" + Math.round(x).toLocaleString("en-US"); }
    function row(k, x, c) { return '<div class="row"><span>' + k + "</span><b" + (c ? ' class="' + c + '"' : "") + ">" + x + "</b></div>"; }
    function run() {
      var hi = v("top"), lo = v("bot"), st = v("stop"), tg = v("target"), risk = v("risk"), pv = +F.elements.mkt.value, buy = F.elements.side.value === "buy", d = buy ? 1 : -1;
      if (![hi, lo, st, tg, risk].every(isFinite) || hi <= lo || risk <= 0) { out.innerHTML = '<p class="nev-v no">Check the numbers: the top of the gap must be above the bottom.</p>'; return; }
      var mid = (hi + lo) / 2, e = Math.round((mid + d * Math.max((hi - lo) * 0.1, TK)) / TK) * TK, r = d * (e - st);
      if (r <= 0) { out.innerHTML = '<p class="nev-v no">The stop has to be ' + (buy ? "below" : "above") + " the entry, " + px(e) + ".</p>"; return; }
      var need = e + d * 4 * r, m = d * (tg - e) / r, ok = m >= 4, n = Math.floor(risk / (r * pv));
      out.innerHTML = '<p class="nev-v ' + (ok ? "ok" : "no") + '">' + (ok ? "It pays " + m.toFixed(1) + " times the risk" : m > 0 ? "No trade: only " + m.toFixed(1) + " times the risk" : "No trade: the target is on the wrong side") + "</p>" +
        row("Middle of the gap", px(mid)) + row(buy ? "Buy limit, just above it" : "Sell limit, just under it", px(e)) + row("Risk in points", px(r)) + row("Risk for one contract", usd(r * pv)) +
        row("Contracts for " + usd(risk), n > 0 ? String(n) : "0: the stop is too wide", n > 0 ? "" : "neg") + row("4 times the risk is at", px(need)) + row("Your target pays", m.toFixed(1) + "x", ok ? "pos" : "neg") +
        (n > 0 ? row("If it's stopped / if it gets there", "−" + usd(n * r * pv) + " / " + (m > 0 ? "+" + usd(n * m * r * pv) : "n/a")) : "");
    }
    F.addEventListener("submit", function (ev) { ev.preventDefault(); });
    F.addEventListener("input", run); run();
  }
  function go() { stepper(); calc(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
