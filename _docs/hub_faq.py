#!/usr/bin/env python3
"""
hub_faq.py: the "What is" answer and Questions for the hub pages (setups,
basics, fundamentals, famous strategies, tested results, blog), plus
FAQPage JSON-LD. Idempotent (between markers). Run: python3 _docs/hub_faq.py
"""
import html, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
e = lambda s: html.escape(s, quote=False)

HUBS = {
"setups/index.html": {
 "q": "What is a trading setup?",
 "a": "A trading setup is a set of conditions written down before the trade: what has to happen, where you get in, where the idea is proven wrong and where you take profit. Each of the 38 setups here gives the thesis, the stages, the filters and the stop, and most have a free TradingView indicator and our own backtest.",
 "faq": [
  ("Which setup should a beginner start with?", "Start with one that trades once a day at a fixed time, like the Opening Range Break or the 10 AM ORB, so you can study the same moment every day. Learn the fundamentals first: edge, stops and sizing."),
  ("Do these setups work?", "Most don't beat random entries in our tests. We ran every setup we could code on years of data with costs, against random entries with the same exits; only a handful beat random. Every result, losers included, is on the Tested results page."),
  ("Are the indicators free?", "Yes. Each indicator is a Pine Script v6 file you can download from its setup page and add to a TradingView chart. They mark and alert; they don't place trades."),
  ("How is each setup page laid out?", "The same way every time: a plain answer to what it is, the thesis, a walkthrough animation, the stages and filters, the stop and targets, the indicator, our test result and common questions."),
 ]},
"basics/index.html": {
 "q": "What are the trading basics?",
 "a": "Trading basics are the ideas you need before any setup makes sense: how futures, options and funds work, what EPS and the P/E ratio say, how arbitrage closes a price gap, the kinds of analysis, and how to invest through a recession. Each topic gets one plain-English page with an animation.",
 "faq": [
  ("Where should I start if I'm new to trading?", "Start with how futures and options work, then the kinds of analysis, then the fundamentals section on edge, stops and sizing before you look at any setup."),
  ("What is the difference between a stock, a future and an option?", "A stock is a share of a company. A future is a contract to buy or sell something at a set price on a set date, traded on margin. An option is the right, not the obligation, to buy or sell at a set price before a date."),
  ("Is this financial advice?", "No. The Trade Method is a learning notebook. Every page is for education only."),
  ("Do the basics pages need any trading experience?", "No. Each page starts from zero, defines every term it uses and shows the idea with a worked example before any numbers."),
 ]},
"fundamentals/index.html": {
 "q": "What are trading fundamentals?",
 "a": "Trading fundamentals are the rules underneath every setup: having an edge, reading price action and support and resistance, checking relative volume, placing the stop where the idea is wrong, sizing the position, managing exits and reading order flow. A setup without them is a guess.",
 "faq": [
  ("Which fundamental matters most?", "Risk. Where the stop goes and how much you risk on it decide whether a losing streak is survivable. The stop placement and dynamic risk sizing pages cover it."),
  ("What is a trading edge?", "An edge is a repeatable situation where the odds or the payoff are in your favor, so that over many trades you make more than you lose after costs. It has to be specific: one setup, one market, one time of day."),
  ("Do I need these before using a setup?", "Yes. Every setup page assumes you know how to read the level, size the trade and place the stop. Those are taught here once instead of on every page."),
  ("Are the fundamentals tested like the setups?", "Where a rule can be coded, yes. Relative volume, Let Winners Run, Level Radar and the trading traps have their own tests; ideas like edge or a trading process are explained, not backtested."),
 ]},
"famous-strategies/index.html": {
 "q": "What are famous trading strategies?",
 "a": "Famous trading strategies are the published, research-backed ideas traders keep citing: momentum, post-earnings drift, pairs trading, RSI(2) pullbacks, the 10-month moving average, the overnight effect and more. Each of the 15 pages explains the rules and the original research, and we backtested each one on recent data.",
 "faq": [
  ("Do the famous strategies still work?", "Some faded after they were published. Our tests on recent data show which held up and which didn't; each page has its result and the overview is on the Tested results page."),
  ("Why test strategies that are already published?", "Most published results come from older data and ignore costs. Running the same rules on recent prices with costs shows what is left for a trader today."),
  ("Is there an indicator for each strategy?", "Most pages have a free TradingView indicator with the strategy's rules. Strategies that rank many stocks at once are shown with our test instead."),
  ("Where do these strategies come from?", "From published research and well-known books: Jegadeesh and Titman on momentum, Faber on the 10-month average, Connors on RSI(2), Greenblatt on the Magic Formula and others. Each page names its source."),
 ]},
"tested-results.html": {
 "q": "Do trading setups work?",
 "a": "Most don't, once you add costs. We backtested 63 setups and strategies from this site on years of price data and compared each with random entries that use the same stop and target. 5 beat random entries, 11 were mixed and 42 showed no edge after costs. Every result stays on its page.",
 "faq": [
  ("Why compare with random entries?", "A setup that wins 40% with a 2R target can look good on its own. If random entries with the same stop and target do as well, the entry rule adds nothing. Beating random is the bar."),
  ("Which setups beat random entries?", "The ones marked Beat random on this page, such as the Qullamaggie Breakout and the Day Three Breakout. Each card links to the numbers and the rules we tested."),
  ("Do the tests include costs?", "Yes. Each test charges commissions and slippage or a spread, stated in its How we tested note. Results are before taxes."),
  ("Why keep the setups that lost?", "So the results are honest. A site that only shows winners can make any method look good. Losing tests stay on their pages and on this list."),
 ]},
"blog/index.html": {
 "q": "What does The Trade Method blog cover?",
 "a": "The Trade Method blog covers backtest results and market structure in plain language with the numbers shown: whether TradingView indicators beat random entries, whether the Hitchhiker scalp and the Qullamaggie breakout work, and how 23-hour stock trading works. Each post is written to be cited, with its data and sources.",
 "faq": [
  ("How are the backtests in the blog run?", "On years of price data with costs, against random entries that use the same exits. Each post says which data, which rules and what we assumed."),
  ("How often are new posts added?", "When a test or a market change is worth writing up. The setup and strategy pages are updated more often than the blog."),
  ("Can I cite these posts?", "Yes. Each post has a date, an author and its sources, and the numbers come from our own tests."),
  ("Who writes the blog?", "Bryant, who also built Trade Review, Volendar and the Backtest Board. The About page has more."),
 ]},
}

def tested_counts():
    import importlib.util
    spec = importlib.util.spec_from_file_location("tested_data", os.path.join(ROOT, "_docs", "tested_data.py"))
    T = importlib.util.module_from_spec(spec); spec.loader.exec_module(T)
    n = {}
    for x in T.PAGES: n[x["verdict"]] = n.get(x["verdict"], 0) + 1
    return len(T.PAGES), n


def main(only=None):
    tot, n = tested_counts()
    HUBS["tested-results.html"]["a"] = (
        "Most don't, once you add costs. We backtested %d setups and strategies from this site on years of price data and "
        "compared each with random entries that use the same stop and target. %d beat random entries, %d were mixed and %d "
        "showed no edge after costs. Every result stays on its page." % (tot, n.get("edge", 0), n.get("mixed", 0), n.get("none", 0)))
    for f, d in HUBS.items():
        if only and f not in only: continue
        p = os.path.join(ROOT, f); s = open(p, encoding="utf-8").read(); o = s
        s = re.sub(r'\n  <!-- hub-define -->.*?<!-- /hub-define -->', '', s, flags=re.S)
        s = re.sub(r'\n  <!-- hub-faq -->.*?<!-- /hub-faq -->', '', s, flags=re.S)
        s = re.sub(r'\n<!-- faq-ld -->.*?<!-- /faq-ld -->', '', s, flags=re.S)
        sheet = '<main class="sheet">' in s
        o1, c1 = ('', '') if sheet else ('<section class="band" style="padding-top:0;padding-bottom:0"><div class="wrap">', '</div></section>')
        define = ('\n  <!-- hub-define -->%s<section class="define" id="what-is" aria-labelledby="what-is-h" style="margin-top:%s">'
                  '<h2 id="what-is-h">%s</h2><p>%s</p></section>%s<!-- /hub-define -->' % (o1, '24px' if sheet else '0', e(d["q"]), e(d["a"]), c1))
        h1 = s.index("<h1"); k = s.index("</section>", h1) + len("</section>")
        s = s[:k] + define + s[k:]
        items = "".join('\n      <div class="qa"><h3>%s</h3><p>%s</p></div>' % (e(q), e(a)) for q, a in d["faq"])
        o2, c2 = ('<section aria-labelledby="faq-h">', '</section>') if sheet else ('<section class="band" style="padding-top:0"><div class="wrap">', '</div></section>')
        faq = ('\n  <!-- hub-faq -->%s'
               '\n    <div class="section-head" id="faq"><h2 id="faq-h">Questions</h2></div>\n    <div class="faq">%s\n    </div>'
               '\n  %s<!-- /hub-faq -->' % (o2, items, c2))
        k = s.rindex("\n</main>"); s = s[:k] + faq + s[k:]
        ld = {"@context": "https://schema.org", "@type": "FAQPage",
              "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                             for q, a in [(d["q"], d["a"])] + d["faq"]]}
        block = json.dumps(ld, indent=1, ensure_ascii=False).replace("</", "<\\/")
        s = s.replace("\n</head>", '\n<!-- faq-ld --><script type="application/ld+json">\n%s\n</script><!-- /faq-ld -->\n</head>' % block, 1)
        if s != o:
            open(p, "w", encoding="utf-8").write(s); print("updated", f)

if __name__ == "__main__":
    main()
