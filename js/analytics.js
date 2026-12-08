/* =====================================================================
   js/analytics.js — private analytics dashboard (/analytics.html).
   Loads api/analytics.php with the preview code (same code as the
   private notes and live charts: ?preview=… once, then remembered in
   this browser) and draws every chart as inline SVG/HTML. No library.
   ===================================================================== */
(function () {
  "use strict";
  var API = "/api/analytics.php";
  var $ = function (id) { return document.getElementById(id); };
  var REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";
  var D = null;                       // the data
  var trendMetric = 1, trendDays = 90, aiDays = 28;

  /* ---------------- helpers ---------------- */
  function token() {
    var t = new URLSearchParams(location.search).get("preview");
    try {
      if (t) {
        localStorage.setItem("vp_preview", t);
        history.replaceState(null, "", location.pathname + location.hash);   // keep the code out of the address bar
      } else t = localStorage.getItem("vp_preview");
    } catch (e) {}
    return t || "";
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function sv(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  var nf = new Intl.NumberFormat("en-US");
  function n(v) { return nf.format(Math.round(v)); }
  function compact(v) { return v >= 10000 ? (v / 1000).toFixed(v >= 100000 ? 0 : 1).replace(/\.0$/, "") + "K" : n(v); }
  function pct(v) { return (v * 100).toFixed(1).replace(/\.0$/, "") + "%"; }
  function dur(s) { s = Math.round(s); var m = Math.floor(s / 60); return m ? m + "m " + (s % 60) + "s" : s + "s"; }
  function pDate(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fDate(s, long) { return pDate(s).toLocaleDateString("en-US", long ? { weekday: "short", month: "short", day: "numeric", year: "numeric" } : { month: "short", day: "numeric" }); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function title(t) { return String(t || "").replace(/\s*[|—–-]\s*The Trade Method\s*$/i, "").replace(/^The Trade Method\s*[—–-]\s*/i, "") || "(no title)"; }
  function niceMax(v) {
    if (v <= 4) return 4;
    var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p;
    var s = m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 && p > 1 ? 2.5 : m <= 5 ? 5 : 10;
    return s * p;
  }
  /* fill in missing days with 0 so the x-axis is continuous */
  function series(rows, col, start, end) {
    var map = {}; rows.forEach(function (r) { map[r[0]] = r[col]; });
    var out = [], d = pDate(start), e = pDate(end);
    while (d <= e) { var k = iso(d); out.push([k, map[k] || 0]); d.setDate(d.getDate() + 1); }
    return out;
  }
  function onView(node, fn) {
    if (REDUCED || !("IntersectionObserver" in window)) { fn(false); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); fn(true); } });
    }, { threshold: 0.2 });
    io.observe(node);
  }

  /* ---------------- tooltip ---------------- */
  var tip = $("an-tip");
  function showTip(x, y, strong, rows) {
    tip.textContent = "";
    tip.appendChild(el("b", null, strong));
    rows.forEach(function (r) { tip.appendChild(el("span", null, r)); tip.appendChild(document.createElement("br")); });
    tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = Math.min(Math.max(8, x + 14), innerWidth - w - 8);
    var top = y - h - 14 < 8 ? y + 18 : y - h - 14;
    tip.style.left = left + "px"; tip.style.top = top + "px";
  }
  function hideTip() { tip.hidden = true; }

  /* ---------------- tables ---------------- */
  function table(host, head, rows, numCols) {
    host.textContent = "";
    host.tabIndex = 0;
    host.setAttribute("role", "region");
    host.setAttribute("aria-label", "Table: " + head.join(", "));
    var t = el("table"), tr = el("tr");
    head.forEach(function (h, i) { var th = el("th", numCols.indexOf(i) >= 0 ? "n" : null, h); th.scope = "col"; tr.appendChild(th); });
    var thead = el("thead"); thead.appendChild(tr); t.appendChild(thead);
    var tb = el("tbody");
    rows.forEach(function (r) {
      var row = el("tr");
      r.forEach(function (c, i) { var td = el("td", numCols.indexOf(i) >= 0 ? "n" : (i === 0 ? "p" : null), c); td.setAttribute("data-label", head[i]); row.appendChild(td); });
      tb.appendChild(row);
    });
    t.appendChild(tb); host.appendChild(t);
  }

  /* ---------------- line / column chart ---------------- */
  function timeChart(host, pts, opts) {
    host.textContent = "";
    var W = host.clientWidth || 600, H = host.clientHeight || 300;
    var narrow = W < 520;
    var pad = { l: 40, r: opts.cols ? 8 : 44, t: 12, b: 26 };
    var iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    var max = niceMax(Math.max.apply(null, pts.map(function (p) { return p[1]; })) || 1);
    var nPts = pts.length;
    var bw = iw / nPts;
    var X = opts.cols ? function (i) { return pad.l + bw * i + bw / 2; } : function (i) { return pad.l + (nPts < 2 ? iw / 2 : iw * i / (nPts - 1)); };
    var Y = function (v) { return pad.t + ih - ih * v / max; };
    var total = pts.reduce(function (s, p) { return s + p[1]; }, 0);
    var peak = pts.reduce(function (a, p) { return p[1] > a[1] ? p : a; }, pts[0]);
    var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, role: "img", tabindex: "0",
      "aria-label": opts.label + ", " + fDate(pts[0][0]) + " to " + fDate(pts[nPts - 1][0]) + ": total " + n(total) + ", peak " + n(peak[1]) + " on " + fDate(peak[0], true) + ". Use left and right arrow keys to read each day." }, host);
    var ticks = max % 4 === 0 ? 4 : max % 5 === 0 ? 5 : 2;
    for (var i = 0; i <= ticks; i++) {
      var v = max * i / ticks, y = Y(v);
      sv("line", { x1: pad.l, x2: W - pad.r, y1: y, y2: y, "class": "gl" }, svg);
      sv("text", { x: pad.l - 8, y: y + 4, "text-anchor": "end", "class": "tk" }, svg).textContent = compact(v);
    }
    var step = Math.max(1, Math.ceil(nPts / (narrow ? 4 : 7)));
    for (i = 0; i < nPts; i += step) {
      sv("text", { x: X(i), y: H - 6, "text-anchor": i === 0 && !opts.cols ? "start" : "middle", "class": "tk" }, svg).textContent = fDate(pts[i][0]);
    }
    var g = sv("g", {}, svg);
    var cols = [];
    if (opts.cols) {
      var cw = Math.max(1, Math.min(24, bw - 2));
      pts.forEach(function (p, i) {
        if (!p[1]) { cols.push(null); return; }
        var h = ih * p[1] / max, x = X(i) - cw / 2, y = Y(p[1]), r = Math.min(4, cw / 2, h);
        var d = "M" + x + "," + (y + h) + "V" + (y + r) + "Q" + x + "," + y + " " + (x + r) + "," + y + "H" + (x + cw - r) + "Q" + (x + cw) + "," + y + " " + (x + cw) + "," + (y + r) + "V" + (y + h) + "Z";
        var c = sv("path", { d: d, "class": "col" }, g);
        c.style.animationDelay = (i * 12) + "ms";
        cols.push(c);
      });
    } else {
      var line = pts.map(function (p, i) { return (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join("");
      sv("path", { d: line + "L" + X(nPts - 1) + "," + Y(0) + "L" + X(0) + "," + Y(0) + "Z", "class": "ar" }, g);
      var ln = sv("path", { d: line, "class": "ln" }, g);
      try { ln.style.setProperty("--len", Math.ceil(ln.getTotalLength())); } catch (e) {}
      var last = pts[nPts - 1];
      sv("circle", { cx: X(nPts - 1), cy: Y(last[1]), r: 4, "class": "mk" }, g);
      if (!narrow) sv("text", { x: X(nPts - 1) + 8, y: Y(last[1]) + 4, "class": "endl" }, g).textContent = n(last[1]);
    }
    var xh = sv("line", { y1: pad.t, y2: pad.t + ih, "class": "xh", visibility: "hidden" }, svg);
    var dot = opts.cols ? null : sv("circle", { r: 5, "class": "mk", visibility: "hidden" }, svg);
    var cur = -1;
    function show(i, cx, cy) {
      i = Math.max(0, Math.min(nPts - 1, i)); cur = i;
      var p = pts[i];
      if (opts.cols) {
        cols.forEach(function (c, j) { if (c) c.classList.toggle("on", j === i); });
      } else {
        xh.setAttribute("x1", X(i)); xh.setAttribute("x2", X(i)); xh.setAttribute("visibility", "visible");
        dot.setAttribute("cx", X(i)); dot.setAttribute("cy", Y(p[1])); dot.setAttribute("visibility", "visible");
      }
      if (cx == null) {
        var r = svg.getBoundingClientRect(), sc = r.width / W;
        cx = r.left + X(i) * sc; cy = r.top + Y(p[1]) * sc;
      }
      showTip(cx, cy, n(p[1]) + " " + opts.unit, [fDate(p[0], true)]);
    }
    function hide() {
      xh.setAttribute("visibility", "hidden"); if (dot) dot.setAttribute("visibility", "hidden");
      cols.forEach(function (c) { if (c) c.classList.remove("on"); });
      hideTip(); cur = -1;
    }
    svg.addEventListener("pointermove", function (e) {
      var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width;
      var i = opts.cols ? Math.floor((x - pad.l) / bw) : Math.round((x - pad.l) / iw * (nPts - 1));
      show(i, e.clientX, e.clientY);
    });
    svg.addEventListener("pointerleave", hide);
    svg.addEventListener("blur", hide);
    svg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        show(cur < 0 ? nPts - 1 : cur + (e.key === "ArrowRight" ? 1 : -1));
      } else if (e.key === "Home") { e.preventDefault(); show(0); }
      else if (e.key === "End") { e.preventDefault(); show(nPts - 1); }
      else if (e.key === "Escape") hide();
    });
    if (opts.animate) host.classList.add("an-anim"); else host.classList.remove("an-anim");
  }

  /* ---------------- bar list ---------------- */
  function bars(host, rows, opts) {
    host.textContent = "";
    if (!rows.length) { host.appendChild(el("p", "an-sub", "No data yet.")); return; }
    var max = Math.max.apply(null, rows.map(function (r) { return r.v; })) || 1;
    var ul = el("ul", "an-bars" + (opts && opts.cls ? " " + opts.cls : ""));
    rows.forEach(function (r, i) {
      var li = el("li"), nm = el("span", "nm");
      if (r.href) { var a = el("a", null, r.name); a.href = r.href; nm.appendChild(a); } else nm.textContent = r.name;
      if (r.small) nm.appendChild(el("small", null, r.small));
      nm.title = r.full || r.name;
      li.appendChild(nm);
      li.appendChild(el("span", "vl", n(r.v)));
      var tr = el("span", "tr"), br = el("span", "br");
      tr.setAttribute("aria-hidden", "true");
      br.style.setProperty("--w", (r.v / max * 100).toFixed(2) + "%");
      br.style.setProperty("--i", i);
      tr.appendChild(br); li.appendChild(tr); ul.appendChild(li);
    });
    host.appendChild(ul);
    onView(ul, function (anim) { if (anim) ul.classList.add("an-anim"); });
  }

  /* GA splits a page into two rows when its title changed; merge them by address */
  function merge(rows, keyCols, numFrom) {
    var out = [], idx = {};
    rows.forEach(function (r) {
      var k = keyCols.map(function (c) { return r[c]; }).join("|");
      if (idx[k] == null) { idx[k] = out.length; out.push(r.slice()); return; }
      var o = out[idx[k]];
      for (var c = numFrom; c < r.length; c++) o[c] += r[c];
    });
    return out.sort(function (a, b) { return b[numFrom] - a[numFrom]; });
  }
  function pageLink(host, path) {
    if (!path || path.charAt(0) !== "/") return null;
    return host && host !== "thetrademethod.com" && host !== "www.thetrademethod.com" ? "https://" + host + path : path;
  }

  /* ---------------- sections ---------------- */
  function kpis() {
    var k = D.kpi, p = D.kpiPrev, host = $("kpis");
    $("kpi-range").textContent = fDate(D.range.kpiStart) + " to " + fDate(D.range.end, true) + ", compared with the 28 days before";
    var last28 = series(D.daily, 1, D.range.kpiStart, D.range.end);
    var spark = { users: 1, sessions: 2, views: 3 };
    var items = [
      ["users", "Users", k.users, p.users, n, true],
      ["sessions", "Sessions", k.sessions, p.sessions, n],
      ["views", "Page views", k.views, p.views, n],
      ["engagement", "Engaged sessions", k.engagement, p.engagement, pct],
      ["avgSession", "Average session", k.avgSession, p.avgSession, dur]
    ];
    host.textContent = "";
    items.forEach(function (it) {
      var card = el("div", "an-kpi" + (it[5] ? " hero" : ""));
      card.appendChild(el("p", "k", it[1]));
      var v = el("p", "v", it[4](it[2]));
      card.appendChild(v);
      var d = el("p", "d");
      if (it[3]) {
        var ch = (it[2] - it[3]) / it[3], up = ch >= 0;
        var b = el("b", up ? "up" : "down", (up ? "▲ +" : "▼ ") + pct(ch));
        d.appendChild(b); d.appendChild(document.createTextNode(" vs prior 28 days (" + it[4](it[3]) + ")"));
      } else d.textContent = "No earlier data";
      card.appendChild(d);
      if (spark[it[0]]) {
        var s = series(D.daily, spark[it[0]], D.range.kpiStart, D.range.end).map(function (x) { return x[1]; });
        var mx = Math.max.apply(null, s) || 1, W = 200, H = 36;
        var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "none", "aria-hidden": "true" });
        sv("path", { d: s.map(function (y, i) { return (i ? "L" : "M") + (i * W / (s.length - 1)).toFixed(1) + "," + (H - 3 - (H - 6) * y / mx).toFixed(1); }).join(""),
          fill: "none", stroke: "#338ced", "stroke-width": 2, "vector-effect": "non-scaling-stroke", "stroke-linejoin": "round" }, svg);
        card.appendChild(svg);
      }
      host.appendChild(card);
      countUp(v, it[2], it[4]);
    });
    void last28;
  }
  function countUp(node, target, fmt) {
    if (REDUCED) return;
    onView(node, function (anim) {
      if (!anim) return;
      var t0 = performance.now(), T = 1100;
      node.setAttribute("aria-hidden", "true");
      var sr = el("span", "sr-only", fmt(target)); node.parentNode.insertBefore(sr, node);
      (function tick(t) {
        var f = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - f, 3);
        node.textContent = fmt(target * e);
        if (f < 1) requestAnimationFrame(tick); else { node.textContent = fmt(target); node.removeAttribute("aria-hidden"); sr.remove(); }
      })(t0);
    });
  }

  var METRIC = { 1: ["Users", "users"], 2: ["Sessions", "sessions"], 3: ["Page views", "page views"] };
  function trend(animate) {
    var end = D.range.end, s = pDate(end); s.setDate(s.getDate() - trendDays + 1);
    var start = iso(s) < D.daily[0][0] ? D.daily[0][0] : iso(s);
    var pts = series(D.daily, trendMetric, start, end);
    var tot = pts.reduce(function (a, p) { return a + p[1]; }, 0);
    $("trend-sub").textContent = METRIC[trendMetric][0] + " per day, " + fDate(start) + " to " + fDate(end, true) + (trendMetric === 1 ? "" : " (total " + n(tot) + ")");
    timeChart($("trend"), pts, { label: METRIC[trendMetric][0] + " per day", unit: METRIC[trendMetric][1], animate: animate });
    var rows = series(D.daily, 1, start, end).map(function (p, i) {
      var r = D.daily.filter(function (x) { return x[0] === p[0]; })[0] || [p[0], 0, 0, 0, 0];
      return [fDate(p[0], true), n(r[1]), n(r[2]), n(r[3])];
    }).reverse();
    table($("trend-table"), ["Day", "Users", "Sessions", "Page views"], rows, [1, 2, 3]);
  }

  function ai() {
    var list = merge(aiDays === 90 ? D.aiPages90 : D.aiPages, [0], 2);
    bars($("aipages"), list.slice(0, 12).map(function (r) {
      return { name: title(r[1]), full: r[0], small: r[0], href: pageLink(null, r[0]), v: r[2] };
    }), { cls: "ai" });
    table($("aipages-table"), ["Page", "Path", "Views", "Users", "Avg time"], list.map(function (r) {
      return [title(r[1]), r[0], n(r[2]), n(r[3]), dur(r[3] ? r[4] / r[3] : 0)];
    }), [2, 3, 4]);
  }
  function aiRest() {
    var pts = series(D.aiDaily, 1, D.range.start, D.range.end);
    var tot = pts.reduce(function (a, p) { return a + p[1]; }, 0);
    $("aidaily-sub").textContent = n(tot) + " sessions in 90 days";
    var host = $("aidaily");
    onView(host, function (anim) { timeChart(host, pts, { label: "AI assistant sessions per day", unit: "AI sessions", cols: true, animate: anim }); });
    table($("aidaily-table"), ["Day", "AI sessions"], pts.filter(function (p) { return p[1]; }).reverse().map(function (p) { return [fDate(p[0], true), n(p[1])]; }), [1]);
    bars($("aisources"), D.ai.map(function (r) { return { name: r[0], v: r[1] }; }), { cls: "ai" });
  }

  function sources() {
    bars($("channels"), D.channels.map(function (r) { return { name: r[0], v: r[1] }; }));
    bars($("sources"), D.sources.slice(0, 8).map(function (r) { return { name: r[0], v: r[1] }; }));
    bars($("countries"), D.countries.slice(0, 8).map(function (r) { return { name: r[0], v: r[1] }; }));
    var host = $("devices"), tot = D.devices.reduce(function (a, r) { return a + r[1]; }, 0) || 1;
    host.textContent = "";
    var COL = { mobile: ["#338ced", "Phone"], desktop: ["#e76624", "Computer"], tablet: ["#00a888", "Tablet"] };
    var bar = el("div", "an-segbar"), leg = el("ul", "an-legend");
    bar.setAttribute("role", "img");
    bar.setAttribute("aria-label", D.devices.map(function (r) { return (COL[r[0]] || [0, r[0]])[1] + " " + pct(r[1] / tot) + " (" + n(r[1]) + " users)"; }).join(", "));
    D.devices.forEach(function (r) {
      var c = COL[r[0]] || ["#d28e05", r[0]], share = r[1] / tot;
      var s = el("span", null, share > 0.12 ? Math.round(share * 100) + "%" : "");
      s.style.flex = share + " 1 0"; s.style.background = c[0];
      bar.appendChild(s);
      var li = el("li"), sw = el("i"); sw.style.background = c[0];
      li.appendChild(sw); li.appendChild(document.createTextNode(c[1] + " · " + n(r[1]) + " users")); leg.appendChild(li);
    });
    host.appendChild(bar); host.appendChild(leg);
  }

  function pages() {
    var P = merge(D.pages, [0, 1], 3);
    bars($("pages"), P.slice(0, 12).map(function (r) {
      var h = r[0] !== "thetrademethod.com" && r[0] !== "www.thetrademethod.com" ? r[0].split(".")[0] + " · " : "";
      return { name: title(r[2]), small: h + r[1], full: r[0] + r[1], href: pageLink(r[0], r[1]), v: r[3] };
    }));
    table($("pages-table"), ["Page", "Address", "Views", "Users", "Avg time"], P.map(function (r) {
      return [title(r[2]), r[0] + r[1], n(r[3]), n(r[4]), dur(r[4] ? r[5] / r[4] : 0)];
    }), [2, 3, 4]);
  }

  var RAMP = ["#0e3d7e", "#1757ac", "#2370cd", "#338ced", "#6aabf1", "#9dc8f7", "#cce3fd"];
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function hourLabel(h) { return h === 0 ? "12a" : h < 12 ? h + "a" : h === 12 ? "12p" : (h - 12) + "p"; }
  function heat() {
    var host = $("heat"), grid = {}, max = 0, total = 0;
    D.weekHour.forEach(function (r) { var k = r[0] + "-" + (+r[1]); grid[k] = r[2]; max = Math.max(max, r[2]); total += r[2]; });
    host.textContent = "";
    var g = el("div", "an-heat");
    var best = D.weekHour[0];
    g.setAttribute("role", "img");
    g.setAttribute("aria-label", "Heat map of " + n(total) + " sessions by weekday and hour." + (best ? " Busiest: " + DAYS[+best[0]] + " " + hourLabel(+best[1]) + " with " + n(best[2]) + " sessions." : "") + " Full numbers in the table below.");
    g.appendChild(el("span"));
    var narrow = host.clientWidth < 600;
    for (var h = 0; h < 24; h++) g.appendChild(el("span", "hl", h % (narrow ? 6 : 3) === 0 ? hourLabel(h) : ""));
    var order = [1, 2, 3, 4, 5, 6, 0], idx = 0;
    order.forEach(function (d) {
      g.appendChild(el("span", "rl", DAYS[d]));
      for (var h = 0; h < 24; h++) {
        var v = grid[d + "-" + h] || 0, c = el("span", "c");
        if (v) c.style.background = RAMP[Math.min(RAMP.length - 1, Math.floor(v / max * (RAMP.length - 0.001)))];
        c.style.setProperty("--i", idx++);
        (function (d, h, v) {
          c.addEventListener("pointerenter", function (e) { showTip(e.clientX, e.clientY, n(v) + " sessions", [DAYS[d] + ", " + hourLabel(h) + " to " + hourLabel((h + 1) % 24)]); });
          c.addEventListener("pointerleave", hideTip);
        })(d, h, v);
        g.appendChild(c);
      }
    });
    host.appendChild(g);
    var sc = el("div", "an-scale"); sc.setAttribute("aria-hidden", "true");
    sc.appendChild(el("span", null, "Fewer")); sc.appendChild(el("span", "g")); sc.appendChild(el("span", null, "More (" + n(max) + ")"));
    host.appendChild(sc);
    onView(g, function (anim) { if (anim) g.classList.add("an-anim"); });
    var rows = order.map(function (d) {
      var r = [DAYS[d]], s = 0;
      for (var h = 0; h < 24; h += 1) s += grid[d + "-" + h] || 0;
      var hs = [];
      for (h = 0; h < 24; h++) if (grid[d + "-" + h]) hs.push([h, grid[d + "-" + h]]);
      hs.sort(function (a, b) { return b[1] - a[1]; });
      r.push(n(s), hs.slice(0, 3).map(function (x) { return hourLabel(x[0]) + " (" + x[1] + ")"; }).join(", ") || "none");
      return r;
    });
    table($("heat-table"), ["Day", "Sessions", "Busiest hours"], rows, [1]);
  }

  function search() {
    var s = D.search || {}, daily = s.daily || [];
    if (!daily.length) { $("search-sub").textContent = "No Search Console data yet."; return; }
    var start = daily[0][0], end = daily[daily.length - 1][0];
    var cl = daily.reduce(function (a, r) { return a + r[1]; }, 0), im = daily.reduce(function (a, r) { return a + r[2]; }, 0);
    $("search-sub").textContent = n(cl) + " clicks from " + n(im) + " impressions, " + fDate(start) + " to " + fDate(end, true) + " (Search Console runs about 3 days behind)";
    var ih = $("impr"), ch = $("clicks");
    onView(ih, function (anim) {
      timeChart(ih, series(daily, 2, start, end), { label: "Google search impressions per day", unit: "impressions", animate: anim });
      timeChart(ch, series(daily, 1, start, end), { label: "Google search clicks per day", unit: "clicks", cols: true, animate: anim });
    });
    var land = {};
    (s.queryPages || []).forEach(function (r) {
      var b = land[r[0]];
      if (!b || r[2] > b[2] || (r[2] === b[2] && r[3] > b[3])) land[r[0]] = r;
    });
    var Q = s.queries || [];
    $("queries-sub").textContent = n(Q.length) + " different searches showed the site in the last 28 days of Search Console data. Most clicks first, then most impressions.";
    var more = $("queries-more");
    more.hidden = Q.length <= 25;
    more.onclick = function () { var all = more.getAttribute("aria-expanded") !== "true"; more.setAttribute("aria-expanded", String(all)); more.textContent = all ? "Show top 25" : "Show all " + n(Q.length); draw(all); };
    more.textContent = "Show all " + n(Q.length); more.setAttribute("aria-expanded", "false");
    draw(false);
    function draw(all) {
    table($("queries"), ["Search", "Lands on", "Clicks", "Impressions", "Click rate", "Avg position"], (all ? Q : Q.slice(0, 25)).map(function (r) {
      var lp = land[r[0]] ? land[r[0]][1].replace(/^https?:\/\/(www\.)?thetrademethod\.com/, "") || "/" : "";
      return [r[0], lp, n(r[1]), n(r[2]), pct(r[3]), r[4].toFixed(1)];
    }), [2, 3, 4, 5]);
    }
  }

  function status() {
    var st = $("an-status"); st.textContent = "";
    var g = new Date(D.generated), mins = Math.round((Date.now() - g) / 60000);
    var live = el("span", "an-live"); live.appendChild(el("span", "an-dot"));
    live.appendChild(document.createTextNode(n(D.realtime) + (D.realtime === 1 ? " person" : " people") + " on the site at the last refresh"));
    live.querySelector(".an-dot").setAttribute("aria-hidden", "true");
    st.appendChild(live);
    st.appendChild(el("span", null, "· Updated " + (mins < 2 ? "just now" : mins < 120 ? mins + " minutes ago" : g.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))));
  }

  /* ---------------- controls ---------------- */
  function seg(attr, set) {
    document.querySelectorAll("[data-" + attr + "]").forEach(function (b) {
      b.addEventListener("click", function () {
        b.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        set(+b.getAttribute("data-" + attr));
      });
    });
  }
  seg("metric", function (v) { trendMetric = v; trend(!REDUCED); });
  seg("days", function (v) { trendDays = v; trend(!REDUCED); });
  seg("aidays", function (v) { aiDays = v; ai(); });

  var rt;
  addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (!D) return;
      trend(false);
      var s = D.search && D.search.daily;
      if (s && s.length) {
        var a = s[0][0], b = s[s.length - 1][0];
        timeChart($("impr"), series(s, 2, a, b), { label: "Google search impressions per day", unit: "impressions" });
        timeChart($("clicks"), series(s, 1, a, b), { label: "Google search clicks per day", unit: "clicks", cols: true });
      }
      timeChart($("aidaily"), series(D.aiDaily, 1, D.range.start, D.range.end), { label: "AI assistant sessions per day", unit: "AI sessions", cols: true });
    }, 200);
  });

  /* ---------------- load ---------------- */
  function render() {
    $("an-lock").hidden = true;
    $("an-body").hidden = false;
    status();
    kpis();
    onView($("trend"), function (anim) { trend(anim); });
    ai(); aiRest(); sources(); pages(); heat(); search();
  }
  function locked(msg) {
    $("an-status").textContent = "Locked";
    $("an-lock").hidden = false;
    $("an-body").hidden = true;
    if (msg) $("an-lock-msg").textContent = msg;
  }
  function load() {
    var tok = token();
    if (!tok) { locked(); return; }
    $("an-status").textContent = "Loading…";
    fetch(API, { cache: "no-store", headers: { "X-Preview-Token": tok } })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, body: j }; }); })
      .then(function (res) {
        if (res.ok && res.body && res.body.daily) { D = res.body; render(); return; }
        var e = res.body && res.body.error;
        if (e === "private") locked("That preview code didn't match. Enter the current one.");
        else if (e === "no_data_yet") $("an-status").textContent = "No data yet. The first hourly refresh hasn't reached the server.";
        else $("an-status").textContent = "Couldn't load the numbers (HTTP " + res.status + (e ? ", " + e : "") + ").";
      })
      .catch(function () { $("an-status").textContent = "Couldn't reach the server. Try again."; });
  }
  $("an-lock-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = $("an-code").value.trim(); if (!v) return;
    try { localStorage.setItem("vp_preview", v); } catch (x) {}
    $("an-code").value = "";
    load();
  });
  load();
})();
