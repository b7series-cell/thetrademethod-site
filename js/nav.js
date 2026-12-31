/* =====================================================================
   nav.js — THE SETUP REGISTRY

   This is the only place the setup list lives. Add a setup to the
   SETUPS array below and four things update on their own:

     1. the sitenav on every page
     2. the directory cards on index.html
     3. the counts in the index header
     4. the indicator block on that setup's own page

   Never hand-edit nav or indicator markup in a page. If something is
   wrong on a page, it is wrong here.

   Paths are root-relative ("/setups/...") so they resolve the same
   from the homepage and from inside /setups/.
   ===================================================================== */

const SETUPS = [
  {
    slug:    "pmh-break",
    href:    "/setups/pmh-break.html",
    nav:     "PMH Break",
    title:   "Premarket High Break",
    thesis:  "Price reclaims the premarket high on the opening drive and holds it. The break is the entry; the reclaim level is the invalidation.",
    session: "09:30 – 10:15",
    side:    "long",
    stages:  6,
    filters: 4,
    status:  "live",

    indicators: [
      {
        name:  "PMH Break [TTM]",
        blurb: "The video's rules, the same as our test: the 9:30 gate, a 2-minute close above the premarket high on 3 standard deviations of time-of-day volume, the wick check and the SPY trend, with the stop, the 1 ATR trim and every exit marked.",
        url:   "",
        file:  "/pine/pmh-break.pine",
        alerts: true
      }
    ]
  },
  {
    slug:    "market-memory",
    href:    "/setups/market-memory.html",
    nav:     "Market Memory",
    title:   "Market Memory — Day Two Model",
    thesis:  "Yesterday's real buyers and sellers left a map. Price returns to those levels and reacts on the John Wick candle, the confirmed rejection that says which way memory is pulling it.",
    session: "09:30 – 16:00",
    side:    "both",
    stages:  7,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "Market Memory",
        blurb: "Draws yesterday's high, low and battle lines on day two names, marks the John Wick candle at a line, the entry on its break, the stop past it and the target at the other side of the box.",
        url: "", file: "/pine/market-memory.pine", alerts: true }
    ]
  },
  {
    slug:    "fashionably-late",
    href:    "/setups/fashionably-late.html",
    nav:     "Fashionably Late",
    title:   "Fashionably Late — 9 EMA x VWAP Scalp",
    thesis:  "Let the low print, let momentum build back to VWAP, and buy the moment the 9 EMA crosses it — proof the turn already happened, not a guess that it will.",
    session: "10:00 – 13:30",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "EMA/VWAP Reversal Cross R1.2",
        blurb: "BUY when the 9 EMA crosses over VWAP after a same-day pivot low, SELL on the mirror, inside two intraday windows, with target and stop off the pivot-to-entry distance, JSON webhook alerts and a win/loss panel.",
        url:   "",
        file:  "/pine/ema-vwap-reversal-cross.pine",
        alerts: true
      }
    ]
  },
  {
    slug:    "energy-in-the-tank",
    href:    "/setups/energy-in-the-tank.html",
    nav:     "Energy in the Tank",
    title:   "Energy in the Tank — Volatility Cycle Breakout",
    thesis:  "A squeeze on the higher time frame stores energy. An outlier volume bar on the breakout is what spends it — the same signal behind some of the biggest continuation moves in recent memory.",
    session: "Multi-timeframe",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Energy in the Tank — The Trade Method",
        blurb: "Plots the squeeze measure with its 1.5x and 6x lines, arms on a weekly squeeze, buys a daily close above the top of the weekly range on 2-sigma volume, stops on a close back below the level and flags the 6x trim cue, with alerts.",
        url:   "",
        file:  "/pine/energy-in-the-tank.pine",
        alerts: true
      }
    ]
  },
  {
    slug:    "opening-range-break",
    href:    "/setups/opening-range-break.html",
    nav:     "Opening Range Break",
    title:   "Opening Range Break — the same range, every single day",
    thesis:  "Let the first 15\u201330 minutes set the range, then trust the break only when volume and the higher time frame agree \u2014 the ticker changes, the mechanics never do.",
    session: "09:30 \u2013 10:00",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "Opening Range Break",
        blurb: "Boxes the first 2, 5, 15 or 30 minutes, numbers every break attempt, takes a close outside the range on 1.5x the 20-bar volume with the stop 5 cents past the breakout bar, half off at 1 daily ATR from the low or high of day and the rest on a close through the 9 EMA. Marks no trade, low vol and no room.",
        url: "", file: "/pine/opening-range-break.pine", alerts: true }
    ]
  },
  {
    slug:    "day-three-breakout",
    href:    "/setups/day-three-breakout.html",
    nav:     "Day Three Breakout",
    title:   "Day Three Breakout — catalyst, inside day, and the break",
    thesis:  "A real catalyst drives day one, a quiet low-volume day sets up day two, and the break of that day-two high on day three is the entry \u2014 the same three-day sequence, six different tickers.",
    session: "09:30 \u2013 10:00",
    side:    "long",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Day Three Breakout — The Trade Method",
        blurb: "Checks for a catalyst-style day one and a quiet inside day two, arms a buy stop at the day-two high, takes an early break with the stop under the breakout bar, and scales out in thirds to a 9 EMA close, with webhook-ready alerts.",
        url:   "",
        file:  "/pine/day-three-breakout.pine",
        alerts: true
      }
    ]
  },
  {
    slug:    "nine-ema-continuation",
    href:    "/setups/nine-ema-continuation.html",
    nav:     "9 EMA Continuation",
    title:   "9 EMA Continuation — read the reclaim, not the touch",
    thesis:  "Don't chase the breakout \u2014 wait for the pullback into the 9 EMA, read whether buyers actually step back up, and enter on the reclaim, not the tap.",
    session: "09:30 \u2013 11:00",
    side:    "long",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "9 EMA Continuation",
        blurb: "Marks the breakout on volume, the touch of the 9 EMA, the failed tests and the reclaim entry, with the stop under the pullback low, half off at 2R and the exit on a close under the 9 EMA.",
        url: "", file: "/pine/nine-ema-continuation.pine", alerts: true }
    ]
  },
  {
    slug:    "macd-continuation-scalp",
    href:    "/setups/macd-continuation-scalp.html",
    nav:     "MACD Continuation Scalp",
    title:   "MACD Continuation Scalp — consolidation, expansion, and the cross back",
    thesis:  "Let a flat consolidation build, wait for the expansion move, then trade the pullback — enter when the MACD line crosses back over the signal line on its side of zero, custom 3/9/5 settings, no histogram.",
    session: "09:30 – 16:00",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "MACD Continuation Scalp",
        blurb: "Finds the flat 3/9/5 MACD, the expansion and the dip that holds its side of zero, and marks the cross-back entry, the stop under the dip and the cross-back exit.",
        url: "", file: "/pine/macd-continuation-scalp.pine", alerts: true }
    ]
  },
  {
    slug:    "vwap-reversal",
    href:    "/setups/vwap-reversal.html",
    nav:     "VWAP Reversal",
    title:   "VWAP Reversal — three signals, one trade",
    thesis:  "Stack a VWAP band touch, an old horizontal level, and a failure-test reversal candle at the same price — one signal is a guess, three is a trade.",
    session: "09:30 – 16:00",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "VWAP Reversal (three signals)",
        blurb: "Session VWAP (OHLC4) with the second band, the prior day's and prior five sessions' highs and lows, and the three signals: a band tag at a level, a failure test back through it within 3 bars, and a shooting star or hammer on that bar. Marks the entry at the close, the stop past the pattern and the 2:1 target, one trade at a time, with alerts.",
        url:   "", file: "/pine/vwap-reversal.pine", alerts: true }
    ]
  },
  {
    slug:    "atr-band-hybrid",
    href:    "/setups/atr-band-hybrid.html",
    nav:     "ATR Hybrid Scalp",
    title:   "ATR Hybrid Scalp — band-touch longs, wick-reversal shorts",
    thesis:  "Longs and shorts run two completely different playbooks on the same chart — longs enter on a touch of a 3.1× ATR band and exit on a fixed 2/1.5 ATR target and stop, shorts enter on a single rejection candle and exit on a stopwatch.",
    session: "09:30 – 16:00",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "ATR Hybrid Scalp",
        blurb: "Draws the band (previous close − 3.1 ATR), marks each band-touch long with its 2 ATR target and 1.5 ATR stop, and marks each rejection wick and the one-candle short after it. Skips the opening candle.",
        url: "", file: "/pine/atr-band-hybrid.pine", alerts: true }
    ]
  },
  {
    slug:    "cup-and-handle",
    href:    "/setups/cup-and-handle.html",
    nav:     "Cup and Handle",
    title:   "Cup and Handle — plan the trade, trade the plan",
    thesis:  "Five questions qualify the pattern — uptrend, a volume-confirmed cup, a tightening handle, clean air above, and sector/market alignment — then enter only on the break, sized off a 1.5× ATR stop with two scaled profit targets.",
    session: "Swing – multi-day hold",
    side:    "long",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Cup and Handle — Trade Plan R1.0",
        blurb: "Finds cup-and-handle bases with the page's checks, arms a buy stop just over resistance, and draws the 1.5× ATR stop and both scaled targets, with webhook-ready alerts.",
        url:   "",
        file:  "/pine/cup-and-handle.pine",
        alerts: true
      }
    ]
  },
  {
    slug:    "three-candle-crt",
    href:    "/setups/three-candle-crt.html",
    nav:     "3-Candle CRT",
    title:   "Three-Candle CRT — sweep, confirm, break",
    thesis:  "Candle Range Theory in three candles — mark the extreme, wait for the sweep-and-close-back-in, then trade only the break — sized to an exact 1.5 reward-to-risk ratio every time, never a fixed stop distance.",
    session: "New York AM · 9:30–12:00 ET",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",

    indicators: [
      {
        name:  "CRT NY — 3-Candle Model",
        blurb: "Builds the three CRT candles from 15m/30m/1H, reads the higher-timeframe bias off a key-level sweep, and fires direct-break or rebreak entries inside the New York window — with a dashboard, TP/SL lines dragged to an exact 1.5R, and webhook-ready alerts at every stage.",
        url:   "",
        file:  "/pine/three-candle-crt.pine",
        alerts: true
      }
    ]
  },
  {
    slug:    "volume-profile-system",
    href:    "/setups/volume-profile-system.html",
    nav:     "Volume Profile System",
    title:   "Volume Profile Trading System — PC, value area, breakout",
    thesis:  "One tool, read three different ways depending on how the prior session closed — a point-of-control bounce, a value-area reversal, or a value-area breakout continuation — all sized to a fixed 2R.",
    session: "Intraday — any timeframe below the daily chart",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",

    indicators: [
      {
        name:  "VP System — PC · VA Reversal · VA Breakout",
        blurb: "Builds the previous session's volume profile and extends its PC, VAH, and VAL into today, marks PC bounces, value area reversals, and breakout continuations with 2R targets, with webhook-ready alerts.",
        url:   "",
        file:  "/pine/volume-profile-system.pine",
        alerts: true
      }
    ]
  }
  ,{
    slug:    "volume-sr-rejection",
    href:    "/setups/volume-sr-rejection.html",
    nav:     "Volume S/R Rejection",
    title:   "Volume S/R Rejection — volume-backed levels, confirmed on the close",
    thesis:  "Trade only the support and resistance the volume profile backs, mark where the point of control stacks on a level, and take the rejection when the bar closes and the volume balance flips your way.",
    session: "Intraday — any timeframe",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",

    indicators: [
      {
        name:  "Volume Profile + S/R Rejection R1.0",
        blurb: "A rolling buy/sell volume profile with its POC, support and resistance drawn only where the profile backs a swing point, an estimated buy/sell volume pane with a current-candle table, and bar-close BUY/SELL rejection signals with alerts.",
        url:   "",
        file:  "/pine/volume-sr-rejection.pine",
        alerts: true
      }
    ]
  },
  {
    slug:    "gex-levels",
    href:    "/setups/gex-levels.html",
    nav:     "GEX Levels",
    title:   "GEX Levels — Call Wall, Put Wall, Gamma Flip",
    thesis:  "Dealer hedging leaves fingerprints at a few prices every morning. The walls say where price is likely to stall; the gamma flip says whether to fade them or follow the break.",
    session: "09:30 – 16:00",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "GEX Levels — Paste-In",
        blurb: "Paste the morning call wall, put wall and gamma flip for each ticker; it draws them with confidence and size, tints the regime above and below the flip, and signals wall rejections, holds, flip losses, retests and breaks with JSON alerts.",
        url:   "",
        file:  "/pine/gex-levels.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "zero-lag-pullback",
    href:    "/setups/zero-lag-pullback.html",
    nav:     "Zero Lag Pullback",
    title:   "Zero Lag Pullback — Trade the Reclaim, Not the Cross",
    thesis:  "Two zero-lag EMAs, 50 and 100, mark the trend. Wait for a close between them, then buy the green candle that closes back over the fast line on above-average volume. Stop on the slow line, target 2R.",
    session: "09:30 – 16:00",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Zero Lag Trend Pullback",
        blurb: "Zero-lag EMA 50 and 100 with the zone tinted by trend; BUY and SELL when a pullback that closed between the lines is reclaimed on volume at or above its average, with the stop on the slow line, a 2R target, share size, and alerts.",
        url:   "",
        file:  "/pine/zero-lag-pullback.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "knock-twice",
    href:    "/setups/knock-twice.html",
    nav:     "Knock Twice",
    title:   "Knock Twice — Break, Knock, Break Again",
    thesis:  "Price closes through an old swing high, runs, stays away for five bars, then comes back and knocks on the old level once and holds. Buy the knock with the stop a tick under it. The break of the new high confirms it, and T2 is one more leg.",
    session: "09:35 – 15:30",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Valid BOS Pullback v2",
        blurb: "Swing breaks with the old level and new extreme drawn as they develop, every touch marked and the qualifying knock circled, the confirmed break checked, T2 and the plan stop, a stats table, and alerts with JSON messages.",
        url:   "",
        file:  "/pine/knock-twice.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "silver-bullet",
    href:    "/setups/silver-bullet.html",
    nav:     "Silver Bullet",
    title:   "Silver Bullet — ICT's Magic Hours, Tested",
    thesis:  "In three one-hour New York windows, wait for a sweep of untouched liquidity and a displacement candle that leaves a fair value gap, then buy or sell the return to the gap. Tested over 16 years on four futures markets, it lost money after costs in every hour.",
    session: "10:00 – 11:00 · 14:00 – 15:00",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Silver Bullet [GBB]",
        blurb: "The three windows, the session levels, each window's first sweep and displacement gap, every trade's limit, stop and target with its result in net R, a stats panel by window or by hour, and alerts.",
        url:   "",
        file:  "/pine/silver-bullet.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "gap-give-and-go",
    href:    "/setups/gap-give-and-go.html",
    nav:     "Gap Give and Go",
    title:   "Gap Give and Go — Let It Give, Buy the Go",
    thesis:  "A stock gaps on a real catalyst, then gives back fast on light volume into a key level. Let the give finish, wait for the quiet range where sellers can't push it any lower, and buy the go when the tape turns, with the stop under the low of the day.",
    session: "09:30 – 10:30",
    side:    "long",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Gap Give and Go — The Trade Method",
        blurb: "Marks the gap, the give on light volume, the tight range from the bar after the low and the go a cent over the range high, with the stop under the low of day, half at the high of day and alerts.",
        url:   "",
        file:  "/pine/gap-give-and-go.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "qullamaggie",
    href:    "/setups/qullamaggie.html",
    nav:     "Qullamaggie Breakout",
    title:   "Qullamaggie Breakout — Buy the Leaders, Trail the 10-Day",
    thesis:  "Take the top 1 to 2% of movers, wait for a tight base on the 10 and 20-day averages, and buy the opening range high on breakout day with the stop at the low of the day. Sell a third after 3 to 5 days and trail the rest until a close under the 10-day.",
    session: "Swing – multi-day hold",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Qullamaggie Breakout",
        blurb: "The page's tested rules on a 5-minute chart: arms when yesterday shows a 30% prior move, a tight 10-day base and the 10-day above the 20-day average, marks the break of the opening-range or base high with the stop under the low of the day (skipped if wider than 1 ADR), sells a third on the day-3 close and trails the rest on a close under the 10-day, with a checklist table and alerts.",
        url:   "", file: "/pine/qullamaggie-breakout.pine", alerts: true }
    ]
  }

  ,{
    slug:    "qqe-mod",
    href:    "/setups/qqe-mod.html",
    nav:     "QQE Mod + EMA 50",
    title:   "QQE Mod + EMA 50 — Trade the Color Change With the Trend",
    thesis:  "Let the EMA 50 pick the side. Above it, buy when QQE Mod turns from red to blue on a strong candle that has closed; below it, sell the mirror image. Enter at the next open, stop beyond the last swing, and take 2R only if the next level leaves room.",
    session: "Any session · 5-minute",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 3,
    status:  "live",
    indicators: [
      {
        name:  "QQE MOD + EMA 50",
        blurb: "One script: the QQE Mod histogram (RSI 8, smoothing 5) in a pane and the EMA 50 on the chart, BUY and SELL labels when the color changes with the EMA on a strong closed candle, entry, swing stop and 2R target lines, a no-room mark when an earlier major swing sits before the target, chop and chase filters, and alerts.",
        url:   "",
        file:  "/pine/qqe-mod-ema50.pine",
        alerts: true
      },
      {
        name:  "QQE MOD",
        blurb: "The QQE Mod histogram on its own: two QQE calculations on a smoothed RSI, blue or red only when both agree, a white trend line, a zero line, and alerts when the primary RSI crosses 50. Set the primary RSI length to 8 for this setup.",
        url:   "",
        file:  "/pine/qqe-mod.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "technical-catalyst-breakout",
    href:    "/setups/technical-catalyst-breakout.html",
    nav:     "Technical Catalyst Breakout",
    title:   "Technical Catalyst Breakout — When the Level Is the News",
    thesis:  "No headline needed. When a stock or ETF finally clears a 9 out of 10 level it couldn't get through for weeks, the level is the catalyst. Take it on elevated RVOL and a volume spike, with the tape paying the offer; stop a penny under the breakout candle, add over the pauses, and scratch it if the velocity isn't there.",
    session: "Any session · 1-minute",
    group:   "day",
    side:    "both",
    stages:  8,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Technical Catalyst Breakout",
        blurb: "The multi-week level from completed daily bars with its tests and days held, time-of-day RVOL and breakout-bar volume checks, A or B size from a market symbol against its VWAP, a stop a penny past round numbers, adds over tight pauses with a trailing stop, exits (stop, back through the level, scratch, prior bars broken), and alerts.",
        url:   "",
        file:  "/pine/technical-catalyst-breakout.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "noise-band-trend",
    href:    "/setups/noise-band-trend.html",
    nav:     "Noise Band Trend",
    title:   "Noise Band Trend — The NQ Day Trading Strategy Algovibes Couldn't Break",
    thesis:  "Five things true on the same 5-minute close: above a rising 16-period average, over the 8-candle high, efficiency ratio over 0.40, outside the noise band for that time of day, and 9:40 to 15:00. Stop 2 ATR, trail 3.5 ATR, flat at 15:55. Six trades in ten lose; the trend days pay.",
    session: "NQ futures · 5-minute · 9:40 to 15:55 ET",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Noise Band Trend",
        blurb: "All five rules from the video on a 5-minute NQ1! chart: rising 16-period average, 8-candle breakout, efficiency ratio over 0.40, the 14-session noise band from the 9:30 open and the 9:40 to 15:00 window, with the 2 x ATR stop, the 3.5 x ATR trail (or the simpler stop-and-15:55 exit) and alerts.",
        url:   "",
        file:  "/pine/noise-band-trend.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "nine-sma-reversal",
    href:    "/setups/nine-sma-reversal.html",
    added:   "2026-12-10",
    nav:     "9 SMA Reversal",
    title:   "9 SMA Reversal — Manny Lee's 70% rule, tested on NQ",
    thesis:  "Price runs away from the 2-minute 9 SMA and comes back. The attention candle has to sit 70% past the average and within 5 points of it; take the first break back through. His journal said the 70% rule was the one that mattered.",
    session: "NQ · 2-minute · 9:00 – 12:58",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 3,
    status:  "live",
    indicators: [
      {
        name:  "9 SMA Reversal",
        blurb: "The 2-minute 9 SMA, every attention candle labelled with its 70% value and distance from the average, failures greyed out, first-trigger entries one tick past the candle, our stop and 2R target, and alerts. Matches our NQ test trade for trade.",
        url:   "",
        file:  "/pine/nine-sma-reversal.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "volman-block-first-break",
    href:    "/setups/volman-block-first-break.html",
    added:   "2026-12-11",
    nav:     "Volman Block & First Break",
    title:   "Volman Block Break & First Break — tested on NQ",
    thesis:  "Bob Volman trades the switch from tight price to a breakout: a block or a first pullback near the 21 EMA, the breakout candle, a stop just past the last candle. Coded on 14 months of NQ, both setups lost after costs.",
    session: "NQ · 1-minute · 9:30 – 15:50",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 2,
    status:  "live",
    indicators: [
      {
        name:  "Volman Block Break & First Break",
        blurb: "The 21 EMA, a box on each block that breaks, Block Break and First Break entries with the stop past the last candle and a 2R target, and alerts. Same rules as our NQ test.",
        url:   "",
        file:  "/pine/volman-block-first-break.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "supply-demand-zone-entry",
    href:    "/setups/supply-demand-zone-entry.html",
    added:   "2026-12-12",
    nav:     "Supply & Demand Zone Entry",
    title:   "When to take a supply and demand zone — tested on NQ",
    thesis:  "Her Trading Journal's patience rules at the zone: trend, a break of structure, the most recent zone only, a tap, then a candle that closes your way. Through the zone means no trade. On 14 months of NQ it broke even, no better than random.",
    session: "NAS100 / NQ · 5-minute · 8:00 – 11:55",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 3,
    status:  "live",
    indicators: [
      {
        name:  "Supply & Demand Zone Entry",
        blurb: "Boxes the most recent zone after each break of structure with the trend, greys out zones that get traded through, marks the first close your way after a tap with the stop past the zone and the last-swing target, and alerts. Same rules as our NQ test.",
        url:   "",
        file:  "/pine/supply-demand-zone-entry.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "change-of-character-strategy",
    href:    "/setups/change-of-character-strategy.html",
    added:   "2026-12-28",
    nav:     "Change of Character",
    title:   "Change of Character — 15-minute level, 1-minute turn, tested",
    thesis:  "Craig Percoco's entry on two charts: wait for a 15-minute gap or the previous day's high or low, then for a 1-minute close past the last swing and a trend line break. Bid the middle of the gap that move left, stop past the swept low, target at least four times the risk. In our 23,794-trade test it did no better than a random side.",
    session: "Nasdaq futures, Bitcoin · 1-minute entries · all session",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Change of Character + FVG",
        blurb: "Tracks the 15-minute gaps and the previous day's high and low, draws the 1-minute change of character, the trend line and the gap, and marks the limit order, stop, first target at 4 to 1 or better and the move to break-even. Alerts on orders, entries and exits. Same rules as our test.",
        url:   "",
        file:  "/pine/change-of-character-fvg.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "nine-ema-vwap-strategy",
    href:    "/setups/nine-ema-vwap-strategy.html",
    added:   "2026-12-25",
    nav:     "9 EMA + VWAP",
    title:   "9 EMA + VWAP — side, pullback, rejection candle, tested",
    thesis:  "Trading Data's three steps on a 5-minute chart: take only the side VWAP and the daily 9 EMA agree on, wait for the pullback to the 9 EMA, then enter when a candle wicks into the line and closes back out. Half off at twice the risk. In our 8,982-trade test it did no better than random entries.",
    session: "Stocks, gold, Bitcoin · 5-minute · all session",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "9 EMA + VWAP: Three Steps",
        blurb: "Draws VWAP and the 9 EMA, shows whether the daily and 5-minute charts agree, marks each rejection candle with the entry, stop, first target and size, and alerts on entries, half off and exits. Same rules as our test.",
        url:   "",
        file:  "/pine/nine-ema-vwap-strategy.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "vwap-volume-profile-strategy",
    href:    "/setups/vwap-volume-profile-strategy.html",
    added:   "2026-12-16",
    nav:     "FILTER Framework",
    title:   "FILTER Framework — six levels and a 1-minute close, tested on NQ",
    thesis:  "Kenna Miles' day trading framework for 1-minute MNQ: trade only at the value area high and low, the point of control, VWAP and the overnight high and low. Wait for a 1-minute close back over the level, put the stop past it, target the next level and skip anything under 2 to 1. In our NQ test it did no better than random entries.",
    session: "MNQ / NQ futures · 1-minute · around the New York open",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 3,
    status:  "live",
    indicators: [
      {
        name:  "FILTER Six Levels",
        blurb: "Draws the developing value area and point of control, VWAP and the overnight, Asia and London highs and lows, and marks reversals, breakouts and continuations that close past a level with at least 2 to 1, with the stop, the target and alerts. Same rules as our NQ test.",
        url:   "",
        file:  "/pine/filter-six-levels.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "hurst-exponent-strategy",
    href:    "/setups/hurst-exponent-strategy.html",
    added:   "2026-12-15",
    nav:     "Hurst + Autocorrelation",
    title:   "Hurst + Autocorrelation — a funded trader's MNQ entry, tested",
    thesis:  "A funded IQ Capital trader's 15-minute MNQ long: adapted Hurst over 50 says the market is trending, autocorrelation at -0.1 or lower says it just rotated against the trend, and a close over the previous 5-bar high is the trigger. Target 5 ATR, trailing stop 4 ATR. It beat random entries on the video's 17 months, not over seven and a half years.",
    session: "MNQ / NQ futures · 15-minute · all hours",
    group:   "swing",
    side:    "long",
    stages:  6,
    filters: 3,
    status:  "live",
    indicators: [
      {
        name:  "Hurst + Autocorrelation Breakout",
        blurb: "Our versions of the video's two hidden indicators (adapted Hurst over 50, autocorrelation at -0.1 or lower; the Hurst reads the video's exact 59.40 on its example bar), the close over the previous 5-bar high, the 5 x ATR(20) target and 4 x ATR(20) trailing stop, and alerts. Same rules as our NQ test.",
        url:   "",
        file:  "/pine/hurst-autocorrelation-breakout.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "wyckoff-spring-upthrust",
    href:    "/setups/wyckoff-spring-upthrust.html",
    added:   "2026-12-14",
    nav:     "Wyckoff Spring & Upthrust",
    title:   "Wyckoff spring and upthrust — tested on 5 years of stocks",
    thesis:  "Mind Math Money's Wyckoff course: read the range, then trade the false break at its edge. Buy the close back above support after a spring, short the close back under resistance after an upthrust, stop past the false break. On US stocks the spring beat random entries; the upthrust lost.",
    session: "Swing · any market and time frame, daily in our test",
    group:   "swing",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Wyckoff Spring & Upthrust",
        blurb: "Finds trading ranges after a trend, marks springs and upthrusts that close back inside, with the stop past the false break and the range-edge or 2R target, and alerts. Same rules as our stock test.",
        url:   "",
        file:  "/pine/wyckoff-spring-upthrust.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "ema-20-50-200",
    href:    "/setups/ema-20-50-200.html",
    added:   "2026-12-11 09:00",
    nav:     "20/50/200 EMA Good Deal",
    title:   "20/50/200 EMA Good Deal — tested on 5 years of stocks",
    thesis:  "Navin Prithyani's three EMAs: find something that rose fast, buy it at a discount under where the rise stopped and sell it back there, only while the 20, 50 and 200 EMAs point up. On US stocks it did worse than random entries.",
    session: "Swing · monthly to daily, any market",
    group:   "swing",
    side:    "long",
    stages:  6,
    filters: 3,
    status:  "live",
    indicators: [
      {
        name:  "Good Deal + 20/50/200 EMA",
        blurb: "The 20, 50 and 200 EMAs, each fast rise's anchor and base, the 30% buy limit while it waits, fills, the base stop and the anchor target, and alerts. Same rules as our test; takes the video's CAD/JPY and Emaar examples on monthly charts.",
        url:   "",
        file:  "/pine/good-deal-ema.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "volume-reclaim-nodes",
    href:    "/setups/volume-reclaim-nodes.html",
    nav:     "Volume Reclaim Nodes",
    title:   "Volume Reclaim Nodes — the crater breakout on EUR/USD, tested",
    thesis:  "Price keeps leaving a level and coming back, and the volume piles up on the returns. Zeiierman's Volume Reclaim Nodes draws that spot as a crater. Inside a flat rectangle, a close outside plus the Andean Oscillator's red line over orange is the breakout; target one rectangle height.",
    session: "EUR/USD · 1-hour · any session",
    group:   "swing",
    side:    "both",
    stages:  6,
    filters: 0,
    status:  "live",
    indicators: [
      {
        name:  "Volume Crater Breakout",
        blurb: "Zeiierman's crater rules at their defaults, the Andean Oscillator 50/9 computed inside, the 36-candle rectangle, the close outside and the Andean confirmation, with box, target and stop drawn, pullback marks on broken craters, and alerts. Takes both of the video's EUR/USD shorts.",
        url:   "",
        file:  "/pine/volume-crater-breakout.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "vwap-holy-grail",
    href:    "/setups/vwap-holy-grail.html",
    nav:     "VWAP Holy Grail",
    title:   "VWAP Holy Grail — the paper's always-in VWAP day trade, tested with the spread",
    thesis:  "One line and one rule. Close above the day's VWAP, be long; close below, be short; flip on every 1-minute close across it and be flat at 4:00. The paper made 671% on QQQ with no spread; about 32 fills a day is what eats it.",
    session: "QQQ · 1-minute · 9:30 to 16:00 ET",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "VWAP Holy Grail flip",
        blurb: "The video's rules on a 1-minute QQQ chart: session VWAP from 9:30, long above and short below at every close, flip on each cross, flat at 4:00, with shading, flip labels, a running day tally after the spread you choose, and alerts.",
        url:   "",
        file:  "/pine/vwap-holy-grail.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "trend-trio",
    href:    "/setups/trend-trio.html",
    nav:     "Trend Trio",
    title:   "Trend Trio — Three Free Trend Indicators, One NQ Contract",
    thesis:  "One contract, and the first signal owns it. Three free TradingView trend indicators give four setups on NQ futures: SuperTrend 5m and Ultimate MA 4m for longs, AlphaTrend on the 2-minute and the 1-hour both ways, each with its own filter and exit. The others wait until you're flat. Six trades in ten lose; the trend days pay.",
    session: "NQ futures · 1-minute, signals 2-minute to 1-hour",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Trend Trio",
        blurb: "All four setups from the video on a 1-minute NQ1! chart: SuperTrend 5m with the 15-minute filter, Ultimate MA 4m with the Sling Shot EMAs and the Chandelier Exit, AlphaTrend 2m with ADX 20, AlphaTrend 1h with the 200 EMA, their time windows, 2 x ATR stops and the 4 PM exit. One trade at a time, first signal wins. Entry and exit labels, a status table and alerts.",
        url:   "",
        file:  "/pine/trend-trio.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "three-statistical-models",
    href:    "/setups/three-statistical-models.html",
    nav:     "Three Statistical Models",
    title:   "Three Statistical Models — Balance Days, Value Edges and VWAP Bands",
    thesis:  "First decide if the market is in balance. Then three models: fade a tap of the value area high or low back to the POC once the second candle shows the other side in control, sell gold's run into a round-number zone after a big directional day, and fade a touch of the 2nd VWAP band back to the 1st. Stops just past the liquidity, at least 1.2R.",
    session: "Gold and Nasdaq · 1, 5 and 15-minute",
    group:   "day",
    side:    "both",
    stages:  7,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Balance Day Models",
        blurb: "Models 1 and 3 from the video: a two-day balance check, the developing session value area, the value-edge tap with the second-candle delta confirmation and a POC target that has to clear 1.2R, and the VWAP 2nd-band touch with the next red (or green) candle, stop past the wick and the 1st band as the target. Delta from lower-timeframe volume. Alerts.",
        url:   "",
        file:  "/pine/balance-day-models.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "anchored-vwap",
    href:    "/setups/anchored-vwap.html",
    nav:     "Anchored VWAP",
    title:   "Anchored VWAP — Frame the Catalyst, Buy the Reclaim",
    thesis:  "Anchor a VWAP on the earnings release or catalyst candle, with its source set to the low, and let it tell you whether buyers are in control. Buy the day-one or day-two dip that reclaims near the line, stop under it, and trail it: a daily close below means cut at least half.",
    session: "Swing · earnings and catalysts",
    group:   "swing",
    side:    "long",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "Anchored VWAP (Earnings and Catalysts)",
        blurb: "Click the release candle: draws the low-source anchored VWAP, grades the after-hours volume, marks the day-one or day-two dip and reclaim, and flags each daily close below the line (cut half) and back above it.",
        url: "", file: "/pine/anchored-vwap.pine", alerts: true }
    ]
  }

  ,{
    slug:    "the-strat",
    href:    "/setups/the-strat.html",
    nav:     "The Strat",
    title:   "The Strat — Read the Evidence, Not the Pattern",
    thesis:  "Price can only do three things: stay inside the last bar (a 1), take out one side (a 2) or both (a 3). Use the broadening formation as the map and time frame continuity to see who's more aggressive, then wait for the evidence: a simultaneous break, when a whole group takes last week's level at once. Enter in force, stop just past the bar, target the other side.",
    session: "Swing · weekly + intraday",
    group:   "swing",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "The Strat",
        blurb: "Marks last week's high and low, checks time frame continuity (quarter, month, week and day opens) and counts how many of eight related stocks break last week's level with the chart (default: the video's eight energies), then signals the weekly break once per side, with the stop past the other side of the week, the broadening formation target, a status table and alerts.",
        url:   "", file: "/pine/the-strat.pine", alerts: true }
    ]
  }

  ,{
    slug:    "hitchhiker-scalp",
    href:    "/setups/hitchhiker-scalp.html",
    nav:     "Hitchhiker Scalp",
    title:   "Hitchhiker Scalp — Wait for the First Pullback to the 9 EMA",
    thesis:  "Right direction, wrong entry is still a loss. Let a stock in play make its outsized move, then wait for the first pullback to the 9 EMA on the 2-minute chart, on lighter volume. Enter as it slows, out on a 2-minute close past the 21 EMA, take 70% into momentum and trail the last 30% on the prior bar.",
    session: "Any session · 2-minute",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Hitchhiker Scalp",
        blurb: "Finds the outsized move on volume, waits for the first pullback to the 9 EMA, grades its volume against the move (skips heavy), marks the entry as the pullback turns, the stop on a 2-minute close past the 21 EMA and the tightened stop, 70% trimmed in pieces on new highs, the runner trailed on the prior bar, and alerts.",
        url:   "",
        file:  "/pine/hitchhiker-scalp.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "liquidity-refill",
    href:    "/setups/liquidity-refill.html",
    nav:     "Liquidity Refill",
    title:   "Liquidity Refill — The Two-Candle Imbalance Setup",
    thesis:  "When buyers take liquidity faster than sellers can refill it, price has one way to go. After a relatively big candle out of compression, watch the next candle's first seconds: a quick wick that stays in the top 10–20% and gets absorbed. Buy the break of the first candle's high, stop past the wick, out after three or four candles.",
    session: "Any time frame · 1-minute to daily",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "Liquidity Refill",
        blurb: "Finds C1 out of compression, times C2's early wick from intrabar data, and marks the C1 break entry, the stop past the wick and the 3-4 candle exit.",
        url: "", file: "/pine/liquidity-refill.pine", alerts: true }
    ]
  }

  ,{
    slug:    "look-above-and-fail",
    href:    "/setups/look-above-and-fail.html",
    nav:     "Look Above and Fail",
    title:   "Look Above and Fail — The Value Area Failed-Auction Scalp",
    thesis:  "Markets range more than they trend, and in a range the money is made at the edges. After the first 30 minutes, mark the developing value area high and low and wait. When aggressive buyers push over the high (sellers under the low) and price comes right back inside, they're trapped: trade the reclaim, stop past the big trades, partial at POC, target the other side of value.",
    session: "After 10:00 · 2-minute, NQ and ES",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "Look Above and Fail",
        blurb: "Builds the developing regular-hours profile, draws the value area high, low and POC, and marks the fast reclaim after a poke past an edge, with the stop, the POC partial and the other-side target.",
        url: "", file: "/pine/look-above-and-fail.pine", alerts: true }
    ]
  }

  ,{
    slug:    "micro-range",
    href:    "/setups/micro-range.html",
    nav:     "Micro Range",
    title:   "Micro Range — Trade the Range After the Range",
    thesis:  "Price isn't value. Map the regime first: one time framing up or down on the weekly and daily means momentum is allowed; anything else is balance, where you fade failed auctions at the value edges. Never buy the first breakout. Wait for the micro range, the range after the range, then buy the absorbed flush back into it (plan A) or aggressive buying out of it (plan B), with the risk split between them.",
    session: "Cash open · weekly/daily map, 1-minute ES and NQ",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "Micro Range",
        blurb: "Draws yesterday's value area, boxes each micro range and uses the footprint to mark plan A (an aggressive flush that is reclaimed) and plan B (an aggressive break out of the range), with the stop and target.",
        url: "", file: "/pine/micro-range.pine", alerts: true }
    ]
  }

  ,{
    slug:    "fib-ote",
    href:    "/setups/fib-ote.html",
    nav:     "Fibonacci OTE",
    title:   "Fibonacci OTE — Buy the Pullback in the Optimal Trade Entry",
    thesis:  "Price moves in waves, so don't buy the impulse. In a clean trend, draw the Fibonacci retracement on the latest impulse and let the pullback come to you: a limit at 0.702, the middle of ICT's Optimal Trade Entry (0.618 to 0.786), in discount for a buy and premium for a sell. Stop past the swing, half off at the old high, the rest at the next higher time frame level, and only with room to get there.",
    session: "Any session · 1-hour, 5-minute entries",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "Fibonacci OTE",
        blurb: "Finds the break of structure, draws the fib on the latest impulse with the OTE and premium and discount, works the limit at 0.702 with the stop past the swing, and follows the trade to TP1 (half, stop to entry) and the next higher time frame level. Marks no fills and skips setups with no room.",
        url: "", file: "/pine/fib-ote.pine", alerts: true }
    ]
  }

  ,{
    slug:    "ready-aim-fire",
    href:    "/setups/ready-aim-fire.html",
    nav:     "Ready, Aim, Fire",
    title:   "Ready, Aim, Fire — Trend, Level, then an Order Flow Trigger",
    thesis:  "Three pieces, and every trade needs all three. Ready: read the higher time frame, trend or balance. Aim: wait for price to reach a level from yesterday's profile, the overnight range, VWAP or a composite high volume node. Fire: only when order flow on the 5-minute shows one side putting in the effort without getting paid, then a rejection. Stop past the fight, target the next level, 1:1 or better.",
    session: "NY open · daily/15-minute map, 5-minute NQ and ES",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Ready, Aim, Fire [TTM]",
        blurb: "The video's rules, the same as our NQ test: yesterday's profile POC and value area, prior day and overnight highs and lows and VWAP, the daily trend, and a short (long) when a 5-minute candle pokes through a level on a big wrong-way minute and closes back. Stop past the candle, at least 50 ticks, target the next level at 1:1 or better.",
        url:   "",
        file:  "/pine/ready-aim-fire.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "ict-made-simple",
    href:    "/setups/ict-made-simple.html",
    nav:     "ICT Made Simple",
    title:   "ICT Made Simple — the Whole Framework on Two Time Frames",
    thesis:  "Strip ICT down to what moves the needle. Map it on the high time frame: an obvious trend, a close through the swing, the range from the significant low to high and its 0.5, an order block, breaker or fair value gap in the discount, and the draw on liquidity. When price reaches that POI, zoom in and enter on the low time frame breaker. Stop under the turn, target external range liquidity.",
    session: "Any market · two time frames, weekly/daily to 1-hour/5-minute",
    group:   "swing",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "ICT Made Simple",
        blurb: "Maps the high time frame on closed candles: trend, MSB and MSS on a body close, the range with its 0.5 and OTE zone, and boxed fair value gaps, order blocks and breakers (a failed order block flips into a breaker). At a discount (premium) POI it waits on your chart for the low taken and the close through the high, enters on the breaker retest or the MSS close, stops past the turn and targets external liquidity. Pre-trade checklist, share size from your dollar risk, JSON alerts.",
        url: "", file: "/pine/ict-made-simple.pine", alerts: true }
    ]
  }

  ,{
    slug:    "heatmap-scalp",
    href:    "/setups/heatmap-scalp.html",
    nav:     "Heatmap Scalp",
    title:   "Heatmap Scalp — Trend, VWAP and the Liquidity on the Book",
    thesis:  "The chart gives the side, the heatmap gives the moment. Higher lows above VWAP means longs only (the mirror for shorts). On a pullback, when the sellers' big orders stop pushing price lower and the bid holds, get long on the bid. Fixed dollar stop, cut it early if big orders stack against you, add on the next pullback, and get out a few ticks before the big wall of liquidity.",
    session: "London and NY · 1-minute NQ and ES with a liquidity heatmap",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      { name: "Heatmap Scalp",
        blurb: "The video's rules with TradingView's footprint: higher lows above VWAP, a pullback where heavy selling stops moving price and the next minute is net buying, a 20-point stop, 2:1, cut early, add on a pullback.",
        url: "", file: "/pine/heatmap-scalp.pine", alerts: true }
    ]
  }

  ,{
    slug:    "gamma-wall-footprint",
    href:    "/setups/gamma-wall-footprint.html",
    nav:     "Gamma Wall Footprint",
    title:   "Gamma Wall Footprint — Three GEX Setups the Footprint Confirms",
    thesis:  "The wall tells you where, not when. Mark the put wall, call wall and zero gamma before the open. A slow drift into a wall: look for the reaction right at it. A fast push: let it overshoot and take the reclaim. Only take it when the footprint knocks (absorption, stacked imbalances, a delta flip or trapped traders). Stop where the idea is wrong, target the next level, half off at the first reaction. If price loses zero gamma and holds, go with it instead.",
    session: "NY morning · 5-minute NQ with a footprint and the GEX map",
    group:   "day",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "Gamma Wall Footprint — The Trade Method",
        blurb: "Type in the day's put wall, call wall and zero gamma. It sorts each touch into a slow or fast approach, reads TradingView's footprint for absorption, stacked imbalances, a delta flip or trapped traders, and marks the entry, the stop past the failed reaction, half off and the next-level target. Also the zero gamma break short. Needs footprint data (Premium).",
        url:   "",
        file:  "/pine/gamma-wall-footprint.pine",
        alerts: true
      }
    ]
  }

  ,{
    slug:    "ten-am-orb",
    href:    "/setups/ten-am-orb.html",
    nav:     "The 10 AM ORB",
    title:   "The 10 AM ORB — an opening range breakout that waits for 10:00",
    thesis:  "The first break of the opening range is where most traders get faked out. Set the bias before the bell, take nothing from 9:30 to 9:45, mark the 15-minute range and its 50% line, and let 10:00 show the real direction. The break with your bias is confirmation; the retest that holds is the entry. Stop past the reaction, target the next key level at 1:2 or better, break-even once it works, and expect a shakeout into 11:00.",
    session: "NY open · 9:45–11:00 ET · 5-minute ES",
    group:   "open",
    side:    "both",
    stages:  6,
    filters: 4,
    status:  "live",
    indicators: [
      {
        name:  "10 AM ORB",
        blurb: "The 9:30-9:45 range high, low and 50% line, a reaction candle off one of them in the bias direction from 9:50, the entry 1 tick past it filled only 10:00-10:30, the stop past the candle, break-even at +1R, the 2R target and the 12:00 exit, one trade a day, with alerts and a skip-today switch for news days.",
        url:   "", file: "/pine/ten-am-orb.pine", alerts: true }
    ]
  }

  /* -------------------------------------------------------------------
     Copy this block for the next setup. Keep the trailing comma on the
     entry above when you do. Leave `indicators` as an empty array if a
     setup has none — the block disappears from that page on its own.

  ,{
    slug:    "orb-fail",
    href:    "/setups/orb-fail.html",
    nav:     "ORB Fail",
    title:   "Opening Range Break Failure",
    thesis:  "One line. What the setup claims and what kills it.",
    session: "09:30 – 10:30",
    side:    "short",          // "long" | "short" | "both"
    stages:  6,
    filters: 4,
    status:  "draft",          // "live" | "draft" — drafts are hidden
    added:   "2026-12-31",     // date it went live; the newest date drives the homepage "New:" bar
    indicators: []
  }
  ------------------------------------------------------------------- */
];

/* ---------------------------------------------------------------------
   Nothing below here needs editing when you add a setup.
   --------------------------------------------------------------------- */

(function () {
  "use strict";

  var live = SETUPS.filter(function (s) { return s.status !== "draft"; });

  function samePage(href) {
    var here = location.pathname.replace(/\/index\.html$/, "/");
    return here === href || here === href.replace(/\.html$/, "");
  }

  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function indicatorsFor(setup) {
    return (setup && setup.indicators) || [];
  }

  function currentSetup() {
    for (var i = 0; i < SETUPS.length; i++) {
      if (samePage(SETUPS[i].href)) return SETUPS[i];
    }
    return null;
  }

  function renderNav() {
    var mount = document.querySelector("[data-sitenav]");
    if (!mount) return;

    var home = samePage("/")
      ? '<span class="sitenav-home is-here">Setups</span>'
      : '<a class="sitenav-home" href="/">Setups</a>';

    var links = live.map(function (s) {
      var here = samePage(s.href);
      return '<li><a class="sitenav-link' + (here ? " is-here" : "") + '"' +
             (here ? ' aria-current="page"' : "") +
             ' href="' + esc(s.href) + '">' + esc(s.nav) + "</a></li>";
    }).join("");

    mount.innerHTML = home + '<ul class="sitenav-list">' + links + "</ul>";
  }

  function renderDirectory() {
    var mount = document.querySelector("[data-directory]");
    if (!mount) return;

    if (!live.length) {
      mount.innerHTML =
        '<p class="dir-empty">No setups published yet. ' +
        'Add the first one to the SETUPS array in js/nav.js.</p>';
      return;
    }

    mount.innerHTML = live.map(function (s) {
      var n = indicatorsFor(s).length;
      var indMeta = n
        ? '<span><b>' + n + "</b> indicator" + (n === 1 ? "" : "s") + "</span>"
        : "";

      return '' +
        '<a class="dir-card dir-card--' + esc(s.side) + '" href="' + esc(s.href) + '">' +
          '<div class="dir-card-top">' +
            '<span class="dir-side dir-side--' + esc(s.side) + '">' + esc(s.side) + "</span>" +
            '<span class="dir-session">' + esc(s.session) + "</span>" +
          "</div>" +
          '<h3 class="dir-title">' + esc(s.title) + "</h3>" +
          '<p class="dir-thesis">' + esc(s.thesis) + "</p>" +
          '<div class="dir-meta">' +
            '<span><b>' + esc(s.stages) + "</b> stages</span>" +
            '<span><b>' + esc(s.filters) + "</b> filters</span>" +
            indMeta +
          "</div>" +
        "</a>";
    }).join("");
  }

  function renderIndicators() {
    var mount = document.querySelector("[data-indicators]");
    if (!mount) return;

    var setup = currentSetup();
    var list  = indicatorsFor(setup);

    /* No indicators for this setup: clear the section so the page never
       shows an empty heading. */
    if (!list.length) {
      mount.innerHTML = "";
      mount.hidden = true;
      return;
    }

    mount.hidden = false;

    var cards = list.map(function (ind) {
      var links = [];

      if (ind.url) {
        links.push('<a class="ind-link" href="' + esc(ind.url) +
                   '" target="_blank" rel="noopener">Open on TradingView</a>');
      }
      if (ind.file) {
        links.push('<a class="ind-link ind-link--quiet" href="' + esc(ind.file) +
                   '" download>Download source</a>');
      }
      if (!links.length) {
        links.push('<span class="ind-link ind-link--pending">Link pending</span>');
      }

      return '' +
        '<li class="ind-card">' +
          '<div class="ind-card-top">' +
            '<h3 class="ind-name">' + esc(ind.name) + "</h3>" +
            (ind.alerts ? '<span class="ind-alerts">alerts</span>' : "") +
          "</div>" +
          '<p class="ind-blurb">' + esc(ind.blurb) + "</p>" +
          '<div class="ind-links">' + links.join("") + "</div>" +
        "</li>";
    }).join("");

    mount.innerHTML =
      '<h2 class="ind-heading">Indicators for this setup</h2>' +
      '<p class="ind-note">Add these to a TradingView chart to mark the ' +
      'levels this page describes. They draw and alert on the setup \u2014 ' +
      'they do not place trades.</p>' +
      '<ul class="ind-list">' + cards + "</ul>";
  }

  function renderCounts() {
    var sessions = live.reduce(function (set, s) {
      set[s.session] = 1;
      return set;
    }, {});
    var stages = live.reduce(function (n, s) { return n + (s.stages || 0); }, 0);
    var inds   = live.reduce(function (n, s) { return n + indicatorsFor(s).length; }, 0);

    var values = {
      setups:     live.length,
      sessions:   Object.keys(sessions).length,
      stages:     stages,
      indicators: inds
    };

    Object.keys(values).forEach(function (key) {
      var el = document.querySelector('[data-count="' + key + '"]');
      if (el) el.textContent = values[key];
    });
  }

  function boot() {
    renderNav();
    renderDirectory();
    renderIndicators();
    renderCounts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
