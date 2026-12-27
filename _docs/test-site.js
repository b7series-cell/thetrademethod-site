/* Runs js/nav.js and js/site.js against a tiny fake page and checks that
   every live setup is on the /setups/ list exactly once.
   Run from the site root:   node _docs/test-site.js */
const assert = require("assert"), fs = require("fs"), path = require("path"), vm = require("vm");
const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");

const el = () => ({ parentNode: { addEventListener() {}, querySelector: () => null }, set innerHTML(v) { this.html = v; }, setAttribute() {} });
const mounts = { "setup-index": el(), "setup-filters": el() };
const ctx = {
  document: {
    readyState: "complete", title: "", documentElement: { classList: { add() {}, contains: () => false } }, body: { appendChild() {} },
    getElementById: id => mounts[id] || null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: el
  },
  location: { pathname: "/setups/", search: "", href: "https://thetrademethod.com/setups/", protocol: "https:", hostname: "thetrademethod.com" },
  localStorage: { getItem: () => "1", setItem() {} },
  history: { replaceState() {} }, navigator: {}, addEventListener() {}, setTimeout() {}, URL, URLSearchParams, Intl, console
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(read("js/nav.js") + "\nthis.LIVE = SETUPS.filter(s => s.status !== 'draft').map(s => s.href);", ctx);
vm.runInContext(read("js/site.js"), ctx);

const shown = [...mounts["setup-index"].html.matchAll(/<a class="gcard" href="([^"]+)"/g)].map(m => m[1]);
assert.ok(shown.length > 0, "no setup cards drawn");
assert.deepStrictEqual([...shown].sort(), [...ctx.LIVE].sort(), "the /setups/ list must show every live setup exactly once");
console.log(`ok: ${shown.length} setups, each listed once`);

/* the reading-progress list, the /basics/ page and each basics page must agree */
const progress = [...read("js/basics-progress.js").matchAll(/^    \["([^"]+)", "([^"]+)"\]/gm)].map(m => m[1]);
const listed = [...read("basics/index.html").matchAll(/<a class="bx-row" href="\/([^"]+)\.html"/g)].map(m => m[1]);
assert.ok(progress.length > 0, "no pages in js/basics-progress.js");
assert.deepStrictEqual(progress, listed, "PAGES in js/basics-progress.js must match the /basics/ list, in order");
progress.forEach(s => assert.ok(read(s + ".html").includes(`data-basics-end="${s}"`), s + ".html is missing its Mark as read section"));
console.log(`ok: ${progress.length} basics pages in the reading progress`);
