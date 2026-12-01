/* =====================================================================
   tsm-anim.js — the two walkthroughs on setups/three-statistical-models.html.
   Needs /js/anim-kit.js first.

   1. "tsm1"  Model 1, the failed auction at the value area high, on real
      spot gold 5-minute bars (Massive), Mon Nov 23, 2026 from the 6 PM
      session open to 1:10 AM. The value area lines are the ones on the
      video's chart (its end-of-day session profile): VAH 3,678.49, POC
      3,620.80, VAL 3,590.59. The trade is the video's position tool:
      short 3,661.63, stop 3,679.96, target 3,620.96 (2.22R). Deltas are
      the video's footprint numbers. The developing POC at 20:50, 3,658.00,
      is from TradingView's OANDA chart (our check).
   2. "tsm3"  Model 3, the VWAP 2nd-band fade, on real NQ futures 1-minute
      bars (Databento), Wed Sep 30, 2026, 9:30 to 10:19, a balance day by
      our filter. VWAP and bands from the bars (hlc3 x volume, from 9:30).
      Trades are the backtest's (m3_backtest.py): touch the 2nd band, next
      candle red with negative delta, short its close, stop over the high
      plus 25% of the touch candle's range, target the 1st band.
   ===================================================================== */

(function () {
  "use strict";
  function hhmm(m) { var h = Math.floor(m / 60) % 24, mm = m % 60, ap = h >= 12 ? "PM" : "AM", h12 = h % 12 || 12; return h12 + ":" + ("0" + mm).slice(-2) + " " + ap; }
  function px(v) { return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

  /* ---------------- 1. Model 1 on gold ---------------- */
  AnimKit.mount("tsm1", function (K) {
    var C = K.C, fade = K.fade, txt = K.txt;
    /* [o, h, l, c], 5-minute, from 6:00 PM ET Mon Nov 23, 2026 (Massive spot gold) */
    var B = [[3640.53,3642.2,3635.52,3637.58],[3637.69,3638.81,3635.81,3636.9],[3637.15,3637.15,3629.12,3629.99],[3630.14,3632.05,3629.89,3631.43],[3631.34,3633.66,3628.9,3632.49],[3632.23,3634.59,3631.9,3633.81],[3634.09,3636.78,3629.93,3630.25],[3630.24,3634.92,3629.85,3631.14],[3631.15,3631.45,3626.99,3627.56],[3627.45,3629.12,3619.43,3621.71],[3621.86,3626.9,3620.98,3626.55],[3627.1,3631.47,3626.27,3631.41],[3631.23,3638.94,3630.43,3632.65],[3632.51,3632.51,3625.25,3627.31],[3627.44,3636.21,3625.81,3635.61],[3635.04,3638.51,3632.55,3635.68],[3635.61,3647.7,3634.92,3645.0],[3645.11,3646.54,3642.26,3645.19],[3645.2,3656.85,3643.12,3654.21],[3653.38,3657.0,3651.6,3656.38],[3656.53,3659.99,3653.31,3657.14],[3657.14,3663.52,3655.81,3660.83],[3662.68,3662.69,3655.96,3658.44],[3658.25,3669.71,3658.18,3669.09],[3669.66,3669.66,3654.63,3655.08],[3655.23,3659.78,3652.85,3655.75],[3654.86,3663.84,3654.39,3660.62],[3661.55,3663.39,3657.68,3658.53],[3658.53,3671.63,3658.41,3669.08],[3669.54,3670.61,3663.59,3666.45],[3667.58,3672.06,3662.44,3671.13],[3671.31,3677.46,3669.62,3675.81],[3675.28,3677.01,3671.62,3676.49],[3676.54,3678.01,3664.8,3668.58],[3668.46,3669.55,3661.48,3661.73],[3661.37,3664.87,3654.68,3656.03],[3655.95,3658.0,3645.05,3647.08],[3646.41,3652.84,3645.78,3652.69],[3652.38,3659.69,3651.79,3659.64],[3660.37,3660.48,3655.13,3656.42],[3656.24,3656.87,3651.18,3653.72],[3653.54,3658.15,3650.36,3650.7],[3649.62,3654.61,3646.32,3650.67],[3650.78,3655.26,3647.62,3647.64],[3647.69,3650.58,3646.6,3646.76],[3646.62,3647.29,3641.75,3642.28],[3642.34,3642.78,3636.26,3640.9],[3640.84,3643.96,3639.76,3640.6],[3640.2,3642.85,3637.04,3638.01],[3637.77,3638.33,3632.65,3634.27],[3634.28,3635.05,3630.36,3632.78],[3632.66,3636.23,3631.29,3635.19],[3635.08,3637.0,3629.24,3630.58],[3630.69,3634.32,3630.59,3633.99],[3633.49,3633.73,3628.91,3631.54],[3630.78,3635.98,3630.35,3635.1],[3635.01,3635.23,3631.18,3631.18],[3631.39,3631.74,3629.29,3630.49],[3630.49,3635.13,3630.48,3632.73],[3632.8,3633.87,3631.67,3633.07],[3632.56,3633.38,3629.03,3630.35],[3630.35,3633.24,3629.32,3632.42],[3632.47,3633.63,3630.5,3631.38],[3631.27,3632.79,3629.69,3631.22],[3631.22,3633.78,3628.87,3629.02],[3629.03,3629.24,3626.0,3626.56],[3626.6,3627.44,3624.59,3625.64],[3625.5,3630.42,3624.13,3628.86],[3628.86,3631.86,3628.29,3631.62],[3631.63,3637.31,3631.25,3635.51],[3635.54,3637.22,3634.83,3635.1],[3635.06,3635.97,3631.32,3632.59],[3632.66,3640.46,3630.05,3638.51],[3638.21,3640.28,3636.97,3637.89],[3637.42,3637.64,3633.21,3637.02],[3637.1,3639.46,3634.03,3634.45],[3633.85,3636.68,3632.17,3633.89],[3634.29,3634.33,3629.95,3630.34],[3629.84,3640.07,3628.67,3636.4],[3635.9,3639.93,3633.49,3636.85],[3636.87,3639.84,3633.94,3635.39],[3635.03,3635.7,3629.53,3629.9],[3630.24,3635.31,3628.78,3632.69],[3632.47,3634.87,3628.78,3633.34],[3633.09,3633.74,3623.56,3623.79],[3624.3,3626.57,3618.43,3625.62],[3625.97,3630.25,3625.07,3628.84]];
    var N = B.length, TAP = 33, SEC = 34, THIRD = 35, HIT = 85;
    var VAH = 3678.49, POC = 3620.80, VAL = 3590.59, LIVE_POC = 3658.00;
    var ENTRY = 3661.63, STOP = 3679.96, TGT = 3620.96, RISK = STOP - ENTRY, RR = (ENTRY - TGT) / RISK;
    var DELTA = { 33: "+1.72K", 34: "−2.41K", 35: "−3.04K" };
    function tm(i) { return hhmm(18 * 60 + i * 5); }
    var G = K.geo({ yt: 58, yb: 432, pmin: 3584, pmax: 3692, x0: 72, dx: 9.6 });
    var TB = K.timeline(N, [[0, 31, 0.4, 0.12], [32, 32, 4.6, 0.6], [TAP, TAP, 5.8, 1.1], [SEC, SEC, 8.6, 1.1], [35, N - 1, 13.0, 0.11]]);
    var END = 25;
    var ST = [
      { at: 0, title: "The session's value area", text: "Spot gold, 5-minute bars, from the 6 PM New York session open on Mon Nov 23, 2026. The lines are the ones on his chart: value area high 3,678.49, point of control 3,620.80, value area low 3,590.59. He trades this model only when the market is in balance." },
      { at: 1.8, title: "Price auctions up to the edge", text: "Through the evening gold climbs from the POC toward the value area high. Nothing to do in the middle: the model waits for the edge." },
      { at: 5.6, title: "First candle: the tap", text: "The 8:45 PM candle tags 3,678.01, right at the value area high. It doesn't need to close above it. On his footprint this candle still shows buying, +1.72K delta, but price can't get through." },
      { at: 8.4, title: "Second candle: sellers take over", text: "The 8:50 PM candle is red with −2.41K delta and the selling at the bottom of the candle. That's his confirmation. Short at its close: 3,661.63 on his position tool." },
      { at: 10.6, title: "Stop above, target the POC", text: "Stop 3,679.96, just above the tap high: 18.33 of risk. Target the point of control, 3,620.96: 40.67 away, " + RR.toFixed(2) + "R. He needs at least 1.2R or he skips it." },
      { at: 13.0, title: "Back to the POC", text: "The next candle sells again (−3.04K). Price never gets back near the stop (the highest it trades after the entry is 3,664.87) and reaches the POC at 1:05 AM, about four hours later." },
      { at: 19.8, title: "The catch: the POC moved", text: "His POC line is from the finished session profile. At 8:50 PM the developing POC was 3,658.00 (TradingView, OANDA), only 3.63 under the entry: about 0.2R, under his 1.2R minimum. Traded live with the profile as it stood, this one is a skip." }
    ];
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), i;
      s += txt(72, 32, "Spot gold (XAU/USD), 5-minute bars, New York time · real bars", C.faint, 12);
      s += K.grid(G, 3600, 3680, 20, 60, 940, 54);
      for (i = 0; i < N; i += 12) s += txt(G.x(i), 500, tm(i), C.faint, 11, "middle");
      /* value area lines */
      var aL = fade(T, 0.2, 0.6), dimL = 1 - 0.55 * fade(T, 19.8, 0.5);
      s += K.hline(G, 60, 940, VAH, C.cyan, "6 4", 1.6, aL) + K.tag(G, 1000, VAH, "VAH " + px(VAH), C.cyan, aL, "#000");
      s += K.hline(G, 60, 940, POC, C.gold, "6 4", 1.6, aL * dimL) + K.tag(G, 1000, POC, "POC " + px(POC), C.gold, aL, "#000");
      s += K.hline(G, 60, 940, VAL, C.cyan, "6 4", 1.6, aL) + K.tag(G, 1000, VAL, "VAL " + px(VAL), C.cyan, aL, "#000");
      s += txt(72, G.y(POC) + 16, "end-of-session POC (his line)", C.gold, 11, "start", 600, aL * fade(T, 19.8, 0.5));
      /* candles */
      for (i = 0; i < N; i++) { var pr = K.progress(T, TB, i); if (pr > 0) s += K.candle(G, i, B[i], pr, 6); }
      /* footprint delta (his numbers): a small bar under each candle, the values in one box */
      var DV = { 33: 1.72, 34: -2.41, 35: -3.04 }, dl = [];
      s += txt(60, 470, "delta", C.faint, 11, "start", null, fade(T, 5.6, 0.4));
      [TAP, SEC, THIRD].forEach(function (k) {
        var a = fade(T, TB[k][1], 0.3);
        if (a <= 0) return;
        var hgt = Math.abs(DV[k]) * 7, col = DV[k] > 0 ? C.up : C.dn;
        s += '<rect x="' + (G.x(k) - 3).toFixed(1) + '" y="' + (DV[k] > 0 ? 466 - hgt : 466).toFixed(1) + '" width="6" height="' + hgt.toFixed(1) + '" fill="' + col + '" opacity="' + a.toFixed(3) + '"/>';
        dl.push(tm(k) + "  " + DELTA[k]);
      });
      if (dl.length) s += K.callout(84, G.y(3614), ["Footprint delta (his chart)"].concat(dl), C.dim, fade(T, 5.8, 0.4) * (1 - fade(T, 19.8, 0.4)));
      /* the tap */
      var aT = fade(T, TB[TAP][1], 0.3);
      if (aT > 0) {
        s += K.dot(G.x(TAP), G.y(B[TAP][1]), 7, C.gold, aT);
        s += K.callout(G.x(TAP) - 20, G.y(3690) - 6, ["Tap: 3,678.01 at the VAH", "No close above. That's enough."], C.gold, aT * (1 - fade(T, 10.6, 0.4)), true);
      }
      /* second candle + entry */
      var aS = fade(T, TB[SEC][1], 0.3);
      if (aS > 0) {
        s += K.arrow(G.x(SEC), G.y(B[SEC][1]) - 8, false, C.dn, aS);
        s += K.callout(G.x(SEC) + 18, G.y(3652), ["2nd candle red, −2.41K delta", "Short at the close: 3,661.63"], C.dn, aS * (1 - fade(T, 13.0, 0.4)));
        var xr = 940;
        s += K.hline(G, G.x(SEC) - 4, xr, ENTRY, C.blue, null, 1.5, aS) + K.tag(G, 1000, ENTRY, "Short " + px(ENTRY), C.blue, aS, "#fff");
      }
      var aR = fade(T, 10.6, 0.4);
      if (aR > 0) {
        s += K.hline(G, G.x(SEC) - 4, 940, STOP, C.dn, "5 4", 1.5, aR);
        s += txt(G.x(SEC) + 2, G.y(STOP) - 6, "stop " + px(STOP), C.dn, 12, "start", 700, aR);
        s += txt(G.x(SEC) + 2, G.y(TGT) - 6, "target = POC " + px(TGT), C.up, 12, "start", 700, aR * dimL);
        s += K.callout(600, G.y(3606), ["Risk 18.33 · reward 40.67", RR.toFixed(2) + "R (his minimum is 1.2R)"], C.ink, aR * (1 - fade(T, 19.8, 0.4)));
      }
      var aH = fade(T, TB[HIT][1], 0.3);
      if (aH > 0) {
        s += K.dot(G.x(HIT), G.y(TGT), 8, C.up, aH);
        s += txt(G.x(HIT), G.y(TGT) + 26, "POC hit 1:05 AM", C.up, 12, "middle", 700, aH * dimL);
      }
      /* the catch: developing POC at entry */
      var aC = fade(T, 19.8, 0.5);
      if (aC > 0) {
        s += K.hline(G, G.x(SEC - 8), G.x(SEC + 14), LIVE_POC, C.ink, "2 3", 2, aC);
        s += txt(G.x(SEC + 14) + 6, G.y(LIVE_POC) + 4, "live POC 3,658.00", C.ink, 12, "start", 700, aC);
        s += K.callout(G.x(SEC) + 150, G.y(3646) , ["At 8:50 PM the live POC was 3,658.00", "3.63 to target on 18.33 of risk: 0.2R", "Live, the 1.2R rule says skip"], C.ink, aC);
      }
      return s;
    }
    return { stages: ST, end: END, frame: frame, focus: function (T) { return G.x(Math.max(0, K.lastBar(T, TB))) + 60; },
      _check: { B: B, ENTRY: ENTRY, STOP: STOP, TGT: TGT, RR: RR, TAP: TAP, SEC: SEC, HIT: HIT } };
  });

  /* ---------------- 2. Model 3 on NQ ---------------- */
  AnimKit.mount("tsm3", function (K) {
    var C = K.C, fade = K.fade, txt = K.txt;
    /* [o, h, l, c, delta, vwap, sd], 1-minute NQ futures from 9:30 ET, Wed Sep 30, 2026 (Databento) */
    var B = [[30699.5,30728.0,30683.0,30724.0,209,30711.67,0.0],[30724.75,30804.25,30721.25,30795.75,2142,30748.6,30.48],[30796.5,30809.75,30750.25,30758.75,36,30754.38,28.55],[30758.5,30766.0,30722.75,30757.5,-183,30753.4,26.03],[30758.0,30781.5,30757.25,30766.75,195,30755.15,24.94],[30767.5,30771.0,30718.75,30729.25,-611,30753.24,23.9],[30729.25,30760.25,30722.75,30758.75,137,30752.7,22.86],[30758.5,30769.25,30742.25,30753.25,-1,30752.87,22.0],[30753.25,30754.5,30717.5,30732.25,-178,30751.48,21.68],[30731.5,30768.0,30728.5,30764.75,112,30751.62,21.04],[30765.25,30765.25,30719.0,30724.5,-281,30750.74,20.74],[30724.5,30753.5,30721.75,30750.25,114,30750.46,20.47],[30750.0,30767.75,30743.25,30762.0,90,30750.68,20.19],[30762.25,30785.75,30754.0,30762.0,144,30751.46,20.02],[30762.5,30772.25,30752.5,30768.0,-175,30751.97,19.78],[30768.75,30785.0,30738.25,30739.25,-250,30752.1,19.18],[30739.5,30739.75,30718.75,30726.25,-328,30750.81,19.42],[30726.75,30740.25,30717.75,30734.25,119,30749.95,19.43],[30735.75,30755.25,30726.25,30732.5,36,30749.41,19.14],[30732.75,30782.75,30732.75,30770.75,69,30750.01,18.87],[30770.5,30779.0,30755.5,30765.25,-50,30750.5,18.8],[30766.0,30784.25,30761.0,30771.0,22,30751.06,18.87],[30770.75,30771.0,30749.0,30756.5,-355,30751.3,18.63],[30756.25,30762.25,30730.0,30756.25,-176,30751.24,18.32],[30756.0,30782.0,30751.75,30778.75,127,30751.85,18.35],[30778.5,30803.5,30778.0,30790.75,283,30753.3,19.45],[30790.75,30797.5,30786.25,30793.5,25,30754.02,19.98],[30794.5,30806.75,30782.5,30798.0,8,30755.02,20.75],[30797.0,30802.0,30783.75,30799.75,1,30755.71,21.22],[30799.5,30843.75,30793.75,30841.25,598,30758.73,25.19],[30840.75,30857.0,30835.5,30849.25,122,30762.57,30.54],[30849.0,30873.75,30849.0,30865.0,43,30765.47,34.45],[30865.0,30874.5,30862.0,30863.25,-167,30767.6,37.05],[30863.5,30873.25,30853.0,30870.5,-206,30769.65,39.25],[30871.0,30873.5,30857.25,30863.25,-151,30771.08,40.63],[30863.75,30877.75,30861.75,30872.5,79,30772.67,42.2],[30872.0,30894.75,30869.5,30880.75,113,30775.0,44.62],[30880.25,30880.75,30859.25,30867.25,-187,30776.43,45.76],[30866.5,30867.5,30858.0,30864.25,-73,30777.38,46.39],[30863.75,30863.75,30845.0,30853.0,-114,30778.95,47.18],[30852.25,30856.0,30828.0,30829.0,-318,30780.27,47.45],[30829.0,30830.5,30815.25,30820.0,-79,30780.98,47.35],[30819.75,30835.5,30817.0,30828.75,99,30781.55,47.33],[30828.75,30831.5,30812.5,30813.5,-127,30781.91,47.25],[30813.5,30832.75,30804.75,30830.5,169,30782.49,47.16],[30831.0,30849.5,30827.0,30835.0,240,30783.5,47.3],[30834.0,30842.0,30827.75,30836.5,-76,30784.07,47.35],[30835.5,30836.75,30810.25,30829.0,-248,30784.82,47.24],[30829.75,30853.75,30829.0,30829.75,36,30785.59,47.32],[30830.25,30851.25,30828.75,30850.5,147,30786.21,47.44]];
    var N = B.length, TICK = 0.25;
    function tm(i) { return hhmm(9 * 60 + 30 + i); }
    function band(i, k) { return B[i][5] + k * B[i][6]; }
    /* the two trades, by the backtest's rules */
    function plan(i, j) {
      var rng = B[i][1] - B[i][2], stop = Math.ceil((Math.max(B[i][1], B[j][1]) + 0.25 * rng) / TICK - 1e-9) * TICK;
      return { i: i, j: j, entry: B[j][3], stop: stop, tgt0: band(j, 1) };
    }
    var T1 = plan(31, 32), T2 = plan(37, 38);
    T1.out = 36; T1.exit = T1.stop;                 /* 10:06 high 30,894.75 runs the stop */
    T2.out = 41; T2.exit = band(40, 1);             /* 10:11 trades through the 1st band as of 10:10 */
    T1.R = (T1.entry - T1.exit - 0.5) / (T1.stop - T1.entry);
    T2.R = (T2.entry - T2.exit - 0.5) / (T2.stop - T2.entry);
    var G = K.geo({ yt: 56, yb: 432, pmin: 30676, pmax: 30902, x0: 72, dx: 17.2 });
    var TB = K.timeline(N, [[0, 24, 0.4, 0.12], [25, 31, 3.8, 0.42], [32, 32, 7.0, 1.0], [33, 36, 9.8, 0.55], [37, 37, 13.0, 0.8], [38, 38, 14.0, 0.9], [39, 41, 16.0, 0.6], [42, N - 1, 18.6, 0.14]]);
    var END = 22.5;
    var ST = [
      { at: 0, title: "VWAP and two bands", text: "NQ futures, 1-minute bars, Wed Sep 30, 2026, a balance day (yesterday's and today's value overlapped). Session VWAP in gold, the 1st standard-deviation bands dashed, the 2nd solid." },
      { at: 3.6, title: "Price reaches the 2nd band", text: "From 9:55 price walks up the upper 2nd band. Touching it is not the entry. He waits for the second candle and for sellers to take control." },
      { at: 6.8, title: "Second candle red: short", text: "10:01 touches the band, 10:02 closes red with −167 delta. Short at its close, " + px(T1.entry) + ". Stop over the high plus 25% of the touch candle's range, " + px(T1.stop) + " (he says 20 to 30%). Target the 1st band, " + px(T1.tgt0) + "." },
      { at: 9.6, title: "Stopped: the band keeps rising", text: "The 2nd band keeps climbing with price and 10:06 runs to 30,894.75: stopped, " + T1.R.toFixed(2) + "R after costs. He warns about this: on a trend leg, price rides the band." },
      { at: 12.8, title: "Touch, red candle, short again", text: "10:07 tags the band and turns. 10:08 closes red with −73 delta: short " + px(T2.entry) + ", stop " + px(T2.stop) + ", target the 1st band, which keeps moving with VWAP." },
      { at: 15.8, title: "Back to the 1st band", text: "Three minutes later price is back at the 1st band, " + px(T2.exit) + ": +" + T2.R.toFixed(2) + "R after costs. The two trades net about +0.6R. A third short at 11:50 (not shown) made +1.97R." },
      { at: 18.4, title: "What our test found", text: "Across 38 balance days of NQ this rule lost 0.13R a trade (199 trades), less than random entries (−0.24R) but still a loss. Almost every 2nd-band touch got back to the 1st band by the close, yet only about half got there before the stop." }
    ];
    function poly(k, upto, col, dash, w, op) {
      var p = []; for (var i = 1; i <= upto; i++) p.push(G.x(i).toFixed(1) + "," + G.y(band(i, k)).toFixed(1));
      if (p.length < 2 || op <= 0) return "";
      return '<polyline points="' + p.join(" ") + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + ' opacity="' + op.toFixed(3) + '"/>';
    }
    function trade(t, aIn, aOut, win) {
      var s = "", x0 = G.x(t.j) - 6, x1 = G.x(t.out) + 6;
      if (aIn <= 0) return s;
      s += '<rect x="' + x0.toFixed(1) + '" y="' + G.y(t.stop).toFixed(1) + '" width="' + (x1 - x0).toFixed(1) + '" height="' + (G.y(t.entry) - G.y(t.stop)).toFixed(1) + '" fill="' + C.dn + '" opacity="' + (0.16 * aIn).toFixed(3) + '"/>';
      s += '<rect x="' + x0.toFixed(1) + '" y="' + G.y(t.entry).toFixed(1) + '" width="' + (x1 - x0).toFixed(1) + '" height="' + (G.y(t.tgt0) - G.y(t.entry)).toFixed(1) + '" fill="' + C.up + '" opacity="' + (0.10 * aIn).toFixed(3) + '"/>';
      s += K.hline(G, x0, x1, t.entry, C.ink, null, 1.4, aIn);
      if (aOut > 0) s += K.dot(G.x(t.out), G.y(t.exit), 7, win ? C.up : C.dn, aOut);
      return s;
    }
    function frame(T) {
      var s = "", last = K.lastBar(T, TB), i;
      s += txt(72, 32, "NQ futures, 1-minute bars, New York time · real bars", C.faint, 12);
      s += K.grid(G, 30700, 30880, 30, 60, 940, 54);
      for (i = 0; i < N; i += 10) s += txt(G.x(i), 500, tm(i), C.faint, 11, "middle");
      var upto = last < 0 ? 0 : (K.progress(T, TB, last) >= 1 ? last : last - 1) ;
      if (upto >= 1) {
        s += poly(2, upto, C.blue, null, 1.8, 1) + poly(-2, upto, C.blue, null, 1.8, 1);
        s += poly(1, upto, C.cyan, "5 4", 1.4, 1) + poly(-1, upto, C.cyan, "5 4", 1.4, 1);
        s += poly(0, upto, C.gold, null, 1.8, 1);
        var lx = G.x(upto) + 10;
        s += txt(lx, G.y(band(upto, 2)) + 4, "+2", C.blue, 11, "start", 700) + txt(lx, G.y(band(upto, 1)) + 4, "+1", C.cyan, 11, "start", 700) +
             txt(lx, G.y(band(upto, 0)) + 4, "VWAP", C.gold, 11, "start", 700) + txt(lx, G.y(band(upto, -1)) + 4, "−1", C.cyan, 11, "start", 700) + txt(lx, G.y(band(upto, -2)) + 4, "−2", C.blue, 11, "start", 700);
      }
      /* trades (under the candles) */
      s += trade(T1, fade(T, TB[32][1], 0.3), fade(T, TB[36][1], 0.3), false);
      s += trade(T2, fade(T, TB[38][1], 0.3), fade(T, TB[41][1], 0.3), true);
      for (i = 0; i < N; i++) { var pr = K.progress(T, TB, i); if (pr > 0) s += K.candle(G, i, B[i].slice(0, 4), pr, 10, i > 41 ? 0.45 : 1); }
      /* the touches */
      var a1 = fade(T, TB[31][1], 0.3);
      if (a1 > 0) s += K.dot(G.x(31), G.y(B[31][1]), 6, C.gold, a1 * (1 - 0.6 * fade(T, 9.6, 0.4)));
      var a2 = fade(T, TB[37][1], 0.3);
      if (a2 > 0) s += K.dot(G.x(37), G.y(B[37][1]), 6, C.gold, a2 * (1 - 0.6 * fade(T, 15.8, 0.4)));
      s += K.callout(80, 62, ["Price walks up the 2nd band", "A touch alone is not the entry"], C.blue, fade(T, 3.8, 0.4) * (1 - fade(T, 6.8, 0.4)));
      /* trade 1 */
      var e1 = fade(T, TB[32][1], 0.3);
      s += K.callout(80, 62, ["Short " + px(T1.entry) + " · delta −167", "Stop " + px(T1.stop) + " · target " + px(T1.tgt0)], C.dn, e1 * (1 - fade(T, 9.6, 0.4)));
      s += K.callout(G.x(36) - 40, 62, ["Stopped at 10:06: " + T1.R.toFixed(2) + "R"], C.dn, fade(T, TB[36][1], 0.3) * (1 - fade(T, 12.8, 0.4)), true);
      /* trade 2 */
      var e2 = fade(T, TB[38][1], 0.3);
      s += K.callout(80, 62, ["Short " + px(T2.entry) + " · delta −73", "Stop " + px(T2.stop) + " · target the 1st band"], C.dn, e2 * (1 - fade(T, 15.8, 0.4)));
      s += K.callout(80, 62, ["Out at the 1st band " + px(T2.exit), "+" + T2.R.toFixed(2) + "R after costs"], C.up, fade(T, TB[41][1], 0.3) * (1 - fade(T, 18.4, 0.4)));
      s += K.callout(80, 62, ["Our test, 38 NQ balance days: 199 trades", "−0.13R a trade vs −0.24R for random entries", "Back to the 1st band before the stop: about half"], C.gold, fade(T, 18.4, 0.5));
      return s;
    }
    return { stages: ST, end: END, frame: frame, focus: function (T) { return G.x(Math.max(0, K.lastBar(T, TB))) + 60; },
      _check: { B: B, T1: T1, T2: T2 } };
  });
})();
