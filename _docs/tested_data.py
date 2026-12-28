# -*- coding: utf-8 -*-
"""
tested_data.py: our own backtest results, one entry per site page.

Read by _docs/build_tested.py, which writes the "We tested it" section on
each page, the hero chip, the TESTED map in js/site.js and the
/tested-results.html overview. Edit here, then run:

    python3 _docs/build_tested.py

Verdicts (colour on the page):
    edge   green   beat the random-entry benchmark
    mixed  orange  some result, but with a real catch
    none   red     no edge after costs, or no better than random
    thin   grey    too few trades, or too little data, to judge
    info   blue    an accuracy check, not a trade

Text is plain HTML (use &minus;, &rarr; etc.). Keep it honest: losing results
stay in. Numbers come from the evaluation notes of 2026-11-16 to 2026-11-21.
"""

# ---- how the tests were run (shared "How we tested" lines) ----------------
LOCAL = ("5 years of price history, Nov 2021 to Nov 2026, on SPY, QQQ and 10 large-cap stocks (AAPL, AMD, COIN, GOOG, "
         "HOOD, META, MSFT, MU, NVDA, TSLA). Rules coded from this page at its default settings. Fills at the bar close, the "
         "stop wins when stop and target are hit in the same bar, 0.5 bp a side for the spread, results in R capped at +10R. "
         "Trades before June 2024 are the training half, after it the holdout.")
TV_STOCKS = ("TradingView backtest of the 10 large-cap stocks (AAPL, AMD, COIN, GOOG, HOOD, META, MSFT, MU, NVDA, TSLA) "
             "together on 5-minute bars, Aug to Nov 2026 (the last 5,000 bars, so about 3.5 months). Rules coded from this "
             "page, 0.5 bp a side for the spread.")
TV_GRID = ("TradingView Deep Backtesting with the bar magnifier on, 2020 to 2026, 1 bp a side or a 1-cent spread, plus a "
           "multi-ticker run on 10 large-cap stocks (AAPL, AMD, COIN, GOOG, HOOD, META, MSFT, MU, NVDA, TSLA).")
FAMOUS = ("Every US stock that traded from Nov 2021 to Nov 2026, delisted ones included, so there's no survivorship bias. "
          "Company figures from SEC filings, used only from the day they were filed. 0.5 bp a side on SPY, QQQ and ETFs, 5 bp "
          "a side on single stocks. Stock returns are price only; ETF returns include dividends. Five years is short for a "
          "monthly strategy, and 2022 to 2026 was a strong large-cap market that is hard for any timing rule to beat.")

PAGES = [

# =============================== SETUPS ===============================
{
 "path": "setups/qullamaggie.html", "name": "Qullamaggie Breakout", "group": "Setups",
 "verdict": "edge", "chip": "Beat random entries",
 "headline": "One of five setups that beat random entries",
 "lead": "Of every setup on this site we could code, this is one of five (with Day Three Breakout, Gap Give and Go, Noise Band Trend and Trend Trio) that clearly did better than random entries with the "
         "same exits. It still loses on most trades: the profit comes from a few big trend trades. On the whole-market scan it beat random but lost.",
 "stats": [["158", "trades, daily + 5-minute ORH"], ["35%", "win rate"], ["+0.62R", "average per trade", "pos"],
           ["&minus;0.21R", "random entries, same exits", "neg"]],
 "table": {"head": ["Entry", "Trail", "Trades", "Avg R"],
           "rows": [["1-minute opening range", "10-day", "176", "+0.62R"],
                    ["5-minute opening range", "10-day", "158", "+0.62R"],
                    ["15-minute opening range", "20-day", "110", "+0.84R"],
                    ["30-minute opening range", "20-day", "97", "+1.00R"],
                    ["Daily close", "20-day", "82", "+0.87R"],
                    ["Whole market, daily close", "10-day", "536", "&minus;0.14R"]]},
 "notes": ["Positive in both halves: +0.47R before June 2024, +0.75R after, and on 11 of the 11 tickers that traded.",
           "Each filter adds to it. A plain opening-range break on any day made +0.03R; add the uptrend, the tight base and the "
           "30% prior move and it climbs to +0.62R.",
           "The catch: it lost in 2022 (&minus;0.73R) and so far in 2026 (&minus;0.39R). The median trade is a 1R loss, and the "
           "top 5 trades made 46 of the 99R.",
           "The real setup scans the whole market for the top 1 to 2% of movers, and the 12 hand-picked tickers flattered it. "
           "Run on that scan across every US stock (top 2% by 1, 3 or 6-month gain, daily close entry, low-of-day stop, a third "
           "off on day 3 with the stop to breakeven, trail the 10-day), it made 536 trades at &minus;0.14R a trade: still well ahead "
           "of random stocks bought the same days with the same exits (&minus;0.41R), but a loss. The 20-day trail did worse "
           "(&minus;0.22R), and the Nasdaq 10/20-day filter didn't help.",
           "The full breakdown by year, filter, entry and stock is in the blog post <a href=\"/blog/does-the-qullamaggie-breakout-work.html\">Does the Qullamaggie breakout work?</a>"],
 "how": LOCAL,
},
{
 "path": "setups/energy-in-the-tank.html", "name": "Energy in the Tank", "group": "Setups",
 "verdict": "none", "chip": "Worse than random entries",
 "headline": "Loses, and random entries did better",
 "lead": "Run on every US stock for five years with this page's indicator, the squeeze breakout lost money. Random entries on "
         "the same stocks with the same exits did better, so the signal adds nothing. The earlier profit came from 13 stocks "
         "picked with hindsight.",
 "stats": [["21,401", "trades, every US stock, daily"], ["15%", "win rate"], ["&minus;2.2%", "a trade after costs", "neg"],
           ["+1.5%", "random entries, same exits", "pos"]],
 "table": {"head": ["Version", "Trades", "Win %", "Avg a trade"],
           "rows": [["Every signal, both sides", "21,401", "15%", "&minus;2.2%"],
                    ["Random entries, same stocks and exits", "107,005", "17%", "+1.5%"],
                    ["Longs only", "9,872", "14%", "&minus;0.1%"],
                    ["Random longs", "49,360", "16%", "+4.6%"],
                    ["Liquid longs ($5+, $10M a day)", "3,750", "14%", "+1.3%"],
                    ["Liquid longs, each trade capped at +50%", "3,750", "14%", "&minus;1.4%"],
                    ["Shorts only", "11,529", "16%", "&minus;3.9%"],
                    ["Earlier test: 13 hindsight large caps, capped", "126", "22%", "+2.3%"]]},
 "notes": ["About 83% of trades end on the stop, a daily close back through the level, with a median hold of 10 trading days.",
           "The 6&times; trim cue is rare: only about 7% of longs ever reach it before the stop.",
           "Among liquid longs, the top 5% of trades made more than the whole total; without them it loses. Capped at +50% a "
           "trade, every year was negative except 2023, which broke even.",
           "The earlier +2.3% came from 13 of today's winners picked with hindsight. On every stock the same rules lose."],
 "how": "Every US common stock, delisted ones included, on daily bars from Nov 2021 to Nov 27, 2026 (signals from April 2022 "
        "after the weekly warm-up). Rules coded line for line from this page's indicator at its default settings: a weekly "
        "squeeze arms it, a daily close beyond the top or bottom of the 20-week closing range on 2&sigma; volume enters, a close "
        "back through the level or the measure above 6 exits. 5 bp a side. Random entries: five random days on the same stock "
        "and side for every trade, with the level the same distance away and the same exits. Results are in % because the "
        "stop is a close, which can land well past the level.",
},
{
 "path": "setups/cup-and-handle.html", "name": "Cup and Handle", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "Slightly positive, but random stocks did as well",
 "lead": "Run on every liquid US stock over five years, it made a small profit. Random stocks in an uptrend, bought on the same "
         "days with the same stop and targets, made about the same.",
 "stats": [["226", "trades, whole US market, daily"], ["39%", "win rate"], ["+0.16R", "average per trade", "pos"],
           ["+0.11R", "random uptrend stocks (+0.07 to +0.20)"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Site rules", "226", "+0.16R"],
                    ["Before June 2024 / after", "", "+0.38R / &minus;0.01R"],
                    ["Without the base-volume filter", "547", "&minus;0.02R"],
                    ["Without all four filters", "1,358", "&minus;0.02R"],
                    ["Second target at the full measured move", "226", "+0.19R"],
                    ["The video's trailing stop instead of breakeven", "229", "+0.09R"]]},
 "notes": ["All of the profit came before mid-2024. Since then it's flat.",
           "The volume taper into the base is the filter that matters. Without it the setup loses.",
           "On intraday charts the exact rules found almost no trades, and a scaled-down version didn't beat random entries.",
           "The video's 1.5&times; ATR trailing stop did worse than a fixed stop with breakeven: most trades were trailed out "
           "within a few days, and only 20 of 229 reached target 2."],
 "how": ("Every US common stock over $10 trading at least $20M a day, delisted ones included, Nov 2021 to Nov 2026. Rules "
         "coded line for line from this page's indicator, 5 bp a side."),
},
{
 "path": "setups/day-three-breakout.html", "name": "Day Three Breakout", "group": "Setups",
 "verdict": "edge", "chip": "Beat random entries",
 "headline": "Positive, and better than random entries on the same days",
 "lead": "Run on every US stock that had a day one and a quiet inside day two over five years, the indicator's rules made money "
         "in both halves of the test and in every full year. Random entries in the first 30 minutes of the same days made far less.",
 "stats": [["445", "trades, whole US market, 5-minute"], ["40%", "win rate"], ["+0.50R", "average per trade", "pos"],
           ["+0.10R", "random entries, same days (extremes trimmed)"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Indicator rules (stop under the breakout bar)", "445", "+0.50R"],
                    ["Before June 2024 / after", "193 / 252", "+0.43R / +0.56R"],
                    ["Low-of-day stop instead", "445", "+0.44R"],
                    ["Stocks over $10", "240", "+0.56R"],
                    ["Random entry in the first 30 minutes, same days (1% extremes trimmed; untrimmed &minus;0.63R)", "4,450", "+0.10R"],
                    ["Thin names (day one under $10M traded)", "324", "Gapped through stops"]]},
 "notes": ["Positive every full year from 2022 to 2026 (+0.38R to +0.76R). Per trade it made about 1.1% of the entry price on average.",
           "Most trades lose: the median is a 0.44R loss and 157 of 445 were stopped out. The profit comes from the runners; "
           "the 10 best trades made 100R of the 225R total.",
           "287 of the 733 day threes broke the day-two high after 10:00 and were skipped, as the rules say.",
           "Thinly traded names don't work with a stop a few cents under a 5-minute bar: their bars gap straight through it. "
           "The test only counts stocks that traded $10M or more on day one."],
 "how": ("Every US common stock over $1 with a day one up 20% on 3&times; volume and an inside day two, delisted ones included, "
         "Nov 2021 to Nov 2026, 5-minute bars on day three. Rules coded line for line from this page's indicator, 5 bp a side. "
         "The catalyst check can't be coded, so this tests the price and volume pattern only."),
},
{
 "path": "setups/gap-give-and-go.html", "name": "Gap Give and Go", "group": "Setups",
 "verdict": "edge", "chip": "Beat random entries",
 "headline": "A small edge, well ahead of random entries on the same days",
 "lead": "Run with the video's rules on every US stock that gapped up and gave back over five years, it made a little money in both "
         "halves of the test. Random entries on the same mornings, with the same stop size, lost. It takes the video's DKNG trade for +3.3R.",
 "stats": [["2,595", "trades, whole US market, 1-minute"], ["36%", "win rate"], ["+0.06R", "average per trade", "pos"],
           ["&minus;0.18R", "random entries, same days, same stop size"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["The video's rules", "2,595", "+0.06R"],
                    ["Before 2025 / 2025 to 2026", "", "+0.08R / +0.04R"],
                    ["Go bar with volume (full trades)", "1,194", "+0.21R"],
                    ["Go bar without volume (scratched at the bar's close)", "1,401", "&minus;0.06R"],
                    ["Gap 4 to 10% / 10 to 30%", "", "+0.10R / 0.00R"],
                    ["Random entry 9:35 to 10:30, same days, same stop size in %", "2,537", "&minus;0.18R"],
                    ["The video's trade: DKNG, May 5, 2023 (buy 23.38, stop 23.02)", "1", "+3.34R"]]},
 "notes": ["The edge is small: the median trade lost 0.12R and the profit factor is 1.16. The 10 best trades made 100R of the 162R total "
           "(single trades capped at 10R), so it depends on the days that run.",
           "More than half the setups were scratched because the go bar came on light volume, which is the video's &ldquo;no volume, no entry&rdquo; rule. The ones with volume did much better.",
           "Smaller gaps worked better than big ones. The catalyst grade and the key level can't be coded, so this tests the price and volume pattern only."],
 "how": ("10,255 gap-up days from 3,173 US stocks, Dec 2021 to Nov 2026, delisted ones included: gap 4 to 30%, open at least $5, $5M traded a day, "
         "day volume at least twice normal, and a dip of 2% or more under the open. 1-minute bars with the premarket. Rules coded line for line from "
         "this page's indicator (the give, range and go thresholds are ours, set so it takes the video's DKNG trade), 5 bp a side."),
},
{
 "path": "setups/technical-catalyst-breakout.html", "name": "Technical Catalyst Breakout", "group": "Setups",
 "verdict": "mixed", "chip": "Beat random, broke even",
 "headline": "Better than random entries, but about break-even after costs",
 "lead": "Run with the video's rules on every US stock and ETF that broke a multi-week daily ceiling over five years, it lost "
         "0.02R a trade after costs (+0.21R before). Random entries on the same days with the same stop size lost 0.21R. It takes the "
         "video's ETHA trade: in at 19.14, stop 19.08, out at 19.85 on the 2-minute rule.",
 "stats": [["1,695", "trades, stocks and ETFs, 1-minute"], ["33%", "win rate"], ["&minus;0.02R", "average per trade, after costs"],
           ["&minus;0.21R", "random entries, same days, same stop size"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["The video's rules", "1,695", "&minus;0.02R"],
                    ["Same, before costs", "1,695", "+0.21R"],
                    ["Before June 2024 / after", "708 / 987", "+0.07R / &minus;0.08R"],
                    ["Breakouts before 10:00 / later", "1,153 / 542", "+0.04R / &minus;0.14R"],
                    ["No RVOL check (an eighth of the days)", "1,529", "&minus;0.27R, random &minus;0.26R"],
                    ["No volume-spike check (a quarter of the days)", "407", "&minus;0.10R, random &minus;0.17R"],
                    ["Random entry 9:31 to 15:30, same days, same stop size in %", "1,695", "&minus;0.21R"],
                    ["Short side, our mirror (the video only trades the long): a break under a multi-week floor", "1,364", "&minus;0.04R, random &minus;0.14R"],
                    ["The video's trade: ETHA, Sep 11, 2026 (buy 19.14, stop 19.08, one add at 19.64)", "1", "+10R (capped)"]]},
 "notes": ["The RVOL check is what separates it from random. Without it, the same breakouts did no better than random entries. "
           "10,578 of the breaks (about six in seven) came without RVOL of 2&times; and were skipped.",
           "Most trades lose small: the median is a 0.32R loss, 589 were closed when price fell back under the level, and 251 were stopped out. "
           "The 10 best trades made 100R, so the result depends on the few that run like ETHA.",
           "The volume spike didn't help. Trades that got one within 3 bars averaged &minus;0.29R. The 493 that didn't were scratched at the "
           "third bar's close and averaged +0.65R.",
           "Two rules are ours. When the breakout candle gives a 1 or 2 cent stop, the stop goes under the base before the break (446 trades). "
           "The 2-minute low exit starts once that low is above the entry. The 9 out of 10 grade, the tape and the market check can't be coded.",
           "Shorts are our mirror of the rules, not the video's. On 1,364 breaks under a multi-week floor they lost 0.04R a trade after costs (+0.15R before) against &minus;0.14R for random shorts on the same days: better than random, like the long side, but by about half as much."],
 "how": ("15,640 days from 2,745 US stocks and ETFs, Jan 2022 to Nov 2026, delisted ones included: price $5 or more, $20M traded a day, and a "
         "25-day daily ceiling tested 3 or more times within 0.3% over at least 10 days, broken intraday from an open at or under it. 1-minute bars, "
         "RVOL against the same minute of the 10 days before. Rules coded line for line from this page's indicator (the thresholds are ours, "
         "set so it takes the video's ETHA trade), 2 bp a side, results capped at +10R."),
},
{
 "path": "setups/vwap-holy-grail.html", "name": "VWAP Holy Grail", "group": "Setups",
 "verdict": "none", "chip": "No edge after costs", "dollars": True,
 "headline": "A real edge in the paper's years, gone after the spread and after publication",
 "lead": "Run with the video's rules on QQQ 1-minute bars, it made +107.5% from Nov 2021 to Sep 2023 before any spread, more than 99 of 100 runs that flip at random minutes, while QQQ fell 11.6%. A 1-cent spread cut that to +65.8%. "
         "After the paper came out (Oct 2023 to Nov 2026) it made +25.4% before the spread against +84.6% for buy and hold, and &minus;1.7% with a 1-cent spread. "
         "On NQ futures with a tick of slippage it made $214,166 from 2020 to Sep 2023 and lost $79,612 since.",
 "stats": [["12,659", "positions on QQQ since the paper, Oct 2023 to Nov 2026"], ["16", "flips a day"], ["&minus;1.7%", "since the paper, with a 1-cent spread", "neg"],
           ["+84.6%", "buy and hold QQQ, same stretch"]],
 "table": {"head": ["Version", "Positions", "Result"],
           "rows": [["QQQ, Nov 2021 to Sep 2023, no spread (random flips: median &minus;3.9%, rules beat 99 of 100)", "7,178", "+107.5%"],
                    ["Same years, 1-cent / 2-cent spread", "7,178", "+65.8% / +32.5%"],
                    ["QQQ, Oct 2023 to Nov 2026, no spread (random flips: median &minus;4.7%, rules beat 84 of 100)", "12,659", "+25.4%"],
                    ["Same years, 1-cent / 2-cent spread", "12,659", "&minus;1.7% / &minus;23.0%"],
                    ["Buy and hold QQQ: Nov 2021 to Sep 2023 / Oct 2023 to Nov 2026", "", "&minus;11.6% / +84.6%"],
                    ["Filled one minute late, Nov 2021 to Sep 2023: no spread / 1 cent", "7,178", "+28.5% / +2.7%"],
                    ["NQ futures, 1 contract, 1 tick + $2 a side: 2020 to Sep 2023", "15,171", "+$214,166"],
                    ["NQ futures after the paper, Oct 2023 to Nov 2026 (random flips: median &minus;$194,342)", "12,858", "&minus;$79,612"],
                    ["NQ futures, 2018 and 2019", "8,201", "&minus;$42,684"]]},
 "notes": ["It lands close to the video: Algovibes had +15% before costs after the paper and a t-stat of 0.7; ours is +25.4% and 0.95 (+15.9% with a (high + low + close) / 3 VWAP). On NQ he had +$206,664 and &minus;$94,990; ours +$214,166 and &minus;$79,612.",
           "Before the paper the daily edge was real: a t-stat of 2.7, the wildest fifth of days +149 basis points a day before costs and the calmest &minus;64. After the paper: +93 and &minus;50, with far fewer wild days.",
           "Random flips: the same number of flips each day at random minutes and a random first side, 100 runs. The rules beat 99 of 100 in the paper's years but only 84 of 100 after, not enough to call it an edge.",
           "Our QQQ bars start Nov 22, 2021, so 2018 to 2021 is only in the NQ test. The spread is a fixed 1 or 2 cents, not the real quoted spread the video used, which cost more. TQQQ is untested."],
 "how": ("Massive QQQ 1-minute bars (consolidated, all US trades), Nov 22, 2021 to Nov 16, 2026, 1,241 full days. Session VWAP from 9:30 built from each bar's own VWAP and volume; long when a 1-minute close is above it, "
         "short when below, flip at that close, flat at the 15:59 close; 100% of equity, $0.0005 a share commission plus half the spread on every fill. NQ: Databento front-month 1-minute bars, 2018 to Nov 24, 2026, "
         "VWAP from (high + low + close) / 3, one contract, 1 tick + $2 a side per fill. Random: the same flips per day at random minutes, random side, 100 runs."),
},
{
 "path": "setups/ema-20-50-200.html", "name": "20/50/200 EMA Good Deal", "group": "Setups",
 "verdict": "none", "chip": "Worse than random entries",
 "headline": "Small wins, big losses: random entries did better on stocks",
 "lead": "With the video's rules (a fast rise, a buy limit 30% of the move under where it stopped, sell back there, only while the 20, 50 and 200 EMAs point up), our numbers for fast and our stop at the base, US stocks on daily bars from Sep 2022 to Nov 2026 gave 15,983 trades that made +0.03R each after costs. "
         "Random entries in the same stocks with the same stop and target sizes made +0.08R, and all 100 random runs did better. "
         "A deeper discount (50% or 61.8%) and dropping the EMA filter changed little; only the setups he says to skip, EMAs pointing down, lost money.",
 "stats": [["15,983", "trades in US stocks, daily bars, Sep 2022 to Nov 2026"], ["59%", "win rate: the target is close, the stop is far"], ["+0.03R", "average per trade, after 0.05% a side"],
           ["+0.08R", "random entries, same stocks, same stop and target sizes (median of 100 runs)"]],
 "table": {"head": ["Version", "Trades", "Avg R / random"],
           "rows": [["Video rules: 30% discount, EMAs pointing up", "15,983", "+0.03R / +0.08R"],
                    ["50% discount instead", "11,651", "+0.04R / +0.11R"],
                    ["61.8% discount (the Fibonacci he mentions)", "9,505", "+0.03R / +0.12R"],
                    ["30% discount, no EMA filter", "31,151", "+0.03R / +0.05R"],
                    ["30% discount, EMAs pointing down (he skips these)", "1,194", "&minus;0.04R / &minus;0.02R"],
                    ["Video rules by year: 2022 (Sep-Dec) / 2023 / 2024 / 2025 / 2026", "421 / 2,885 / 5,171 / 3,573 / 3,933", "&minus;0.03 / &minus;0.02 / +0.07 / +0.07 / 0.00R"],
                    ["28 forex pairs, daily, Oct 2025 to Dec 2026 (too few trades)", "42", "+0.06R / &minus;0.03R"]]},
 "notes": ["The target is the old high, close by; the stop is the bottom of the run, far away. The median trade risked 8.6% to make 5.5%, so it wins often and loses big.",
           "Random entries did better because stocks mostly rose from 2022 to 2026: the same stop and target sizes placed on random days did fine too. Buying the discount added nothing on top.",
           "The EMA filter barely mattered (+0.03R with or without it). Setups with all three EMAs pointing down, which he skips, were the only version that lost money.",
           "The video gives no stop, no timeframe and no number for fast; it argues against stops. Our stop at the base, the 4 x ATR rise and the 60-day time exit are ours. Massive only has forex back to Dec 2024, so the video's own market got just 42 trades."],
 "how": ("US common stocks, daily bars from Massive, Nov 2021 to Nov 2026, trades from Sep 2022 (after the 200 EMA warms up); price at least $5 and 20-day average dollar volume at least $10M when the high forms. "
         "Anchor (ours): a high above the 5 bars before it and not exceeded by the 3 bars after; base: the lowest low of the 10 bars up to it; fast: the rise is at least 4 x ATR(14). "
         "EMAs (video): 20, 50 and 200 of the close, each higher than 5 bars ago (ours), stacked, the anchor bar closing above all three. Buy limit 30% of the move under the anchor (video: at least 30%), placed when the high is confirmed, live 20 days, cancelled by a new high over the anchor or a close under the base; a gap under the limit fills at the open. "
         "Target the anchor (video), stop the base (ours), out after 60 days; stop first if both hit in one day; one trade at a time per stock. Costs 0.05% a side (forex 0.01%). "
         "Random: a random day in the same stock, entry at the open, the same percent stop and target, 100 runs."),
},
{
 "path": "setups/wyckoff-spring-upthrust.html", "name": "Wyckoff Spring & Upthrust", "group": "Setups",
 "verdict": "mixed", "chip": "Springs beat random, upthrusts lost",
 "headline": "Springs made a small profit and beat random entries; upthrusts lost",
 "lead": "With the video's rules (a false break of a trading range that closes back inside, entry on that close, stop just past the false break, target the other side of the range) and our numbers for the range, daily bars of about 5,000 US stocks from Mar 2022 to Nov 2026 gave 6,041 springs that made +0.08R a trade after costs, against +0.02R for random entries with the same stop and target sizes. "
         "Only 23% of springs won; a few big runs to the top of the range carried the rest. With a 2R target, springs made +0.07R and beat all 100 random runs. "
         "Upthrusts (shorts) lost 0.12R a trade, less than random shorts (&minus;0.26R) in rising markets, but still a loss.",
 "stats": [["6,041", "springs, US stocks daily, Mar 2022 to Nov 2026"], ["+0.08R", "average per spring after costs, range-top target", "pos"],
           ["+0.02R", "random entries, same stop and target sizes (median of 100 runs; springs beat 94)"], ["&minus;0.12R", "average per upthrust (8,477 shorts)", "neg"]],
 "table": {"head": ["Version", "Trades", "Avg R (random median)"],
           "rows": [["Spring, target the top of the range (video)", "6,041", "+0.08R (+0.02R, beat 94 of 100)"],
                    ["Spring, 2R target (video's other target)", "6,159", "+0.07R (&minus;0.01R, beat 100)"],
                    ["Upthrust, target the bottom of the range (video)", "8,477", "&minus;0.12R (&minus;0.26R)"],
                    ["Upthrust, 2R target", "8,620", "&minus;0.08R (&minus;0.16R)"],
                    ["Spring on an engulfing candle only (the video's example)", "1,132", "&minus;0.05R (0.00R, beat 20)"],
                    ["Spring, no downtrend before the range", "17,763", "+0.09R (+0.04R)"],
                    ["Spring, range of 20 / 60 days instead of 40", "7,565 / 4,198", "+0.12R / +0.05R"],
                    ["Spring by year: 2022 / 2023 / 2024 / 2025 / 2026", "6,041", "+0.11R / +0.35R / +0.05R / &minus;0.03R / 0.00R"]]},
 "notes": ["The median spring risked 4.4% (to just under the spring low) for a median 23% to the top of the range: wins averaged +4.2R, losses &minus;1.1R.",
           "Most of the spring's profit came in 2022 and 2023. 2025 and 2026 were about flat.",
           "The video reads phases and ranges by eye; the range length, height, tests of the edge, prior trend, spring depth and time to come back are our numbers (marked on the page).",
           "The video's example chart has no ticker or prices, so the test could not reproduce its trade; the CRM and ADBE walkthroughs are trades our rules took."],
 "how": ("Daily bars of US common stocks, Nov 2021 to Nov 2026 (trades from Mar 2022), price at least $5 and 20-day dollar volume at least $10M on the entry day; series cut at 3x one-day jumps (unadjusted splits). "
         "Range (ours): the last 40 days, 3 to 12 ATR(14) tall, its low (high) touched in at least 2 swings 5+ days apart within 0.25 ATR; a 15%+ fall (rise) in the 60 days before it. "
         "Spring: a day trades under the range low, at most 2 ATR, and within 3 days a green day closes back above it; buy that close. Stop 0.05 ATR under the spring low; target the range high (or 2R). Upthrust: the mirror, short on a red close back under the range high. "
         "Out after 60 days; stop first if one day hits both; one trade at a time per stock and side; costs 0.05% a side. "
         "Random: the same stock, a random day, entry at the close, the same percent stop and target, 100 runs."),
},
{
 "path": "setups/change-of-character-strategy.html", "name": "Change of Character", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "A coin flip for the side did slightly better",
 "lead": "With the video's rules on 1-minute Nasdaq futures, Jan 2019 to Nov 2026, the strategy took 23,794 trades and lost 0.070R a trade after costs, about $7 for every $100 risked. Taking a random side at the same moments, with the same stop and target distance, lost 0.051R. Before costs the result was &minus;0.001R, which is break-even: the entries found nothing, and the costs did the rest.",
 "stats": [["23,794", "trades, NQ futures, 1-minute"], ["12%", "won; 29% ended at break-even, 59% lost"], ["&minus;0.070R", "average per trade, after costs", "neg"], ["&minus;0.051R", "random side, same moments and exits (median of 1,000 runs; it beat 4 in 100)"]],
 "table": {"head": ["Version", "Trades", "Avg R (random median, runs beaten)"], "rows": [
   ["The video's rules", "23,794", "&minus;0.070R (&minus;0.051R, beat 4 of 100)"],
   ["Without the trend line", "32,649", "&minus;0.076R (&minus;0.063R, beat 7)"],
   ["Without the 15-minute level", "26,003", "&minus;0.074R (&minus;0.059R, beat 6)"],
   ["Without the move to break-even", "19,822", "&minus;0.068R (&minus;0.048R, beat 5)"],
   ["Stop always past the turn itself", "20,901", "&minus;0.061R (&minus;0.046R, beat 7)"],
   ["Target exactly 4x / at least 2x the risk", "26,462 / 26,486", "&minus;0.072R / &minus;0.065R"],
   ["Swing size 3 / 10 / 20 bars instead of 4", "26,271 / 15,698 / 8,241", "&minus;0.090R / &minus;0.061R / &minus;0.041R"],
   ["Only stops of 10 points or more", "10,705", "&minus;0.048R (&minus;0.027R, beat 5)"],
   ["Broken gaps never reused", "13,232", "&minus;0.039R (&minus;0.040R, beat 52)"],
   ["Buys / sells", "11,422 / 12,372", "&minus;0.044R / &minus;0.094R"],
   ["Asia / London / New York hours", "8,108 / 8,945 / 6,741", "&minus;0.050R / &minus;0.104R / &minus;0.049R"],
   ["By year: 2019 / 2020 / 2021 / 2022", "", "&minus;0.125R / &minus;0.055R / &minus;0.076R / &minus;0.084R"],
   ["By year: 2023 / 2024 / 2025 / 2026 (to Nov)", "", "&minus;0.151R / +0.011R / &minus;0.058R / &minus;0.015R"]]},
 "notes": ["None of the 17 other versions we ran made money. Dropping the trend line, the 15-minute level or the break-even stop hardly changed the result, so none of them adds an edge here.",
           "The average winner made 4.9R, but only 12 trades in 100 won. The move to break-even saves some losses and also cuts trades that would have won: without it 17% win and the average is the same.",
           "The small stop is expensive. The typical stop was 8.75 points, so commission plus one tick of slippage cost about 7% of the risk on every trade.",
           "On TradingView the script gives the video's Dec 11 buy with the 15-minute level check switched off: 25,708.25, stop 25,663.50 (the video used 25,708 and 25,662), target the previous day's low. With the check on it skipped the trade, because the video's 15-minute gap, about 25,677 to 25,699, wasn't in the price history that run loaded. On TradingView it found the Dec 22 sell within about two points. The Dec 15 buy uses a bigger swing than our setting, so ours sits lower and isn't filled.",
           "What the test can't include: the trader's judgment on which area matters, and a private signal the video uses but doesn't explain."],
 "how": "NQ futures, 1-minute bars, around the clock, Jan 2019 to Nov 24, 2026. Rules coded from the video: a 15-minute fair value gap (a broken one flips sides) or the previous day's high or low is reached; a 1-minute close past the last opposite swing; a close through the trend line; a limit just past the middle of the 1-minute gap; stop one tick past the swept swing, or past the turn if nothing was swept; target the first unfilled 15-minute gap (its middle) or previous day level at least 4x the risk away; stop to entry after a close past the high made before the fill. Ours: swings need four lower bars after them, a trend line look-back of 120 bars, 30 minutes between the two breaks, a 60-minute order, gaps up to 30 days old, no new orders after 3:40 PM, flat at 3:59 PM New York time, one trade at a time, the stop wins if a bar touches both. Costs $4.28 a round trip per contract plus one tick of slippage on stops and market exits. Random: the same moments, stop distance, target distance and exits with the side picked by coin flip, 1,000 runs. We recomputed 600 trades separately from the raw bars: 598 matched, and the other two differ in how a price gap is filled.",
},
{
 "path": "setups/nine-ema-vwap-strategy.html", "name": "9 EMA + VWAP", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "The three steps did worse than a coin flip for the side",
 "lead": "With the video's rules on 32 stocks and ETFs, 5-minute bars, Nov 2021 to Nov 2026, the strategy took 8,982 trades, won 33% of them and lost 0.081R a trade after costs, about $8 for every $100 risked. "
         "Taking a random side at the same moments, with the same risk and exits, lost 0.055R. The strategy beat only 4 of 100 random runs. Before costs it was &minus;0.021R, close to break-even.",
 "stats": [["8,982", "trades, 32 stocks and ETFs, 5-minute"], ["33%", "win rate"], ["&minus;0.081R", "average per trade, after costs", "neg"], ["&minus;0.055R", "random side, same moments and exits (median of 100 runs; it beat 4)"]],
 "table": {"head": ["Version", "Trades", "Avg R (random median, runs beaten)"], "rows": [
   ["The video's rules", "8,982", "&minus;0.081R (&minus;0.055R, beat 4 of 100)"],
   ["Without the daily chart check", "17,768", "&minus;0.065R (&minus;0.049R, beat 6)"],
   ["Without the one-third wick rule", "35,259", "&minus;0.054R (&minus;0.045R, beat 5)"],
   ["Without the room check", "17,568", "&minus;0.061R (&minus;0.050R, beat 11)"],
   ["Without the choppy-day limit", "17,330", "&minus;0.081R (&minus;0.063R, beat 6)"],
   ["Half off at 1x / at 3x the risk", "13,769 / 6,163", "&minus;0.078R / &minus;0.076R"],
   ["Buys / sells", "5,075 / 3,907", "&minus;0.084R / &minus;0.078R"],
   ["By year: 2021 (from Nov) / 2022 / 2023", "", "&minus;0.074R / &minus;0.063R / &minus;0.079R"],
   ["By year: 2024 / 2025 / 2026", "", "&minus;0.094R / &minus;0.077R / &minus;0.093R"],
   ["Gold (spot), Nov 2024 to Nov 2026", "74", "+0.118R, too few to judge; 963 trades without the choppy-day limit made &minus;0.114R"]]},
 "notes": ["Every version lost money on stocks, and every year did. The daily check, the wick rule and the room check each cut the number of trades without improving the average.",
           "31% of trades reached the first target. The average winner made 1.87R and the average loser lost 1.05R, so winning one time in three isn't enough.",
           "The video's charts show no prices or dates, and no NVIDIA day in our data matches its chart, so the test can't take its exact trades. The two NVIDIA trades on this page are the test's own, and the indicator takes the same two on TradingView.",
           "Bitcoin isn't tested: we don't have its 5-minute data. Gold is one market over two years, with volume counted in price changes, not contracts."],
 "how": "5-minute bars, regular hours, Nov 24, 2021 to Nov 27, 2026, on 32 large stocks and ETFs. Rules coded from the video: the 5-minute close against session VWAP and the daily close against the daily 9 EMA must agree; the candle touches the 9 EMA, has a wick of at least a third of its range, and closes back past both lines and past the last candle's low (sells) or high (buys); enter at that close; half off at 2x the risk; the rest out on a 5-minute close back across the 9 EMA with the original stop in place. "
        "Ours: stop one cent past the wick, yesterday's daily close, no trade after more than four closes across VWAP, the room check used for buys too, signals from 9:40 to 15:30, flat at 15:55, one trade at a time per ticker, the stop wins if a bar touches both, gains capped at 10R. Costs 0.5 basis points a side. Random: the same moments, risk and exits with the side picked by coin flip, 100 runs. We recomputed 400 trades separately from the raw bars and all matched.",
},
{
 "path": "setups/vwap-volume-profile-strategy.html", "name": "FILTER Framework", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "The six levels and the 1-minute close did no better than random entries",
 "lead": "With the video's rules (the six levels, a 1-minute close, a stop past the level or the swing, the next level as the target, nothing under 2 to 1), NQ futures from Jan 2019 to Nov 2026 gave 6,288 trades that lost 0.065R each after costs. "
         "Taking a random side at the same moments, with the same stop and target distances, lost 0.046R, and the rules beat only 12 of 100 random runs. All three setups lost money.",
 "stats": [["6,288", "trades, NQ futures, 1-minute, Jan 2019 to Nov 2026"], ["29.5%", "win rate"], ["&minus;0.065R", "average per trade, after costs", "neg"],
           ["&minus;0.046R", "a random side at the same moments (median of 100 runs; it beat 12)"]],
 "table": {"head": ["Version", "Trades", "Avg R (random median)"],
           "rows": [["Breakouts", "5,081", "&minus;0.046R (&minus;0.034R, beat 28 of 100)"],
                    ["Continuations", "1,110", "&minus;0.140R (&minus;0.098R, beat 12)"],
                    ["Reversals (a small sample)", "97", "&minus;0.228R (&minus;0.076R, beat 15)"],
                    ["Longs / shorts", "3,043 / 3,245", "&minus;0.065R / &minus;0.066R"],
                    ["Without the 2 to 1 minimum", "14,832", "&minus;0.055R"],
                    ["Stop to break-even at 1R", "6,804", "&minus;0.059R"],
                    ["Stop buffers twice as wide", "3,810", "&minus;0.039R"],
                    ["By year: 2019 / 2020 / 2021 / 2022", "508 / 911 / 744 / 1,070", "+0.04R / &minus;0.12R / &minus;0.03R / &minus;0.10R"],
                    ["By year: 2023 / 2024 / 2025 / 2026", "739 / 726 / 819 / 771", "&minus;0.06R / &minus;0.10R / &minus;0.07R / &minus;0.04R"]]},
 "notes": ["In the NQ data it takes the video's three Nov 4, 2026 trades: the reversal at 07:00 (checked outside the test hours), the breakout at 09:40 and the continuation at 11:40. It skips her Nov 3 buy off VWAP. The candle and the stop match hers, but our target is the nearest level, the London high so far, and that is only 1.71 to 1. She aimed past it at the point of control, about 3.4 to 1 from our entry, and price got there. That trade was also at 04:34, before our test hours. Stops land within about 4 points of hers.",
           "Costs aren't the whole story: before them the average trade still lost 0.028R.",
           "Our first version of the rules missed her trades, so we corrected it against her chart, not against the results. That version was also no better than random.",
           "Not tested, because the video gives no fixed rules for them: reading the day and the news, order flow and absorption, high volume nodes, partials and trailing. She trades with all of them."],
 "how": ("Databento NQ futures 1-minute bars, 1,968 sessions, Jan 2, 2019 to Nov 24, 2026 (MNQ trades at the same prices; the profile uses NQ volume). "
         "The profile and VWAP build from 18:00 ET in rows of 5 ticks, each bar's volume spread evenly over its range, value area 70%. Asia is 19:00 to 01:00, London 03:30 to 09:30, overnight 18:00 to 09:30. "
         "Entries from 9:30 to 12:00 ET at the 1-minute close, out at 15:55, one trade at a time. "
         "Continuation: a pullback to VWAP or the point of control that closes back on its side, stop 5 points past the 15-bar swing. Breakout: the first close past an outer level, stop 0.11% back inside it, 2R target if no level is left. "
         "Reversal: an outer level rejected, then a close past the last 30 bars' extreme 5 to 90 bars later, stop 0.11% past the nearest level behind the entry. Overnight levels already broken aren't targets. "
         "The stop wins if one bar touches both. One tick of slippage on each fill plus $4.50 a round turn per NQ. "
         "Random: a coin flip for the side at the same entries, same stop and target distances, 100 runs. Random entry times in the same window lost 0.037R (it beat 10 of 100)."),
},
{
 "path": "setups/hurst-exponent-strategy.html", "name": "Hurst + Autocorrelation Breakout", "group": "Setups",
 "verdict": "mixed", "chip": "Beat random only on the video's dates",
 "headline": "Beat random entries on the video's 17 months, not over seven and a half years",
 "lead": "With the video's rules (adapted Hurst over 50, autocorrelation &minus;0.1 or lower, a 15-minute close over the previous 5-bar high, a 5 ATR target and a 4 ATR trailing stop) and our versions of the two hidden indicators, NQ futures from Feb 2019 to Nov 2026 gave 1,856 long trades that made +0.038R a trade after costs. "
         "Random entries with the same exits made +0.033R, and the strategy beat only 61 of 100 random runs. On the video's own dates, Apr 2025 to Sep 2026, it made +0.085R a trade and beat 95 of 100; in the six years before them it made +0.029R, less than random (+0.040R).",
 "stats": [["1,856", "long trades, NQ futures, 15-minute, Feb 2019 to Nov 2026"], ["38%", "win rate"], ["+0.038R", "average per trade, after costs", "pos"],
           ["+0.033R", "random entries, same exits (median of 100 runs; it beat 61)"]],
 "table": {"head": ["Version", "Trades", "Avg R (random median)"],
           "rows": [["Whole test, Feb 2019 to Nov 2026 (+70.0R, +10,529 points)", "1,856", "+0.038R (+0.033R, beat 61 of 100)"],
                    ["The video's dates, Apr 9, 2025 to Sep 7, 2026 (+6,924 points)", "318", "+0.085R (+0.028R, beat 95)"],
                    ["Before the video's dates, Feb 2019 to Apr 8, 2025", "1,495", "+0.029R (+0.040R, beat 24)"],
                    ["After the video, Sep 8 to Nov 24, 2026", "43", "&minus;0.02R"],
                    ["By year: 2019 / 2020 / 2021 / 2022", "247 / 244 / 240 / 249", "+0.12R / +0.03R / +0.07R / &minus;0.05R"],
                    ["By year: 2023 / 2024 / 2025 / 2026", "250 / 227 / 223 / 195", "+0.01R / +0.04R / +0.08R / +0.02R"]]},
 "notes": ["On the video's dates the video's TradingView test had 486 trades, 44.65% winners and a 1.381 profit factor; ours had 318, 41% and 1.32. The video's two indicators hide their code, so ours are rebuilt from its chart; on TradingView our Hurst reads exactly 59.40 on the video's example bar.",
           "Buying and holding NQ made +15,702 points over the whole test, about 1.5 times the strategy's +10,529. Random long entries are the fairer bar for a long-only system on a rising index.",
           "Most trades lose: the median trade is &minus;0.32R. The trader's discretionary exits and adds on pullbacks, which the video calls his most important piece, can't be tested.",
           "It takes the video's Jul 21, 2026 trade: buy 29,086.75 (chart price), target 5 ATR higher (29,301.69), hit at 10:15 the same morning as on the video's chart, +1.25R. It also takes the video's second trade, Jul 20 at 04:45 (buy 28,952), and exits it at the target on the 08:45 bar as his chart does."],
 "how": ("Databento NQ futures 1-minute bars built into 15-minute bars, all hours, Feb 2019 to Nov 24, 2026, back-adjusted at the quarterly rolls (MNQ trades at the same prices). "
         "Rules coded from the video: adapted Hurst over 50 (ours: 100 x ln(20-bar high-low range / 20-bar average true range) / ln(20)), autocorrelation at or below &minus;0.1 (ours: average over 20 bars of candle color times the color 5 bars earlier), close over the highest high of the previous 5 bars, long at that close. "
         "Target 5 x ATR(20) fixed, stop 4 x ATR(20) trailing the highest close since entry, ATR = simple 20-bar average of true range, fixed at the entry bar (this is what reproduces both of the video's chart trades; the video says the stop trails the highest high, which would have stopped its Jul 21 trade before the target); if one bar touches both, TradingView's order decides (open nearer the high: target first); one trade at a time. "
         "One tick of slippage on every fill plus $4.50 a round turn. R is the first stop distance, 4 ATR. "
         "Random: entries on random bars at the same rate, the same exits, 100 runs."),
},
{
 "path": "setups/supply-demand-zone-entry.html", "name": "Supply & Demand Zone Entry", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "A high win rate, but break-even after costs and no better than random",
 "lead": "With the video's rules (the trend, a break of structure with it, the most recent zone, a tap, then the first candle that closes your way, stop past the zone, target the last swing), NQ futures 5-minute bars from Oct 2025 to Nov 2026 gave 807 trades that won 61% of the time and lost 0.02R each after costs. "
         "Random sides at the same moments with the same stop and target distance also lost 0.02R, and the real trades beat only half of the 100 random runs. "
         "Fixed 3R targets made +0.03R a trade, still close to random.",
 "stats": [["807", "zone entries, NQ 5-minute, Oct 2025 to Nov 2026"], ["61%", "win rate with the last-swing target"], ["&minus;0.02R", "average per trade, after a tick of slippage each way and fees", "neg"],
           ["&minus;0.02R", "random side at the same moments, same stop and target (median of 100 runs)"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Video rules, target the last swing", "807", "&minus;0.02R"],
                    ["Random side, same moments, stop and target (median of 100; real beat 50)", "807", "&minus;0.02R"],
                    ["Fixed 1R / 2R / 3R target", "701 / 624 / 596", "&minus;0.03R / &minus;0.02R / +0.03R"],
                    ["3R target vs random median (real beat 72 of 100)", "596", "+0.03R / +0.00R"],
                    ["Longs / shorts", "402 / 405", "&minus;0.03R / &minus;0.01R"],
                    ["Entries before 9:30 / 9:30 to 11:55", "318 / 489", "&minus;0.05R / 0.00R"],
                    ["Oct-Dec 2025 / Jan-Jun 2026 / Jul-Nov 2026", "183 / 352 / 272", "+0.01R / +0.02R / &minus;0.10R"],
                    ["Break on a close instead of a wick", "566", "&minus;0.04R"]]},
 "notes": ["The median stop was about 50 NQ points (past the whole zone) and the median target only 0.6 times that, so a 61% win rate only broke even.",
           "Every other setting we tried was a little worse: bigger or smaller trend swings (2 or 5 candles a side), no doji skip, a shorter zone lookback, a 1-hour wait for the tap.",
           "She draws zones, trend and targets by eye, adds to winners and trails; the test uses fixed rules for all of those (marked ours on the page) and no adds.",
           "Our rules reproduce her Oct 1 short and both Oct 2 examples on NQ: the same zones, the dead zone, the missed tap and the long that hit her target."],
 "how": ("Databento NQ front-month 1-minute bars rolled up to 5-minute bars, overnight included, Oct 6, 2025 to Nov 24, 2026. "
         "Trend (ours): the direction of the last break of a swing with 3 candles on each side. Break of structure: price trades past the last 1-candle swing high or low in the trend's direction. "
         "Zone (ours): the last opposite-colored candle before the break (bodies under 10% of the range skipped, 12 candles back), high to low. It must be tapped; if price trades past its far side first it is dead; it waits 36 candles at most. "
         "Entry: the close of the first candle after the tap that closes in the trade's direction, 8:00 to 11:55 New York. Stop one tick past the zone. Target: the nearest earlier swing past the entry (2R if none). Out at 15:55, one trade at a time; if a bar hits the stop and the target, the stop counts. "
         "Costs: 1 tick each way plus $4.50 a round trip on NQ. Random: a random side at the same entry bar and price, same risk and target distance, 100 runs."),
},
{
 "path": "setups/volman-block-first-break.html", "name": "Volman Block Break & First Break", "group": "Setups",
 "verdict": "none", "chip": "Worse than random entries",
 "headline": "Both breaks lost on NQ, and first breaks did worse than random",
 "lead": "With the video's entry (the breakout of the block or of the pullback candle) and stop (just past the most recent candle), our numbers for tight, near and strong, and a 2R target, NQ futures 1-minute bars from Oct 2025 to Nov 2026 gave 3,632 trades that lost 0.20R each after costs. "
         "Random sides at the same bars with the same stop and target lost 0.14R, and all 100 random runs did better. "
         "Block breaks alone (840 trades, &minus;0.14R) were no better than random (&minus;0.11R); first breaks (3,108 trades, &minus;0.21R) were worse (&minus;0.14R).",
 "stats": [["3,632", "Block Break and First Break trades, NQ 1-minute, Oct 2025 to Nov 2026"], ["29%", "win rate with a 2R target"], ["&minus;0.20R", "average per trade, after a tick of slippage each way and fees", "neg"],
           ["&minus;0.14R", "random side at the same bars, same stop and target (median of 100 runs)"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Both setups, one trade at a time (2R target)", "3,632", "&minus;0.20R"],
                    ["Random side, same bars, stop and target (median of 100)", "3,632", "&minus;0.14R"],
                    ["Block Break / random median (24 of 100 runs did worse)", "840", "&minus;0.14R / &minus;0.11R"],
                    ["First Break / random median (all 100 runs did better)", "3,108", "&minus;0.21R / &minus;0.14R"],
                    ["Block Break with the stop past the whole block (ours)", "765", "&minus;0.06R"],
                    ["1R target instead: Block Break / First Break", "868 / 3,510", "&minus;0.16R / &minus;0.24R"],
                    ["Both: longs / shorts", "1,931 / 1,701", "&minus;0.22R / &minus;0.18R"],
                    ["Both: Oct-Dec 2025 / Jan-Jun 2026 / Jul-Nov 2026", "737 / 1,585 / 1,310", "&minus;0.21R / &minus;0.21R / &minus;0.19R"]]},
 "notes": ["Every version we tried lost: a strong move of 2 or 4 x ATR instead of 3, blocks of 1 or 2 x ATR instead of 1.5, 4 or 10 bars at least instead of 6, a looser trend check. The best, blocks of at least 10 bars, was &minus;0.06R on 166 trades.",
           "The stop past one small candle is tight: the median risk was about 13 NQ points, less than one 1-minute ATR (median 16 points), and a stop past the whole block lost much less.",
           "The video gives no timeframe, target, exit or numbers for tight and strong; the indicator demo is a 100-tick NQ chart. All of those here are ours.",
           "The video's range break, inside and advanced range break, double doji and second break are not part of the test."],
 "how": ("Databento NQ front-month 1-minute bars, overnight included, Oct 6, 2025 to Nov 24, 2026; 21-period EMA of the closes (the video's charts). "
         "Trend (ours): EMA above its value 5 bars ago and at least 15 of the last 20 closes above it (mirror for shorts). First Break (our numbers): a new 10-bar high on a leg of at least 3 x ATR(14), then the first lower high; it ends if a close crosses the EMA, a counter candle's body is over 1 x ATR, or after 8 bars; enter one tick over the previous candle's high. "
         "Block Break (our numbers): the longest run of 6 to 20 bars with a range of at most 1.5 x ATR, the EMA within 0.5 x ATR of it, last 3 candles smaller than the first 3; enter one tick past the block's edge. "
         "Stop one tick past the signal candle (the video's rule), target 2R, out at 15:55, entries 9:30 to 15:50 New York, one trade at a time; if a 1-minute bar hits the stop and the target, the stop counts. "
         "Costs: 1 tick each way plus $4.50 a round trip on NQ. Random: a random side at the same entry bar and price, same risk, stop and target, 100 runs."),
},
{
 "path": "setups/nine-sma-reversal.html", "name": "9 SMA Reversal", "group": "Setups",
 "verdict": "none", "chip": "Worse than random entries",
 "headline": "As a mechanical entry it lost, and the 70% rule didn't save it",
 "lead": "With the video's checks (attention candle 70% past the 2-minute 9 SMA, within 5 points of it, first trigger only), our stop one tick past the candle and a 2R target, NQ futures from Oct 2025 to Nov 2026 gave 2,557 trades that lost 0.15R each after costs. "
         "Random entries at the same bars with the same stop and target lost 0.06R, and all 100 random runs did better. "
         "The 70% rule didn't help: candles that failed it did about the same (&minus;0.15R) as the ones that passed.",
 "stats": [["2,557", "valid attention candles traded, NQ 2-minute, Oct 2025 to Nov 2026"], ["30%", "win rate with a 2R target"], ["&minus;0.15R", "average per trade, after a tick of slippage each way and fees", "neg"],
           ["&minus;0.06R", "random side at the same bars, same stop and target (median of 100 runs)"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Valid: 70% rule + 5 point touch + first trigger (the video's checklist)", "2,557", "&minus;0.15R"],
                    ["Random side, same bars, stop and target (median of 100)", "2,557", "&minus;0.06R"],
                    ["Every candidate, no checks", "3,582", "&minus;0.17R"],
                    ["&nbsp;&nbsp;of those: failed the 70% rule / passed both", "668 / 1,125", "&minus;0.15R / &minus;0.15R"],
                    ["&nbsp;&nbsp;of those: passed 70%, failed the 5 point touch", "1,789", "&minus;0.19R"],
                    ["Only candles that fail the 70% rule", "2,046", "&minus;0.09R"],
                    ["Valid: longs / shorts", "1,291 / 1,266", "&minus;0.20R / &minus;0.09R"],
                    ["Valid: Oct-Dec 2025 / Jan-Jun 2026 / Jul-Nov 2026", "556 / 1,112 / 889", "&minus;0.16R / &minus;0.08R / &minus;0.22R"],
                    ["Valid: 9:00-9:29 / 9:30-10:59 / 11:00-12:58", "472 / 888 / 1,197", "&minus;0.32R / &minus;0.14R / &minus;0.09R"]]},
 "notes": ["The 2-minute bars reproduce every number on the video's charts: the Nov 19 candle 5.47 points from the SMA (short 27,222.75), the Nov 23 candles 32% above and 47% below, the Nov 2 candle 31.86 points away, and the Nov 20 first trigger at 26,334.75, which the test takes and wins (+2R).",
           "Manny's own month says the 70% rule matters (six breaks, six losses). Over 14 months of every qualifying candle it made no difference, and the 5 point touch helped a little.",
           "The test can't see his plan levels or his read of structure, and the video gives no stop or target, so this tests the checklist, not his whole method.",
           "One month of a trader's journal is a small sample; this is 2,557 trades with fixed rules."],
 "how": ("Databento NQ front-month 1-minute bars, overnight included, Oct 6, 2025 to Nov 24, 2026, rolled up to 2-minute bars; 9-period simple average of the closes. "
         "Short when the bar before the attention candle closed above the SMA, long when below (ours). Checks: at least 70% of the candle's range past the SMA and its near end within 5 points of it (through it counts). "
         "Entry: a stop order one tick past the candle, live for 3 bars, oldest order first, one trade at a time; stop one tick past the other end, target 2R, out at the close of the 15:54 bar; attention candles 9:00 to 12:58 New York (ours). "
         "Costs: 1 tick each way plus $4.50 a round trip on NQ. Random: a random side at the open of the same entry bar, same risk, stop and target, 100 runs."),
},
{
 "path": "setups/volume-reclaim-nodes.html", "name": "Volume Reclaim Nodes", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "The crater breakout broke even, and so did random entries",
 "lead": "Run with the video's rules on seven major forex pairs, 1-hour candles, Dec 2024 to Dec 2026, the crater breakout took 562 trades and lost 0.009R a trade after a 1-pip cost. "
         "Random entries with the same side, stop and target lost 0.015R, and rectangle breaks with no crater inside did no worse (+0.007R). "
         "The pullback to a broken crater, with our own stop and target, made +0.087R against &minus;0.084R for random, but lost in 2025 and made all of it in 2026.",
 "stats": [["562", "crater breakouts, 7 forex pairs, 1-hour, Dec 2024 to Dec 2026"], ["60%", "win rate (target about 1R)"], ["&minus;0.009R", "average per trade, after a 1-pip cost", "neg"],
           ["&minus;0.015R", "random entries, same side, stop and target"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Crater breakout, the video's rules (both shorts from the video taken)", "562", "&minus;0.009R"],
                    ["Random entries, same side, stop and target", "562", "&minus;0.015R"],
                    ["Same rectangle breaks, crater not required", "763", "+0.007R"],
                    ["Crater breakout: shorts / longs", "268 / 294", "+0.043R / &minus;0.056R"],
                    ["Crater breakout: 2025 / 2026", "321 / 238", "+0.003R / &minus;0.018R"],
                    ["Pullback to a broken crater (our stop and 2R target)", "600", "+0.087R"],
                    ["Pullback, random entries", "600", "&minus;0.084R"],
                    ["Pullback: 2025 / 2026", "294 / 305", "&minus;0.042R / +0.206R"]]},
 "notes": ["It takes both of the video's trades: the EUR/USD short at the Mon Nov 23, 2026 8:00 ET open (1.09457, target 1.0905 hit) and the Fri Nov 27 11:00 ET open (1.09399, target 1.0891 hit).",
           "The crater added nothing. Rectangle breaks without one did a little better, and changing the rectangle (24, 48 or 72 candles, 0.6 or 1.5 ATR) or the Andean window didn't change the answer.",
           "The video gives no stop. With ours on the far side of the rectangle the target is about 1R, so a 60% win rate is roughly break-even.",
           "Our data provider only has two years of 1-hour forex bars, so this is a short test, and it has no real volume: forex volume here is tick counts from one feed, like TradingView's."],
 "how": ("Massive 1-hour bars for EUR/USD, GBP/USD, USD/JPY, AUD/USD, USD/CAD, USD/CHF and NZD/USD, Dec 9, 2024 to Dec 9, 2026; days start at 17:00 New York. "
         "Craters coded line for line from Zeiierman's open-source script at its defaults (one-day memory on 1-hour); Andean Oscillator 50 and 9. Rectangle: last 36 candles, no taller than one prior-day ATR(14), two swing highs in its top quarter, two swing lows in its bottom quarter, the Andean signal line on top at least once, a crater inside. "
         "Entry the open after the Andean red (or green) line closes over orange, within 6 candles of the first close outside; stop the far side, target one rectangle height, out after 120 candles; 1 pip a round trip. "
         "Random: 100 random candles per trade, same side, stop and target, averaged."),
},
{
 "path": "setups/noise-band-trend.html", "name": "Noise Band Trend", "group": "Setups",
 "verdict": "edge", "chip": "Beat random entries",
 "headline": "Beat every coin flip, on the video's years and the nine before",
 "lead": "Run with the video's rules on NQ futures from January 2020 to November 2026, one trade a day, it made +235.5R after costs, +0.20R a trade. "
         "The same entries with a coin-flip direction made +58.9R at the median and +178.6R at best. On 2011 to 2019, years the video never tested, "
         "it made +180.8R against a best coin flip of +105.5R. The catch: stops were tiny before 2020, so heavier slippage wipes those years out.",
 "stats": [["1,163", "trades, NQ futures, 5-minute, 2020 to Nov 2026"], ["38%", "win rate"], ["+0.20R", "average per trade, after costs", "pos"],
           ["+0.05R", "coin-flip direction, median of 100 runs"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["The video's rules, Jan 2020 to Nov 2026 (+235.5R)", "1,163", "+0.20R"],
                    ["Coin-flip direction, same entries: median / best of 100 (+58.9R / +178.6R)", "1,163", "+0.05R / +0.15R"],
                    ["Simpler exit: the first stop and out at 15:55 (+317.8R)", "1,163", "+0.27R"],
                    ["1 full point of slippage a fill (+196.7R)", "1,163", "+0.17R"],
                    ["Jan 2011 to Dec 2019, not tested in the video (+180.8R)", "1,498", "+0.12R"],
                    ["2011 to 2019, coin flips: median / best (&minus;12.8R / +105.5R)", "1,498", "&minus;0.01R / +0.07R"],
                    ["2011 to 2019 with 1 point of slippage a fill (&minus;95.9R)", "1,498", "&minus;0.06R"],
                    ["New trade allowed after each exit, 2020 to 2026 (+274.5R)", "1,433", "+0.19R"],
                    ["Longs / shorts, 2020 to 2026", "595 / 568", "+0.22R / +0.19R"]]},
 "notes": ["It lands close to the video: Algovibes got 1,020 trades and +197R, coin flips median +60R and best +131R, the simpler exit +270R. Ours: 1,163 trades, +235.5R, "
           "+58.9R and +178.6R, +317.8R. Every year from 2020 is positive, but 2020 only by +1.0R.",
           "The hard part shows up too: the median trade is &minus;0.51R, the worst losing streak 20 trades, 301 days without a new high, and without the best 5% of "
           "trades it loses 74.7R.",
           "Before 2020 NQ traded at 2,000 to 9,000, so the median stop was 8.5 points against 49 since. Fixed costs weigh six times as much in R; 2011 and 2013 lose, "
           "and shorts barely broke even.",
           "The simple average, one trade a day and the fill at the signal close are ours; the video doesn't say. It takes the video's Sep 21, 2026 trade at 30,407.75."],
 "how": ("Databento NQ 1-minute bars (front month, unadjusted; rolls fall overnight) built into 5-minute bars, Jan 2011 to Nov 24, 2026, about 1.1 million bars. "
         "Rules coded from the video: SMA 16 rising, close over the previous 8 highs, 20-bar efficiency ratio over 0.40, close outside the 14-session noise band from the "
         "9:30 open, signal closes 9:40 to 15:00, fill at the signal close, stop 2 x Wilder ATR(14), trail 3.5 x ATR behind the high, out at 15:55, one trade a day. "
         "One tick of slippage on every fill plus $4.50 a round turn. R is the first stop distance. Coin flips: the same entries with a random side, 100 runs."),
},
{
 "path": "setups/trend-trio.html", "name": "Trend Trio", "group": "Setups",
 "verdict": "edge", "chip": "Beat random entries", "dollars": True,
 "headline": "Beat random entries over 16 years, but almost all of it since 2018",
 "lead": "Run with the video's rules on NQ futures from January 2011 to November 2026, one contract, the four setups made $652,883 after fees, "
         "$54 a trade, against $4 for random entries at the same times. That's within about 5% of his own total. "
         "But from 2011 to mid-2018 it made only $10 a trade, and one tick of slippage turns that stretch into a small loss.",
 "stats": [["12,142", "trades, NQ futures, 1-minute, 2011 to 2026"], ["37%", "win rate"], ["+$54", "average per trade, after fees", "pos"],
           ["+$4", "random entries, same times, same side and stop"]],
 "table": {"head": ["Version", "Trades", "Avg per trade"],
           "rows": [["The video's rules, Jan 2011 to Nov 2026 (+$652,883)", "12,142", "+$54"],
                    ["With 1 tick of slippage on every entry and exit (+$531,463)", "12,142", "+$44"],
                    ["His two halves: Jan 2011 to Jun 2018 / Jul 2018 to Nov 2025", "5,966 / 5,476", "+$10 / +$91"],
                    ["Same halves, with 1 tick of slippage", "5,966 / 5,476", "&minus;$0.3 / +$81"],
                    ["Random entries, same halves", "17,891 / 16,428", "+$3 / &minus;$5"],
                    ["Oct 2025 to Nov 2026 (our first test)", "796", "+$181"],
                    ["SuperTrend 5m / Ultimate MA 4m", "1,551 / 8,579", "+$81 / +$25"],
                    ["AlphaTrend 2m / AlphaTrend 1h", "1,700 / 312", "+$117 / +$356"],
                    ["Longs / shorts", "10,818 / 1,324", "+$40 / +$170"],
                    ["Random entries: same clock time, side, bars held and stop", "36,418", "+$4"],
                    ["Buy and hold one contract over the test", "&ndash;", "+$404,730 total, worst drop &minus;$132,235"]]},
 "notes": ["Every calendar year is positive after fees (2013 by $224). With one tick of slippage, 2011 to 2015 and 2017 lose; 2018 to 2026 all make money. "
           "Worst drop $29,067, profit factor 1.24.",
           "It matches his screens closely: 12,142 trades and +$652,883 against his 12,112 and +$687,668; SuperTrend alone +$182,052 against +$202,239 "
           "(3 red years in both); TradingView's 3 years 2,198 trades and +$326,836 against his 2,200 and +$356,309. His example trades and all 10 rows "
           "of his trade list match to the dollar.",
           "This is the same history he built the system on, and three settings (the AlphaTrend multipliers and the Chandelier-up check) were found by "
           "matching his trades, so it shows the rebuild is right, not that the edge will last. The 14-bar ATR for the stops is ours.",
           "Fees are $2.14 a side, as in his numbers."],
 "how": ("Databento NQ 1-minute bars (front month), Jan 2011 to Nov 24, 2026, about 5.4 million bars, back-adjusted at each of the 63 contract rolls. "
         "The four setups coded from the video; each signal counts at the close of its bigger bar and fills at the next 1-minute open, one contract, "
         "one trade at a time, first signal wins. Fees $2.14 a side, $20 a point. Random entries: 3 per trade on random days at the same clock time, "
         "same side, same number of bars held and same stop distance, out by 4 PM where the setup is."),
},
{
 "path": "setups/three-statistical-models.html", "name": "Three Statistical Models", "group": "Setups",
 "verdict": "none", "chip": "Loses",
 "headline": "Model 3 lost on balance days; Model 1 barely traded",
 "lead": "Run with the video's rules on 279 days of NQ futures with real order flow, the VWAP band fade (Model 3) lost 0.13R a trade on "
         "balance days. That's less than random entries lost (0.24R), but still a loss. The failed auction (Model 1) found only 3 trades on "
         "balance days, too few to judge. Model 2 needs a heat map, so it wasn't tested.",
 "stats": [["199", "Model 3 trades, NQ balance days, 1-minute"], ["47%", "win rate"], ["&minus;0.13R", "average per trade, after costs", "neg"],
           ["&minus;0.24R", "random entries, same days, same stop size", "neg"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Model 3, balance days (the video's rules)", "199", "&minus;0.13R"],
                    ["Model 3, first half / second half", "", "&minus;0.31R / +0.13R"],
                    ["Model 3, every day", "1,336", "&minus;0.06R, random &minus;0.20R"],
                    ["Model 3, stop padding from the body, not the range", "209", "&minus;0.15R"],
                    ["Model 1, balance days, with the CVD divergence", "3", "&minus;1.05R"],
                    ["Model 1, every day, with the divergence", "11", "&minus;0.54R, random &minus;0.69R"],
                    ["Model 1, every day, tap candle with positive delta instead", "27", "+0.06R, random &minus;0.32R"]]},
 "notes": ["His 70% claim holds in a way: almost every 2nd-band touch (99%) got back to the 1st band by the close. "
           "But only about 47% got there before the stop, so the fade loses.",
           "His 60 to 65% POC claim: after a tap and a second candle that flips the delta, price reached the POC before the stop 62% of the "
           "time on all days (224 cases), but only 49% on balance days. The 1.2R rule then removes most of them.",
           "The NQ test is 9:30 to noon New York time with the developing profile. His examples are gold and NAS100 CFDs on the 6 PM session, "
           "and his gold trade used the finished session profile, which you can't know at the time.",
           "With the balance filter off, our indicator takes his NAS100 2nd-band short on Nov 25 (+2.25R). His gold Model 1 trade passes every check except the CVD "
           "divergence and the 1.2R rule with the live POC."],
 "how": ("279 days of NQ futures, Oct 2025 to Nov 2026, with Databento trades for the footprint delta (38 balance days: each of the last "
         "two sessions' POCs inside the other's value area, our rule). Developing session profile from 9:30, 70% value area. Model 1 on "
         "5-minute bars from 10:00, Model 3 on 1-minute bars from 9:35; second candle by noon, exits on 1-minute bars to 16:00, one trade at a "
         "time. 1 tick a side for costs. Random entries: 10 per trade, same day, same side, same stop and target distance."),
},
{
 "path": "setups/anchored-vwap.html", "name": "Anchored VWAP", "group": "Setups",
 "verdict": "none", "chip": "Loses",
 "headline": "Loses, though the earnings anchor beats a random one",
 "lead": "Run on five years of earnings releases from every liquid US stock, 2,055 of them, the indicator's rules lost money. The same rules "
         "anchored on random days lost far more, so the earnings line carries real information, just not enough to pay for the stop-outs.",
 "stats": [["22,554", "trades, 2,055 stocks, 15-minute + daily"], ["28%", "win rate"], ["&minus;0.18R", "average per trade", "neg"],
           ["&minus;0.77R", "same rules, random anchors"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Every liquid US stock, every release", "22,554", "&minus;0.18R"],
                    ["Before June 2024 / after", "", "&minus;0.21R / &minus;0.16R"],
                    ["After-hours volume &ge; 20% (the indicator's minimum)", "4,703", "&minus;0.38R"],
                    ["After-hours volume &ge; 50% (strong)", "3,099", "&minus;0.49R"],
                    ["Random anchors, same rules", "22,289", "&minus;0.77R"],
                    ["450 most-traded stocks only", "5,126", "&minus;0.15R"],
                    ["450 stocks, no intraday stop, daily closes only (&ge; 20%)", "1,000", "&minus;0.71R"],
                    ["18 large caps, big earnings beats (&gt; 15%)", "33", "&minus;0.79R"]]},
 "notes": ["In the 450-stock run, 40 to 46% of trades were stopped out on the entry day, at about &minus;1.1R. The stop just under the line gets hit by normal post-earnings swings.",
           "The ones that survived the first day went on to make +0.4R, but that doesn't cover the stop-outs.",
           "The indicator's own after-hours filter makes it worse, and the more after-hours volume, the bigger the loss.",
           "Beating estimates didn't help either: on 18 large caps with earnings-surprise data, big beats were the worst group. Misses were the only positive group (+0.13R), on just 27 trades.",
           "Not tested: the page's &ldquo;daily chart breaking out of a long base&rdquo; condition, which is a judgment call."],
 "how": ("38,830 earnings releases from every US common stock that was ever liquid (price at least $10 and $20M traded a day, delisted stocks "
         "included), Dec 2021 to Oct 2026, 15-minute bars with extended hours. Anchor at the release time from the SEC 8-K filing. Rules coded "
         "from this page's indicator with default settings; after the entry day, the first daily close below the line sells half and the next "
         "sells the rest (ours), 60-day cap. 5 bp a side. The first run on the 450 most-traded stocks and the earnings-surprise run on 18 large caps "
         "used the same rules."),
},
{
 "path": "setups/zero-lag-pullback.html", "name": "Zero Lag Pullback", "group": "Setups",
 "verdict": "none", "chip": "No edge vs random",
 "headline": "Break-even, and random entries did as well",
 "lead": "On the 5-minute chart it's about break-even. On slower charts the long side makes money, but random long entries in "
         "the same uptrend, with the same stop and 2R target, made just as much.",
 "stats": [["446", "trades, SPY 5-minute"], ["35%", "win rate"], ["+0.01R", "average per trade"],
           ["+0.44R vs +0.47R", "4-hour longs vs random longs"]],
 "table": {"head": ["Test", "Trades", "Avg R"],
           "rows": [["SPY 5-minute, both sides", "446", "+0.01R"],
                    ["QQQ 5-minute, both sides", "511", "+0.03R"],
                    ["NVDA / TSLA / AMD 5-minute", "~530 each", "&minus;0.15 / &minus;0.05 / +0.05R"],
                    ["10 stocks, 4-hour, longs", "355", "+0.44R (random +0.47R)"],
                    ["10 stocks, daily, longs", "222", "+0.35R (random +0.15R, &plusmn;0.2R by seed)"]]},
 "notes": ["Shorts lost on every slower chart (&minus;0.25R on 4-hour and daily).",
           "Going flat at 4:00 made it worse (&minus;0.07R): it cuts the winners. Overnight gaps caused 10 to 14R losses on single stocks.",
           "A market-regime filter and an RVOL filter didn't help.",
           "The long-side profit comes from being long these stocks in a bull market, not from the pullback and volume trigger."],
 "how": TV_GRID,
},
{
 "path": "setups/fib-ote.html", "name": "Fibonacci OTE", "group": "Setups",
 "verdict": "none", "chip": "No edge vs random",
 "headline": "No better than a random entry on the same impulse",
 "lead": "Run with the indicator's own rules on the 1-hour chart, the timeframe it's taught on, the 0.702 limit made almost exactly "
         "what a random entry made while the same impulse was armed, with the same stop and targets.",
 "stats": [["892", "trades, 1-hour"], ["34%", "win rate"], ["+0.02R", "average per trade"],
           ["&minus;0.01R", "random entries, same stop and targets"]],
 "table": {"head": ["Version", "Trades", "Avg R"],
           "rows": [["Site default, limit at 0.702", "892", "+0.02R"],
                    ["Limit at 0.618", "984", "+0.01R"],
                    ["Limit at 0.786", "780", "+0.04R"],
                    ["Longs only, 0.786", "369", "+0.16R (random longs +0.07R)"],
                    ["Shorts, any version", "", "&minus;0.01 to &minus;0.07R"],
        ["Level filter on, longs (32 tickers)", "84", "+0.67R (random longs +0.05R)"],
        ["Level filter on, shorts (32 tickers)", "77", "+0.03R"]]},
 "notes": ["SPY and QQQ together lost &minus;0.07R. Four of the 12 tickers were negative, NVDA worst at &minus;0.40R.",
           "By year: &minus;0.17, &minus;0.07, +0.01, +0.10, &minus;0.07 and +0.25R. No steady pattern.",
           "The long side at 0.786 sits about 0.09R above random. That's possible, not proven, and it's the same pattern as "
           "other long-only trend rules on hand-picked winners in a bull market.",
           "The one thing that helped: a support or resistance level near the OTE zone. With 15-bar pivot levels from the 1-hour and 4-hour charts, kept after a break as the opposite type (support turned resistance), and one of them within 15% of the impulse of the 0.618 to 0.786 zone, longs made +0.67R over 84 trades on 32 stocks and ETFs, against +0.05R for random longs. It held on 20 tickers the first test never saw. Shorts stayed flat. It's a small sample, so it's an off-by-default setting in the indicator, not the page's rule.",
         "Re-run Nov 28, 2026 with the fixed indicator (a break the other way no longer touches an open trade, and the new "
           "direction is measured from the swing the break started at). The old run made +0.02R over 856 trades."],
 "how": LOCAL + " Trades managed on 5-minute bars inside each hour.",
},
{
 "path": "setups/ict-made-simple.html", "name": "ICT Made Simple", "group": "Setups",
 "verdict": "none", "chip": "No edge on stocks",
 "headline": "The video's rules made money on Bitcoin and lost on US stocks",
 "lead": "We coded the video's own rules, and they take both of its Bitcoin trades. On Bitcoin, the video's market, they "
         "made money, but only 28 trades since 2016. Across every liquid US stock they lost, and they lost on every intraday pairing.",
 "stats": [["26,629", "trades, whole US market, daily / weekly"], ["26%", "win rate"], ["0.93", "profit factor"],
           ["&minus;0.05R", "average per trade", "neg"]],
 "table": {"head": ["Market", "Chart &rarr; HTF", "Trades", "Avg R"],
           "rows": [["Bitcoin, the video's market", "Daily &rarr; weekly", "28", "+2.45R, no costs"],
                    ["Every liquid US stock", "Daily &rarr; weekly", "26,629", "&minus;0.05R"],
                    ["12 tickers", "Daily &rarr; weekly", "137", "+0.30R"],
                    ["12 tickers", "4-hour &rarr; daily", "233", "+0.05R"],
                    ["12 tickers", "1-hour &rarr; daily", "994", "&minus;0.02R"],
                    ["12 tickers", "15-minute &rarr; 4-hour", "3,452", "&minus;0.18R"],
                    ["12 tickers", "5-minute &rarr; 1-hour", "9,052", "&minus;0.17R"]]},
 "notes": ["On Bitcoin it won 13 of 28 trades for +68.6R in total, almost all of it from longs (14 trades, +62.4R). That is "
           "too few trades to call an edge.",
           "On US stocks it made +0.02R a trade before June 2024 and lost &minus;0.13R after. Longs made +0.07R; shorts lost "
           "&minus;0.18R. Only 1,206 of 2,622 stocks came out positive.",
           "The 12-ticker daily / weekly row (+0.30R) rests on 137 trades and lost after June 2024 (&minus;0.08R).",
           "The earlier test used our indicator's old numbers (2-candle swings, a 0.1 ATR stop buffer, a minimum gap size, "
           "breaker retest entries) and lost &minus;0.08R on the whole market."],
 "how": ("The video's rules, as the indicator now runs them by default: closed higher-time-frame candles, 3-candle swings "
         "(the video's \"I like three\"), MSB and MSS on closes, POIs (order blocks, breakers, any fair value gap) in discount "
         "for longs and premium for shorts. On the chart: a low taken, then a close through the high (the MSS), entry on that "
         "close, stop at the low before the turn, target the external range liquidity, skipped under 1.5R. A stopped trade "
         "counts as a new low taken. Ours: 12 POIs kept and a 60-bar wait after a POI tag. It takes both of the video's "
         "trades: the April 2025 long and the May 2026 short on Bitcoin. Bitcoin: the indicator in TradingView on Coinbase "
         "daily bars, 2016 to Nov 2026, no costs. Stocks: every liquid US stock, delisted ones included, daily bars, 2021 to "
         "Nov 2026, 5 bp a side. Intraday: 1-minute bars on SPY, QQQ and 10 large-cap stocks, Nov 2021 to Nov 2026, 0.5 bp a "
         "side. The stop wins when stop and target share a bar, and a gap past the stop fills at the open."),
},
{
 "path": "setups/ready-aim-fire.html", "name": "Ready, Aim, Fire", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "On NQ with real order flow, no better than random entries",
 "lead": "We tested the video's rules on a year of NQ futures, using every trade to find the big orders that fail at a level. "
         "The test took both of the video's trades, the Nov 13 winner and the Nov 12 loser. Over the year, 797 trades broke even "
         "(&minus;0.01R each), and random entries with the same stop and target did the same.",
 "stats": [["797", "trades, NQ 5-minute, 1 year"], ["33%", "win rate"], ["&minus;0.01R", "average per trade", "neg"],
           ["+0.01R", "random entries, same stop and target"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Random entries"],
           "rows": [["The video's rules (break and retest, or a pullback with the trend)", "797", "&minus;0.01R", "+0.01R"],
                    ["Trend days only (Ready says up or down)", "410", "+0.12R", "+0.01R"],
                    ["Balance days only", "387", "&minus;0.15R", "+0.01R"],
                    ["Only after a break of the level", "498", "+0.04R", "+0.11R"],
                    ["No Ready step (any day, either side)", "986", "&minus;0.01R", "&minus;0.02R"]]},
 "notes": ["The video's trade, MNQ 5-minute on Nov 13, 2026: the 9:35 candle broke the overnight low (28,243), the 9:40 candle "
           "pushed back above it with a 54-lot NQ buyer (his 549-lot MNQ order is the same size) and closed under it. The test shorted 28,195.25 with the stop at 28,305.50, just past "
           "the high, inside his own 28,292 to 28,360 range, and hit the next level, the prior day's value area low, at 10:01: +1.2R. "
           "His target, the prior day low near 28,000, was hit too.",
           "The video's loser a day earlier (Nov 12): a short at the prior day's POC (28,368) after big buyers failed there. "
           "The test took it at 28,329 and was stopped out at 9:54, as in the video.",
           "On trend days the trades made +0.12R against +0.01R for random entries, in both halves of the year. That's the video's "
           "own Ready step, but our trend rule and 410 trades aren't enough to call it an edge.",
           "Untested: the composite high-volume nodes and gamma levels he also uses, his read of how fast the rejection is, and "
           "ES. Only 9:30 to noon ET could be tested, because the trade data covers the morning."],
 "how": ("NQ futures, 279 days from Oct 2025 to Nov 2026, every trade (Databento, CME aggressor side), overnight bars from 18:00. "
         "Ready: up when the last daily close is above its 20-day average and that average is rising, down for the mirror, else "
         "balance (ours); with a trend only trades its way, in balance both ways. Aim: the prior day's full-session volume "
         "profile (POC, 70% value area), prior day high and low, overnight high and low, session VWAP. Fire on 5-minute candles: "
         "a candle trades through a level and closes back on the trade side, with a big order on the wrong side of the level "
         "(20 lots or more and the session's top 0.5%, ours), entry at that close. Stop 2 ticks past the candle or the big order, "
         "at least 50 ticks (his number). Target the nearest level of the next two that is at least 1:1, else no trade (the video). "
         "No stop moves, one trade at a time, entries until noon. 1 tick a side in costs. Random entries: 10 per trade, a random "
         "5-minute close the same morning, same side, stop and target distances."),
},
{
 "path": "setups/ten-am-orb.html", "name": "The 10 AM ORB", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "On a year of ES, waiting for 10:00 did no better than random entries",
 "lead": "We coded the video's rules on 13 months of ES 5-minute bars: the 15-minute range, nothing before 9:45, a reaction "
         "candle off the range high, low or 50% from 10:00 to 10:30 in the direction of the bias, the stop past that candle, "
         "break-even at 1R, a 2R target, and no trading on high-impact news or FOMC days. It took 85 trades, won 26% and lost "
         "0.07R a trade after costs. Random entries in the same window, same side and stop, lost 0.06R.",
 "stats": [["85", "trades, ES 5-minute, 13 months"], ["26%", "win rate"], ["&minus;0.07R", "average per trade, after costs", "neg"],
           ["&minus;0.06R", "random entries, same window, side and stop"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Random entries"],
           "rows": [["The video's rules, news days skipped", "85", "&minus;0.07R", "&minus;0.06R"],
                    ["The same rules on high-impact news days", "95", "&minus;0.03R", "+0.03R"],
                    ["&nbsp;&nbsp;days with a 10:00 release", "43", "&minus;0.09R", "&minus;0.10R"],
                    ["&nbsp;&nbsp;days with an 8:30 release only", "43", "+0.06R", "+0.18R"],
                    ["&nbsp;&nbsp;FOMC days", "13", "+0.02R", "+0.15R"],
                    ["All days, news or not", "180", "&minus;0.05R", "&minus;0.02R"],
                    ["Range days (no break by 10:30), news skipped", "19", "&minus;0.17R", "&minus;0.19R"],
                    ["Plus the shakeout into 11:00 (10:50 to 11:05)", "91", "&minus;0.11R", "&minus;0.04R"],
                    ["Bias = yesterday's direction, news skipped", "95", "&minus;0.02R", "+0.09R"],
                    ["No bias, either side (the coach's old way)", "133", "+0.10R", "+0.12R"],
                    ["3R target instead of 2R, news skipped", "85", "&minus;0.06R", "&minus;0.08R"]]},
 "notes": ["The test takes the video's Nov 20, 2026 short: the 10:10 candle rejected the range high and the test sold "
           "7,170 at 10:15 with the stop at 7,193; the 2R target, 7,124, was hit by 10:25, next to her 7,125.50 key level.",
           "On Nov 24 it shorted 7,196.50 at 10:21 after the 10:00 rejection, with the stop above the 10:15 candle at 7,230.25; "
           "price reached her 7,169.25 key level (0.8R) but not 2R, and the trade closed at break-even. On Nov 23 our bias said "
           "down after a news-driven gap up, so it skipped her 50% long; without the bias it bought the 50% reaction at 10:00 "
           "(7,249, stop 7,220.50) and made 2R.",
           "Skipping the news days didn't help here: on the days she says to skip, the same rules lost a little less "
           "(&minus;0.03R against &minus;0.07R). Days with a 10:00 release, which lands inside the entry window, were the "
           "weakest group, but at 43 trades that's within luck. FOMC days are only 13 trades.",
           "The bias is the hard part. The video never says how the larger point of view is set, so we tried two simple ones "
           "(yesterday's close against its 20-day average, and yesterday's direction): both did no better than random, and "
           "taking either side did slightly better than either bias.",
           "85 trades over 13 months is a small sample, and the video's custom key levels and trend bands can't be coded, so "
           "this tests the clock and the range, not her coach levels."],
 "how": ("ES front-month futures, Oct 6, 2025 to Nov 25, 2026 (286 sessions), 1-minute bars from Databento built into 5-minute "
         "bars. News days: every US high-impact event on the TradingView calendar, from our economic-calendar database "
         "(146 of the days), plus FOMC decisions. The rules: the 9:30 to 9:45 range high, low and 50%; a 5-minute reaction candle "
         "that touches one of those levels (within 1 point or 5% of the range, ours) and closes back on the bias side, from the "
         "9:55 candle to the 10:25 candle; entry a tick past that candle from 10:00 to 10:30, filled on 1-minute bars; stop a tick "
         "past its other end. Ours, where the video gives no number: the bias (yesterday's close against its 20-day average), "
         "one trade a day, break-even at 1R, a 2R target, out at noon. Costs: a tick of slippage each side and $4.50 a round "
         "trip. Random entries: 50 per trade, the open of a random 1-minute bar from 10:00 to 10:29 the same day, same side, "
         "stop distance and exits."),
},
{
 "path": "setups/the-strat.html", "name": "The Strat", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "Sector breaks backed by their group did no better than random weeks",
 "lead": "We coded the video's weekly simultaneous break on the 11 SPDR sector ETFs and SMH: when at least half of a sector's top stocks "
         "take last week's high (or low) on the first day of the week and the ETF closes through its own level, buy (or short) the ETF, "
         "stop at the other side of the week, target the old range extreme. Over five years that took 576 trades and lost a little, "
         "about the same as random weeks with the same stop and target.",
 "stats": [["576", "trades, 12 sector ETFs, 5 years"], ["37%", "win rate"], ["&minus;0.08R", "average per trade (trimmed)", "neg"],
           ["&minus;0.04R", "random weeks, same ETFs, stop and target"]],
 "table": {"head": ["Version", "Trades", "Avg R (trimmed)", "Avg %", "Random weeks"],
           "rows": [["Half the group breaks, out by Friday", "576", "&minus;0.08R", "+0.06%", "&minus;0.04R, +0.10%"],
                    ["70% of the group breaks", "319", "&minus;0.01R", "+0.15%", "&minus;0.03R, +0.13%"],
                    ["Hold up to 4 weeks", "576", "&minus;0.28R", "&minus;0.10%", "&minus;0.18R, +0.16%"]]},
 "notes": ["The test takes the video's trade: energy (XLE) on Monday, Oct 5, 2026, long at 63.45 over last week's 62.95 high with six of the "
           "video's eight energy stocks through their highs that day (all eight by Tuesday), stop 62.04, target 66.17 (the video's magnitude). It closed the week at "
           "65.08, +1.16R. Our indicator marks the same bar in TradingView.",
           "Rules beat random weeks in 12 of 30 random draws: a coin flip. Asking for 70% of the group did slightly better than random "
           "(18 of 30), still within luck.",
           "Average R is trimmed (2.5% off each end) because a few random days with a close right at the day's low make a tiny stop and "
           "a huge R. Untrimmed, random weeks look far better (+0.83R) for that reason alone.",
           "Not tested: time frame continuity on its own (the other kind of evidence in the video), the 11:00 entry, and the stock picking "
           "inside a sector. The groups are today's top holdings, so older years carry some survivorship bias."],
 "how": ("Daily bars, Nov 22, 2021 to Nov 16, 2026: the 11 SPDR sector ETFs and SMH, and 18 to 20 of each one's largest holdings "
         "(for energy, the video's eight: XOM, CVX, COP, EOG, OXY, PR, SM, APA). The video's rules: last week's high or low is the trigger; "
         "a correlated group breaking it at the same time is the evidence; stop past the other side of the current week; target the "
         "broadening formation's extreme. Ours, because the video doesn't say: \"at the same time\" = at least half the group breaks on "
         "the week's first trading day; entry = the ETF's close that day, only if it also closed through its own level (the video enters "
         "around 11:00, which daily bars can't show); the broadening formation = the 26-week high and low; out at the stop, the target or "
         "the week's last close; stop first when a day touches both. Random weeks: same ETF, side and count, a random week, the same "
         "stop and target rules, 30 draws."),
},
{
 "path": "setups/silver-bullet.html", "name": "Silver Bullet", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "On a year of NQ and ES, the video's result held: it lost, like random entries",
 "lead": "We ran the indicator's exact rules on a year of NQ and ES 1-minute futures, overnight hours included. On NQ the "
         "three windows took 320 trades, won 29% and lost 0.10R a trade after costs; random entries in the same windows, with "
         "the same stop and target, lost 0.07R. On ES they lost 0.26R a trade, the same as the other 20 hours and close to "
         "random entries (&minus;0.20R).",
 "stats": [["320", "trades, NQ 1-minute, 1 year"], ["29%", "win rate"], ["&minus;0.10R", "average per trade, after costs", "neg"],
           ["&minus;0.07R", "random entries, same windows, stop and target"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Random entries"],
           "rows": [["The three windows, NQ 1-minute", "320", "&minus;0.10R", "&minus;0.07R"],
                    ["London, 3 to 4 am", "123", "&minus;0.28R", "&minus;0.07R"],
                    ["AM, 10 to 11 am", "104", "&minus;0.03R", "&minus;0.09R"],
                    ["PM, 2 to 3 pm", "93", "+0.07R", "&minus;0.05R"],
                    ["The other 20 hours (Hour Scan)", "2,273", "&minus;0.18R", None],
                    ["NQ 5-minute, the three windows", "46", "&minus;0.37R", "&minus;0.22R"],
                    ["ES 1-minute, the three windows", "315", "&minus;0.26R", "&minus;0.20R"],
                    ["ES London, 3 to 4 am", "109", "&minus;0.39R", "&minus;0.20R"],
                    ["ES AM, 10 to 11 am", "123", "+0.02R", "&minus;0.03R"],
                    ["ES PM, 2 to 3 pm", "83", "&minus;0.51R", "&minus;0.45R"],
                    ["ES, the other 20 hours (Hour Scan)", "2,047", "&minus;0.26R", None],
                    ["ES 5-minute, the three windows", "47", "&minus;0.17R", "&minus;0.33R"]]},
 "notes": ["The video's chart, ES 5-minute on Oct 12, 2026: the same rules on our ES data mark a swing low swept in the "
           "AM window (10:05, 7,853) and in the PM window (14:05, 7,849.50), and no trade, as in the video.",
           "The indicator, Silver Bullet [GBB], run in TradingView on ES 5-minute gave the same setups as our test code "
           "on Nov 20 to 25, 2026, down to the entry, stop and target (a 2:40 pm long on Nov 20 lost 1.02R).",
           "On NQ 69% of the trades hit the stop, on ES 71% (the video: 73%). Of the setups whose order never filled, 60 of 72 "
           "on NQ and 53 of 66 on ES would have reached the target first (the video: about 3 in 4).",
           "On NQ only 3 of the 23 hours made money: 2 am (+0.14R), 2 pm (+0.07R) and 4 am (+0.01R); on ES, 8 am, 10 am and "
           "3 pm, by less than 0.06R. With about 100 trades an hour, that's within luck. ES stops are small (4 to 9 points), "
           "so costs take 0.13R a trade there: before costs the ES windows lost 0.13R.",
           "Untested: a market entry at the sweep (the video's idea), the Dow and gold futures, and the 16 years of the "
           "video's own test."],
 "how": ("NQ and ES futures, about 295 days each from Oct 2025 to Nov 2026, 1-minute bars from 18:00 to 17:00 (Databento). The rules are the "
         "indicator's defaults, run bar by bar: windows 3:00, 10:00 and 14:00 New York; liquidity from swing highs and lows "
         "(5 bars each side, kept 300 bars), Asia 20:00 to 24:00, London 2:00 to 5:00, the previous day and the hour before "
         "the window; the window's first sweep per side; a gap the other way with a middle body of at least 1 ATR(14) and a gap "
         "of at least 0.1 ATR, inside the window and after the sweep; a limit at the near edge, filled on a trade a tick through "
         "it; stop a tick past the sweep's extreme; target the nearest untouched level at 1.5R or more, else skipped, 2R if none; "
         "out at the target, the stop (both in one bar is the stop) or an hour after the window; one trade per window; the first "
         "5 days skipped. Costs as in the video: 2 ticks of slippage and $4.50 a round trip per contract. Random entries: 20 per "
         "trade, the open of a random 1-minute bar in the same window after the setup appeared, same side, stop and target "
         "distances and time stop."),
},
{
 "path": "setups/look-above-and-fail.html", "name": "Look Above and Fail", "group": "Setups",
 "verdict": "none", "chip": "Worse than random entries",
 "headline": "On NQ with real order flow, it lost more than random entries",
 "lead": "We tested the video's rules on a year of NQ futures, using every trade to see the big orders and the buying or selling "
         "past the value area edge. The test took the video's own trade, but over the year about four in five trades were stopped out, "
         "and the setup did worse than random entries with the same stops.",
 "stats": [["874", "trades, NQ 2-minute, 1 year"], ["20%", "win rate"], ["&minus;0.33R", "average per trade", "neg"],
           ["&minus;0.15R", "random entries, same days and stop size"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Random entries"],
           "rows": [["Half at POC, stop to break even, rest at the other side", "874", "&minus;0.33R", "&minus;0.15R"],
                    ["Out full at the other side (his choppy-day exit)", "790", "&minus;0.46R", "&minus;0.26R"],
                    ["Same, stop at least 15 points (his usual NQ stop)", "757", "&minus;0.23R", "&minus;0.19R"],
                    ["Same, big trades 75 lots and up", "673", "&minus;0.36R", "&minus;0.27R"]]},
 "notes": ["The video's trade, NQ 2-minute on Oct 21, 2026: buyers pushed over the value area high at 10:02 with 66, 76 and 87-lot "
           "market orders, then price fell back under it. The test shorted 29,901.75 at 10:04, stop 29,924.25 just past the big "
           "trades, and hit the value area low 94 seconds later: +2.5R.",
           "Untested: the trend filter (he judges a balanced day by eye from the profile's shape), news times, and the conservative "
           "retest entry. Only 9:30 to noon ET could be tested, because the trade data covers the morning. ES wasn't tested."],
 "how": ("NQ futures, 273 days from Oct 2025 to Nov 2026, every trade (Databento, CME aggressor side). The developing regular-hours "
         "profile in ticks, 70% value area, recalculated every 2 minutes, trades from 10:00 (the video). Look above: price trades past "
         "the value area high with a big buy order past it (40 lots or more in one order, ours) or net buying of at least a quarter "
         "of the volume traded there (ours), then trades back inside within 4 minutes (ours): short at the first price back inside. Stop 2 ticks "
         "past the highest big order, or past the high; half the poke if that leaves under 2R; no trade under 2R to the other side "
         "(the video). Three stops in a day and it's done. Mirror for look below. 1 tick a side in costs, R capped at +10R. Random "
         "entries: 10 per trade, a random second the same morning, same side, stop size and targets."),
},
{
 "path": "setups/heatmap-scalp.html", "name": "Heatmap Scalp", "group": "Setups",
 "verdict": "none", "chip": "Breaks even",
 "headline": "With real order flow it breaks even, no clear edge",
 "lead": "We tested the video's rules on NQ futures with real buy and sell market orders: higher lows above VWAP, a pullback "
         "where heavy selling stops moving price and the next minute is net buying, a 20-point stop, 2:1, cut early, add on a "
         "pullback. It broke even. The order-flow trigger did better than the same pullbacks without it, but not by enough to trust.",
 "stats": [["163", "trades, NQ 1-minute, 279 days"], ["29%", "win rate"], ["&minus;0.01R", "average per trade"],
           ["&minus;0.04R", "random entries, same stop and target"]],
 "table": {"head": ["Version", "Rules", "Random entries"],
           "rows": [["The video's rules (20-point stop, 2:1)", "&minus;0.01R (163)", "&minus;0.04R"],
                    ["Same pullbacks, no order-flow trigger", "&minus;0.08R (727)", ""],
                    ["40-point stop (his wider NY stop)", "+0.03R (159)", "+0.01R"],
                    ["Heavier selling (2x average)", "+0.02R (85)", "&minus;0.07R"],
                    ["Lighter selling (1x average)", "&minus;0.01R (254)", "&minus;0.07R"]]},
 "notes": ["163 trades is a small sample: the likely range for the average runs from about &minus;0.20R to +0.18R. Nothing here is "
           "clearly better than random.",
           "Adds almost never happened (1 in 163): by the time a second trigger came, the trade had usually hit its stop or target.",
           "Not tested: the resting limit orders (the heatmap's bright bars), &ldquo;the bid holds&rdquo; and exiting before the wall. "
           "That needs order-book data. Also not tested: London and ES. Our data covers 9:30 to noon New York on NQ.",
           "Our earlier chart-only version on QQQ and SPY (wick into VWAP, 0.08% stop, target at the high of day) lost &minus;0.11R over "
           "2,344 trades."],
 "how": ("NQ futures 1-minute bars and footprints with the real CME buy and sell side (Databento), Oct 2025 to Nov 2026, 279 days, "
         "entries 9:30 to noon New York. Rules from this page's indicator: long when price is above VWAP (from 9:30) and the last two "
         "swing lows rise (5 bars left, 2 right, ours); short is the mirror with lower highs. A minute in the pullback zone (within 5 points "
         "of VWAP or the last swing low, ours) with sell volume over buy volume by at least 1.5x the last 20 minutes' average (ours), then "
         "a minute that holds its low and is net buying: buy its close. Stop 20 points, target 2:1, out early on another heavy-selling "
         "minute while under water, add once on a new trigger in profit with the stop under VWAP, three trades a day, two losses on one "
         "side ends that side. 0.5 points a lot round trip. Random entries: 20 per rules trade at random minutes and sides, same stop, "
         "target and cut-early rule."),
},
{
 "path": "setups/three-candle-crt.html", "name": "3-Candle CRT", "group": "Setups",
 "verdict": "none", "chip": "No edge",
 "headline": "Near zero on every timeframe",
 "lead": "Without TradingView's bar magnifier it looked great on QQQ 15-minute: +0.21R and a 57% win rate. With the magnifier on, "
         "which checks what happened inside each bar, it lost.",
 "stats": [["537", "trades, QQQ 15-minute"], ["43%", "win rate"], ["&minus;0.09R", "average per trade", "neg"],
           ["+0.21R", "the same test without the bar magnifier"]],
 "table": {"head": ["Market and chart", "Trades", "Avg R"],
           "rows": [["QQQ 15-minute", "537", "&minus;0.09R"],
                    ["QQQ 30-minute", "830", "+0.05R"],
                    ["QQQ 1-hour", "436", "&minus;0.04R"],
                    ["SPY 30-minute", "770", "&minus;0.01R"],
                    ["SPY 1-hour", "", "+0.01R"]]},
 "notes": ["Shorts on QQQ did a little better (+0.09R on 30-minute, +0.11R on 1-hour), but not on SPY or on 15-minute. A lead, not a plan.",
           "This is an approximation: a direct break only (the page's default is a 1-minute rebreak) and a simplified 1-hour bias."],
 "how": TV_GRID,
},
{
 "path": "setups/fashionably-late.html", "name": "Fashionably Late", "group": "Setups",
 "verdict": "none", "chip": "No edge after costs",
 "headline": "A small edge before costs, gone after them",
 "lead": "Before costs it made about +0.06R a trade on SPY. Spread and commission take more than that, and on other timeframes "
         "and on single stocks it was flat.",
 "stats": [["848", "trades, SPY 5-minute"], ["28%", "win rate"], ["&minus;0.18R", "average after 1 bp a side", "neg"],
           ["+0.06R", "average before costs"]],
 "table": {"head": ["Test", "Avg R"],
           "rows": [["SPY 1-minute", "&minus;0.09R"], ["SPY 5 / 15 / 30-minute", "+0.01 / +0.02 / &minus;0.01R"],
                    ["QQQ 5 / 15-minute", "&minus;0.01 / +0.01R"], ["10 stocks 5 / 15 / 30-minute", "&minus;0.03 / &minus;0.02 / +0.02R"]]},
 "notes": ["Tested on 5-minute and slower bars. The page teaches it on the 2-minute chart, which the test couldn't use, and "
           "faster charts only make costs a bigger share of each trade."],
 "how": TV_GRID,
},
{
 "path": "setups/pmh-break.html", "name": "PMH Break", "group": "Setups",
 "verdict": "none", "chip": "Worse than random entries",
 "headline": "The video's rules lost a little, and random entries made a little",
 "lead": "We ran the video's rules on every gap-up stock that opened above yesterday's high for five years. "
         "3,661 trades lost 0.04R each on average, while random entries on the same days, with the same stop size and holding time, made 0.08R.",
 "stats": [["3,661", "trades, 2-minute, 1,505 stocks"], ["34%", "win rate"], ["&minus;0.04R", "average per trade", "neg"],
           ["+0.08R", "random entries, same days, same stop and hold"]],
 "table": {"head": ["Entry time", "Trades", "Avg R"],
           "rows": [["The 9:30 candle", "2,171", "+0.01R"], ["9:32 to 9:40", "701", "&minus;0.11R"],
                    ["9:42 to 10:00", "376", "&minus;0.06R"], ["After 10:00", "413", "&minus;0.17R"]]},
 "notes": ["The test takes all three of the video's trades at its prices: RKLB May 8 at 88.18 (stop 85.86), ARM May 21 at 272.55 "
           "(stop 265.99) and RGTI May 22 at 23.79 (stop 22.65), all on the 9:30 candle. They made +2.8R, +1.6R and +1.0R.",
           "The first candle of the day is the only slot that broke even. Later breaks lost more the later they came.",
           "Before June 2024: 1,346 trades, +0.02R. After: 2,315 trades, &minus;0.08R. Most trades ended on a close back under the "
           "premarket high (1,521) or under the 9 EMA (1,123); 800 hit the stop.",
           "Our two calls don't change the result. Counting the premarket high from 4:00 instead of 7:00: 3,626 trades, &minus;0.05R vs "
           "random +0.07R (it misses the video's RGTI trade). Also skipping days when SPY is red at the break: 2,679 trades, &minus;0.05R vs "
           "random +0.08R (it misses the video's ARM trade).",
           "The catalyst and the sector are judgement calls the test can't make, so it took every stock that passed the price rules."],
 "how": ("1-minute bars from 4:00 to 16:00, Dec 2021 to Nov 2026, built into 2-minute candles. Every US stock that gapped up at least 3% "
         "and opened above yesterday's high and the prior close, at $5 or more, trading $20M a day or more: 38,208 days. "
         "The video's rules: a 2-minute candle closes above the premarket high (7:00 to 9:29, the start is ours) on volume 3 standard "
         "deviations above the same 2-minute slot over the last 5 days, green with an upper wick no bigger than half the body, SPY's daily "
         "close above its 10 and 20 SMA. Only the first close above the level counts, no 60-day high within 3% above (ours), breaks until "
         "11:28 (ours). Entry at the candle's close, stop 1 cent under its low, half off at the open plus 1 daily ATR, the rest out on the "
         "first 2-minute close under the 9 EMA, everything out on a close back under the premarket high or at 15:58 (ours). 2 bp a side for "
         "the spread, results in R capped at +10R. Random entries: a random 2-minute bar the same morning, same stop size in %, held the same "
         "number of bars. This page's indicator uses the same rules."),
},
{
 "path": "setups/hitchhiker-scalp.html", "name": "Hitchhiker Scalp", "group": "Setups",
 "verdict": "none", "chip": "Break-even",
 "headline": "Break-even over 16,136 trades",
 "lead": "The site's indicator at its default settings, run on the 2-minute chart with the 70/30 exit, roughly paid for its costs and no more.",
 "stats": [["16,136", "trades, 2-minute"], ["46%", "win rate"], ["1.01", "profit factor"], ["+0.006R", "average per trade"]],
 "table": {"head": ["Version", "Trades", "Avg per trade", "Before / after Jun 2024"],
           "rows": [["Defaults", "16,136", "+0.006R", "+0.017 / &minus;0.006"],
                    ["First hour only", "8,382", "+0.026R", "+0.009 / +0.043"],
                    ["Strong volume (2.5&times;)", "7,625", "+0.017R", "+0.021 / +0.013"],
                    ["First hour + strong volume", "6,663", "+0.030R", "+0.032 / +0.027"],
                    ["Skip chop + daily mid-range", "7,551", "+0.005R", "+0.023 / &minus;0.012"]]},
 "notes": ["First-hour entries after a strong-volume move were the steadiest version, but +0.03R per trade is about the size of a slightly worse fill, and it drops to about zero at 1 bp a side in costs.",
           "The test can't pick stocks in play the way the page asks, so it ran on the same 10 large-cap stocks plus SPY and QQQ every day.",
           "The full breakdown by side, time of day, year and stock is in the blog post <a href=\"/blog/does-the-hitchhiker-scalp-work.html\">Does the hitchhiker scalp work?</a>"],
 "how": ("5 years of 2-minute bars, Nov 2021 to Nov 2026, on SPY, QQQ and 10 large-cap stocks (AAPL, AMD, COIN, GOOG, "
         "HOOD, META, MSFT, MU, NVDA, TSLA). This page's indicator ported line for line at its default settings: entry a tick "
         "past the prior bar, stop on a close past the 21 EMA, 70% trimmed and 30% trailed, flat at the close. 0.5 bp a side "
         "for the spread, results in R capped at &plusmn;10R. Trades before June 2024 are the training half, after it the holdout."),
},
{
 "path": "setups/volume-profile-system.html", "name": "Volume Profile System", "group": "Setups",
 "verdict": "none", "chip": "No edge",
 "headline": "All three setups land at break-even or worse",
 "lead": "Almost 15,000 trades across the prior-close bounce, the value-area reversal and the value-area breakout, and none of "
         "them made money.",
 "stats": [["14,779", "trades, 5-minute"], ["38%", "win rate"], ["0.98", "profit factor"], ["&minus;0.01R", "average per trade"]],
 "table": {"head": ["Setup", "Avg R"],
           "rows": [["Prior-close bounce", "&minus;0.09R"], ["Value-area breakout", "+0.01R"], ["Value-area reversal", "0.00R"]]},
 "how": LOCAL,
},
{
 "path": "setups/volume-sr-rejection.html", "name": "Volume S/R Rejection", "group": "Setups",
 "verdict": "none", "chip": "Loses",
 "headline": "Wins 62% of the time and still loses",
 "lead": "A high win rate isn't an edge. The winners were small and the losers weren't, so it lost a fifth of its risk on "
         "every trade.",
 "stats": [["119,572", "trades, 5-minute"], ["62%", "win rate"], ["0.78", "profit factor"], ["&minus;0.20R", "average per trade", "neg"]],
 "notes": ["This is an approximation of the page's rules, so treat it as a first look."],
 "how": LOCAL,
},
{
 "path": "setups/vwap-reversal.html", "name": "VWAP Reversal", "group": "Setups",
 "verdict": "mixed", "chip": "Beat random, still lost",
 "headline": "With the video's rules it beat random entries but still lost after costs",
 "lead": "We coded the video's three signals on five years of 5-minute bars for 32 stocks and ETFs: a tag of the second VWAP band "
         "at an old high or low, a failure test back through that level, and a shooting star or hammer on that bar, with a 2:1 "
         "target. It took 5,162 trades and lost 0.08R a trade after costs. Random entries with the same stop and target lost "
         "0.22R, so the three signals did help, just not enough to pay.",
 "stats": [["5,162", "trades, 32 stocks, 5-minute, 5 years"], ["35%", "win rate"], ["&minus;0.08R", "average per trade, after costs", "neg"],
           ["&minus;0.22R", "random entries, same day, side and stop"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Random entries"],
           "rows": [["The video's rules (OHLC4 VWAP, level within 1% of the band)", "5,162", "&minus;0.08R", "&minus;0.22R"],
                    ["Shorts (the video's side)", "2,433", "&minus;0.08R", None],
                    ["Longs (our mirror)", "2,729", "&minus;0.07R", None],
                    ["Level within 0.25% of the band", "4,258", "&minus;0.09R", "&minus;0.24R"],
                    ["VWAP from (high + low + close) / 3", "5,070", "&minus;0.08R", "&minus;0.23R"]]},
 "notes": ["The test takes the video's AMD trade (Jun 22, 2026): at 9:55 the 5-minute bar tagged the upper band, poked above the Jun 15 "
           "high of 558.37 and closed back under it as a shooting star. Short 557.50, stop 563.00, and the 2:1 target hit for +1.98R. "
           "The video's chart shows about 557.7, 563.0 and an old high near 558.2.",
           "Before costs it broke even (about +0.01R). The stop sits close, a median 0.31% of the price, so 1 basis point a side takes "
           "almost a tenth of the risk.",
           "Every year from 2022 to 2026 lost between 0.06R and 0.13R a trade; before and after June 2024 both lost 0.08R.",
           "Our indicator, run on TradingView's AMD 5-minute chart, gave the same three trades as the test from Sep 25 to Nov 16, 2026, "
           "down to the entry and stop.",
           "This replaces our first test (11,090 trades, &minus;0.01R), which used the prior day's high and low only and no random benchmark."],
 "how": ("5-minute regular-hours bars, Nov 2021 to Nov 2026, our 32 default stocks and ETFs, 1 bp a side, R capped at +10. "
         "The video's rules: session VWAP with OHLC4 as the source and the second band (2 standard deviations); price tags the band at an "
         "old level; a failure test through the level that closes back; a shooting star (hammer for longs) on that bar; enter at its "
         "close, stop past the pattern, target 2:1. Ours, because the video doesn't say: the old level is the prior day's or the prior "
         "five sessions' high or low, within 1% of the band; the failure test comes within 3 bars of the tag; a shooting star has an "
         "upper wick at least half the bar and a close in the bottom third; signals from 9:45, one trade at a time, out at the close, "
         "stop first when a bar touches both. Random entries: 10 per trade, a random bar from 9:45 to 3:30 the same day, same side, "
         "the same stop as a share of price and a 2:1 target."),
},
{
 "path": "setups/market-memory.html", "name": "Market Memory", "group": "Setups",
 "verdict": "none", "chip": "Loses",
 "headline": "With the video's rules on 1-minute bars, lost a fifth of its risk per trade",
 "lead": "We coded the video's day two rules on five years of 1-minute bars: John Wick candles at yesterday's high, low and battle "
         "lines, traded to the other side of the box. Only 8% of trades won; 39% were stopped at break even. Random entries did a little worse.",
 "stats": [["1,923", "day-two trades, 1-minute, 5 years"], ["8%", "win rate"], ["&minus;0.20R", "average per trade", "neg"],
           ["&minus;0.24R", "random entries, same days, stop and target"]],
 "table": {"head": ["Days traded", "Trades", "Avg R", "Before costs", "Random entries"],
           "rows": [["Day two only (the video)", "1,923", "&minus;0.20R", "&minus;0.06R", "&minus;0.24R"],
                    ["Every day", "6,542", "&minus;0.14R", "+0.01R", "&minus;0.20R"]]},
 "notes": ["The test takes the video's AMD trade (Dec 23, 2025): short 215.60 on the break of the John Wick candle at the 216 line, "
           "stop 216.27, out at yesterday's low 213.31 for +3.35R.",
           "Trades at the inner battle lines broke even (343 trades, +0.00R) while trades at yesterday's high and low lost "
           "(1,580 trades, &minus;0.24R). The sample at the inner lines is small.",
           "The stop past the John Wick candle is tight (about 0.19% of price), so a cent or two of costs is a big share of the risk."],
 "how": ("1-minute regular-hours bars: AAPL, AMD, COIN, GOOG, HOOD, META, MSFT, MU, NVDA, QQQ, SPY and TSLA from Nov 2021 to Nov 2026, "
         "1 bp a side. Day two: day one's candle at least 0.75 &times; the 20-day ATR open to close, or a gap of 0.5 ATR (ours; the video says "
         "a big candle, ideally with a catalyst). Lines: yesterday's high and low, and the battle lines where price never got back above "
         "(below) after yesterday's high (low), used when at least a fifth of the range inside the box (ours). John Wick candle: a wick into "
         "the line of at least half the bar and a close back in the far half (ours, from the video's 'clear close at the lows'). Entry on "
         "the break of that candle within 3 bars, stop a cent past it, break even after +1R, target the other side of the box (the video). "
         "Each line once a day, entries until 3:30. The breakout-hold and after-noon backside cases weren't tested. Results in R capped at "
         "+10R. Random entries: 10 per trade, a random bar the same day, same side, stop and target sizes. Before June 2024 &minus;0.20R, after it &minus;0.20R."),
},
{
 "path": "setups/micro-range.html", "name": "Micro Range", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "With the video's rules on ES order flow, no better than random entries",
 "lead": "We bought 288 days of ES tick data with the real buy and sell side on every trade and coded the video's plan A and "
         "plan B around micro ranges, with yesterday's value deciding the side. Before costs it made a little; after costs it lost "
         "about the same as random entries with the same stops and targets.",
 "stats": [["897", "trades, ES 1-minute + footprint"], ["49%", "win rate"], ["&minus;0.07R", "average per trade", "neg"],
           ["&minus;0.09R", "random entries, same days, stop and target"]],
 "table": {"head": ["Trades", "Count", "Avg R", "Before costs", "Random entries"],
           "rows": [["All (the video's rules)", "897", "&minus;0.07R", "+0.06R", "&minus;0.09R"],
                    ["Plan A: absorbed flush, reclaim", "485", "&minus;0.03R", "+0.10R", "&minus;0.15R"],
                    ["Plan B: aggressive break of the range", "412", "&minus;0.12R", "+0.03R", "&minus;0.03R"],
                    ["Failed auction inside yesterday's value", "258", "&minus;0.02R", "+0.11R", "&minus;0.19R"],
                    ["Only with daily one time framing", "346", "&minus;0.02R", "+0.13R", "&minus;0.11R"],
                    ["Tick bubbles and absorption, all", "1,026", "&minus;0.09R", "+0.05R", "&minus;0.09R"],
                    ["Tick version, failed auction inside value", "244", "+0.01R", "+0.13R", "&minus;0.13R"]]},
 "notes": ["The test takes the video's trade. Yesterday's value area low came out at 7,391.25 (he read about 7,392) and the point "
           "of control at 7,403.75, inside his 7,405&ndash;7,409 control zone. At 9:40 sellers flushed under the range with a "
           "&minus;968 delta, and at 9:41 the test bought the reclaim at 7,405.25, his fill. The target at the range high was hit at "
           "9:43 for +1.83R; he took about 7,412.",
           "The bright spot is the failed auction inside yesterday's value: about 0.17R better than random, but costs still turn it "
           "slightly negative. Breakouts out of the range did worse than random.",
           "The daily one time framing filter skips the video's own trade: July 30 wasn't one time framing, and he traded it on what he "
           "called a mixed map.",
           "The median stop is 4.5 points, so half a point of costs is a big share of the risk.",
           "We also rebuilt the order flow from the raw ticks: a bubble is a 1-second burst at one price of at least the "
           "previous day's top 1% (about 60 ES contracts), and absorption is a big sell bubble that holds within a tick for "
           "10 seconds. On July 30 it finds the video's trade the way he read it: 182 contracts sold at 7,400.00 at 9:40:45 and "
           "held, then a 70-lot buy bubble at 9:41:03. Overall it changed little. The failed auction inside yesterday's value "
           "broke even after costs and beat random by about 0.14R, and that held with stricter bubbles and 5 to 20 second "
           "holds, but 244 trades is too few to call it an edge."],
 "how": ("ES front-month futures, Oct 6, 2025 to Nov 25, 2026 (288 sessions), 9:30 to 12:00 ET, from Databento CME trades, where every "
         "print carries its real aggressor side. Micro range: 5 to 20 one-minute bars spanning at most 2 &times; the 20-bar average "
         "bar range (ours). Aggressive: a minute's delta at least 1.5 &times; the 20-minute average (ours; the video's big bubbles). "
         "Plan A: an aggressive flush through a range edge, then within 3 bars a close back inside with the delta flipped; stop a tick "
         "past the flush, target the other edge of the range (the video's prior highs). Plan B: an aggressive close out of the range; "
         "stop a tick past that bar, target one range height (ours; the video says the next zone). Side: yesterday's cash value area "
         "(70% of volume, built from 1-minute bars; ours). A range above it allows longs, below it shorts, and inside it only the "
         "failed auction both ways. Entries 9:35 to 11:30, out by 11:59, half a point a round trip for costs. Random entries: 20 per "
         "trade, a random bar the same day, same side, stop and target in R. The heatmap's resting orders and the weekly map can't be "
         "coded from this data, so they're left out."),
},
{
 "path": "setups/atr-band-hybrid.html", "name": "ATR Hybrid Scalp", "group": "Setups",
 "verdict": "none", "chip": "Loses",
 "headline": "Lost on the index ETFs",
 "lead": "Run with the page's indicator rules on QQQ and SPY 5-minute bars in place of MNQ futures, the two playbooks together lost a little.",
 "stats": [["2,108", "trades, 5-minute"], ["43%", "win rate"], ["0.87", "profit factor"], ["&minus;0.04R", "average per trade", "neg"]],
 "notes": ["The page is built for MNQ futures. QQQ and SPY are a stand-in, so a futures test could come out differently.",
           "The loss came from the shorts: 1,645 trades, a 0.70 profit factor, &minus;0.06R. The longs were about break-even: 463 trades, a 1.04 profit factor, +0.02R (+0.12R on SPY, &minus;0.09R on QQQ).",
           "The shorts have no stop, so their R uses the long side&#x27;s yardstick for that candle, 1.5 &times; the previous ATR. An earlier run that gave the shorts a stop lost &minus;0.11R overall."],
 "how": "5 years of 5-minute bars, Nov 2021 to Nov 2026, on QQQ and SPY, run with the same rules as this page&#x27;s indicator at its default settings (prior-day-red filter on). Longs fill at the band; shorts go in at the next open and out at its close. 0.5 bp a side for the spread. Before June 2024 it lost &minus;0.06R a trade, after it &minus;0.02R.",
},
{
 "path": "setups/opening-range-break.html", "name": "Opening Range Break", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "With the video's rules on 2-minute bars, no better than random entries",
 "lead": "We coded the video's rules on five years of 2-minute bars across 33 stocks, including the video's own five. "
         "The rules take all five of its trades, and four of them win. Over 75,424 trades, though, it lost about a sixth of its "
         "risk per trade, the same as random entries with the same stops and exits.",
 "stats": [["75,424", "trades, 33 stocks, 2-minute, 5 years"], ["23%", "win rate"], ["&minus;0.16R", "average per trade", "neg"],
           ["&minus;0.15R", "random entries, same days, stop and exits"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Before costs", "Random entries"],
           "rows": [["The video's rules, all 33 stocks", "75,424", "&minus;0.16R", "+0.01R", "&minus;0.15R"],
                    ["The video's five stocks (MSTR, OKLO, BBAI, SMCI, RGTI)", "9,726", "&minus;0.01R", "+0.04R", "+0.16R"],
                    ["Only breaks on the biggest volume bar since the range", "21,291", "&minus;0.11R", "+0.01R", "&mdash;"],
                    ["Only breaks on 1.5&times; average volume", "29,142", "&minus;0.13R", "+0.03R", "&mdash;"]]},
 "notes": ["The video's five trades, from the same rules: MSTR short Feb 24, 2025 +6.7R, OKLO long Feb 5 +1.2R, BBAI long Feb 5 +4.6R, "
           "RGTI short Feb 11 +4.7R, and SMCI short Feb 20 &minus;0.5R (stopped before the drop).",
           "The stop a few cents past a 2-minute bar is tight (a median of 0.33% of price), so most trades are stopped out, and the "
           "spread and slippage take the small edge before costs.",
           "Filtering for big break volume helped a little but still lost. The video's MSTR and BBAI breaks came on ordinary volume, so the "
           "main test doesn't filter it.",
           "The higher-time-frame story (a catalyst, relative strength, a lost level) can't be coded, so every day is traded."],
 "how": ("2-minute regular-hours bars built from 1-minute data, Dec 2021 to Nov 2026, on MSTR, OKLO, BBAI, SMCI and RGTI (the video's) "
         "and 28 large caps (AAPL, AMD, AMZN, AVGO, BA, COIN, COST, CRM, CRWD, DIS, GOOG, HOOD, IREN, JPM, LLY, META, MSFT, MU, NFLX, NVDA, "
         "PLTR, SNDK, SOFI, TSLA, TSM, UBER, WMT, XOM). The video's rules: a 15-minute range, a 2-minute close through it, the stop 5 cents "
         "past the breakout bar, half off at 1 daily ATR from the low or high of day (2 ATR if the day already ran 1, ours), the rest on the "
         "first close through the 21 EMA, flat at the close (ours), up to two trades a side a day (ours). 2 bp a side for the spread and "
         "slippage. Random entries: 20 random bars on the same days and side, with the same stop and exits."),
},
{
 "path": "setups/macd-continuation-scalp.html", "name": "MACD Continuation Scalp", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "With the video's rules on 1-minute bars, no better than random entries",
 "lead": "We coded the video's 3/9/5 MACD rules on five years of 1-minute bars and on 10,255 stocks in play. Before costs it "
         "came out flat; after costs it lost about a fifth of its risk per trade, the same as random entries with the same stops and exits.",
 "stats": [["47,524", "trades, 12 large caps, 1-minute, 5 years"], ["27%", "win rate"], ["&minus;0.18R", "average per trade", "neg"],
           ["&minus;0.17R", "random entries, same days, stop and exit"]],
 "table": {"head": ["Universe", "Trades", "Avg R", "Before costs", "Random entries"],
           "rows": [["12 large caps and SPY/QQQ, 2021 to 2026", "47,524", "&minus;0.18R", "&minus;0.01R", "&minus;0.17R"],
                    ["Gap-up stocks in play (Gap Give and Go days), 2022 to 2026", "27,531", "&minus;0.27R", "&minus;0.03R", "&minus;0.24R"]]},
 "notes": ["The stop under the dip is tight (about 0.16% of price on the large caps), so a cent or two of costs is a big share of "
           "the risk. Longs and shorts did the same.",
           "The video's charts are marked hypothetical, with no ticker, date or prices, so its examples couldn't be checked against real data."],
 "how": ("1-minute regular-hours bars: AAPL, AMD, COIN, GOOG, HOOD, META, MSFT, MU, NVDA, QQQ, SPY and TSLA from Nov 2021 to Nov 2026 "
         "(1 bp a side), and 10,255 gap-up days from the Gap Give and Go test (5 bp a side). MACD 3/9/5 restarted each day (the video). "
         "Flat around zero: the MACD line within 0.15 &times; the 1-minute ATR(14) of zero for 3 to 15 bars (ours). Expansion past that band, "
         "a dip under the signal with both lines still above zero, entry at the close of the bar that crosses back over, stop a cent "
         "under the dip's low, exit at the close of the bar that crosses back under (the video). Shorts are the mirror. One trade per "
         "setup. Results in R capped at +10R. Random entries: 10 per trade, a random bar the same day, same side, stop size and MACD exit."),
},
{
 "path": "setups/nine-ema-continuation.html", "name": "9 EMA Continuation", "group": "Setups",
 "verdict": "none", "chip": "Loses",
 "headline": "A small loss over five years",
 "lead": "Run with the page's indicator rules: a breakout on volume, then the first green close back above the 9 EMA after "
         "the first touch, half off at 2R and the rest trailed on the 9 EMA.",
 "stats": [["7,094", "trades, 5-minute"], ["33%", "win rate"], ["0.93", "profit factor"], ["&minus;0.03R", "average per trade", "neg"]],
 "notes": ["3 of the 10 stocks were positive. Before June 2024 it lost &minus;0.01R a trade, after it &minus;0.05R.",
           "The latest months were the worst: Aug to Nov 2026 lost &minus;0.13R a trade over 421 trades. An earlier "
           "TradingView run of those months lost &minus;0.06R."],
 "how": ("5 years of 5-minute bars, Nov 2021 to Nov 2026, on 10 large-cap stocks (AAPL, AMD, COIN, GOOG, HOOD, META, "
         "MSFT, MU, NVDA, TSLA), run with the same rules as this page's indicator at its default settings, long only. "
         "Fills at the bar close, the stop wins when it is hit, 0.5 bp a side for the spread, results in R capped at +10R."),
},
{
 "path": "setups/qqe-mod.html", "name": "QQE Mod + EMA 50", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "On the video's 5-minute gold chart, no better than random entries",
 "lead": "We ran the video's rules, the same ones as this page's indicator, on two years of 5-minute spot gold. "
         "With the room check, 52 trades lost about a third of their risk each, and random entries with the same stop and 2R target lost a bit more. "
         "Taking every signal without the room check, 596 trades lost about a sixth, also the same as random.",
 "stats": [["52", "trades, 5-minute gold, 2 years"], ["31%", "win rate"], ["&minus;0.35R", "average per trade", "neg"],
           ["&minus;0.42R", "random entries, same stop and 2R target"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Before costs", "Random entries"],
           "rows": [["Gold (XAUUSD), the indicator's defaults", "52", "&minus;0.35R", "&minus;0.12R", "&minus;0.42R"],
                    ["Gold, every signal (no room check)", "596", "&minus;0.18R", "0.00R", "&minus;0.20R"],
                    ["GLD, 5 years, the indicator's defaults", "32", "+0.39R", "+0.61R", "+0.06R"],
                    ["GLD, 5 years, every signal", "301", "&minus;0.33R", "&minus;0.14R", "&minus;0.14R"]]},
 "notes": ["The video's charts are drawn examples with no prices or dates, so there's no real trade to reproduce.",
           "Before costs the signals broke about even. The stop beyond a 3-bar swing is tight (a median of 0.24% of price), "
           "so 2 bp a side for the spread takes a big share of each trade.",
           "Counting every small swing as a level skips almost every signal (5 trades in two years), so the room check uses major swings "
           "(20 bars each side, ours). GLD's 32 trades with the room check were positive, but that's too few to trust, and spot gold over the "
           "same idea lost."],
 "how": ("5-minute spot gold (XAUUSD), Nov 2024 to Nov 2026, the video's chart, plus GLD's regular-hours 5-minute bars, Nov 2021 to Nov 2026. "
         "The video's rules, coded line for line from this page's indicator: QQE Mod RSI 8 / smoothing 5, the EMA 50 picks the side, "
         "red to blue (blue to red) within 10 bars on a strong closed candle (body 60% of the range, close in the top or bottom quarter, ours), "
         "entry at the next open, stop beyond the last 3-bar swing, 2R target, skip if a major swing sits before the target, skip when price "
         "crossed the EMA more than 3 times in 20 bars or sits more than 2.5 ATR from it (ours). One trade at a time, out at the stop or the "
         "target, 2 bp a side for the spread. Random entries: a random bar, same side, same stop size and 2R target. The indicator matched the "
         "test signal for signal on TradingView's XAUUSD 5-minute chart."),
},
{
 "path": "setups/knock-twice.html", "name": "Knock Twice", "group": "Setups",
 "verdict": "none", "chip": "No better than random",
 "headline": "Five years, and no better than random entries",
 "lead": "Over five years on 32 stocks and ETFs, the indicator's knock entries lost a little more than random entries with the same "
         "side, stop size and T2. Most trades hit the one-tick stop before T2.",
 "stats": [["5,933", "trades, 5-minute, 32 tickers"], ["21.5%", "win rate"], ["&minus;0.13R", "average per trade", "neg"],
           ["&minus;0.11R", "random entries, same risk and T2", "neg"]],
 "table": {"head": ["Slice", "Trades", "Avg R"],
           "rows": [["Longs", "3,209", "&minus;0.15R"], ["Shorts", "2,724", "&minus;0.11R"],
                    ["2021&ndash;2022", "1,402", "+0.02R"], ["2023&ndash;2026", "4,531", "&minus;0.18R"]]},
 "notes": ["The stop sits a tick under the knock, a median 0.15% of price, so normal noise takes most trades out: 4,004 of 5,933 hit "
           "the stop, 557 reached T2.",
           "It broke even in 2021 and 2022 and lost every year since. The earlier 33-trade TradingView run was too small to judge."],
 "how": ("Five years of 5-minute regular-hours bars, Nov 2021 to Nov 2026, on 32 liquid stocks and ETFs. Rules ported line for line "
         "from this page's indicator at default settings. Enter at the knock's close, stop 1 tick under the knock (or the 4-tick line), "
         "target T2 = new high + leg, out on the indicator's cancel close while the setup is open. Ours: flat at 4:00, one trade per "
         "ticker at a time, 0.5 bp a side, R capped at +10R. Random entries: same ticker, a random bar from 9:35 to 3:30, same side, "
         "same stop size and T2 in R, 5 seeds."),
},
{
 "path": "setups/liquidity-refill.html", "name": "Liquidity Refill", "group": "Setups",
 "verdict": "none", "chip": "No edge on NQ",
 "headline": "Timed to the second on NQ, the video's rules didn't hold up",
 "lead": "We timed every C2 wick to the second with a year of real NQ futures trades. On the 1-minute chart the video teaches on, "
         "it lost more than random entries. The 5-minute chart came out slightly ahead, on too few trades to trust.",
 "stats": [["193", "trades, NQ 1-minute, 1 year"], ["15%", "win rate"], ["&minus;0.36R", "average per trade", "neg"],
           ["&minus;0.12R", "random entries, same days and stop size"]],
 "table": {"head": ["Chart", "Trades", "Avg R", "Random entries"],
           "rows": [["1-minute (wick in the first 15 s, &le; 20% deep)", "193", "&minus;0.36R", "&minus;0.12R"],
                    ["5-minute (first minute)", "64", "+0.15R", "&minus;0.16R"],
                    ["15-minute (first 2 minutes)", "65", "&minus;0.07R", "+0.26R"],
                    ["Wicks up to 50% deep: 1 / 5 / 15-minute", "282 / 93 / 79", "&minus;0.23R / +0.29R / &minus;0.21R", "&minus;0.09R / &minus;0.03R / +0.23R"]]},
 "notes": ["Most trades lose: 15 to 25% win, and about four in five end at the stop. The tight stop is the point of the setup, so the wins are rare and large.",
           "The video's live trade, NQ 15-minute on Sep 23, 2026: the test shorted the same sell-off one candle earlier (+6.6R to the prior day's low), "
           "because on NQ the first C2's wick came early. On the CFD chart in the video it came late, and he took the next candle.",
           "Only 9:30 to noon ET could be tested, because the trade data covers the morning. The prior-day target uses regular hours, not the 23-hour chart in the video."],
 "how": ("NQ futures, 281 days from Oct 2025 to Nov 2026, every trade (Databento, CME aggressor side) turned into 1-second bars, 9:30 to noon ET; "
         "1-minute bars for the rest of each day. C1: range at least 2&times; the 8 bars before it, body 60%, close in the top quarter, no bar "
         "nearly as big before it (ours); a second imbalance candle in a row also counts (the video). C2: the wick against C1 printed in the "
         "video's early window (15 s / 1 min / 2 min) with no new extreme after it, no deeper than 20% (the video); entry a tick past C1's "
         "high or low on C2 only, stop 2 ticks past the wick, exit at the 4th candle, the first opposite close or the prior day's high or low. "
         "One trade at a time, 1 tick a side in costs, results in R capped at +10R. Random entries: 10 per trade, a random second on the "
         "same day, same side and stop size, same exits."),
},
{
 "path": "setups/gamma-wall-footprint.html", "name": "Gamma Wall Footprint", "group": "Setups",
 "verdict": "none", "chip": "Worse than random entries",
 "headline": "Lost money at the walls, and did worse than random entries",
 "lead": "We ran the indicator's rules on a year of NQ with real gamma walls and real footprints. The page's full recipe almost "
         "never lines up on a 5-minute chart. With any one footprint sign as the trigger, the wall fades lost about half a risk "
         "unit a trade, more than random entries with the same stops and targets.",
 "stats": [["70", "trades, NQ 5-minute, 1 year"], ["17%", "win rate"], ["&minus;0.40R", "average per trade", "neg"],
           ["&minus;0.16R", "random entries, same stops and targets"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Random entries"],
           "rows": [["Entry rules: absorption, then a stack and a delta flip (the indicator's default)", "11", "+0.35R", "+0.34R"],
                    ["Any one footprint sign (the checklist's version)", "70", "&minus;0.40R", "&minus;0.16R"],
                    ["&nbsp;&nbsp;Put wall longs / call wall shorts", "32 / 28", "&minus;0.46R / &minus;0.50R", "&minus;0.20R / &minus;0.30R"],
                    ["&nbsp;&nbsp;Zero gamma break shorts", "10", "+0.09R", "+0.39R"],
                    ["Same rules, every level moved 1% up / down", "53 / 51", "&minus;0.19R / +0.31R", ""],
                    ["Stop capped at 50 ticks (the page's usual size)", "26", "&minus;0.57R", "&minus;0.17R"]]},
 "notes": ["The full entry recipe is rare. In a year, 199 wall touches turned into 2 wall trades: 29 slow touches showed "
           "absorption and none then printed the stack and the flip. The 11 trades are mostly zero gamma breaks, too few to judge.",
           "Fake walls did better than the real ones, so in this test the levels themselves didn't help the fade.",
           "The stop past the failed reaction was wider than the page's usual 30 to 50 ticks on 58 of 70 trades. Capping it at "
           "50 ticks made it worse: price ran through the tighter stops.",
           "Footprint rows of 1 point or 1 tick instead of the video's 5 points gave the same answer (&minus;0.42R and &minus;0.30R).",
           "Our earlier 1-minute tests on the same data agree: 761 wall touches over the year averaged &minus;0.08R, and no "
           "footprint sign made the fade better."],
 "how": ("NQ futures, Oct 6 2025 to Nov 24 2026: 234 trading days, OPEX and VIX expiration days skipped. 5-minute bars, regular "
         "hours. Put wall, call wall and zero gamma each morning from NQ's own CME options open interest, not the video's data "
         "provider. Footprints from every CME trade with its real buy or sell side, 9:30 to noon. Rules coded line for line from "
         "this page's indicator; exits walked on 1-minute bars; no commissions or slippage. Random entries: 200 per real trade, "
         "same day and side, any 5-minute close from 9:30 to 11:30, same stop and target distance."),
},
{
 "path": "setups/gex-levels.html", "name": "GEX Levels", "group": "Setups",
 "verdict": "mixed", "chip": "Levels matter, trades lost",
 "headline": "Price reacts to the walls, but trading them lost",
 "lead": "Across nine weeks of recorded levels, the signals did better at the real gamma walls than at fake ones, so the levels "
         "carry information. Traded mechanically, they still lost: &minus;0.04R a trade, and the playbook signals lost too. "
         "The put wall breakdown that led after six weeks faded to +0.04R.",
 "stats": [["4,184", "signals, 43 tickers, Oct 8 to Dec 8"], ["&minus;0.04R", "average, all signals", "neg"], ["&minus;0.09R", "same rules on fake levels"],
           ["&minus;0.02R", "playbook signals only"]],
 "table": {"head": ["Signal", "Trades", "Real levels", "Fake levels"],
           "rows": [["Put wall breakdown (short)", "724", "+0.04R", "&minus;0.08R to +0.12R"],
                    ["Flip loss (short)", "317", "+0.02R", ""],
                    ["Call wall rejection (short)", "707", "&minus;0.03R", ""],
                    ["Put wall hold (long)", "1,018", "&minus;0.08R", "&minus;0.16R (avg)"],
                    ["Call wall breakout (long)", "518", "&minus;0.08R", ""],
                    ["Flip reclaim (long)", "374", "&minus;0.10R", ""],
                    ["Flip retest hold (long)", "281", "&minus;0.15R", ""],
                    ["Playbook signals only", "1,223", "&minus;0.02R", "&minus;0.08R (avg)"]]},
 "notes": ["After six weeks (to Nov 17) all signals were at &minus;0.02R and the put wall breakdown at +0.14R. The three new weeks "
           "lost on both: all signals lost in 8 of 10 weeks, and the put wall breakdown lost the last 3 weeks in a row.",
           "Keeping only medium, good and high confidence signals made it worse (2,128 trades, &minus;0.10R).",
           "The warning about fading below the flip didn't show here: wall fades did the same above and below it.",
           "Nine weeks is still short. It gets re-run as more daily levels build up."],
 "how": ("Recorded GEX levels for 43 tickers, Oct 8 to Dec 8 2026, on 2-minute bars. Each bar uses that day's newest levels, "
         "never yesterday's. Enter at the signal close, stop past the level, target the next level, skip anything under 1R, "
         "flat at 4:00, 0.5 bp a side. Fake levels: each day's levels shifted together by a random 0.5 to 2%, five runs."),
},

# ============================ FUNDAMENTALS ============================
{
 "path": "price-action-rules.html", "name": "Three Price Action Rules", "group": "Fundamentals",
 "verdict": "none", "chip": "Worse than random entries",
 "headline": "The touch and go lost, and random entries did better",
 "lead": "We coded rule 1's continuation trade on five years of 1-minute bars for 30 stocks and ETFs: a 15-minute break of a "
         "consolidation, a touch back to the broken level, then the go through the touch candle, with the stop past the touch "
         "candle and the target at the move's low. It won 59% of the time but lost 0.08R a trade. Random entries with the same "
         "stop and target broke even.",
 "stats": [["1,458", "trades, 30 stocks, 1-minute, 5 years"], ["59%", "win rate"], ["&minus;0.08R", "average per trade, after costs", "neg"],
           ["+0.01R", "random entries, same day, side, stop and target"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Random entries"],
           "rows": [["The video's rules (our 4-bar, 1 ATR consolidation)", "1,458", "&minus;0.08R", "+0.01R"],
                    ["Shorts", "701", "&minus;0.08R", None],
                    ["Longs", "757", "&minus;0.07R", None],
                    ["Wider base (6 bars, 1.5 ATR)", "2,051", "&minus;0.09R", "+0.02R"],
                    ["Looser touch (0.25 ATR)", "1,273", "&minus;0.09R", "+0.01R"],
                    ["Tighter base and touch", "236", "&minus;0.09R", "+0.01R"]]},
 "notes": ["The move's low usually sits close to the entry, so most trades win a little and the stops cost more. Keeping only "
           "trades with a target at least 1R away made it worse (185 trades, &minus;0.12R).",
           "Every year from 2022 to 2026 lost, and only 6 of the 30 stocks made money.",
           "Rule 3's adds weren't tested: we tested the base trade only.",
           "Our indicator, run on TradingView's AMD 1-minute chart, gave the same two trades as the test from Sep 30 to Nov 16, 2026, "
           "down to the entry, stop and target."],
 "how": ("1-minute regular-hours bars, Nov 2021 to Nov 2026, 30 of our 32 default stocks and ETFs (IWM and GLD have no 1-minute "
         "history), 1 bp a side, R capped at +10. The video's rules: read on the 15-minute; a break of a consolidation, a pop back "
         "to the broken level, then the go on the 1-minute through the touch candle; stop past the touch candle; target the low "
         "(high) of the original move; both ways. Ours, because the video doesn't say: the consolidation is 4 fifteen-minute bars "
         "inside 1 ATR; the break is a 15-minute close beyond it; the touch comes within 8 bars and within 0.1 ATR of the level and "
         "closes back on the break side; a trade through the touch candle's other side first cancels it; same day only, out at the "
         "close. Random entries: 10 per trade, a random 1-minute bar from 9:45 to 3:30 the same day, same side, the same stop and "
         "target as a share of price."),
},
{
 "path": "trailing-stops.html", "name": "Trailing Stops", "group": "Fundamentals",
 "verdict": "none", "chip": "No trail added an edge",
 "headline": "On the same trades, no trail beat simply holding to the close",
 "lead": "We put the video's four trails on the same 2,386 volume breakouts from five years of 1-minute bars: the 2, 5 and "
         "15-minute bar trails, the ATR trail at SMB's 3 and 3, the 9 EMA and the parabolic SAR. Every one lost a hair, and "
         "holding to the close did a little better. Random entries with the same trails came out about the same.",
 "stats": [["2,386", "breakouts, 30 stocks, 1-minute, 5 years"], ["&minus;0.01R", "best trails (2 and 5-minute bar)", "neg"],
           ["+0.03R", "holding to the close", "pos"], ["&minus;0.01 to +0.03R", "random entries, same trails"]],
 "table": {"head": ["Exit", "Avg R", "Win %", "Random entries"],
           "rows": [["Bar trail, 2-minute", "&minus;0.01R", "40%", "&minus;0.01R"],
                    ["Bar trail, 5-minute", "&minus;0.01R", "40%", "&minus;0.01R"],
                    ["Bar trail, 15-minute", "&minus;0.02R", "42%", "0.00R"],
                    ["ATR trail, 3 and 3 (5-minute close)", "&minus;0.01R", "42%", "+0.01R"],
                    ["9 EMA (5-minute close)", "&minus;0.02R", "34%", "&minus;0.01R"],
                    ["Parabolic SAR (5-minute)", "&minus;0.02R", "43%", "0.00R"],
                    ["Hold to the close (no trail)", "+0.03R", "43%", "+0.03R"],
                    ["Fixed 2R target", "+0.02R", "44%", "+0.02R"]]},
 "notes": ["The video's own point holds: the edge has to come from the trade. On breakouts with no edge, a tighter or looser "
           "trail only changes how you break even.",
           "These are day trades. The video's 10-day average exit for swing trades wasn't part of this test.",
           "The entries are ours (a break of the first 5-minute bar on twice its usual volume), because the video teaches the "
           "exits, not an entry."],
 "how": ("1-minute regular-hours bars, Nov 2021 to Nov 2026, 30 of our 32 default stocks and ETFs (IWM and GLD have no 1-minute "
         "history), 1 bp a side, R capped at +10. Entry (ours): a break of the first 5-minute bar's high or low when that bar traded "
         "at least twice its 20-day average volume; first stop past the other side of that bar. The video's trails: the bar trail "
         "on 2, 5 and 15-minute bars, out on any print through the prior bar; the ATR trail at period 3 and factor 3 on 5-minute "
         "bars, never loosening, out on a bar close through it; the 9 EMA on 5-minute bars, out on a close through it; the "
         "parabolic SAR on 5-minute bars (0.02 step, 0.2 cap, ours). Every trail starts at the first stop, and everything is out at "
         "the close. Random entries: 5 per trade, a random 1-minute bar from 9:45 to 3:00 the same day, same side and first stop "
         "as a share of price, the same trails."),
},
{
 "path": "stop-placement.html", "name": "Where Your Stop Belongs", "group": "Fundamentals",
 "verdict": "none", "chip": "Closer stop didn't help",
 "headline": "On the same breakouts, the stop under VWAP didn't beat the low of the day",
 "lead": "We ran every opening range break on 30 stocks over five years of 1-minute bars four times, with the same entry and "
         "target and only the stop moved: the low of the day, just under VWAP, a quarter back into the range, and the low of the "
         "breakout candle. Before costs the VWAP and low-of-day stops tied. After costs the low of the day did a little better, and "
         "every tighter stop did worse.",
 "stats": [["34,899", "opening range breaks, 30 stocks, 1-minute"], ["&minus;0.01R", "low-of-day stop, after costs"],
           ["&minus;0.03R", "stop under VWAP, after costs", "neg"], ["51% &rarr; 36%", "win rate, low of day to VWAP"]],
 "table": {"head": ["Stop (median distance)", "Win %", "Avg R", "Before costs", "Random entries"],
           "rows": [["Low of the day (1.32%)", "51%", "&minus;0.01R", "+0.01R", "+0.02R"],
                    ["Just under VWAP (0.60%)", "36%", "&minus;0.03R", "+0.01R", "+0.04R"],
                    ["A quarter back into the range (0.34%)", "22%", "&minus;0.13R", "&minus;0.06R", "+0.04R"],
                    ["Low of the breakout candle (0.18%)", "15%", "&minus;0.14R", "+0.05R", "&minus;0.12R"],
                    ["Same four, target 2x the range", "", "0.00 / &minus;0.01 / &minus;0.11 / &minus;0.27R", "", ""]]},
 "notes": ["The video's point that a failed break runs back fast held only partly: moving the stop from the low of the day to VWAP "
           "cut the win rate from 51% to 36%, which gave back what the smaller risk gained, so the expected value didn't improve.",
           "Costs matter more for close stops: 1 basis point a side is a bigger share of a 0.18% stop than of a 1.32% one.",
           "Random minutes with the same stops and targets did a little better than the breaks themselves, so no stop could rescue the entry.",
           "CRWV, Nov 11, 2026 (not in our 30 stocks): our indicator on TradingView's 1-minute chart buys the break at 57.41 at 9:55, "
           "with the low-of-day stop at 53.80 and the VWAP stop at 55.86. The video: 57.82, about 54 and just under 56."],
 "how": ("1-minute regular-hours bars, Nov 2021 to Nov 2026, 30 of our 32 default stocks and ETFs (IWM and GLD have no 1-minute "
         "history), 1 bp a side, R capped at +10. Ours, because the video reviews one trade: the range is 9:30 to 9:44; the entry is "
         "the first trade through its high (low for the mirrored short) by noon; the target is the entry plus the range height "
         "(also run at twice the range). The four stops, all a cent past: the day's low so far, VWAP at the entry (typical price), a "
         "quarter of the range back inside it, and the low of the breakout minute. Out at 3:55 if neither is hit; stop first when a "
         "bar touches both. Random entries: 5 per trade, a random minute from 9:45 to noon the same day, same side, each stop's and "
         "the target's distance as a share of price."),
},
{
 "path": "mistakes.html", "name": "Support and Resistance Mistakes", "group": "Fundamentals",
 "verdict": "mixed", "chip": "Checks held, still lost",
 "headline": "Volume and the tape pointed the right way, but no level trade made money",
 "lead": "We tested two of the five mistakes on five years of 5-minute bars for 32 stocks and ETFs, using yesterday's high and low "
         "as the levels. Breaks on real volume did better than light ones, and bounces into an index moving the other way did "
         "worse than bounces with it, just as the video says. But the best version only broke even, and random entries on the "
         "same days did better than the breaks.",
 "stats": [["23,071", "breaks of yesterday's high or low"], ["+0.02R", "breaks on 2x volume or more"],
           ["&minus;0.10R", "breaks on light volume", "neg"], ["&minus;0.17R", "bounces against the index tape", "neg"]],
 "table": {"head": ["Trade", "Trades", "Avg R", "Random entries"],
           "rows": [["Break, real volume (2x the usual or more)", "2,782", "+0.02R", "+0.28R"],
                    ["Break, average volume (1x to 2x)", "8,856", "&minus;0.06R", "+0.08R"],
                    ["Break, light volume (under 1x)", "10,440", "&minus;0.10R", "&minus;0.03R"],
                    ["Fade a light-volume break back inside", "5,209", "&minus;0.06R", "&minus;0.11R"],
                    ["Bounce with the index tape (0.5%+ the same way)", "3,381", "&minus;0.08R", "+0.05R"],
                    ["Bounce, index flat", "15,195", "&minus;0.14R", "&minus;0.13R"],
                    ["Bounce against the index tape (0.5%+ the other way)", "5,562", "&minus;0.17R", "&minus;0.29R"]]},
 "notes": ["Mistake 4 held in direction: the more volume on the break, the better it did. Fading a light break lost less than "
           "buying it, but still lost.",
           "Mistake 1 held too: a bounce into a tape going the other way did worst, and one with the tape did best.",
           "On high-volume break days, random entries the same day did far better (+0.28R): those days trend, and entering "
           "right at the level, with a stop just past the break bar, was one of the worst places to get in.",
           "Our indicator, run on TradingView's AMD 5-minute chart, flagged the same 8 breaks as the test from Oct 27 to Nov 16, "
           "2026, on the same side. TradingView's volume runs a little higher, so most of its ratios were 5% to 27% above ours."],
 "how": ("5-minute regular-hours bars, Nov 2021 to Nov 2026, our 32 default stocks and ETFs, 1 bp a side, R capped at +10. "
         "Ours, because the video gives no numbers: the levels are yesterday's high and low; a break is the first bar from 9:45 "
         "to 3:00 that closes beyond the level after the bar before closed inside; its volume is compared with the same bar's "
         "average over the prior 20 days. Breaks enter at the close with a stop past the break bar and a 2R target; a fade enters "
         "when price closes back inside within 3 bars, stop past the extreme since the break. A bounce is the first bar that "
         "trades through the level and closes back; the tape is QQQ's move from its open to that bar. Out at 3:55, stop first. "
         "Random entries: 5 per trade, a random bar from 9:45 to 3:00 the same day, same side, the same stop as a share of price, 2R."),
},
{
 "path": "auction-market-theory.html", "name": "Auction Market Theory", "group": "Fundamentals",
 "verdict": "none", "chip": "Loses",
 "headline": "Small targets did beat big ones inside balance, but wall to wall still lost",
 "lead": "We coded a balanced market and its walls on 16 years of Nasdaq futures 5-minute bars: the last 10 sessions' value area, "
         "with most closes inside it. Fading a poke past a wall lost money with every target. The video's 1.5R and 2R targets "
         "lost least and the far wall lost most. Trading the transition out of balance lost more, and random entries did better.",
 "stats": [["979", "wall trades in balance, NQ 5-minute, 2011-2026"], ["&minus;0.07R", "with a 2R target", "neg"],
           ["&minus;0.13R", "target at the far wall", "neg"], ["&minus;0.15R", "transition trades, 2R target", "neg"]],
 "table": {"head": ["Trade and target", "Trades", "Win %", "Avg R", "Random entries"],
           "rows": [["Wall trade, 1.5R", "979", "41%", "&minus;0.08R", "&minus;0.08R"],
                    ["Wall trade, 2R", "979", "35%", "&minus;0.07R", "&minus;0.09R"],
                    ["Wall trade, 5R", "979", "23%", "&minus;0.09R", "&minus;0.02R"],
                    ["Wall trade, to the far wall", "979", "21%", "&minus;0.13R", "&minus;0.08R"],
                    ["Transition, 2R", "1,254", "34%", "&minus;0.15R", "+0.02R"],
                    ["Transition, 5R", "1,254", "28%", "&minus;0.12R", "+0.15R"]]},
 "notes": ["The video's point about targets held: inside balance, 1.5R to 2R did better than 5R or the far wall. None of them paid.",
           "Wall trades lost far more from 2011 to 2018 (&minus;0.10R to &minus;0.22R) than from 2019 on (&minus;0.05R to +0.01R), so recent years were close to break-even.",
           "The video reads order flow (trapped buyers, absorption, delta) at the wall before trading it. This test only had price "
           "and volume bars, so it trades every poke and close back inside, which is a looser version.",
           "The data is the continuous front-month contract, not adjusted for rolls, so four times a year the 10-day value area "
           "spans a roll gap."],
 "how": ("NQ futures 5-minute regular-hours bars, 2011 to Nov 2026, 0.5 points of costs a round trip, R capped at +10. Ours, "
         "because the video gives no numbers: the composite is the last 10 sessions' value area (70% of the volume around the "
         "point of control, 5-point bins, each bar's volume at its typical price); the market is in balance when at least 7 of "
         "those 10 closes are inside it. Wall trade: in balance, a bar pokes past a wall and closes back inside; enter at the "
         "close, stop a tick past the bar. Transition: six 5-minute closes in a row outside the area; enter with it, stop a tick "
         "back inside the wall. Signals 9:45 to 3:30, first per side a day, out at 3:55, stop first. Random entries: 5 per trade, "
         "a random bar the same day, same side, the same stop and target in points."),
},
{
 "path": "expected-move.html", "name": "Expected Move", "group": "Fundamentals",
 "verdict": "mixed", "chip": "Range held, fades lost",
 "headline": "The weekly range held more often than 68%, but fading a break of it lost",
 "lead": "We drew the weekly one-standard-deviation range from Friday's close for 16 years of Nasdaq futures and 5 years of QQQ, "
         "using the Nasdaq volatility index (VXN) as the implied volatility. Price finished inside it 77% of the weeks, more than "
         "the 68% the bell curve says, and stayed inside all week 58% of the time, not 37%. Fading the first close outside the "
         "range, the retracement the video points to, lost money and did worse than random entries.",
 "stats": [["821", "weeks of Nasdaq futures, 2011-2026"], ["77%", "finished inside the range"],
           ["58%", "never traded outside it all week"], ["&minus;0.06R", "fading the first close outside", "neg"]],
 "table": {"head": ["Measure", "NQ futures 2011-26", "QQQ 2021-26", "Bell-curve model"],
           "rows": [["Weeks", "821", "259", ""],
                    ["Finished inside at the last close", "77%", "75%", "68%"],
                    ["Never traded outside all week", "58%", "56%", "37%"],
                    ["Touched the top", "21%", "22%", "32%"],
                    ["Touched the bottom", "21%", "22%", "32%"],
                    ["Average range each way", "2.9%", "3.3%", ""],
                    ["Average actual move, Friday to Friday", "2.0%", "2.4%", ""],
                    ["Breaks: first close outside", "321", "110", ""],
                    ["Ended the week back inside after a break", "41%", "40%", ""],
                    ["Fade the break, hold to the last close", "&minus;0.06R", "&minus;0.17R", ""],
                    ["Random entries, same stop and exit", "&minus;0.03R", "&minus;0.02R", ""],
                    ["Fade the break, target back to Friday's close", "&minus;0.04R", "&minus;0.12R", ""],
                    ["Random entries, same stop and target", "0.00R", "+0.01R", ""]]},
 "notes": ["The range ran wide. Each way it averaged about 1.4 times the actual Friday-to-Friday move; a bell curve would give "
           "about 1.25 times. Implied volatility usually prices a little more movement than comes, which is why price "
           "finished inside more than 68% of the time.",
           "After a break, price was back inside by the last close only about 4 times in 10.",
           "Fading a break above the range lost the most (&minus;0.21R on NQ, &minus;0.38R on QQQ). Buying a break below it "
           "made a little (+0.10R on NQ, +0.04R on QQQ), but both sides together did worse than random entries.",
           "Our indicator, run on TradingView's SPY hourly chart with VIX, matched the formula to the cent (for example "
           "$689.81 &plusmn; $34.29 at a VIX of 35.9). Across 622 weeks of SPY there, 81% finished inside and 66% never left."],
 "how": ("5-minute regular-hours bars: NQ futures (continuous) Jan 2011 to Nov 2026 and QQQ Nov 2021 to Nov 2026. Ours, because "
         "the video reads live option chains and gives no history: the implied volatility is Cboe's VXN close on the last "
         "session of the week, and the range is that close &times; VXN &divide; 100 &times; &radic;(calendar days to the next "
         "week's last session &divide; 365), the page's IV formula. A break is the first 5-minute close outside the range, up to "
         "3:00 on the last day. The fade enters at that close against the move, stop half a range away, out at the week's last "
         "close or (second version) back at Friday's close, stop first. NQ costs 0.5 point, QQQ 2 cents. Random entries: 5 per "
         "break, a random bar in another week, same side, the same stop and target as a share of price. Trimmed averages (2.5% "
         "each tail)."),
},
{
 "path": "six-momentum-trades.html", "name": "Six Momentum Trades", "group": "Fundamentals",
 "verdict": "mixed", "chip": "Checklist helped, still lost",
 "headline": "The checklist pointed the right way, but none of the six trades made money",
 "lead": "We coded all six momentum trades on five years of 5-minute bars for 32 stocks and ETFs, then sorted every trigger by "
         "the video's first two checks: is the stock in play, and is the daily setup trending? Both checks helped, as the video "
         "says, and an overextended setup did worst. But five of the six lost on their own, the sixth only broke even, and trades that passed both "
         "checks still lost a little while random entries the same day made money.",
 "stats": [["156,228", "triggers across the six trades"], ["&minus;0.06R", "on in-play days", "neg"],
           ["&minus;0.10R", "when the stock wasn't in play", "neg"], ["&minus;0.03R", "in play and a trending setup", "neg"]],
 "table": {"head": ["Momentum trade", "Trades", "Win %", "Avg R", "Random entries"],
           "rows": [["1 Breakout", "39,147", "35%", "&minus;0.10R", "+0.06R"],
                    ["2 Breakout and retest", "21,493", "33%", "&minus;0.17R", "&minus;0.05R"],
                    ["3 Pullback continuation", "47,977", "37%", "&minus;0.08R", "+0.12R"],
                    ["4 Consolidation continuation", "5,993", "36%", "&minus;0.10R", "+0.09R"],
                    ["5 Trend continuation (trending setups only)", "2,701", "44%", "+0.01R", "+0.26R"],
                    ["6 Reclaim", "38,917", "38%", "&minus;0.07R", "&minus;0.07R"],
                    ["All six, stock in play", "25,337", "36%", "&minus;0.06R", "+0.08R"],
                    ["All six, not in play", "130,891", "36%", "&minus;0.10R", "+0.03R"],
                    ["All six, trending daily setup", "55,059", "36%", "&minus;0.09R", "+0.04R"],
                    ["All six, overextended setup", "7,339", "35%", "&minus;0.11R", "0.00R"],
                    ["In play and trending (both checks)", "8,694", "37%", "&minus;0.03R", "+0.07R"]]},
 "notes": ["Stock in play first held up: every one of the six lost less on in-play days except the consolidation and the trend "
           "trade.",
           "The setup mattered as the video says, but only a little: trending setups lost least, overextended ones most.",
           "Trend continuation, which the video saves for trending setups, was the only trade to break even (+0.01R). Random "
           "entries on those same strong days did far better (+0.26R): the day trended, and waiting for a new high of day was "
           "a late, tight entry.",
           "The reclaim was the only trade that matched random entries (&minus;0.07R each).",
           "Our indicator, run on TradingView's AMD 5-minute chart from Oct 26 to Nov 16, 2026, fired 52 of the test's 53 "
           "signals on the same days, trades and sides."],
 "how": ("5-minute regular-hours bars, Nov 2021 to Nov 2026, our 32 default stocks and ETFs, 1 bp a side, R capped at +10. "
         "Ours, because the video gives no numbers: in play = first-30-minute volume at least 2x its 20-day average, or a gap of "
         "2% or more; a trending setup = prior close above a rising 20-day average (mirrored for shorts); overextended = more "
         "than 3 daily ATRs past it. Triggers from 10:00 to 3:00, the first of each trade per side per day: breakout = first "
         "close past the 9:30-10:00 range; retest = within 2 hours, back within 0.1 ATR of that level and closing on the new "
         "side; pullback = above VWAP with the 9 EMA over the 20, a tag of the 9 EMA, then a close over that bar's high within "
         "3 bars; consolidation = a 2-ATR run, 4 bars inside 1 ATR holding its top half, then a close out of them; trend = new "
         "high-of-day close after 11:00 with every close since 10:00 above VWAP; reclaim = 2 or more closes below VWAP, then a "
         "close back above within an hour. Stops past the trigger structure, 2R target, out at 3:55, stop first. Random "
         "entries: 3 per trade, a random bar from 10:00 to 3:00 the same day, same side, the same stop as a share of price, 2R."),
},
{
 "path": "seven-cheat-codes.html", "name": "Seven Cheat Codes", "group": "Fundamentals",
 "verdict": "none", "chip": "Worse than random",
 "headline": "Retests of the premarket and 5-minute levels lost more than random entries",
 "lead": "We tested cheat codes 1 to 4 on 25,941 gap days, 2021 to 2026, with 1-minute bars: retests of the premarket high and "
         "low and of the 5-minute opening range in the first 90 minutes, a stop past the entry candle and a 2R target. The "
         "retests lost 0.17R a trade; random entries the same morning lost 0.05R. Trading with the daily structure didn't "
         "change that, and neither did getting out of trades that weren't working after five minutes.",
 "stats": [["43,468", "retest trades on gap days"], ["&minus;0.17R", "average trade", "neg"],
           ["&minus;0.05R", "random entries, same stops"], ["&minus;0.17R", "with the daily structure (his A+)", "neg"]],
 "table": {"head": ["Trade", "Trades", "Win %", "Avg R", "Random entries"],
           "rows": [["Premarket high retest (long)", "11,117", "32%", "&minus;0.20R", "&minus;0.10R"],
                    ["Premarket low retest (short)", "6,190", "35%", "&minus;0.13R", "+0.01R"],
                    ["5-minute high retest (long)", "12,440", "33%", "&minus;0.19R", "&minus;0.06R"],
                    ["5-minute low retest (short)", "13,721", "34%", "&minus;0.16R", "&minus;0.04R"],
                    ["With the daily structure", "13,504", "33%", "&minus;0.17R", "&minus;0.06R"],
                    ["Against the daily structure", "13,938", "33%", "&minus;0.19R", "&minus;0.06R"],
                    ["Daily range", "15,929", "33%", "&minus;0.16R", "&minus;0.05R"],
                    ["All, with the five-minute rule", "43,468", "31%", "&minus;0.18R", "&minus;0.07R"]]},
 "notes": ["Costs hit hard: the stop past a 1-minute candle was a median 0.43% of the price, so 0.02% a side cost about "
           "0.09R a trade. Before costs the retests lost 0.04R; random entries made 0.08R.",
           "Code 2 barely mattered here: with-structure trades lost 0.17R, against-structure 0.19R, and the range days he "
           "avoids lost least (0.16R).",
           "Code 4 changed little because most trades were already decided: only 9% were still open and not working after "
           "five minutes, and cutting them didn't help.",
           "Our indicator, run on TradingView's MU 1-minute chart, took 3 of the test's 4 MU trades on Nov 23 and 27, 2026 at "
           "the same prices (692.58, 703.07, 611.93). It also marked a premarket-low retest on Nov 27 that our data didn't, "
           "because TradingView's premarket low was different."],
 "how": ("1-minute bars from 4:00 a.m. to the close, Dec 2021 to Nov 2026, on the gap days from our PMH Break test (up 3% or "
         "more, $5 and up, $20M a day or more). Ours, because the video gives no numbers: a break is a 1-minute close past the "
         "level (the 4:00-9:29 high or low from 9:30; the 9:30-9:34 range from 9:35); a retest is a bar within 30 minutes that "
         "trades back within a quarter of the 1-minute ATR(14) of the level and closes on the new side. Entry at that close "
         "from 9:35 to 11:00, the first per level per side; stop a cent past the entry candle (his rule); target 2R; out at "
         "noon; stop first; 0.02% a side; R capped at +10. Daily structure: up = prior close above a rising 20-day average "
         "with a higher 5-day low; down = the mirror; else range. Five-minute rule: out at the fifth bar's close if it isn't "
         "past the entry. Random entries: 3 per trade, a random bar from 9:35 to 11:00 the same day, same side, the same stop "
         "as a share of price."),
},
{
 "path": "thesis-to-trade.html", "name": "Thesis to Trade", "group": "Fundamentals",
 "verdict": "mixed", "chip": "Reclaim beat random, still lost",
 "headline": "Break and retest lost; the sweep and reclaim beat random entries but still lost",
 "lead": "His levels are hand-drawn, so we turned them into rules: zones built from daily swing lows and highs, then the two entries "
         "from the stream on the Nasdaq future, 5-minute bars, 2011 to 2026. Together they took 1,791 trades and lost about the same "
         "as random entries. The break and retest did worse than random; the sweep and reclaim lost less than random but still lost.",
 "stats": [["1,791", "trades, NQ futures, 15 years"], ["36%", "win rate"], ["&minus;0.09R", "average per trade (trimmed)", "neg"],
           ["&minus;0.09R", "random entries, same days, side and stop"]],
 "table": {"head": ["Entry", "Trades", "Win rate", "Avg R (trimmed)", "Random entries"],
           "rows": [["Break and retest", "992", "34%", "&minus;0.12R", "&minus;0.06R"],
                    ["Sweep and reclaim", "799", "39%", "&minus;0.06R", "&minus;0.13R"],
                    ["All, 2011&ndash;2018", "", "", "&minus;0.14R", "&minus;0.11R"],
                    ["All, 2019&ndash;2026", "", "", "&minus;0.04R", "&minus;0.07R"]]},
 "notes": ["The stream's own trade can't be replayed: his zones are drawn by hand from the weekly, daily, 4-hour and hourly charts. "
           "Our zones are a rule-based stand-in, about 100 Nasdaq points wide at today's prices, the width he gives.",
           "The median stop was 14.25 Nasdaq points, so the half-point cost per trade is small. The result isn't a cost problem.",
           "Short break and retests lost less (&minus;0.05R) than long ones (&minus;0.17R).",
           "Average R is trimmed (2.5% off each end) so a few tiny stops don't swing the average.",
           "Not tested: his market-structure read, the written if-then plan, the 200 moving average and previous-day low filters, and the "
           "EMA-cloud exit. We used a fixed 2R target and closed at 15:55."],
 "how": ("Nasdaq-100 futures (NQ), 5-minute bars, July 2011 to Nov 2026. The video's rules: levels only from higher time frames, grouped into "
         "zones (about 100 points on the Nasdaq); act only at a zone; enter on the break and retest or the sweep and reclaim after "
         "confirmation, never on the break. Ours, because the levels are hand-drawn: zones = daily swing lows and highs (lower or higher than "
         "the two sessions each side) from the last 120 sessions, grouped when within 0.4% of price, at least two touches. Break and retest = a "
         "close past the zone edge, then within 24 bars a bar that trades back to the edge and closes past it again; stop one tick past that bar. "
         "Sweep and reclaim = a trade past the edge, a close back over it within 12 bars, then within 12 bars a bar that dips into the zone, "
         "closes back over the edge and holds the sweep extreme; stop one tick past the sweep. Signals 9:30 to 15:30 ET, first of each per zone "
         "per day, 2R target, out at 15:55, 0.5 point cost. Random entries: five random bars the same day, same side, same stop distance."),
},
{
 "path": "trading-earnings.html", "name": "How to Trade Earnings", "group": "Fundamentals",
 "verdict": "none", "chip": "Chasing beat waiting",
 "headline": "Waiting for the call and a confirmed break did worse than random, and worse than chasing the headline",
 "lead": "We tested the process on 6,575 after-close earnings releases (1,106 stocks, Dec 2021 to Oct 2026) where the stock moved "
         "3% or more in the first 45 minutes. Waiting until after the call and entering on a close beyond the headline range lost "
         "0.07R a trade, against 0.03R for random entries in the same window. Chasing the headline move, which the video warns "
         "against, made more.",
 "stats": [["2,066", "after-call breaks, 1,106 stocks"], ["46%", "win rate"], ["&minus;0.07R", "average per trade (trimmed)", "neg"],
           ["&minus;0.03R", "random entries after the call, same side and stop"]],
 "table": {"head": ["Version", "Trades", "Win rate", "Avg per trade (trimmed)", "Compared with"],
           "rows": [["Wait for the call, close beyond the headline range", "2,066", "46%", "+0.33%, &minus;0.07R", "random &minus;0.03R"],
                    ["&nbsp;&nbsp;in the headline's direction", "1,691", "", "&minus;0.01R", "random +0.03R"],
                    ["&nbsp;&nbsp;against the headline (the fade-then-reverse)", "375", "", "&minus;0.38R", "random &minus;0.29R"],
                    ["Chase the headline, 15 minutes after the release", "6,427", "54%", "+0.87%", "same 2,066 releases: +3.28%"]]},
 "notes": ["The video's SpaceX trade isn't in our data, so the test can't replay it. Our indicator marks this kind of trade on TradingView: "
           "on Alphabet (GOOGL) after its Oct 28, 2026 report it shorts at 289.95 at 17:30 under the 293.23 headline low, stop 327.56, "
           "the same as the test.",
           "Chasing has no stop in our test and holds to the next day's close, so it isn't the same trade, but it shows the first reaction "
           "kept going more often than it reversed (post-earnings drift).",
           "The stop past the most extreme price since the release is wide (median 9.1% of price), so results in R are small even when "
           "the percent move is not.",
           "Average R is trimmed (2.5% off each end). Not tested: reading the call itself, guidance, dilution and unlocks, and the "
           "next-day Plan A and Plan B levels."],
 "how": ("After-close earnings releases (SEC 8-K filings at 16:00 or later), 15-minute bars with extended hours, Dec 2021 to Oct 2026, "
         "stocks priced $10 or more that moved 3% or more from the regular close within 45 minutes of the release. The video's rules: "
         "watch the headline reaction without chasing it, listen to the call, wait for price to confirm at a level, then plan the next day. "
         "Ours, because the video reads each call: the headline range = the high and low in the first 45 minutes; the call = about 30 to 90 "
         "minutes after the release; after that, up to 20:00 ET, the first bar that closes above the headline high is a long and below the "
         "headline low a short; stop past the most extreme price since the release; out at the next day's close or the stop. Random "
         "entries: five random bars in the same window, same side and stop distance. Chase: enter with the first move 15 minutes after the "
         "release, out at the next day's close. 0.1% round-trip cost."),
},
{
 "path": "linda-raschke.html", "name": "Linda Raschke's Trading Rules", "group": "Fundamentals",
 "verdict": "mixed", "chip": "Spikes hit levels, fades lost",
 "headline": "Volume spikes did land on prior swings more often than other bars, but fading them lost and the trail rarely won",
 "lead": "We checked two of her claims on 1-minute bars of 35 stocks and ETFs over five years. 76% of 332,021 volume spikes landed "
         "on a prior swing high or low from the same session, against 62% of ordinary bars: close to her 80%, but levels are so common "
         "that most bars touch one. Fading the spikes that tagged a level and closed back inside lost with every exit, about as much as "
         "random entries. As she said, the trailing stop was rarely the best exit.",
 "stats": [["76%", "of 332,021 spikes landed on a prior swing"], ["62%", "of ordinary bars did too"],
           ["&minus;0.54R", "fade with a half-ATR target (trimmed)", "neg"], ["7.5%", "of trades where the trail was the best exit"]],
 "table": {"head": ["Exit (same 105,809 fades)", "Win rate", "Avg R (trimmed)", "Before costs", "Random entries"],
           "rows": [["Half-ATR target", "44%", "&minus;0.54R", "&minus;0.08R", "&minus;0.53R"],
                    ["Three-ATR target", "31%", "&minus;0.61R", "&minus;0.15R", "&minus;0.55R"],
                    ["2.5-ATR trailing stop", "25%", "&minus;0.69R", "&minus;0.22R", "&minus;0.62R"],
                    ["30-minute time stop", "26%", "&minus;0.70R", "&minus;0.24R", "&minus;0.61R"]]},
 "notes": ["Best exit trade by trade: the half-ATR target 66% of the time, the three-ATR target 17%, the time stop 9%, the trail 7.5%. "
           "She put the trail at about 15%; ours came out lower.",
           "The stop just past the spike bar is tiny (median 0.14% of price), so a 0.02% cost each way eats about 0.3R a trade. Before costs "
           "the fades still lost a little more than random entries.",
           "The interview gives the claims, not a trade. The fade, the 3x spike, the 5-bar swings and the 1-cent stop are ours, so the test "
           "can't replay a trade of hers.",
           "Average R is trimmed (2.5% off each end). Not tested: the main idea of the day, the two-day rhythm, all-in-all-out sizing and her "
           "even bet size."],
 "how": ("1-minute regular-hours bars, 35 stocks and ETFs (SPY, QQQ, the large caps on our default list plus MSTR, SMCI, OKLO, RGTI and BBAI), Nov 2021 to Nov 2026. Her claims: about "
         "80% of volume spikes land on a prior intraday swing high or low; exits in ATR (half-ATR target, three-ATR target, a 2.5-ATR trailing "
         "stop, a time stop), with the trail best only about 15% of the time. Ours, because she doesn't say: a spike = volume at least 3x the "
         "average of the prior 20 bars, from 9:45 ET on; a swing = a bar higher or lower than the 5 bars each side, from the same session and "
         "confirmed before the spike; lands on = the spike bar's range covers the level within 0.02%. Fade = a spike that tags a swing high and "
         "closes back under it (short) or a swing low and closes back over it (long), stop 1 cent past the spike bar, 14-bar ATR on the 1-minute "
         "chart, out by the close, 0.02% cost each way. Random entries: three random bars the same day, same side and stop distance, same exits."),
},
{
 "path": "dynamic-risk-sizing.html", "name": "Dynamic Risk Sizing", "group": "Fundamentals",
 "verdict": "mixed", "chip": "Grades ranked right, all lost",
 "headline": "Our grades ranked the trades in the right order, but every grade lost, so bigger bets only lost less per dollar",
 "lead": "We graded the 156,228 trades from our Six Momentum Trades test with the video's kind of variables (a catalyst and volume, "
         "the higher time frame trend, an overextended setup) and sized them $400, $300, $200 or $100. A+ trades did best and C trades "
         "worst, as the video says. But all four grades lost money, so tiered sizing lost 6% less per dollar risked than flat sizing, "
         "not more profit.",
 "stats": [["156,228", "graded trades, 32 tickers, 5 years"], ["&minus;0.03R", "A+ trades (trimmed)", "neg"],
           ["&minus;0.11R", "C trades (trimmed)", "neg"], ["6%", "less lost per dollar risked with tiers"]],
 "table": {"head": ["Grade (risk)", "Trades", "Avg R (trimmed)", "Random entries, same grade"],
           "rows": [["A+ ($400): in play, trend setup", "8,694", "&minus;0.03R", "+0.07R"],
                    ["A ($300): in play", "14,983", "&minus;0.08R", "+0.10R"],
                    ["B ($200): not in play", "125,212", "&minus;0.10R", "+0.03R"],
                    ["C ($100): overextended setup", "7,339", "&minus;0.11R", "0.00R"]]},
 "notes": ["Per $100 risked: tiers lost $6.55 and flat $200 sizing lost $6.94. Tiered sizing beat all 200 runs where we shuffled the "
           "grades at random, so the grades did carry information.",
           "In total dollars tiers lost a little more ($2.21 million vs $2.17 million on this huge sample), because they risked more overall.",
           "Random entries on A+ and A days made money while the rules lost: the grade picked good days, not good entries.",
           "The video's own day (four trades, $7,065 vs $4,797) is made-up, so there's no trade to replay. Average R is trimmed (2.5% off "
           "each end); dollars use R capped at the same 2.5% tails."],
 "how": ("The trade list from our Six Momentum Trades test: 5-minute bars, our 32 tickers, Dec 2021 to Nov 2026, six entries, 2R target, "
         "1 basis point a side. The video's rules: grade each trade, risk more on the best (A+ $400, A $300, B $200, C $100), in small steps; "
         "a strong catalyst, a key higher time frame level and volume raise a grade, a wide choppy range lowers it. Ours, because the video "
         "grades by eye: in play = first 30 minutes' volume at least 2x its 20-day average or a 2% opening gap; trend setup = the prior close "
         "above a rising 20-day average (mirrored for shorts); overextended = more than 3 daily ATRs past it. Overextended = C; in play and "
         "trend = A+; in play = A; else B. Random entries: three random bars the same day, same side and stop, 2R."),
},
{
 "path": "eight-trading-rules.html", "name": "Eight Trading Rules", "group": "Fundamentals",
 "verdict": "none", "chip": "Slumps didn't predict worse days",
 "headline": "On our momentum trades, losing streaks didn't lead to worse days, so cutting size in a slump did no better than cutting it at random",
 "lead": "The rules are for a trader, so we tested the two that can be coded on the daily results of our Six Momentum Trades test "
         "(1,224 days, 2021 to 2026). After three red days in a row, the next days were no worse than usual (&minus;0.046R against "
         "&minus;0.062R). Halving size until a green day cut the loss, but halving on the same number of random days usually cut it more.",
 "stats": [["1,224", "trading days, 156,228 trades"], ["&minus;0.046R", "average day in a slump"],
           ["&minus;0.062R", "average day otherwise", "neg"], ["17%", "of random size cuts it beat"]],
 "table": {"head": ["Slump = red days in a row", "Days in a slump", "Halve size until a green day", "Beat random cuts"],
           "rows": [["2", "509", "&minus;59.0R total (flat &minus;70.5R)", "6% of 500"],
                    ["3", "327", "&minus;63.0R total", "17% of 500"],
                    ["4", "211", "&minus;63.0R total", "76% of 500"]]},
 "notes": ["Every version of the system lost, so trading smaller at any time lost less. The fair comparison is the same number of size cuts "
           "on random days, and the slump rule mostly lost to it.",
           "Be more selective: taking only in-play trades on slump days lost 0.016R a day, but in-play trades did better on every kind of day "
           "(&minus;0.028R against &minus;0.058R for all trades), so that's the in-play filter working, not the slump.",
           "This is a mechanical trade list, not a person. The video's point is also about pressure and decisions, which a backtest can't measure.",
           "No indicator: the rules depend on your own results, which a chart indicator can't see."],
 "how": ("The trades from our Six Momentum Trades test (5-minute bars, our 32 tickers, Dec 2021 to Nov 2026, 2R target), one result per day = "
         "the average R of that day's trades, capped at the 2.5% tails. The video's rules tested: lower your size and risk in a slump, and be more "
         "selective. Ours, because the video doesn't give numbers: a slump starts after 2, 3 or 4 red days in a row and ends at the first green "
         "day; lower size = half size; more selective = only in-play trades (first 30 minutes' volume 2x average or a 2% gap). Random: the same "
         "number of half-size days placed at random, 500 times. Not tested: shorter time frame, not trading alone, one good trade, the report "
         "card, heart rate and the written plan."),
},
{
 "path": "stacked-imbalances.html", "name": "Stacked Imbalances", "group": "Fundamentals",
 "verdict": "none", "chip": "Worse than random",
 "headline": "Buying the first return to a stacked imbalance with a tight stop lost more than random entries",
 "lead": "We built 1-tick footprint bars from every E-mini S&P 500 (ES) trade, 9:30 to noon, on 288 days from Oct 2025 to Nov 2026, "
         "found stacks of three or more 4-to-1 imbalances and took the first return to each one, the way the payroll example does, with "
         "the stop a tick past the stack. 1,654 trades won 15% of the time and lost 0.90R each, against 0.63R for random entries with the "
         "same stop.",
 "stats": [["1,654", "returns to a stack, ES, 288 mornings"], ["15%", "reached a 2R target"], ["&minus;0.90R", "average per trade (trimmed)", "neg"],
           ["&minus;0.63R", "random entries, same side and stop"]],
 "table": {"head": ["Version", "Trades", "Win rate", "Avg R (trimmed)", "Random entries"],
           "rows": [["1-minute footprint, 3+ rows", "1,654", "15%", "&minus;0.90R", "&minus;0.63R"],
                    ["&nbsp;&nbsp;4+ rows", "542", "", "&minus;0.71R", "&minus;0.43R"],
                    ["5-minute footprint, 3+ rows", "414", "16%", "&minus;0.86R", "&minus;0.61R"],
                    ["1-minute, before costs", "1,654", "", "&minus;0.61R", "&minus;0.34R"]]},
 "notes": ["The stop is tiny (median 0.75 point, three ticks), so a 1-tick cost is a third of R. Before costs the stacks still did worse than "
           "random entries.",
           "The payroll example (ES near 3,973) is from years before our data, so the test can't replay it. Our stop is one tick past the stack; "
           "the video's sits at the stack's bottom price.",
           "Our ES data covers 9:30 to noon only. Entries fill on a touch of the stack's edge, which flatters the result a little.",
           "Not tested: where the stack sits in the candle, trapped traders, and waiting for a large participant (the 128-lot buyer), all of "
           "which the videos read by eye. Average R is trimmed (2.5% off each end)."],
 "how": ("Databento CME trade data for the front ES contract, 9:30 to 12:00 ET, Oct 6, 2025 to Nov 25, 2026 (288 days), each trade tagged as "
         "an aggressive buy or sell. The videos' rules: an imbalance = the offer at one price against the bid one tick lower at about 4 to 1; three "
         "or more in a row make a stack; price comes back to it; buy at the stack with a stop just under it. Ours, because the videos don't say: "
         "1-minute footprint bars (5-minute as a check), rows of 1 tick, at least 10 contracts on the strong side; the first return to the stack's "
         "top (bottom for a sell stack) fills a limit there; stop 1 tick past the far side; 2R target or out at noon; 1 tick cost per round trip. "
         "Random entries: three random 1-minute closes the same morning, same side and stop distance."),
},
{
 "path": "covered-calls.html", "name": "Covered Calls", "group": "Fundamentals",
 "verdict": "none", "chip": "Trailed buy and hold",
 "headline": "Rolling the video's covered call trailed simply holding the stock on most of 32 tickers",
 "lead": "We sold the video's kind of call on real option prices for two years (Dec 2024 to Dec 2026): about two months out, a strike "
         "6.25% above the stock (the video's $34 on $32), rolled at each expiration, on 32 stocks and ETFs. The median ticker made "
         "+20.9% with covered calls against +24.4% for just holding, and covered calls came out ahead on only 38% of tickers.",
 "stats": [["32", "stocks and ETFs, real option prices"], ["+20.9%", "median, covered calls (2 years)"],
           ["+24.4%", "median, buy and hold"], ["38%", "of tickers where covered calls did better"]],
 "table": {"head": ["Strike above the stock", "Median return", "Mean return", "Beat holding", "Called away", "Avg premium a cycle"],
           "rows": [["2%", "+13.9%", "+49.7%", "34%", "43%", "7.3%"],
                    ["6.25% (the video's)", "+20.9%", "+55.3%", "38%", "34%", "5.9%"],
                    ["10%", "+25.9%", "+59.9%", "38%", "25%", "5.0%"],
                    ["Buy and hold", "+24.4%", "+58.8%", "", "", ""]]},
 "notes": ["Intel (INTC), the video's stock, shows the cap at work: it rose 135% over the two years, and covered calls kept +14% to +37% "
           "because the shares kept getting called away in the run.",
           "Farther strikes gave up less of the upside: at 10% the result was about the same as holding, with a little income on the side.",
           "Premiums are the option's daily close minus 5% for the spread. Dividends are left out of both sides. SanDisk (SNDK) had no option "
           "chain early in the window and was dropped.",
           "Two years is short and mostly a rising market, which is the worst case for a strategy that caps the upside."],
 "how": ("Daily stock bars and daily call option bars from Massive, Dec 2, 2024 to Dec 8, 2026, for INTC and our default list of stocks and ETFs "
         "(32 with option chains). The video's rules: own 100 shares, sell a call about two months out above the price, keep the premium; if the "
         "stock is over the strike at expiration the shares are sold at the strike. Ours, because the video shows one trade: sell the call whose "
         "expiration is closest to 60 days out at the first strike at least 2%, 6.25% or 10% above the close, at that day's option close minus 5%; "
         "at expiration settle it, buy back any called-away shares at the same close and sell the next call. The last open call is bought back at "
         "its last close. Compared with holding the same stock over the same days."),
},
{
 "path": "level-radar.html", "name": "Level Radar", "group": "Fundamentals",
 "verdict": "info", "chip": "Accurate on SPY/QQQ",
 "headline": "Well calibrated on index ETFs, too hopeful on single stocks",
 "lead": "We checked whether its odds come true. On SPY and QQQ a level marked 60 to 70% got touched about 62% of the time. On "
         "single stocks the odds ran 8 to 11 points too high in the middle range.",
 "stats": [["+29%", "better than a flat forecast (Brier score), SPY/QQQ", "pos"], ["1&ndash;3 pts", "typical miss, SPY/QQQ"],
           ["8&ndash;11 pts", "too optimistic, single stocks", "neg"]],
 "table": {"head": ["Radar said", "SPY/QQQ touched", "10 stocks touched"],
           "rows": [["10&ndash;20%", "15.2%", "7.9%"], ["40&ndash;50%", "42.7%", "34.5%"], ["60&ndash;70%", "62.1%", "55.6%"],
                    ["80&ndash;90%", "84.7%", "80.6%"], ["90&ndash;100%", "94.6%", "93.5%"]]},
 "notes": ["Yesterday's high and low got touched less than forecast (about 40% against 48%). The overnight high and low and "
           "the opening range ran about 6 points optimistic.",
           "Its built-in history is index futures, which is why it fits SPY and QQQ better than single stocks.",
           "It's a good map of what's likely today. It isn't a trade signal on its own."],
 "how": "The script's odds model coded from its Pine, run on 5-minute bars of SPY, QQQ and 10 large-cap stocks, 2021 to 2026, and scored like its own scoreboard.",
},
{
 "path": "seven-trading-traps.html", "name": "Seven Trading Traps", "group": "Fundamentals",
 "verdict": "none", "chip": "Regime filter: no help",
 "headline": "The QQQ regime filter, tested on a setup",
 "lead": "We added trap 2's filter (longs only with QQQ above its 20 and 50-day averages and within 10% of its high) to the Zero "
         "Lag Pullback. It cut about 60% of the trades and didn't improve the ones that were left.",
 "stats": [["446 &rarr; 160", "trades, SPY 5-minute"], ["+0.01R", "without the filter"], ["&minus;0.02R", "with it"]],
 "notes": ["One setup, one market. It says the filter didn't rescue a setup with no edge, not that it's useless as a risk check.",
           "It didn't help the Qullamaggie Breakout either."],
 "how": TV_GRID,
},
{
 "path": "relative-volume.html", "name": "Relative Volume", "group": "Fundamentals",
 "verdict": "none", "chip": "RVOL filter: no help",
 "headline": "An RVOL filter, tested on a setup",
 "lead": "We required cumulative RVOL of at least 1.0 at the signal on the Zero Lag Pullback (on top of a market-regime filter). "
         "It made the result worse, on a small sample.",
 "stats": [["44", "trades left, SPY 5-minute"], ["&minus;0.02R", "regime filter only"], ["&minus;0.18R", "regime + RVOL &ge; 1", "neg"]],
 "notes": ["44 trades is too few to say much. RVOL is a filter for picking stocks in play, and this test couldn't pick stocks."],
 "how": TV_GRID,
},
{
 "path": "let-winners-run.html", "name": "Let Winners Run", "group": "Fundamentals",
 "verdict": "none", "chip": "ATR trail lagged",
 "headline": "The ATR trail, tested as an exit",
 "lead": "On the Energy in the Tank breakout, rule 2's ATR trail took small wins often. Holding until a daily close back under "
         "the breakout made far more per trade.",
 "stats": [["166", "trades, 13 large caps, daily"], ["45%", "win rate with the trail"], ["+0.36%", "a trade with the ATR trail"],
           ["+2.3 to +3.9%", "a trade with the setup's own exit", "pos"]],
 "notes": ["It fits Linda Raschke's point that a trailing stop is rarely the best exit for a trend trade."],
 "how": "TradingView backtest of 13 large caps on daily bars, 2010 to 2026, 1 bp a side.",
},
{
 "path": "order-flow.html", "name": "Order Flow for Beginners", "group": "Fundamentals",
 "verdict": "thin", "chip": "Too little data",
 "headline": "The absorption setup at the point of control: too few trades to judge",
 "lead": "We coded the video's absorption setup on a year of ES order flow: price leaves yesterday's point of control, comes back, "
         "and a footprint at the level shows unusually heavy volume on both the bid and the ask. It came up only 7 times in 288 "
         "mornings. It lost less than random entries, but 7 trades can't tell you anything.",
 "stats": [["7", "trades, ES 5-minute footprints"], ["29%", "win rate"], ["&minus;0.33R", "average per trade", "neg"],
           ["&minus;0.50R", "random entries, same days, stop and target"]],
 "table": {"head": ["Version", "Trades", "Avg R", "Random entries"],
           "rows": [["The video's rules: yesterday's POC, both sides 3&times; average", "7", "&minus;0.33R", "&minus;0.50R"],
                    ["Same touches, no order-flow trigger", "68", "&minus;0.21R", ""],
                    ["POCs of the last 10 sessions, 3&times;", "21", "&minus;0.24R", "&minus;0.43R"],
                    ["Yesterday's POC, 2&times; average", "12", "+0.08R", "&minus;0.53R"],
                    ["POCs of the last 10 sessions, 2&times;", "51", "+0.07R", "&minus;0.47R"],
                    ["Same 10-session touches, no trigger", "310", "&minus;0.46R", ""]]},
 "notes": ["The video's two charts can't be rerun: they're euro (6E) and yen (6J) futures with no dates or prices on screen, and our "
           "order flow is ES only. So the test can't take the video's trade.",
           "The video gives no stop and no target. Ours: a tick past the zone or the footprint, and 2R. With a 1R or 3R target the "
           "7 trades averaged &minus;0.61R.",
           "The looser versions all lost less than random entries, and the 2&times; versions made a little. We picked 3&times; "
           "before running it; 2&times; only looks better after the fact, and 51 trades is still too few to call it an edge.",
           "The average stop was about 3 points, so half a point of costs takes a big share of every trade. Order flow at a level "
           "is a confirmation tool in the video, not a stand-alone strategy."],
 "how": ("ES front-month futures, Oct 6, 2025 to Nov 25, 2026 (288 sessions), 9:30 to 12:00 ET, from Databento CME trades with "
         "the real buy and sell side of every print, built into 5-minute footprints. Level: yesterday's cash session (9:30 to 16:00) "
         "point of control from 5-minute bars, each bar's volume spread over its range (ours), with a zone of 1 point either side "
         "(ours). Price must spend 30 minutes completely above or below the zone first (ours, from the book's whole 30-minute "
         "footprint), then the first touch only. From above: long. From below: short. Absorption: within 30 minutes of the touch, "
         "a footprint whose busiest price is inside the zone, with the bid and the ask there each at least 3 times the average "
         "one-side cell of the last 12 footprints (ours: the video's unusually heavy), closing back on the level's side. Entry at "
         "that footprint's close, stop a tick past the zone or the footprint, target 2R, out by 12:00 (ours). Entries 10:00 to "
         "11:30, half a point a round trip for costs. Random entries: 20 per trade, a random 5-minute close the same day, same "
         "side, stop distance and target."),
},
{
 "path": "portfolio-hedging.html", "name": "Portfolio Hedging", "group": "Fundamentals",
 "verdict": "thin", "chip": "Too little data",
 "headline": "It softened two crashes, but no more than random days",
 "lead": "We ran the video's VXN zones and sell rules on real QQQ option prices, with a $1,000,000 QQQ portfolio. The hedge cut "
         "both big drops by about 2 points and paid for itself. Puts bought on random days did the same, and there are only two years of option prices, so we can't call it an edge.",
 "stats": [["8", "hedges, Jan 2025 to Nov 2026"], ["&minus;21.2%", "worst drop with the hedge"], ["&minus;22.9%", "worst drop, no hedge", "neg"],
           ["&minus;20.8%", "same puts on random days"]],
 "table": {"head": ["$1,000,000 in QQQ, Oct 2024 to Nov 2026", "Ended at", "Apr 2025 drop", "Nov 2026 drop"],
           "rows": [["No hedge", "$1,352,650", "&minus;22.9%", "&minus;19.9%"],
                    ["Video rules: put in Calm, spread in Uneasy", "$1,372,265", "&minus;20.9%", "&minus;17.8%"],
                    ["Puts in Calm only (no spreads)", "$1,314,044", "&minus;22.0%", "&minus;19.9%"],
                    ["Same puts on random days (average of 6)", "$1,368,636", "&minus;20.7%", "&minus;18.0%"]]},
 "notes": ["3 of the 8 hedges paid off, and two did most of the work: the April 2025 spread (2.5x) and the October 2026 spread (3.7x). "
           "The rest were sold near zero before their end date. Together they spent $75,299 and got back $86,428.",
           "Puts in Calm alone lost $38,480: the Calm-day puts mostly expired in quiet markets. The Uneasy-zone spreads made the money.",
           "The video's own prices check out. On Nov 27, 2026 the Jan 29, 2027 600 put closed at $13.00 (the video's builder: $13.28) "
           "and the Feb 19 600/550 spread at $7.46 ($7.89).",
           "The video's 13x: January puts bought at the Oct 6, 2026 close peaked at 5x to 9x on QQQ and 6x to 16x on SMH by Nov 20 "
           "(daily closes, depending on the strike). Half each, 20% under the price, is about 12x at those peaks (10.8x at the Nov 25 close), so 13x needs puts far out of the money.",
           "Spending 0.5% a quarter instead of 0.75% gave the same picture with smaller numbers."],
 "how": ("Massive daily closes for QQQ options, Oct 2024 to Nov 2026 (its option prices only go back about two years), and Cboe's VXN closes. "
         "The video's rules: Calm (VXN under 22) buys a QQQ put 7.7% under the price, 60 to 90 days out; Uneasy (22 to 25) buys a "
         "put spread 7.7% and 15.4% under, towards 90 days; nothing in Stressed or Crisis; sell in pieces from 2x to 5x; sell what's "
         "left when VXN closes above 35; never hold to the end date. Ours, because the video doesn't say: the first Calm or Uneasy day "
         "of each quarter, one hedge at a time, thirds sold at 2x, 3.5x and 5x, out 10 days before the end date, 0.75% of the "
         "portfolio a quarter (3% a year), fills at the close, sale money back into QQQ, no commissions. Random days: the same put "
         "and exits on a random day each quarter, 6 runs."),
},

{
 "path": "markov-regime.html", "name": "Markov Regimes", "group": "Fundamentals",
 "verdict": "none", "chip": "No better than random",
 "headline": "No better than random on stocks, and far behind holding",
 "lead": "We ran the video's own walk-forward rules on 32 stocks and ETFs and two coins over 10 years of daily bars. On stocks it did no "
         "better than the same long and short days in random order, and it trailed simply holding on 29 of 32. Bitcoin, the video's own chart, was the exception.",
 "stats": [["32", "stocks and ETFs, daily, 2017 to 2026"], ["0.30", "average Sharpe, video rules"], ["0.27", "same days in random order"],
           ["0.73", "just holding", "pos"]],
 "table": {"head": ["Market, video rules", "Sharpe", "Random order", "Holding", "A year", "Worst drop"],
           "rows": [["SPY (the skill's demo)", "0.01", "0.34", "0.77", "&minus;1.5% (hold +13.6%)", "&minus;46% (hold &minus;34%)"],
                    ["QQQ", "0.19", "0.56", "0.81", "+1.6% (hold +18.1%)", "&minus;44% (hold &minus;35%)"],
                    ["32 stocks and ETFs, average", "0.30", "0.27", "0.73", "+6.9% (hold +24.5%)", "&minus;64% (hold &minus;56%)"],
                    ["Bitcoin (the video's chart)", "0.79", "0.19", "0.75", "+35.5% (hold +32.0%)", "&minus;68% (hold &minus;83%)"],
                    ["XRP (also in the video)", "0.09", "&minus;0.24", "0.60", "&minus;36.4% (hold +13.4%)", "&minus;99% (hold &minus;83%)"]]},
 "notes": ["15 of the 32 stocks and ETFs beat the middle of 500 random orderings, none beat 95% of them, and 5 landed in the worst 5%. That's what a coin flip looks like.",
           "Bitcoin beat 98% of the random orderings and edged out holding, with a smaller worst drop. One market isn't a pattern: XRP, the other coin in the video, lost 36% a year on the same rules.",
           "Sizing by the signal (the video says a bigger number means more money; the formula is ours) didn't change the picture: an average Sharpe of 0.16 on stocks, against 0.10 for random order and 0.73 for holding.",
           "The video's TradingView example checks out once the labels are fixed. Bitstamp's daily Bitcoin through May 19, 2026 gives exactly the table on screen, and our indicator reproduces it in TradingView. Read with the right labels, Bitcoin was Sideways that day, with 13% odds of Bull and 13% of Bear tomorrow: no real signal, not the bearish read in the video."],
 "how": ("Daily closes adjusted for splits and dividends from Yahoo Finance (the source the video's skill uses), Dec 2016 to Nov 30, 2026: "
         "our 32 test tickers plus Bitcoin and XRP. The video's code rules: 20-day return over +5% Bull, under &minus;5% Bear, else Sideways; "
         "the 3x3 table rebuilt every day from past days only, after 252 labelled days; long when the Bull odds beat the Bear odds, short when "
         "they're lower, flat when equal; held one day, close to close. Our code follows the video's Python line for line. Ours: 1 bp per unit of position change. "
         "Random order: the same long, short and flat days shuffled, 500 runs a market. Sharpe on daily returns, 252 days a year for stocks and 365 for coins."),
},

{
 "path": "break-curl-turn.html", "name": "Break, Curl or Turn", "group": "Fundamentals",
 "verdict": "mixed", "chip": "Right stops, no profit after costs",
 "headline": "Halving the video's stop hurt every trade type, but none of the three made money after costs",
 "lead": "We coded the video's three trade types on 30 stocks and ETFs over five years of 1-minute bars and ran every trade three ways: "
         "with the video's stop, a stop half as wide and a stop twice as wide, same entry and target. Before costs the video's stop "
         "was the best or tied on all three types, and halving it cost 0.06R to 0.25R a trade. After costs no type made money, "
         "and only the turn's entries did better than random ones.",
 "stats": [["108,138", "trades, 30 stocks and ETFs, 1-minute"], ["&minus;0.25R", "turn trades with half the stop, before costs", "neg"],
           ["+0.18R", "turn entries over random entries, same stop"], ["&minus;0.09R", "all three with the video's stops, after costs", "neg"]],
 "table": {"head": ["Type (trades)", "Video's stop", "Half as wide", "Twice as wide", "Random entries"],
           "rows": [["Break, stop halfway into the range (34,390)", "&minus;0.05R (+0.03R)", "&minus;0.19R (&minus;0.03R)", "&minus;0.01R (+0.03R)", "0.00R (+0.08R)"],
                    ["Curl, stop past the bounce (66,611)", "&minus;0.10R (+0.02R)", "&minus;0.37R (&minus;0.13R)", "&minus;0.06R (0.00R)", "&minus;0.11R (+0.01R)"],
                    ["Turn, stop 2&cent; past the level (7,137)", "&minus;0.17R (+0.01R)", "&minus;0.60R (&minus;0.25R)", "&minus;0.10R (&minus;0.01R)", "&minus;0.34R (&minus;0.17R)"],
                    ["All three", "&minus;0.09R", "&minus;0.33R", "&minus;0.05R", "&minus;0.09R"],
                    ["One 0.2% stop for every type, after costs", "&minus;0.47R", "", "", ""]]},
 "notes": ["After costs first, before costs in brackets. Costs are 0.02% a side, so they eat more of a small stop: a turn's median stop was only 0.24% of the price. That's most of why the wider stops look better after costs.",
           "The test takes the video's BA curl: short at 167.12 at 10:14 on Nov 17, 2026 as VWAP gave way (the video: 166.94), stop 167.57 above the 167.55 bounce, target 164.65, the low before the bounce (the video covered at 164.85).",
           "CRWV, Nov 11, 2026: the test buys the break of the morning high, 57.40, at 9:55, with the halfway stop at 55.60 and the day's low at 53.81. The video marks the level as the pre-market high, 57.82; that price isn't a high on our bars (the pre-market high was 58.11 at 4:00, 57.26 from 7:00).",
           "Not tested: the video's NVDA turn. Its level was where that morning's selling stopped, about 150.33, not a prior-day level, and our 1-minute NVDA data ends Nov 16. The real 5-minute bars do match the trade.",
           "The video's stop lost money after costs in every year from 2021 to 2026, for every type. Break entries did worse than random ones (&minus;0.05R against 0.00R); curls were the same as random."],
 "how": ("1-minute bars, regular hours, Nov 22, 2021 to Nov 27, 2026, 30 stocks and ETFs (our default list; IWM and GLD have no 1-minute file). "
         "The video's rules: break = price leaves a range, stop halfway back into it, target two times the range; curl = a bounce fails, enter as the curl's low breaks "
         "(and VWAP, as on BA), stop 2 cents past the bounce high, target the low of the move; turn = a bounce off a key level, stop 2 cents past the level, "
         "out at VWAP; both directions. Ours, because the video doesn't say: the range is 9:30 to 9:44 and the first side broken by noon; the bounce high is the latest "
         "swing high (above the 3 bars before and the next bar); the key level for a turn is the prior day's low or high, touched within 0.10% and confirmed by a trade "
         "past the touching bar within 5 bars; one trade per type and side a day; out at 3:55 if neither stop nor target is hit; stop first when a bar touches both; "
         "0.02% a side; R capped at +10. Random entries: same day and side, a random minute in the same window, the same stop and target distances."),
},

{
 "path": "sector-breadth.html", "name": "Sector Breadth", "group": "Fundamentals",
 "verdict": "mixed", "chip": "Only the breakout warning held",
 "headline": "Narrow days didn't fade and stalls didn't end the move, but breakouts without tech failed more often",
 "lead": "We tested the video's three lessons on five years of SPY, RSP and sector ETF data. Narrow up days did no worse over the next "
         "three sessions than other up days, and a stall in the weighted breadth line didn't mean the day's move was done. The third lesson "
         "held up a little: breakouts over the prior day's high without tech and semis fell back under more often.",
 "stats": [["44%", "breakouts without tech + semis that closed back under", "neg"], ["36%", "breakouts with them"],
           ["+0.05%", "SPY from a breadth stall to the close (824 days)"], ["+0.10%", "SPY 3 sessions after a narrow up day (151)"]],
 "table": {"head": ["Lesson and test", "Count", "Result", "Compared with"],
           "rows": [["1 · Narrow up day (SPY up, RSP flat to red): SPY next 3 sessions", "151", "+0.10%", "all up days +0.01%"],
                    ["1 · Narrow, 8 or more of 11 sectors red", "36", "+0.28%", "broad up days &minus;0.01%"],
                    ["2 · First stall in the weighted line: SPY from the mark to the close", "824", "+0.05%", "still expanding at the same time +0.04%"],
                    ["2 · Days SPY closed above the stall mark", "824", "56%", "random up-line bar to close &minus;0.21%"],
                    ["3 · Breakout without tech + semis: closed back under", "81", "44%", "with them 36% (235)"],
                    ["3 · Breakout without tech + semis: SPY to the close", "81", "&minus;0.08%", "with them +0.08%"]]},
 "notes": ["Every number in the video's four examples matches real closes to the hundredth: Aug 27 (SPY +0.66%, RSP &minus;0.30%, 3 sessions &minus;1.21%), Nov 9 (+2.37% and +2.27%), Aug 28 (SPY &minus;0.23%, tech &minus;1.55%, semis &minus;3.47%) and Jul 30 (+1.68%, then +4.0% in 3 sessions).",
           "The test takes the video's Aug 28 breakout: SPY's first close over the Aug 27 high (772.36) came at 9:40 with semis below their open, and SPY closed back under it, at 769.34. The 11:45 bar closed back under at 772.29, the time the video gives.",
           "On Nov 9 our stall mark fires at 11:25. The video says SPY chopped for the rest of the day; on the real bars it stalled for an hour, then rose another 0.41% to the close.",
           "Lesson 3 is a small edge on a small sample: in a shuffle test the 8-point gap in failures came up by chance 11% of the time, and the 0.16% gap in returns 4% of the time. By year, failures ran higher without tech in 2022, 2025 and 2026 but not in 2023 or 2024; returns were lower in every year but 2025.",
           "Narrow days against random up days of the same count sat at the 76th percentile: a little better, not worse. No year backed the fade."],
 "how": ("Lesson 1: daily closes for SPY, RSP and the 11 SPDR sector ETFs, Nov 22, 2021 to Nov 27, 2026 (1,255 days). Narrow = SPY up and RSP flat to red (the video's rule); "
         "flat = RSP up no more than 0.10% (ours; with 0.00% the answer is the same). Lessons 2 and 3: 5-minute bars for the same ETFs plus SMH, Dec 6, 2021 to Dec 3, 2026 (1,254 days, half days skipped). "
         "Weighted breadth = each sector ETF's change from the open, weighted by the video's weights (ours for financials, health care, industrials, staples, energy). "
         "Stall (ours, the video gives no measure) = the line above zero and no new high for 30 minutes, first time each day. "
         "Breakout (ours) = SPY's first 5-minute close above the prior day's high, not at the open and before 3:30; with tech = XLK and SMH both above their open at that bar. "
         "No trades, no costs: this checks whether each read predicts anything."),
},

{
 "path": "pyramiding.html", "name": "Pyramiding Into Winners", "group": "Fundamentals",
 "verdict": "none", "chip": "Adds worse than random",
 "headline": "The adds did worse than the same adds at random times",
 "lead": "We coded the video's adds on top of an opening range break: wait for a pullback, a small consolidation above the old high, then add half a risk unit on a break with more volume and move the whole stop up. On 30 stocks over five years of 2-minute bars, those adds lost money, while the same size adds at random moments nearby broke even.",
 "stats": [["36,197", "opening range trades, 30 stocks, 2-minute"], ["&minus;0.39", "each add, in units of its own risk", "neg"],
           ["+0.01", "same adds at random times"], ["&minus;0.040R", "a trade with the adds (&minus;0.014R without)", "neg"]],
 "table": {"head": ["Test", "Result"],
           "rows": [["Trades that got an add (10,903): first entry alone", "+0.74R"],
                    ["The same trades with the video's adds", "+0.66R"],
                    ["The same trades with random adds", "+0.87R"],
                    ["Trades of 5R or more: without adds / with adds", "110 / 301"],
                    ["Winners the adds turned into losers", "3,006"],
                    ["Each add, stop not moved (CBRS table): video / random", "&minus;0.35 / &minus;0.02"]]},
 "notes": ["The video's AMD trade comes out exactly: long 478.73 over the range with the stop at 468.20, one add at 493.84 at 10:46 with the stop at 489.21, out at the close for +4.5R, against +2.9R for the first entry alone. Same in TradingView with our indicator.",
           "The adds did what the video says to the outcomes: more home runs (301 trades of 5R or more, against 110). But most adds were stopped out right away (76% of trades with adds), and that cost more than the home runs paid.",
           "Worse than random in every year from 2021 to 2026, on all 30 stocks, long and short, and with every box and pullback setting we tried.",
           "Not tested: the video's two questions before an add (still better than expected? would I take it on its own?) and the CBRS add against VWAP. Those are judgement calls, so this test can't say whether a trader making them does better."],
 "how": ("1-minute bars built into 2-minute bars, regular hours, Nov 2021 to Nov 2026, 30 stocks and ETFs (our default list). "
         "The video's rules: first entry an opening range break, 1R, stop past the other side of the range; adds 0.5R, then 0.25R, then 0.1R; "
         "the add is a break of a small consolidation above the highs of the last pullback, on increased volume, stop under the consolidation; "
         "the whole stop moves up to each add's stop; out at the stop or the close. Ours, because the video doesn't say: a 12-minute range "
         "(how its AMD chart shades it), a pullback of at least a quarter of the run, a consolidation of at least 5 bars no taller than 0.5R, "
         "volume above the 20-bar average, at most 3 adds, 2 bp a side. Random adds: the same number, sizes and stop distances, each at a random "
         "moment within 30 minutes of the real add while the trade was in profit, 20 draws a trade."),
},

{
 "path": "when-to-exit-a-trade.html", "name": "When to Exit a Trade", "group": "Fundamentals",
 "verdict": "none", "chip": "Holding did best",
 "headline": "The coded reasons to exit raised the win rate but cut the average, and holding to the close did best",
 "lead": "We put the video's codable reasons to exit (capitulation, a 30-minute base break, a 15-minute trail and a shot clock) on 40,079 "
         "opening range trades over five years of 1-minute bars, and compared them with one trail, a fixed target and simply holding to the close. "
         "The reasons won more often, 45% of trades against 41%, but gave back the few big winners. Holding made +0.020R a trade; the six reasons "
         "lost 0.012R. The differences are hundredths of R.",
 "stats": [["40,079", "opening range trades, 35 stocks and ETFs, 1-minute"], ["+0.020R", "a trade, held to the close"],
           ["&minus;0.012R", "a trade, out on the first coded reason", "neg"], ["45%", "won with the reasons, 41% held"]],
 "table": {"head": ["Exit rule", "Average a trade", "Won", "Random side (median of 100)"],
           "rows": [["Hold to 3:55, stop only", "+0.020R", "41%", "+0.002R"],
                    ["Fixed target, one day's average range", "+0.020R", "41%", "+0.002R"],
                    ["One trail: 5-minute bars", "&minus;0.012R", "37%", "&minus;0.009R"],
                    ["One trail: 15-minute bars", "0.000R", "38%", "&minus;0.004R"],
                    ["The reasons: 15-minute trail, capitulation, 30-minute base, shot clock", "&minus;0.012R", "45%", "&minus;0.008R"],
                    ["The same with a 5-minute trail", "&minus;0.014R", "43%", "&minus;0.010R"],
                    ["The reasons without the shot clock", "&minus;0.004R", "39%", "&minus;0.005R"],
                    ["15-minute trail, on only after the trade is +1R", "+0.006R", "46%", "&minus;0.005R"]]},
 "notes": ["The test takes the video's Reddit short: RDDT on Oct 30, 2026, short 94.99 as the 1-minute bar closed under the 95.00 base at 11:02, stop 95.99 (the video's $1 stop). Our code covers on the base-break reason at 90.59 at 2:38 PM, +4.4R; the 15-minute trail covers at 91.04 at 3:14 PM (+4.0R) and the 5-minute trail at 93.29 at 11:44 (+1.7R). Thomas covered at 91 (the video). The real low, 89.28 at 2:06 PM, matches the video.",
           "The shot clock did the most damage: out if the trade isn't +0.5R after 15 minutes. It banks small wins early and cuts the few trades that would have run. A 60-minute clock lost less (&minus;0.004R), a 5-minute one more (&minus;0.008R with a 0.25R bar).",
           "Trails that exit when price touches the level, not on a bar close, did worse: every set lost 0.011R to 0.013R a trade.",
           "Not tested: tape absorption and breaking news (bars can't show the tape or the news), and the coaching rules, like the 20% give-back on news. Our entries are plain opening range breaks, not the hand-picked trades the video reviews, so this tests the exits, not the traders.",
           "Holding lost money in 2021 (five weeks of data, &minus;0.075R) and 2023 (&minus;0.012R) and made +0.02R to +0.04R in the other years."],
 "how": ("1-minute bars, regular hours, Nov 22, 2021 to Nov 16, 2026, 35 stocks and ETFs. Entry (ours, the video gives no entry rule): the 9:30 to 9:35 range, "
         "the first 1-minute close past it before 11:00, both directions, stop at the other side of the range, ranges under 0.15% of price skipped, one trade a ticker a day. "
         "The video's reasons as we coded them, with our numbers because the video gives none: capitulation = a 1-minute bar in the trade's favour with 3 times the range "
         "and volume of the prior 20 bars, while in profit; 30-minute base = no new best price for 30 minutes, then a close past those 30 bars against the trade; trail = a "
         "15-minute (or 5-minute) bar closing past the prior bar's low for a long, high for a short; shot clock = out if the close isn't +0.5R 15 minutes after entry "
         "(the video shows 90 seconds on a breakout and 60 minutes on a trend trade). The whole trade exits on the first reason, since the video gives no sizes for partial covers; longs use the mirror of the short-side examples the video teaches. Fixed target = the prior 14 days' average daily range. Stop first when a bar touches both; "
         "out at 3:55; 0.005% a side, the same for every exit rule; R capped at +10. Random side: the same moments, stop distance and exit rule, the side picked at random, 100 runs."),
},

# ========================== FAMOUS STRATEGIES ==========================
{
 "path": "famous-strategies/opening-range-breakout.html", "name": "Opening Range Breakout", "group": "Famous strategies",
 "verdict": "mixed", "chip": "Small edge on QQQ",
 "headline": "A small edge on QQQ, losses on single stocks",
 "lead": "On QQQ with 1-minute bars it beat random-direction entries by about 0.14R a trade. On the 10 stocks and on SPY it lost.",
 "stats": [["1,158", "trades, QQQ 1-minute"], ["+0.07R", "average per trade", "pos"], ["&minus;0.07R", "random direction, same exits", "neg"],
           ["&minus;0.12R", "SPY", "neg"]],
 "table": {"head": ["Test", "Avg R"],
           "rows": [["QQQ, 1-minute bars", "+0.07R"], ["QQQ before / after June 2024", "+0.01R / +0.12R"],
                    ["QQQ, 5-minute bars", "&minus;0.22R"], ["10 stocks, in-play days", "&minus;0.20R"],
                    ["10 stocks, all days", "&minus;0.14R"], ["SPY", "&minus;0.12R"]]},
 "notes": ["Bar size matters: the stop is 10% of ATR, which is too tight for 5-minute candles.",
           "The paper scanned 7,000 stocks for the 20 most in play each day. This test only had 10 stocks, SPY and QQQ."],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/can-slim.html", "name": "CAN SLIM", "group": "Famous strategies",
 "verdict": "mixed", "chip": "Slightly better than random",
 "headline": "A little better than random entries",
 "lead": "The price and volume rules on the whole market made +1.3% a trade. Random entries on the same days with the same exits "
         "made +0.4 to +1.1%.",
 "stats": [["2,474", "trades, price and volume rules"], ["+1.3%", "a trade", "pos"], ["+0.4 to +1.1%", "random entries"],
           ["+1.7%", "with the earnings letters (140 trades)", "pos"]],
 "notes": ["Adding C, A and ROE of 17% or more from SEC filings lifted it to +1.7% a trade, but on only 140 trades."],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/magic-formula.html", "name": "Magic Formula", "group": "Famous strategies",
 "verdict": "mixed", "chip": "Beat the average stock, not SPY",
 "headline": "Beat the average stock, but not the S&amp;P 500",
 "lead": "The top 30 stocks, held a year, made about twice the equal-weight market's return. Holding SPY still did better.",
 "stats": [["+11.3%", "a year, 2022&ndash;26", "pos"], ["+5.7%", "equal-weight market"], ["+13.0%", "SPY"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/value-and-size.html", "name": "Value and Size", "group": "Famous strategies",
 "verdict": "mixed", "chip": "Value positive, size flat",
 "headline": "Value worked, small caps didn't",
 "lead": "Cheap stocks beat expensive ones by about 6% a year over the five years. Small stocks barely beat big ones.",
 "stats": [["+6.2%", "a year, value minus growth", "pos"], ["+1.6%", "a year, small minus big"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/low-volatility.html", "name": "Low-Volatility", "group": "Famous strategies",
 "verdict": "mixed", "chip": "Lower risk, lower return",
 "headline": "Smaller drops, smaller gains",
 "lead": "The calmest 20% of stocks did what the papers say on risk: the worst drop was only 10%. But they made well under the "
         "average stock.",
 "stats": [["+7.7%", "a year, calmest 20%"], ["&minus;10%", "worst drop"], ["+12.9%", "equal-weight market"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/ten-month-sma.html", "name": "10-Month SMA", "group": "Famous strategies",
 "verdict": "mixed", "chip": "Smaller drops, trails holding",
 "headline": "Cut the drops, and the gains with them",
 "lead": "On SPY alone it made about half of buy and hold. Across five assets it halved the worst drop but trailed holding them.",
 "stats": [["+9.5%", "a year, SPY timed"], ["+17.6%", "SPY held"], ["+6.8%", "a year, 5 assets timed"], ["+10.0%", "5 assets held"]],
 "notes": ["Worst drop across the five assets: &minus;3.6% timed against &minus;7.7% held.",
           "Timing rules earn their keep in long bear markets, and these five years didn't have one."],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/dual-momentum.html", "name": "Dual Momentum", "group": "Famous strategies",
 "verdict": "none", "chip": "Trails holding SPY",
 "headline": "Trailed simply holding SPY",
 "lead": "Switching between US stocks, foreign stocks and bonds made a solid return, but less than staying in SPY.",
 "stats": [["+13.8%", "a year, GEM"], ["+17.6%", "a year, SPY held"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/sector-rotation.html", "name": "Sector Rotation", "group": "Famous strategies",
 "verdict": "none", "chip": "Within noise",
 "headline": "About the same as holding every sector",
 "lead": "Holding the top 3 of the 11 sector SPDRs beat an equal mix of all of them by about a point a year, which is within the "
         "noise for five years of monthly results.",
 "stats": [["+15.6%", "a year, top 3"], ["+14.5%", "a year, all 11 sectors"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/cross-sectional-momentum.html", "name": "Cross-Sectional Momentum", "group": "Famous strategies",
 "verdict": "none", "chip": "Trails the market",
 "headline": "Positive, but no better than holding the market",
 "lead": "Long the last year's winners and short the losers made money, with a rougher ride and less return than simply owning "
         "every stock.",
 "stats": [["+8.4%", "a year, 12-1 long-short"], ["0.44", "Sharpe ratio"], ["+9.9%", "equal-weight market (Sharpe 0.66)"],
           ["+5.2%", "a year, the paper's 6/6 version"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/post-earnings-drift.html", "name": "Post-Earnings Drift", "group": "Famous strategies",
 "verdict": "none", "chip": "Weak",
 "headline": "A real drift, but smaller than in the paper",
 "lead": "Measured from the press release with the paper's own forecast, the biggest earnings surprises beat the biggest misses "
         "by about 1.3% over the next 60 days, positive in 14 of 20 quarters.",
 "stats": [["+1.3%", "per 60 days, top minus bottom tenth"], ["14 of 20", "quarters positive"], ["28,276", "earnings releases"]],
 "notes": ["Surprise scored as the paper does: this quarter's EPS minus the same quarter last year, minus the company's usual growth, "
           "divided by how much that change usually varies. Held from the release day's close for 60 trading days.",
           "An earlier run dated each surprise from the later 10-Q filing and found +1.0%, positive in 11 of 20 quarters. "
           "Consensus estimates weren't available."],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/pairs-trading.html", "name": "Pairs Trading", "group": "Famous strategies",
 "verdict": "none", "chip": "No edge",
 "headline": "Lost a little on each pair trade",
 "lead": "Opening a pair the day after a two-standard-deviation gap and closing it when the prices crossed, as in the paper, lost about a fifth of a percent per trade after costs.",
 "stats": [["1,457", "pair trades"], ["&minus;0.19%", "a trade", "neg"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/rsi-2.html", "name": "RSI(2)", "group": "Famous strategies",
 "verdict": "thin", "chip": "Too few trades",
 "headline": "Works as described, but too rare to judge",
 "lead": "It won 80% of the time on SPY and QQQ, as the book says, but it only fired about 20 times on each in five years.",
 "stats": [["20", "trades each, SPY and QQQ"], ["80%", "win rate"], ["+1.0%", "a trade, SPY", "pos"], ["+0.7%", "a trade, QQQ", "pos"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/intraday-momentum.html", "name": "Intraday Momentum", "group": "Famous strategies",
 "verdict": "none", "chip": "No edge",
 "headline": "The first half hour didn't predict the last",
 "lead": "Trading the last half hour in the direction of the morning was right on 49% of days, and slightly negative overall.",
 "stats": [["49%", "of days right"], ["&minus;0.01%", "a day, SPY"], ["&minus;0.02%", "a day, QQQ"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/turn-of-the-month.html", "name": "Turn of the Month", "group": "Famous strategies",
 "verdict": "none", "chip": "No edge here",
 "headline": "The turn of the month wasn't special in these years",
 "lead": "The days around the turn are 19% of trading days and made 9.8% in total. The rest of the month made 46.9%, so the turn "
         "earned about its share and no more.",
 "stats": [["+9.8%", "total, turn-of-month days"], ["19%", "of trading days"], ["+46.9%", "total, the rest of the month"]],
 "how": FAMOUS,
},
{
 "path": "famous-strategies/overnight-effect.html", "name": "Overnight Effect", "group": "Famous strategies",
 "verdict": "mixed", "chip": "Trails holding",
 "headline": "Nights beat days before costs, and both trail holding",
 "lead": "Holding SPY only overnight made +33% before costs and +17.3% after them. The daytime made +18.2%, and simply holding made +58.3%.",
 "stats": [["+33%", "nights, before costs"], ["+17.3%", "nights, after costs"], ["+18.2%", "days"], ["+58.3%", "SPY held", "pos"]],
 "notes": ["Trading in and out every day costs about half of the overnight return."],
 "how": FAMOUS,
},
]
