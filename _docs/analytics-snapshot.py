#!/usr/bin/env python3
"""
Builds the data for the private analytics page (/analytics.html).

Reads the read-only Google service-account key from GOOGLE_SA_KEY (the whole
JSON key on one line), pulls Google Analytics 4 (property 557889964) and
Search Console numbers, and writes one JSON file. The key never leaves the
machine that runs this; only the numbers are uploaded.

    python3 _docs/analytics-snapshot.py out.json

Run by .github/workflows/analytics-refresh.yml every hour. The file is
uploaded to api/cache/analytics/data.json on the server (api/cache is closed
to the web) and served only to a browser that has the preview code, by
api/analytics.php.
"""
import base64, datetime as dt, json, os, sys, time, urllib.error, urllib.parse, urllib.request
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding

GA4_PROPERTY = "557889964"
GSC_SITES = ("sc-domain:thetrademethod.com", "https://thetrademethod.com/")
SCOPES = "https://www.googleapis.com/auth/analytics.readonly https://www.googleapis.com/auth/webmasters.readonly"
DAYS = 90


def token():
    raw = os.environ.get("GOOGLE_SA_KEY")
    if not raw:
        sys.exit("GOOGLE_SA_KEY is not set.")
    key = json.loads(raw)
    b64 = lambda b: base64.urlsafe_b64encode(b).rstrip(b"=")
    now = int(time.time())
    head = b64(json.dumps({"alg": "RS256", "typ": "JWT"}).encode())
    body = b64(json.dumps({"iss": key["client_email"], "scope": SCOPES,
                           "aud": "https://oauth2.googleapis.com/token", "iat": now, "exp": now + 3600}).encode())
    pk = serialization.load_pem_private_key(key["private_key"].encode(), password=None)
    sig = b64(pk.sign(head + b"." + body, padding.PKCS1v15(), hashes.SHA256()))
    data = urllib.parse.urlencode({"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
                                   "assertion": (head + b"." + body + b"." + sig).decode()}).encode()
    with urllib.request.urlopen("https://oauth2.googleapis.com/token", data, timeout=30) as r:
        return json.load(r)["access_token"]


def post(url, tok, payload):
    req = urllib.request.Request(url, json.dumps(payload).encode(),
                                 {"Authorization": "Bearer " + tok, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def ga(tok, start, end, dims, metrics, limit=50, order=None, filt=None, realtime=False):
    method = "runRealtimeReport" if realtime else "runReport"
    url = "https://analyticsdata.googleapis.com/v1beta/properties/%s:%s" % (GA4_PROPERTY, method)
    p = {"dimensions": [{"name": d} for d in dims], "metrics": [{"name": m} for m in metrics], "limit": limit}
    if not realtime:
        p["dateRanges"] = [{"startDate": start, "endDate": end}]
    if order == "dim":
        p["orderBys"] = [{"dimension": {"dimensionName": dims[0]}}]
    elif metrics:
        p["orderBys"] = [{"metric": {"metricName": metrics[0]}, "desc": True}]
    if filt:
        p["dimensionFilter"] = filt
    r = post(url, tok, p)
    return [[d["value"] for d in row.get("dimensionValues", [])] + [num(m["value"]) for m in row["metricValues"]]
            for row in r.get("rows", [])]


def num(v):
    f = float(v)
    return int(f) if f.is_integer() else round(f, 4)


def gsc(tok, start, end, dims, limit=25):
    for site in GSC_SITES:
        url = "https://www.googleapis.com/webmasters/v3/sites/%s/searchAnalytics/query" % urllib.parse.quote(site, safe="")
        try:
            rows = post(url, tok, {"startDate": start, "endDate": end, "dimensions": dims, "rowLimit": limit}).get("rows", [])
            return [r["keys"] + [r["clicks"], r["impressions"], round(r["ctr"], 4), round(r["position"], 1)] for r in rows]
        except urllib.error.HTTPError as e:
            if e.code != 403 or site == GSC_SITES[-1]:
                raise
    return []


def totals(tok, start, end):
    m = ["activeUsers", "sessions", "screenPageViews", "engagementRate", "averageSessionDuration", "newUsers"]
    rows = ga(tok, start, end, [], m, limit=1)
    vals = rows[0] if rows else [0] * len(m)
    return dict(zip(["users", "sessions", "views", "engagement", "avgSession", "newUsers"], vals))


def safe(fn, *a, **k):
    try:
        return fn(*a, **k)
    except Exception as e:  # keep the rest of the page working if one report fails
        print("warning:", fn.__name__, a[3:5] if len(a) > 4 else "", e, file=sys.stderr)
        return []


def main(out):
    tok = token()
    today = dt.date.today()
    end = today - dt.timedelta(days=1)                 # last full day
    d = lambda n: (end - dt.timedelta(days=n)).isoformat()
    E, S90, S28, P28e, P28s = end.isoformat(), d(DAYS - 1), d(27), d(28), d(55)

    daily = ga(tok, S90, E, ["date"], ["activeUsers", "sessions", "screenPageViews", "engagedSessions"], limit=200, order="dim")
    # Same filter as GA's "Pages and screens" report with Session default channel group = AI Assistant.
    ai_filter = {"filter": {"fieldName": "sessionDefaultChannelGroup", "stringFilter": {"matchType": "EXACT", "value": "AI Assistant"}}}

    data = {
        "generated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "range": {"start": S90, "end": E, "kpiStart": S28, "prevStart": P28s, "prevEnd": P28e},
        "kpi": totals(tok, S28, E),
        "kpiPrev": totals(tok, P28s, P28e),
        "daily": [[r[0][:4] + "-" + r[0][4:6] + "-" + r[0][6:]] + r[1:] for r in daily],
        "channels": safe(ga, tok, S28, E, ["sessionDefaultChannelGroup"], ["sessions", "engagedSessions"], 12),
        "sources": safe(ga, tok, S28, E, ["sessionSource"], ["sessions", "engagedSessions"], 12),
        "pages": safe(ga, tok, S28, E, ["hostName", "pagePath", "pageTitle"], ["screenPageViews", "activeUsers", "userEngagementDuration"], 15),
        "landing": safe(ga, tok, S28, E, ["landingPage"], ["sessions", "engagedSessions"], 12),
        "hosts": safe(ga, tok, S28, E, ["hostName"], ["sessions"], 6),
        "countries": safe(ga, tok, S28, E, ["country"], ["activeUsers"], 10),
        "devices": safe(ga, tok, S28, E, ["deviceCategory"], ["activeUsers"], 5),
        "weekHour": safe(ga, tok, S28, E, ["dayOfWeek", "hour"], ["sessions"], 200),
        "ai": safe(ga, tok, S28, E, ["sessionSource"], ["sessions"], 10, None, ai_filter),
        "aiLanding": safe(ga, tok, S28, E, ["landingPage"], ["sessions"], 10, None, ai_filter),
        "aiPages": safe(ga, tok, S28, E, ["pagePath", "pageTitle"], ["screenPageViews", "activeUsers", "userEngagementDuration"], 25, None, ai_filter),
        "aiPages90": safe(ga, tok, S90, E, ["pagePath", "pageTitle"], ["screenPageViews", "activeUsers", "userEngagementDuration"], 25, None, ai_filter),
        "aiDaily": safe(ga, tok, S90, E, ["date"], ["sessions"], 200, "dim", ai_filter),
        "realtime": safe(ga, tok, None, None, [], ["activeUsers"], 1, None, None, True),
        "realtimePages": safe(ga, tok, None, None, ["unifiedScreenName"], ["activeUsers"], 5, None, None, True),
    }
    data["aiDaily"] = [[r[0][:4] + "-" + r[0][4:6] + "-" + r[0][6:]] + r[1:] for r in data["aiDaily"]]
    data["realtime"] = data["realtime"][0][0] if data["realtime"] else 0

    # Search Console runs ~2-3 days behind.
    gend = (today - dt.timedelta(days=3)).isoformat()
    g = lambda n: (today - dt.timedelta(days=3 + n)).isoformat()
    data["search"] = {
        "end": gend,
        "daily": safe(gsc, tok, g(DAYS - 1), gend, ["date"], 200),
        "queries": safe(gsc, tok, g(27), gend, ["query"], 250),
        "queryPages": safe(gsc, tok, g(27), gend, ["query", "page"], 500),
        "pages": safe(gsc, tok, g(27), gend, ["page"], 10),
    }
    data["search"]["daily"].sort(key=lambda r: r[0])
    data["search"]["queries"].sort(key=lambda r: (-r[1], -r[2], r[3]))

    with open(out, "w") as f:
        json.dump(data, f, separators=(",", ":"))
    print("wrote", out, "-", len(data["daily"]), "days,", data["kpi"]["users"], "users in 28 days")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "analytics.json")
