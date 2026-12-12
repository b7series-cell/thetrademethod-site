/* =====================================================================
   sdz-anim.js — the two walkthroughs on setups/supply-demand-zone-entry.html.
   Needs /js/anim-kit.js first.

   Real NQ futures 5-minute bars (Databento 1-minute bars rolled up, New
   York time), the same two mornings as the video's NAS100 replays. NAS100
   CFD prices in the video sit about 225 to 250 points under NQ; the candle
   shapes match bar for bar. Zones, taps, entries, stops and exits are from
   our test (scripts/supply_demand_zone/sdz_bt.py) and
   pine/supply-demand-zone-entry.pine.
   1. "sdz1" Thu Oct 1, 2026 (the video's first trade, a short).
      Downtrend; the 08:50 candle breaks the 08:25 swing low 30,830.00.
      Most recent supply zone = the 08:35 green candle, 30,851.00 to
      30,878.50. Tap at 09:05 (green close, wait), 09:10 closes red: sell
      30,832.25, stop 30,878.75, test target 30,808.00 (the 09:00 swing
      low), hit at 09:15. The video's drawn target (30,544.52 on NAS100,
      about 30,792 here) is hit at 09:25.
   2. "sdz2" Fri Oct 2, 2026 (the video's second and third examples).
      Uptrend after the 08:30 spike; 08:55 breaks the 08:35 high 31,146.75;
      demand zone = 08:40 red candle 31,091.00 to 31,133.25. 09:25 misses
      it, 09:30 taps and goes straight through to 31,056.25: dead, no trade.
      09:45 breaks the 09:20 swing high 31,182.50 (a minor break); new zone
      = 09:35 red candle 31,093.50 to 31,153.00. 09:50 misses it (low
      31,157.75); 09:55 taps to 31,106.50 and closes green at 31,185.00:
      buy, stop 31,093.25, test target 31,201.50 (09:50 swing high), hit at
      10:00; the video's target, the 09:05 high 31,222.25, is hit too.
   ===================================================================== */

(function () {
  "use strict";
  var A = [["08:00", 30881.0, 30889.75, 30852.25, 30853.5], ["08:05", 30853.25, 30873.5, 30850.0, 30871.25], ["08:10", 30871.25, 30877.5, 30852.0, 30852.5], ["08:15", 30852.0, 30870.75, 30839.0, 30855.25], ["08:20", 30855.0, 30866.5, 30834.5, 30847.75], ["08:25", 30847.5, 30859.25, 30830.0, 30858.75], ["08:30", 30856.75, 30870.25, 30847.75, 30867.0], ["08:35", 30865.0, 30878.5, 30851.0, 30868.75], ["08:40", 30868.75, 30878.5, 30844.75, 30846.75], ["08:45", 30846.0, 30859.0, 30836.25, 30848.0], ["08:50", 30849.25, 30853.5, 30818.75, 30823.5], ["08:55", 30823.75, 30828.0, 30813.25, 30816.5], ["09:00", 30817.25, 30833.5, 30808.0, 30820.0], ["09:05", 30821.0, 30857.75, 30816.25, 30842.5], ["09:10", 30842.75, 30858.0, 30831.5, 30832.25], ["09:15", 30832.25, 30834.25, 30805.75, 30823.0], ["09:20", 30821.75, 30831.0, 30806.25, 30812.75], ["09:25", 30812.0, 30830.75, 30790.0, 30797.0], ["09:30", 30796.5, 30856.0, 30734.25, 30809.75], ["09:35", 30808.5, 30841.25, 30740.5, 30802.5], ["09:40", 30803.0, 30828.75, 30741.5, 30759.75], ["09:45", 30759.75, 30799.0, 30700.5, 30708.5]];
  var B = [["08:35", 31118.5, 31146.75, 31108.0, 31128.0], ["08:40", 31127.5, 31133.25, 31091.0, 31103.25], ["08:45", 31104.25, 31138.5, 31089.25, 31130.5], ["08:50", 31130.25, 31143.75, 31114.75, 31142.5], ["08:55", 31144.0, 31179.0, 31137.0, 31169.0], ["09:00", 31169.0, 31221.0, 31154.5, 31209.5], ["09:05", 31209.0, 31222.25, 31173.5, 31186.5], ["09:10", 31186.25, 31189.5, 31162.5, 31165.75], ["09:15", 31165.0, 31173.0, 31153.75, 31167.5], ["09:20", 31167.5, 31182.5, 31162.25, 31169.5], ["09:25", 31170.0, 31177.25, 31146.0, 31148.5], ["09:30", 31147.75, 31156.0, 31056.25, 31145.0], ["09:35", 31145.5, 31153.0, 31093.5, 31125.25], ["09:40", 31125.0, 31181.75, 31094.25, 31177.75], ["09:45", 31177.25, 31198.25, 31154.5, 31177.5], ["09:50", 31177.75, 31201.5, 31157.75, 31160.25], ["09:55", 31160.25, 31195.25, 31106.5, 31185.0], ["10:00", 31185.25, 31252.75, 31157.0, 31250.0], ["10:05", 31249.25, 31259.5, 31208.5, 31209.5], ["10:10", 31209.75, 31232.75, 31190.0, 31226.5], ["10:15", 31226.5, 31262.5, 31217.75, 31258.5], ["10:20", 31258.25, 31280.75, 31244.25, 31278.75], ["10:25", 31279.0, 31282.5, 31260.5, 31265.5]];

  function build(K, S, o) {
    var C = K.C, fade = K.fade, txt = K.txt, N = S.length;
    var bars = S.map(function (r) { return [r[1], r[2], r[3], r[4]]; });
    var G = K.geo({ yt: 60, yb: 440, pmin: o.pmin, pmax: o.pmax, x0: 150, dx: o.dx });
    var TB = K.timeline(N, [[0, N - 1, 0.3, o.per]]);
    function at(i) { return TB[i][1]; }
    function px(v) { return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function lbl(x, y, t, col, op, anchor) { return '<text x="' + x + '" y="' + y.toFixed(1) + '" fill="' + col + '" font-size="12" font-weight="600" text-anchor="' + (anchor || "end") + '" stroke="' + C.bg + '" stroke-width="4" paint-order="stroke" opacity="' + op.toFixed(3) + '">' + t + "</text>"; }
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), i;
      s += txt(150, 30, "NQ futures, 5-minute bars, New York time · real bars · " + o.when, C.faint, 12);
      for (var gp = o.gFrom; gp <= o.gTo + 1e-9; gp += o.gStep) s += K.hline(G, 136, 1150, gp, "rgba(255,255,255,0.05)", null, 1) + txt(132, G.y(gp) + 4, gp.toLocaleString("en-US"), C.faint, 11, "end");
      for (i = 0; i < N; i += 2) s += txt(G.x(i), 466, S[i][0], C.faint, 10.5, "middle");
      /* breaks of structure: dashed swing level, from the swing to the break */
      o.bos.forEach(function (b) {
        if (last < b.at) return;
        var a = fade(T, at(b.at), 0.35);
        s += '<line x1="' + G.x(b.from).toFixed(1) + '" x2="' + (G.x(b.at) + o.dx * 0.5).toFixed(1) + '" y1="' + G.y(b.p).toFixed(1) + '" y2="' + G.y(b.p).toFixed(1) + '" stroke="' + C.dim + '" stroke-width="1.4" stroke-dasharray="4 4" opacity="' + a.toFixed(3) + '"/>';
        s += lbl(G.x(b.from) - 8, G.y(b.p) + (b.below ? 16 : -6), b.t, C.dim, a, "start");
      });
      /* zones: wick-to-wick box from the zone candle, live until used or dead */
      o.zones.forEach(function (z) {
        if (last < z.born) return;
        var a = fade(T, at(z.born), 0.4), endI = Math.min(last, z.end), dead = z.dead != null && last >= z.dead;
        var col = dead ? C.grey : z.col, x1 = G.x(z.i) - o.dx * 0.45, x2 = G.x(endI) + o.dx * 0.5;
        s += '<rect x="' + x1.toFixed(1) + '" y="' + G.y(z.hi).toFixed(1) + '" width="' + (x2 - x1).toFixed(1) + '" height="' + (G.y(z.lo) - G.y(z.hi)).toFixed(1) + '" fill="' + col + '" fill-opacity="' + (dead ? 0.08 : 0.14) + '" stroke="' + col + '" stroke-width="1.6" opacity="' + a.toFixed(3) + '"/>';
        s += lbl(x1 + 4, G.y(z.lab === "below" ? z.lo : z.hi) + (z.lab === "below" ? 15 : -6), dead ? z.deadT : z.t, col, a, "start");
      });
      /* tap / miss marks */
      o.marks.forEach(function (m) {
        if (last < m.i) return;
        var a = fade(T, at(m.i), 0.3);
        s += lbl(G.x(m.i), G.y(m.p) + (m.below ? 18 : -10), m.t, m.col || C.ink, a, "middle");
      });
      for (i = 0; i < N; i++) { var pr = K.progress(T, TB, i); if (pr > 0) s += K.candle(G, i, bars[i], pr, o.dx * 0.6); }
      var tr = o.trade;
      if (tr && last >= tr.sig) {
        var aT = fade(T, at(tr.sig), 0.4), xs = G.x(tr.sig);
        s += K.hline(G, xs, 1150, tr.entry, C.ink, "3 3", 1.4, aT) + lbl(1148, G.y(tr.entry) + (tr.side > 0 ? 16 : -6), (tr.side > 0 ? "buy " : "sell ") + px(tr.entry) + " (close)", C.ink, aT);
        s += K.hline(G, xs, 1150, tr.stop, C.dn, null, 2, aT) + lbl(1148, G.y(tr.stop) + (tr.side > 0 ? 16 : -6), "stop " + px(tr.stop) + " (past the zone)", C.dn, aT);
        s += K.hline(G, xs, 1150, tr.tgt, C.up, null, 2, aT) + lbl(1148, G.y(tr.tgt) + (tr.side > 0 ? -6 : 16), "test target " + px(tr.tgt) + " (last swing)", C.up, aT);
        if (tr.vt) s += K.hline(G, xs, 1150, tr.vt, C.gold, "6 4", 1.6, aT) + lbl(1148, G.y(tr.vt) + (tr.side > 0 ? -6 : 16), tr.vtT, C.gold, aT);
        s += K.dot(G.x(tr.sig), G.y(tr.entry), 6, C.ink, aT);
        if (last >= tr.exit) { var aX = fade(T, at(tr.exit), 0.3); s += K.dot(G.x(tr.exit), G.y(tr.tgt), 7, C.up, aX); }
      }
      if (o.co && T >= o.co.at) s += K.callout(o.co.x, o.co.y, o.co.lines, C.blue, fade(T, o.co.at, 0.4), o.co.right);
      return s;
    }
    return { frame: frame, at: at, focus: function (T) { return G.x(Math.max(0, Math.min(K.lastBar(T, TB), N - 1))) + 80; } };
  }

  AnimKit.mount("sdz1", function (K) {
    var o = { when: "Thu Oct 1, 2026", pmin: 30690, pmax: 30895, gFrom: 30700, gTo: 30875, gStep: 25, dx: 45, per: 0.42,
              bos: [{ from: 5, at: 10, p: 30830.0, t: "swing low 30,830.00 · broken 08:50", below: true }],
              zones: [{ i: 7, born: 10, end: 14, lo: 30851.0, hi: 30878.5, col: "#ff453a", t: "supply zone · 08:35 candle, wick to wick", lab: "above" }],
              marks: [{ i: 13, p: 30857.75, t: "tap", col: "#f4b942" }, { i: 13, p: 30816.25, t: "green close: wait", below: true, col: "#d1d1d6" }],
              trade: { side: -1, sig: 14, exit: 15, entry: 30832.25, stop: 30878.75, tgt: 30808.0, vt: 30792.0, vtT: "video's target ≈ 30,792 (30,544.52 on NAS100)" } };
    var b = build(K, A, o);
    o.co = { at: b.at(21), x: 150, y: 330, lines: ["After the test target", "NQ keeps falling to 30,700.50 by 09:45"], right: false };
    return { end: b.at(21) + 1.2, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "A downtrend on the 5-minute", text: "Real NQ 5-minute bars, Oct 1, 2026, the morning of the video's first replay. Price has been falling: the video's first step is to find the trend, and here she is looking for sells only." },
      { at: b.at(10), title: "Break of structure, then the most recent zone", text: "The 08:50 candle breaks the 08:25 swing low. The most recent supply zone is the last up candle before that drop, the 08:35 candle, marked from the top of its wick to the bottom: 30,851.00 to 30,878.50." },
      { at: b.at(13), title: "The tap, and the wait", text: "At 09:05 price comes back up and taps the zone, but the candle closes green. No red close, no wick off the zone yet, so she waits. Price inside the zone is fine; only a trade through its top kills it." },
      { at: b.at(14), title: "A red close at the zone: sell", text: "The 09:10 candle tags the zone again and closes red. That's her conservative entry: sell 30,832.25 at the close, stop one tick over the zone at 30,878.75. Our test targets the last swing low, 30,808.00." },
      { at: b.at(15), title: "Target", text: "The 09:15 candle reaches 30,808.00: +0.52R before costs. Her own drawn target was about 3R; on NQ that level, about 30,792, is hit at 09:25. In the video she enters closer to the zone, so her stop was smaller." }
    ] };
  });

  AnimKit.mount("sdz2", function (K) {
    var o = { when: "Fri Oct 2, 2026", pmin: 31040, pmax: 31290, gFrom: 31050, gTo: 31275, gStep: 25, dx: 43, per: 0.4,
              bos: [{ from: 0, at: 4, p: 31146.75, t: "high 31,146.75 · broken 08:55", below: false },
                    { from: 9, at: 14, p: 31182.5, t: "minor high 31,182.50 · broken 09:45", below: false }],
              zones: [{ i: 1, born: 4, end: 11, dead: 11, lo: 31091.0, hi: 31133.25, col: "#30d158", t: "demand zone · 08:40 candle", deadT: "traded through: dead", lab: "below" },
                      { i: 12, born: 14, end: 16, lo: 31093.5, hi: 31153.0, col: "#30d158", t: "new zone · 09:35 candle", lab: "below" }],
              marks: [{ i: 10, p: 31146.0, t: "no tap", below: true, col: "#d1d1d6" }, { i: 11, p: 31056.25, t: "through the zone", below: true, col: "#ff453a" },
                      { i: 15, p: 31157.75, t: "no tap", below: true, col: "#d1d1d6" }, { i: 16, p: 31106.5, t: "tap, wick off", below: true, col: "#f4b942" }],
              trade: { side: 1, sig: 16, exit: 17, entry: 31185.0, stop: 31093.25, tgt: 31201.5, vt: 31222.25, vtT: "video's target: the high, 31,222.25" } };
    var b = build(K, B, o);
    return { end: b.at(22) + 1, frame: b.frame, focus: b.focus, stages: [
      { at: 0, title: "An uptrend after the 08:30 spike", text: "Real NQ 5-minute bars, Oct 2, 2026, the video's second replay. After the 08:30 jobs-report spike the trend is up, so only demand zones count." },
      { at: b.at(4), title: "Break, then the most recent demand zone", text: "08:55 breaks the 08:35 high. The most recent demand zone is the last down candle before that push, the 08:40 candle, 31,091.00 to 31,133.25." },
      { at: b.at(11), title: "Tapped and traded straight through", text: "09:25 doesn't reach it. 09:30 taps it and sinks straight through to 31,056.25 without ever wicking off. The zone is dead: \"wash your hands with it.\" No trade, and no waiting to see if it holds anyway." },
      { at: b.at(14), title: "A minor break gives a new zone", text: "Same buy bias, new setup. 09:45 breaks the 09:20 minor high, and the newest demand zone is the 09:35 down candle, 31,093.50 to 31,153.00." },
      { at: b.at(16), title: "No tap, then a tap that wicks off: buy", text: "09:50 stays above the zone: no tap, no trade. 09:55 dips deep into it to 31,106.50, then wicks off and closes green at 31,185.00: buy, stop one tick under the zone at 31,093.25." },
      { at: b.at(17), title: "Both targets hit", text: "The 10:00 candle runs through our test target, the 09:50 swing high 31,201.50 (+0.18R before costs), and the video's target, the 09:05 high 31,222.25. Its break of the high starts her fourth example." }
    ] };
  });
})();
