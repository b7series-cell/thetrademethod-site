/* =====================================================================
   wyckoff-anim.js — the two walkthroughs on setups/wyckoff-spring-upthrust.html.
   Needs /js/anim-kit.js first.

   Real daily bars (US stocks, not split-adjusted, volume in 100k shares),
   two trades our test took with the video's rules and our range numbers
   (scripts/wyckoff_backtest.py, pine/wyckoff-spring-upthrust.pine). The
   video's own example chart has no ticker or prices, so these are ours.
   1. "wy1" CRM spring. Aug 15, 2022 high 192.10, slide into Oct. Range =
      the 40 days Oct 25 to Dec 20, 2022: resistance 166.03 (Oct 25 high),
      support 126.89 (Dec 16 low; also tested Dec 8 at 127.02). Dec 21 dips
      to 126.60 and closes green at 130.30: buy, stop 126.32 (0.05 ATR under
      the spring low), target 166.03. Dec 22 low 126.34, 2 cents over the
      stop. Target hit Jan 27, 2023: +8.9R after costs.
   2. "wy2" ADBE upthrust. Rise from Oct 2023. Range = Dec 5, 2023 to Feb 1,
      2024: resistance 636.25 (Jan 29; Dec 12 633.89), support 563.34
      (Jan 5). Feb 2 pokes to 638.25 but closes green (no entry); Feb 5
      closes red at 630.50: short, stop 638.99, target 563.34. Hit Feb 16
      (low 546.37): +7.8R after costs.
   ===================================================================== */

(function () {
  "use strict";
  var A = [["08-15",189.05,192.1,188.9,191.06,28],["08-16",189.55,190.85,186.36,189.59,38],["08-17",187.72,189.43,186.47,187.96,32],["08-18",188.42,188.57,186.61,187.93,28],["08-19",185.22,185.44,181.58,183.77,43],["08-22",180.0,180.59,176.06,176.98,52],["08-23",175.88,178.11,174.91,176.0,51],["08-24",176.67,181.23,176.06,180.01,114],["08-25",168.58,174.14,165.56,173.91,240],["08-26",173.96,176.3,164.63,165.23,111],["08-29",164.28,165.81,160.05,160.21,93],["08-30",162.14,163.85,158.38,159.67,81],["08-31",159.79,161.21,155.97,156.12,92],["09-01",154.87,155.33,150.87,153.53,99],["09-02",156.46,158.67,152.96,153.69,73],["09-06",152.88,154.43,150.82,151.72,64],["09-07",151.29,154.06,150.48,153.28,62],["09-08",152.32,157.03,151.78,156.9,67],["09-09",158.6,163.29,158.47,162.59,56],["09-12",163.69,165.66,162.74,165.63,64],["09-13",158.25,161.25,157.81,158.1,55],["09-14",158.59,161.65,158.01,160.28,60],["09-15",156.8,159.84,154.31,154.78,70],["09-16",151.92,152.21,149.56,151.51,99],["09-19",150.71,153.54,150.4,152.83,49],["09-20",151.0,151.58,148.85,149.8,55],["09-21",151.22,153.3,147.51,147.63,62],["09-22",149.51,152.86,149.15,150.15,124],["09-23",148.07,149.84,144.79,147.01,92],["09-26",147.0,151.19,145.35,146.32,79],["09-27",148.37,150.61,146.25,148.89,70],["09-28",146.0,150.88,145.67,150.17,79],["09-29",148.45,148.98,145.01,146.81,86],["09-30",146.01,148.63,143.75,143.84,76],["10-03",144.98,148.96,143.9,147.9,67],["10-04",151.7,157.41,151.22,155.73,80],["10-05",152.2,156.96,151.94,156.23,43],["10-06",155.72,158.25,154.44,155.46,39],["10-07",151.8,153.17,149.27,150.29,60],["10-10",150.62,150.96,144.58,145.64,55],["10-11",144.51,144.97,139.52,142.57,74],["10-12",142.31,143.44,139.58,142.29,57],["10-13",138.96,146.34,137.59,145.44,65],["10-14",147.33,147.7,142.0,142.22,57],["10-17",146.07,149.0,145.94,147.18,63],["10-18",156.45,158.97,151.9,153.53,164],["10-19",151.86,155.95,150.64,153.67,62],["10-20",155.0,161.3,153.6,157.5,92],["10-21",157.5,160.43,154.82,160.17,83],["10-24",161.18,161.57,158.4,160.65,63],["10-25",161.7,166.03,161.69,165.27,58],["10-26",159.8,164.12,158.7,159.91,66],["10-27",161.8,164.66,159.32,159.75,50],["10-28",159.51,163.09,158.17,163.02,51],["10-31",162.12,164.0,161.0,162.59,49],["11-01",165.0,165.7,159.64,159.82,45],["11-02",159.51,159.77,149.96,150.01,72],["11-03",149.0,150.41,146.13,146.33,60],["11-04",146.5,146.95,136.04,139.77,143],["11-07",140.62,144.93,138.77,144.59,74],["11-08",145.09,151.56,145.08,147.1,91],["11-09",145.85,146.33,141.94,142.06,56],["11-10",151.0,156.37,149.73,156.3,88],["11-11",156.49,159.92,155.58,157.73,74],["11-14",155.82,160.16,154.65,158.66,66],["11-15",162.68,165.25,160.75,162.07,81],["11-16",160.0,160.82,153.83,155.12,65],["11-17",150.19,151.76,148.34,149.69,74],["11-18",151.84,152.32,145.65,148.04,76],["11-21",146.02,147.34,143.4,144.85,80],["11-22",145.2,149.38,142.92,149.25,70],["11-23",147.62,152.91,147.55,152.24,56],["11-25",152.07,154.04,151.38,153.35,30],["11-28",152.0,155.32,152.0,153.69,79],["11-29",152.72,154.02,151.26,151.68,64],["11-30",150.75,160.25,150.13,160.25,146],["12-01",147.55,147.59,142.08,147.0,337],["12-02",144.29,145.21,142.78,144.56,151],["12-05",142.8,144.39,132.88,133.93,203],["12-06",132.71,134.55,130.91,133.27,170],["12-07",132.5,133.75,130.02,130.48,129],["12-08",128.43,131.46,127.02,130.13,152],["12-09",129.74,133.37,128.36,131.11,103],["12-12",131.1,134.09,130.95,133.11,119],["12-13",137.39,139.88,134.04,135.62,126],["12-14",135.01,137.27,133.23,134.75,96],["12-15",131.67,134.12,129.68,130.44,108],["12-16",128.92,129.88,126.89,128.27,155],["12-19",127.77,129.58,127.2,129.01,94],["12-20",127.5,129.99,127.19,128.45,85],["12-21",127.96,132.16,126.6,130.3,93],["12-22",128.67,129.54,126.34,129.19,100],["12-23",128.73,129.86,127.59,129.44,58],["12-27",128.56,131.75,127.65,130.66,83],["12-28",129.71,131.14,128.17,128.47,62],["12-29",129.7,132.95,129.5,132.54,76],["12-30",130.61,132.64,130.36,132.59,56],["01-03",135.19,136.95,133.03,134.78,82],["01-04",141.22,141.85,137.62,139.59,143],["01-05",137.64,138.59,134.24,136.34,85],["01-06",137.58,141.65,135.55,140.51,91],["01-09",142.59,149.2,142.59,147.1,137],["01-10",145.81,149.28,145.6,147.44,65],["01-11",145.28,147.04,143.56,144.9,136],["01-12",147.84,149.82,143.94,149.6,117],["01-13",146.2,149.96,146.09,149.51,84],["01-17",149.6,150.49,146.1,148.47,94],["01-18",148.86,149.54,145.29,145.45,78],["01-19",143.52,146.68,143.16,146.41,71],["01-20",144.3,151.53,144.3,151.25,96],["01-23",157.35,157.87,153.23,155.87,199],["01-24",154.61,160.21,154.5,154.86,64],["01-25",151.21,156.4,149.82,156.17,94],["01-26",158.19,165.17,158.1,165.09,134],["01-27",165.05,167.24,163.6,164.52,98],["01-30",164.07,166.44,163.4,164.75,82],["01-31",164.28,168.01,164.28,167.97,64]];
  var B = [["10-20",555.74,555.98,535.95,540.96,27],["10-23",535.81,548.02,531.0,540.41,22],["10-24",544.64,546.0,532.12,539.56,24],["10-25",533.56,534.46,517.63,521.14,25],["10-26",530.0,530.99,511.68,514.28,29],["10-27",517.5,519.86,506.92,508.12,30],["10-30",516.11,530.75,512.24,526.94,28],["10-31",530.64,532.63,522.81,532.06,21],["11-01",535.0,545.27,534.0,544.5,26],["11-02",550.44,559.36,550.0,558.71,26],["11-03",560.0,567.03,557.66,563.66,21],["11-06",566.0,567.88,558.17,565.45,26],["11-07",568.81,589.0,568.81,585.2,40],["11-08",589.0,595.66,581.07,585.31,31],["11-09",587.51,590.04,576.34,577.74,23],["11-10",580.49,598.13,576.0,597.22,31],["11-13",589.98,594.26,583.36,590.34,25],["11-14",601.56,613.71,599.04,604.33,29],["11-15",605.0,605.73,591.79,595.31,31],["11-16",595.45,605.27,592.14,602.06,20],["11-17",602.07,605.05,597.02,602.66,20],["11-20",605.31,614.2,604.5,612.7,24],["11-21",610.63,615.57,607.03,610.99,19],["11-22",616.63,624.38,614.01,619.72,21],["11-24",616.26,619.44,613.6,619.43,9],["11-27",618.8,625.83,614.57,619.27,19],["11-28",613.98,625.6,612.26,623.32,23],["11-29",625.94,628.6,616.77,617.39,26],["11-30",620.0,621.48,605.07,611.01,40],["12-01",609.24,615.2,603.18,612.47,25],["12-04",604.91,608.29,596.21,604.56,25],["12-05",596.77,602.74,591.17,602.22,26],["12-06",608.06,608.53,594.49,595.7,21],["12-07",598.92,609.23,596.47,608.78,26],["12-08",605.0,610.23,601.3,610.01,25],["12-11",616.88,627.82,614.34,625.2,33],["12-12",625.86,633.89,623.0,633.66,30],["12-13",630.41,632.45,618.03,624.26,62],["12-14",593.0,593.16,578.3,584.64,113],["12-15",580.6,591.66,578.2,584.68,87],["12-18",591.52,603.13,586.62,599.13,54],["12-19",600.0,612.71,598.08,604.64,42],["12-20",600.71,610.68,595.07,596.06,26],["12-21",603.0,607.4,594.82,600.14,32],["12-22",600.8,601.86,596.0,598.75,17],["12-26",598.92,601.69,596.5,598.26,16],["12-27",598.6,599.79,593.71,596.08,14],["12-28",597.44,599.04,593.63,595.52,17],["12-29",596.09,600.75,592.94,596.6,19],["01-02",589.51,590.44,576.75,580.07,28],["01-03",574.58,577.3,570.19,571.79,25],["01-04",570.99,572.91,566.66,567.05,21],["01-05",563.5,569.52,563.34,564.6,19],["01-08",567.87,581.51,567.87,580.55,28],["01-09",578.33,588.2,577.28,586.2,19],["01-10",585.43,593.65,585.43,591.03,21],["01-11",592.0,597.84,584.52,597.49,23],["01-12",598.39,599.38,593.02,596.54,15],["01-16",592.83,597.76,588.34,597.68,21],["01-17",591.99,596.75,582.44,596.1,26],["01-18",586.9,596.89,584.21,593.7,28],["01-19",593.81,612.07,589.13,611.55,38],["01-22",615.0,620.96,603.15,603.59,45],["01-23",602.21,604.32,591.34,597.18,27],["01-24",601.71,616.95,597.46,606.48,30],["01-25",615.42,627.06,612.24,622.58,38],["01-26",620.7,622.5,613.0,613.93,20],["01-29",615.71,636.25,615.71,630.23,32],["01-30",630.0,630.47,620.89,627.96,20],["01-31",620.0,625.93,612.17,617.78,27],["02-01",619.0,628.8,618.77,627.91,17],["02-02",624.79,638.25,617.01,634.76,25],["02-05",633.03,634.59,624.54,630.5,21],["02-06",625.58,626.46,604.67,607.14,34],["02-07",613.25,620.42,610.15,615.85,23],["02-08",615.85,621.34,612.51,615.86,18],["02-09",616.0,628.07,615.8,627.21,21],["02-12",626.0,626.35,611.58,611.84,23],["02-13",596.7,608.39,590.0,601.89,30],["02-14",605.85,610.33,602.5,604.66,16],["02-15",606.0,607.32,589.77,590.44,37],["02-16",589.9,590.14,546.37,546.66,103],["02-20",531.5,545.88,528.01,541.91,66],["02-21",539.76,542.57,529.37,538.52,45]];

  function build(K, S, o) {
    var C = K.C, fade = K.fade, txt = K.txt, N = S.length;
    var bars = S.map(function (r) { return [r[1], r[2], r[3], r[4]]; });
    var G = K.geo({ yt: 56, yb: 372, pmin: o.pmin, pmax: o.pmax, x0: 96, dx: o.dx });
    var vmax = Math.max.apply(null, S.map(function (r) { return r[5]; }));
    var GV = K.geo({ yt: 392, yb: 446, pmin: 0, pmax: vmax, x0: 96, dx: o.dx });
    var TB = K.timeline(N, [[0, N - 1, 0.3, o.per]]);
    function at(i) { return TB[i][1]; }
    function px(v) { return v.toFixed(2); }
    function lbl(x, y, t, col, op, anchor) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="12" font-weight="600" text-anchor="' + (anchor || "end") + '" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>"; }
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), i, w = Math.max(3, o.dx * 0.62);
      s += txt(96, 30, o.when, C.faint, 12);
      for (var gp = o.gFrom; gp <= o.gTo + 1e-9; gp += o.gStep) s += K.hline(G, 90, 1160, gp, "rgba(255,255,255,0.05)", null, 1) + txt(84, G.y(gp) + 4, String(gp), C.faint, 11, "end");
      s += txt(84, 420, "vol", C.faint, 11, "end");
      for (i = 0; i < N; i += o.lblEvery) s += txt(G.x(i), 470, S[i][0].replace("-", "/"), C.faint, 10.5, "middle");
      /* the trading range box */
      if (last >= o.r1) {
        var aR = fade(T, at(o.r1), 0.5), x1 = G.x(o.r0) - o.dx * 0.5, x2 = G.x(o.r1) + o.dx * 0.5;
        s += '<rect x="' + x1.toFixed(1) + '" y="' + G.y(o.R).toFixed(1) + '" width="' + (x2 - x1).toFixed(1) + '" height="' + (G.y(o.S) - G.y(o.R)).toFixed(1) + '" fill="' + C.blue + '" fill-opacity="0.08" stroke="' + C.blue + '" stroke-width="1.2" stroke-dasharray="5 4" opacity="' + aR.toFixed(3) + '"/>';
        s += K.hline(G, x1, 1160, o.R, C.blue, "5 4", 1.2, aR * 0.8) + K.hline(G, x1, 1160, o.S, C.blue, "5 4", 1.2, aR * 0.8);
        if (o.rIn) s += lbl(x1 - 6, G.y(o.R) - 7, "resistance " + px(o.R), C.cyan, aR, "end") + lbl(x1 + 4, G.y(o.S) + 17, "support " + px(o.S) + " \u00b7 " + o.rangeT, C.cyan, aR, "start");
        else s += lbl(x1 + 4, G.y(o.R) - 7, "resistance " + px(o.R) + " \u00b7 " + o.rangeT, C.cyan, aR, "start") + lbl(x1 + 4, G.y(o.S) + 17, "support " + px(o.S), C.cyan, aR, "start");
      }
      if (o.trendT && last >= o.trendAt) s += K.callout(o.trendX, o.trendY, o.trendT, C.dim, fade(T, at(o.trendAt), 0.4), false);
      o.marks.forEach(function (m) {
        if (last < m.i) return;
        var a = fade(T, at(m.i), 0.3), y = G.y(m.p) + (m.below ? 20 : -12);
        s += K.arrow(G.x(m.i), G.y(m.p) + (m.below ? 6 : -6), m.below, m.col, a) + lbl(G.x(m.i), y + (m.below ? 10 : -6), m.t, m.col, a, m.anchor || "middle");
      });
      for (i = 0; i < N; i++) {
        var pr = K.progress(T, TB, i); if (pr <= 0) continue;
        s += K.candle(G, i, bars[i], pr, w);
        s += K.vol(GV, i, S[i][5], pr, bars[i][3] >= bars[i][0] ? C.up : C.dn, w, 0.45);
      }
      var tr = o.trade;
      if (last >= tr.sig) {
        var aT = fade(T, at(tr.sig), 0.4), xs = G.x(tr.sig), up = tr.side > 0;
        s += K.hline(G, xs, 1160, tr.entry, C.ink, "3 3", 1.4, aT) + lbl(1158, G.y(tr.entry) + (up ? -6 : 16), (up ? "buy " : "sell ") + px(tr.entry) + " (close)", C.ink, aT);
        s += K.hline(G, xs, 1160, tr.stop, C.dn, null, 2, aT) + lbl(1158, G.y(tr.stop) + (up ? 16 : -6), "stop " + px(tr.stop), C.dn, aT);
        s += K.hline(G, xs, 1160, tr.tgt, C.up, null, 2, aT) + lbl(1158, G.y(tr.tgt) + (up ? -6 : 16), "target " + px(tr.tgt) + " (" + tr.tgtT + ")", C.up, aT);
        s += K.dot(G.x(tr.sig), G.y(tr.entry), 6, C.ink, aT);
        if (last >= tr.exit) s += K.dot(G.x(tr.exit), G.y(tr.tgt), 7, C.up, fade(T, at(tr.exit), 0.3));
      }
      if (o.co && T >= o.co.at) s += K.callout(o.co.x, o.co.y, o.co.lines, o.co.col || C.blue, fade(T, o.co.at, 0.4), o.co.right);
      return s;
    }
    return { frame: frame, at: at, focus: function (T) { return G.x(Math.max(0, Math.min(K.lastBar(T, TB), N - 1))) + 60; } };
  }

  AnimKit.mount("wy1", function (K) {
    var o = { when: "CRM (Salesforce), daily bars, Aug 2022 to Jan 2023 · real bars · a trade from our test", pmin: 120, pmax: 196, gFrom: 130, gTo: 190, gStep: 10, dx: 9.0, per: 0.07, lblEvery: 12,
              r0: 50, r1: 89, R: 166.03, S: 126.89, rangeT: "trading range · the last 40 days (ours)",
              trendAt: 40, trendX: 150, trendY: 330, trendT: ["Downtrend first", "192.10 in Aug to the Oct lows"],
              marks: [{ i: 81, p: 127.02, t: "test", below: true, col: "#d1d1d6" }, { i: 87, p: 126.89, t: "test", below: true, col: "#d1d1d6" },
                      { i: 90, p: 126.60, t: "spring", below: true, col: "#f4b942", anchor: "start" }],
              trade: { side: 1, sig: 90, exit: 114, entry: 130.30, stop: 126.32, tgt: 166.03, tgtT: "top of the range" } };
    var b = build(K, A, o);
    o.co = { at: b.at(114) + 0.2, x: 600, y: 64, lines: ["Target hit Jan 27, 2023", "+8.9R after costs, 24 trading days"], col: "#30d158" };
    return { end: b.at(116) + 1.4, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "A downtrend first", text: "Real CRM daily bars. Accumulation comes after a markdown, so the video's spring needs a fall into the range first. CRM slid from 192.10 in August. Our rule: a 15% drop in the 60 days before the range." },
      { at: b.at(89), title: "The trading range: the cause", text: "For 40 days CRM swings sideways between 166.03 and 126.89. The low is tested on Dec 8 (127.02) and Dec 16 (126.89): two separate touches, the selling climax and the test. In Wyckoff terms this is the cause." },
      { at: b.at(90), title: "The spring: a false break, then a close back above", text: "Dec 21 dips to 126.60, under support, and closes green at 130.30, back inside the range. The video's entry: buy that close. Stop just under the spring low, 126.32; target the top of the range, 166.03. That's about 9R away." },
      { at: b.at(91), title: "It nearly stopped out", text: "The next day CRM traded down to 126.34, two cents over the stop. The video says the stop stays tight just under the spring low; if it's hit and another spring forms, you take the new one." },
      { at: b.at(114), title: "The markup: target hit", text: "CRM rallied out of the range and reached 166.03 on Jan 27, 2023: +8.9R after costs. This is one of the winners. Most springs in our test hit the stop first; the few big winners carried the average." }
    ] };
  });

  AnimKit.mount("wy2", function (K) {
    var o = { when: "ADBE (Adobe), daily bars, Oct 2023 to Feb 2024 · real bars · a trade from our test", pmin: 495, pmax: 650, gFrom: 500, gTo: 640, gStep: 20, dx: 12.6, per: 0.08, lblEvery: 9,
              r0: 31, r1: 70, R: 636.25, S: 563.34, rIn: true, rangeT: "trading range · the last 40 days (ours)",
              trendAt: 22, trendX: 110, trendY: 96, trendT: ["Uptrend first", "the markup into December"],
              marks: [{ i: 37, p: 633.89, t: "", below: false, col: "#d1d1d6" }, { i: 67, p: 636.25, t: "", below: false, col: "#d1d1d6" },
                      { i: 71, p: 638.25, t: "upthrust · green close, wait", below: false, col: "#f4b942", anchor: "end" }],
              trade: { side: -1, sig: 72, exit: 81, entry: 630.50, stop: 638.99, tgt: 563.34, tgtT: "bottom of the range" } };
    var b = build(K, B, o);
    o.co = { at: b.at(81) + 0.2, x: 1150, y: 410, lines: ["Target hit Feb 16, 2024", "+7.8R after costs, 9 trading days"], col: "#30d158", right: true };
    return { end: b.at(83) + 1.4, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "An uptrend first", text: "Real ADBE daily bars. Distribution comes after a markup: ADBE climbed out of October. The upthrust is the mirror of the spring, at the top of a range." },
      { at: b.at(70), title: "The trading range at the top", text: "From Dec 5 to Feb 1, ADBE stalls between 636.25 and 563.34. The high is tested on Dec 12 (633.89) and Jan 29 (636.25): buyers can't get it to new highs." },
      { at: b.at(71), title: "A push over resistance, but no red close", text: "Feb 2 trades up to 638.25, over resistance, then closes back under it but green. The video waits for confirmation, so no entry yet." },
      { at: b.at(72), title: "The red close: short", text: "Feb 5 closes red at 630.50, back under resistance. That's the upthrust confirmed: sell the close, stop just over the high at 638.99, target the bottom of the range, 563.34." },
      { at: b.at(81), title: "The markdown: target hit", text: "ADBE fell to 546.37 on Feb 16 and filled the target: +7.8R after costs. A winner, but upthrusts as a group lost money in our test; stocks mostly kept rising." }
    ] };
  });
})();
