"""10 AM ORB test with the video's rules (Peachy Investor / coach Goose, YouTube AiWteMSHQ-0).

Data: ES 1-minute bars, C:\\Claude\\Gex + Order Flow\\backtest\\data\\bars_1m\\ES (9:30-16:00 ET, unix-second
CSV: ts,o,h,l,c[,v]). News days: HIGH_DAYS below, from github b7series-cell/impact-events-db (US High events, 2025-09 on).

Video rules (fact sheet /mnt/project-files/ten-am-orb/check/fact-sheet.md):
  - ES, 5-minute chart, New York session. 15-minute opening range 9:30-9:45: high, low and 50% = key levels.
  - No trade before 9:45; 9:45-10:00 find the setup; enter from 10:00 (best 10:00-10:15).
  - Trade only with the larger point-of-view bias. Enter as price leaves a key level with a reaction
    candle (retest of the range edge, higher low / lower high, 50% line); risk just past the reaction candle.
  - Target the next key level at 1:2 or better; stop to break-even once it works.
  - No breakout between 10:00 and 10:30 = range day, wait for the next hour.
  - Skip level 3 news and FOMC days.
OURS (the video gives no number): bias = prior RTH close vs its 20-day average; level touch tolerance
max(1 pt, 5% of range); entries filled 10:00-10:30; one trade a day; target 2R; break-even at +1R;
time exit 12:00; cost 1 tick slippage each side + $4.50 commission.

Run: python tf_orb_backtest.py "C:\\Claude\\Gex + Order Flow\\backtest\\data\\bars_1m" out_dir
Env: TF_BIAS=sma20|prevday|none   TF_RR=2   TF_WIN=am|am11 (am11 adds the 10:50-11:05 shakeout window)
"""
import csv, os, sys, random, statistics, datetime as dt
from collections import defaultdict

DATA, OUT = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else '.')
BIAS = os.environ.get('TF_BIAS', 'sma20'); RR = float(os.environ.get('TF_RR', '2')); WIN = os.environ.get('TF_WIN', 'am')
TICK, PV = 0.25, 50.0
COST = 2 * TICK + 4.5 / PV  # points per round trip
os.makedirs(OUT, exist_ok=True)
HIGH_DAYS = '''20250902T 20250903T 20250904T 20250905P 20250910P 20250911P 20250912T 20250916P 20250917FP 20250923L 20250925PT 20250926P 20250930T 20251001T 20251003T 20251008F 20251009P 20251010T 20251014L 20251023T 20251024P 20251029F 20251103T 20251105T 20251107T 20251119F 20251120PT 20251125P 20251126P 20251201LT 20251203T 20251205T 20251209PT 20251210F 20251216P 20251218P 20251219T 20251223P 20251231F 20260105T 20260107T 20260109PT 20260113P 20260114PT 20260122PT 20260126P 20260128F 20260130P 20260202T 20260204T 20260205T 20260206T 20260210P 20260211P 20260212T 20260213P 20260218FP 20260220P 20260227P 20260302T 20260304T 20260306P 20260310T 20260311P 20260312P 20260313PT 20260318FP 20260321L 20260330T 20260331T 20260401PT 20260403P 20260406T 20260407P 20260408F 20260409P 20260410PT 20260413T 20260414P 20260421P 20260429FP 20260430P 20260501T 20260505T 20260508PT 20260511T 20260512P 20260513P 20260514P 20260520F 20260521P 20260528P 20260601T 20260602T 20260603T 20260605P 20260609T 20260610P 20260611P 20260612T 20260616P 20260617FP 20260625P 20260630T 20260701PT 20260702P 20260706T 20260708F 20260709T 20260714PT 20260715PT 20260716P 20260717PT 20260727P 20260729F 20260730P 20260803T 20260804T 20260805T 20260807P 20260811T 20260812P 20260813P 20260814PT 20260818P 20260819F 20260826P 20260828T 20260901T 20260903T 20260904P 20260910PT 20260911PT 20260916FP 20260917P 20260925P 20260929T 20260930P 20261001T 20261002P 20261005T 20261007F 20261009T 20261013T 20261014P 20261015LP 20261020P 20261027P 20261028F 20261029P 20261102T 20261103T 20261104T 20261106PT 20261110P 20261112T 20261113P 20261116L 20261117P 20261118FP 20261125P 20261201T 20261203T 20261204PT 20261209FT 20261210P 20261215P 20261216P 20261217P 20261223P 20261230F'''

def us_eastern_offset(t):  # t = UTC datetime; US DST: 2nd Sun Mar 2:00 to 1st Sun Nov 2:00
    y = t.year
    m = dt.datetime(y, 3, 8); m += dt.timedelta(days=(6 - m.weekday()) % 7); start = m + dt.timedelta(hours=7)
    n = dt.datetime(y, 11, 1); n += dt.timedelta(days=(6 - n.weekday()) % 7); end = n + dt.timedelta(hours=6)
    return -4 if start <= t < end else -5

def load(sym):
    bars = {}
    p = os.path.join(DATA, sym)
    for f in sorted(os.listdir(p)):
        with open(os.path.join(p, f)) as fh:
            r = csv.reader(fh); next(r, None)
            for x in r:
                if not x: continue
                ts = int(float(x[0])); bars[ts] = (float(x[1]), float(x[2]), float(x[3]), float(x[4]))
    days = defaultdict(list)
    for ts in sorted(bars):
        u = dt.datetime.fromtimestamp(ts, dt.timezone.utc).replace(tzinfo=None); e = u + dt.timedelta(hours=us_eastern_offset(u))
        mins = e.hour * 60 + e.minute
        if 570 <= mins < 960: days[e.date().isoformat()].append((mins,) + bars[ts])
    return days

def agg5(b1):
    out = []
    for m, o, h, l, c in b1:
        k = m - m % 5
        if out and out[-1][0] == k:
            q = out[-1]; out[-1] = (k, q[1], max(q[2], h), min(q[3], l), c)
        else: out.append((k, o, h, l, c))
    return out

def hhmm(m): return f'{m // 60}:{m % 60:02d}'

def manage(b1, i0, d, entry, stop, risk, rr):
    """Walk 1m bars from index i0 (bar after the fill). Returns (grossR, exit, how)."""
    tgt = entry + d * rr * risk; be = False; st = stop
    for m, o, h, l, c in b1[i0:]:
        if m >= 720: return d * (o - entry) / risk, o, 'time'
        if (d > 0 and l <= st) or (d < 0 and h >= st):
            px = st if not ((d > 0 and o < st) or (d < 0 and o > st)) else o
            return d * (px - entry) / risk, px, 'be' if be else 'stop'
        if (d > 0 and h >= tgt) or (d < 0 and l <= tgt): return rr, tgt, 'target'
        if not be and ((d > 0 and h >= entry + risk) or (d < 0 and l <= entry - risk)): be = True; st = entry
    m, o, h, l, c = b1[-1]; return d * (c - entry) / risk, c, 'eod'

def main():
    days = load('ES')
    hi = {}
    for tok in HIGH_DAYS.split():  # yyyymmdd + flags: F=FOMC decision, T=release 9:45-10:30, P=before 9:30, L=later
        hi[f'{tok[:4]}-{tok[4:6]}-{tok[6:8]}'] = set(tok[8:])
    dates = sorted(d for d in days if len(days[d]) > 300)
    closes = {d: [b for b in days[d] if b[0] < 960][-1][4] for d in dates}
    trades, notes, examples = [], [], {}
    rng_all = []
    for di, d in enumerate(dates):
        b1 = days[d]; b5 = agg5(b1)
        orb = [b for b in b5 if b[0] < 585]
        if len(orb) < 3: continue
        H = max(b[2] for b in orb); L = min(b[3] for b in orb); M = round((H + L) / 2 * 4) / 4; R = H - L
        prev = dates[di - 1] if di else None
        if BIAS == 'sma20':
            if di < 20: continue
            avg = statistics.mean(closes[x] for x in dates[di - 20:di]); bias = 1 if closes[prev] > avg else -1
        elif BIAS == 'prevday':
            if di < 2: continue
            bias = 1 if closes[prev] > closes[dates[di - 2]] else -1
        else: bias = 0
        tol = max(1.0, 0.05 * R)
        # range day: no 5m close outside the range between 10:00 and 10:30
        broke = any(b[4] > H or b[4] < L for b in b5 if 600 <= b[0] < 630)
        news = hi.get(d, set())
        tags = {'news': 'high' if d in hi else 'none', 'fomc': 'F' in news, 'ten': 'T' in news, 'pre': 'P' in news}
        windows = [(595, 630)] + ([(650, 665)] if WIN == 'am11' else [])  # reaction bar start, fill before
        trade = None
        for ws, we in windows:
            if trade: break
            pend = None  # (dir, trigger, stop, level)
            for k, b in enumerate(b5):
                m, o, h, l, c = b
                if m < ws - 5 or m >= we: continue
                # fill check on the 1m bars of this 5m bar, against the pending reaction from earlier bars
                if pend and m >= max(600, ws):
                    dd, trig, stp, lv, rm = pend
                    for j, q in enumerate(b1):
                        if q[0] < m or q[0] >= m + 5: continue
                        if (dd > 0 and q[3] <= stp) or (dd < 0 and q[2] >= stp): pend = None; break
                        if (dd > 0 and q[2] >= trig) or (dd < 0 and q[3] <= trig):
                            px = trig if not ((dd > 0 and q[1] > trig) or (dd < 0 and q[1] < trig)) else q[1]
                            risk = abs(px - stp)
                            if risk < TICK: pend = None; break
                            g, xp, how = manage(b1, j + 1, dd, px, stp, risk, RR)
                            trade = dict(date=d, dir=dd, level=lv, react=hhmm(rm), fill=hhmm(q[0]), entry=px, stop=stp,
                                         risk=risk, exit=xp, how=how, grossR=g, netR=g - COST / risk, H=H, L=L, M=M,
                                         bias=bias, broke=broke, fill_i=j, **tags)
                            break
                    if trade: break
                # is this bar a reaction candle off a key level, in the bias direction?
                if m + 5 > we: continue
                for dd in ([bias] if bias else [1, -1]):
                    for nm, lv in (('high', H), ('50%', M), ('low', L)):
                        if dd > 0 and c > o and l <= lv + tol and c > lv:
                            pend = (1, h + TICK, l - TICK, nm, m); break
                        if dd < 0 and c < o and h >= lv - tol and c < lv:
                            pend = (-1, l - TICK, h + TICK, nm, m); break
                    else: continue
                    break
        if d in ('2026-11-20', '2026-11-23', '2026-11-24'):
            examples[d] = dict(H=H, L=L, M=M, bias=bias, trade=trade,
                               bars=[(hhmm(b[0]),) + b[1:] for b in b5 if 570 <= b[0] < 720])
        if trade: trades.append(trade)
    # random entries: same day, same side, same risk in points, same exits, random 1m open 10:00-10:29
    def rand_r(t, seed):
        b1 = days[t['date']]; rnd = random.Random(seed)
        idx = [j for j, q in enumerate(b1) if 600 <= q[0] < 630]
        j = rnd.choice(idx); px = b1[j][1]; d = t['dir']; risk = t['risk']
        g, _, _ = manage(b1, j, d, px, px - d * risk, risk, RR)
        return g - COST / risk
    for t in trades: t['randomR'] = statistics.mean(rand_r(t, s * 7919 + i) for i, s in enumerate(range(50)))

    def summ(name, ts):
        if not ts: return f'{name:34s} n=0'
        n = len(ts); w = sum(t['netR'] > 0 for t in ts)
        return (f'{name:34s} n={n:4d} win={100 * w / n:5.1f}% netR={statistics.mean(t["netR"] for t in ts):+.3f} '
                f'grossR={statistics.mean(t["grossR"] for t in ts):+.3f} randomR={statistics.mean(t["randomR"] for t in ts):+.3f} '
                f'avgRisk={statistics.mean(t["risk"] for t in ts):.2f}pt')
    lines = [f'ES 10 AM ORB  bias={BIAS} rr={RR} win={WIN} days={len(dates)} {dates[0]}..{dates[-1]} cost={COST:.2f}pt']
    clean = [t for t in trades if t['news'] == 'none']
    lines += [summ('ALL days', trades), summ('VIDEO RULE: skip high-impact/FOMC', clean),
              summ('high-impact days only', [t for t in trades if t['news'] == 'high']),
              summ('  10:00 release days', [t for t in trades if t['ten']]),
              summ('  pre-open (8:30) release days', [t for t in trades if t['pre'] and not t['ten']]),
              summ('  FOMC days', [t for t in trades if t['fomc']]),
              summ('clean + range broke by 10:30', [t for t in clean if t['broke']]),
              summ('clean + range day (no break)', [t for t in clean if not t['broke']])]
    for lv in ('high', '50%', 'low'):
        lines.append(summ(f'clean, level {lv}', [t for t in clean if t['level'] == lv]))
    for dd, nm in ((1, 'long'), (-1, 'short')):
        lines.append(summ(f'clean, {nm}', [t for t in clean if t['dir'] == dd]))
    for how in ('target', 'stop', 'be', 'time'):
        lines.append(f'  clean exits {how}: {sum(t["how"] == how for t in clean)}')
    lines.append('VIDEO DAYS:')
    for d, e in sorted(examples.items()):
        lines.append(f'  {d} ORB H={e["H"]} L={e["L"]} 50%={e["M"]} bias={e["bias"]} trade={e["trade"] and {k: e["trade"][k] for k in ("dir","level","react","fill","entry","stop","exit","how","grossR")}}')
    txt = '\n'.join(lines); print(txt)
    tag = f'{BIAS}_rr{RR:g}_{WIN}'
    open(os.path.join(OUT, f'summary_{tag}.txt'), 'w').write(txt + '\n')
    with open(os.path.join(OUT, f'trades_{tag}.csv'), 'w', newline='') as fh:
        cols = ['date', 'dir', 'bias', 'level', 'react', 'fill', 'entry', 'stop', 'risk', 'exit', 'how', 'grossR', 'netR', 'randomR', 'H', 'L', 'M', 'broke', 'news', 'ten', 'pre', 'fomc']
        w = csv.DictWriter(fh, cols, extrasaction='ignore'); w.writeheader(); [w.writerow(t) for t in trades]
    with open(os.path.join(OUT, 'video_days_5m.csv'), 'w', newline='') as fh:
        w = csv.writer(fh); w.writerow(['date', 'time', 'o', 'h', 'l', 'c'])
        for d, e in sorted(examples.items()):
            for b in e['bars']: w.writerow((d,) + b)

if __name__ == '__main__':
    main()
