/* =====================================================================
   basics-progress.js: reading progress for the Trading basics section.

   /basics/            <div data-basics-progress hidden>   "3 of 15 read" card
   each basics page    <section data-basics-end="slug" hidden>   "Mark as read"

   A page counts only when the reader taps the button. Progress is a list of
   page slugs in this browser's localStorage; nothing is sent anywhere. If the
   browser blocks storage, the cards stay hidden.

   New basics page: add it to PAGES in the order of the /basics/ list, and
   give the page the <section>, css/basics-progress.css and this script.
   ===================================================================== */
(function () {
  "use strict";
  var KEY = "basics_read";
  var PAGES = [
    ["futures-basics", "How Futures Work"],
    ["options-basics", "How Options Work"],
    ["investment-funds", "Investment Funds Explained"],
    ["eps-pe-ratio", "EPS and the P/E Ratio"],
    ["24-hour-stock-trading", "24-Hour Stock Trading"],
    ["covered-calls", "Covered Calls"],
    ["order-flow", "Order Flow for Beginners"],
    ["arbitrage", "What Arbitrage Is"],
    ["analysis-types", "Fundamental vs Technical vs Macro"],
    ["relative-volume", "Relative Volume"],
    ["six-momentum-trades", "Six Momentum Trades"],
    ["stop-placement", "Where Your Stop Belongs"],
    ["dynamic-risk-sizing", "Dynamic Risk Sizing"],
    ["recession-investing", "Investing Through a Recession"],
    ["portfolio-hedging", "Portfolio Hedging"]
  ];
  var TOTAL = PAGES.length;
  var CHECK = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l6 6L20 6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function known(slug) { return PAGES.some(function (p) { return p[0] === slug; }); }
  function load() {
    var v = [];
    try { v = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}
    if (!Array.isArray(v)) v = [];
    return v.filter(function (s, i) { return known(s) && v.indexOf(s) === i; });
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
  }
  function canStore() {
    try { localStorage.setItem(KEY + "_test", "1"); localStorage.removeItem(KEY + "_test"); return true; } catch (e) { return false; }
  }
  /* first unread page after `slug`, wrapping round to the start; null when all are read */
  function nextAfter(slug, read) {
    var at = -1;
    PAGES.forEach(function (p, i) { if (p[0] === slug) at = i; });
    for (var i = 1; i <= TOTAL; i++) {
      var p = PAGES[(at + i + TOTAL) % TOTAL];
      if (p[0] !== slug && read.indexOf(p[0]) === -1) return p;
    }
    return null;
  }
  function bar(el, n) { el.querySelector(".bp-bar i").style.width = (n / TOTAL * 100) + "%"; }
  function link(a, page, label) {
    a.href = page ? "/" + page[0] + ".html" : "/fundamentals/";
    a.innerHTML = (page ? label : "Go to the fundamentals") + " &rsaquo;";
  }

  function drawHub(box) {
    var read = load(), n = read.length, next = nextAfter(null, read);
    if (!box.firstChild) {
      box.className = "bp bp-hub";
      box.innerHTML = '<div class="bp-top"><div><h2></h2><p class="bp-next"></p></div><a class="pill pill-buy"></a></div>' +
        '<div class="bp-bar" aria-hidden="true"><i></i></div><p class="bp-note">Saved in this browser only. No account needed.</p>';
    }
    box.querySelector("h2").textContent = n + " of " + TOTAL + " read";
    box.querySelector(".bp-next").textContent = !next ? "That\u2019s every basics page." : (n ? "Next up: " : "Start with: ") + next[1];
    link(box.querySelector("a"), next, n ? "Keep going" : "Start reading");
    bar(box, n);
    box.hidden = false;

    Array.prototype.forEach.call(document.querySelectorAll(".bx-grp"), function (grp) {
      var rows = grp.querySelectorAll(".bx-row"), done = 0;
      Array.prototype.forEach.call(rows, function (row) {
        var slug = row.getAttribute("href").replace(/^\/|\.html$/g, ""), on = read.indexOf(slug) !== -1;
        var mark = row.querySelector(".bp-check"), word = row.querySelector(".bp-word");
        if (!mark) {
          mark = document.createElement("span");
          mark.innerHTML = CHECK;
          mark.setAttribute("aria-hidden", "true");
          row.insertBefore(mark, row.firstChild);
          word = document.createElement("span");
          word.className = "bp-word sr-only";
          row.querySelector("b").appendChild(word);
        }
        mark.className = "bp-check" + (on ? " is-read" : "");
        word.textContent = on ? " (read)" : "";
        if (on) done++;
      });
      var count = grp.querySelector(".bp-count");
      if (!count) {
        count = document.createElement("p");
        count.className = "bp-count";
        grp.insertBefore(count, grp.firstChild);
      }
      count.textContent = done + " of " + rows.length + " read";
    });
  }

  function drawEnd(box) {
    var slug = box.getAttribute("data-basics-end");
    if (!known(slug)) return;
    var read = load(), n = read.length, on = read.indexOf(slug) !== -1, next = nextAfter(slug, read);
    if (!box.firstChild) {
      box.className = "bp bp-end";
      box.setAttribute("aria-labelledby", "bp-end-h");
      box.innerHTML = '<div role="status"><h2 id="bp-end-h"></h2><p class="bp-next"></p></div>' +
        '<div class="bp-bar" aria-hidden="true"><i></i></div>' +
        '<div class="bp-acts"><a class="pill pill-buy" hidden></a><button type="button" class="pill bp-toggle"></button></div>';
      box.querySelector("button").addEventListener("click", function () {
        var s = box.getAttribute("data-basics-end"), list = load(), i = list.indexOf(s);
        if (i === -1) list.push(s); else list.splice(i, 1);
        if (save(list)) draw();
      });
    }
    box.querySelector("h2").textContent = on ? n + " of " + TOTAL + " basics read" : "Finished this page?";
    box.querySelector(".bp-next").textContent = !on ? "Mark it as read to keep your place in the basics."
      : next ? "Next up: " + next[1] : "That\u2019s every basics page.";
    var a = box.querySelector("a"), b = box.querySelector("button");
    link(a, next, "Next page");
    a.hidden = !on;
    b.classList.toggle("is-read", on);
    b.innerHTML = on ? '<span aria-hidden="true">&#10003;&nbsp;</span>Read &middot; Undo' : "Mark as read";
    bar(box, n);
    box.hidden = false;
  }

  function draw() {
    var hub = document.querySelector("[data-basics-progress]"), end = document.querySelector("[data-basics-end]");
    if (hub) drawHub(hub);
    if (end) drawEnd(end);
  }

  if (!canStore()) return;
  draw();
  window.addEventListener("pageshow", draw);                                             // back button: page restored from memory
  window.addEventListener("storage", function (e) { if (!e.key || e.key === KEY) draw(); });   // marked in another tab
})();
