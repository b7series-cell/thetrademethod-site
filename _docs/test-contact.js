/* Runs api/contact.php on PHP's own web server with a fake mailbox and checks
   what gets emailed, dropped and limited. Needs php on the PATH (or in PHP=).
   Run from the site root:   node _docs/test-contact.js */
const assert = require("assert"), fs = require("fs"), os = require("os"), path = require("path");
const { spawn } = require("child_process");

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "contact-")).replace(/\\/g, "/");
const mbox = dir + "/mbox.txt", port = 20000 + process.pid % 20000;
fs.mkdirSync(dir + "/api");
fs.copyFileSync(path.join(__dirname, "../api/contact.php"), dir + "/api/contact.php");
const config = v => fs.writeFileSync(dir + "/api/config.php", `<?php return [${v}];`);
config("'contact_to' => 'owner@example.com'");
fs.writeFileSync(dir + "/ip.php", "<?php if (isset($_SERVER['HTTP_X_TEST_IP'])) $_SERVER['REMOTE_ADDR'] = $_SERVER['HTTP_X_TEST_IP'];");
fs.writeFileSync(dir + "/mail.js", `require("fs").appendFileSync(${JSON.stringify(mbox)}, require("fs").readFileSync(0, "utf8") + "\\n=====\\n")`);
fs.writeFileSync(mbox, "");

const php = spawn(process.env.PHP || "php", [
  "-d", `sendmail_path=node ${dir}/mail.js`, "-d", `auto_prepend_file=${dir}/ip.php`, "-d", "opcache.enable=0",
  ...(process.env.PHP_ARGS || "").split(" ").filter(Boolean), "-S", `127.0.0.1:${port}`, "-t", dir], { stdio: "ignore" });
php.on("error", e => { console.error("can't start php: " + e.message); process.exit(1); });

let next = 1;
const newIp = () => `203.0.113.${next++}`;
async function send(fields, ip = newIp()) {
  const r = await fetch(`http://127.0.0.1:${port}/api/contact.php`, {
    method: "POST", headers: { Accept: "application/json", "X-Test-IP": ip },
    body: new URLSearchParams({ name: "Ann", email: "ann@example.com", topic: "question", message: "Hello there", website: "", t: "90000", page: "", ...fields })
  });
  return (await r.json()).error || "sent";
}
const mails = () => fs.readFileSync(mbox, "utf8").split("\n=====\n").slice(0, -1);

(async () => {
  for (let i = 0; ; i++) {
    try { await fetch(`http://127.0.0.1:${port}/`); break; } catch (e) { if (i > 50) throw e; await new Promise(r => setTimeout(r, 100)); }
  }
  /* a normal message, and a name with a comma */
  assert.equal(await send({ name: "Smith, John" }), "sent");
  assert.equal(mails().length, 1);
  assert.match(mails()[0], /^To: owner@example\.com\r?$/m);
  assert.match(mails()[0], /^Reply-To: ann@example\.com\r?$/m);
  assert.match(mails()[0], /Name:   Smith, John/);
  /* the clock value older saved copies of the page still send */
  assert.equal(await send({ t: String(Date.now() + 120000) }), "sent");
  assert.equal(mails().length, 2);
  /* spam: says sent, emails nothing */
  for (const f of [{ t: "1200" }, { website: "x" }, { message: "http://a http://b http://c http://d" }]) assert.equal(await send(f), "sent");
  assert.equal(mails().length, 2);
  /* bad input */
  assert.equal(await send({ email: "nope" }), "email");
  assert.equal(await send({ message: "" }), "missing");
  assert.equal(await send({ message: "x".repeat(5001) }), "too_long");
  /* 3 per 10 minutes: one IPv6 home counts as one visitor, another home and each IPv4 on their own */
  for (let i = 1; i <= 3; i++) assert.equal(await send({}, `2001:db8:1:1::${i}`), "sent");
  assert.equal(await send({}, "2001:db8:1:1:aaaa::9"), "rate");
  assert.equal(await send({}, "2001:db8:1:2::1"), "sent");
  /* no address set: the visitor is told, and the message is kept */
  config("");
  assert.equal(await send({ message: "keep me" }), "not_configured");
  assert.match(fs.readFileSync(dir + "/api/cache/contact/messages.jsonl", "utf8"), /keep me/);
  config("'contact_to' => 'owner@example.com'");
  /* the whole site's daily total; spam doesn't use it up */
  const rate = dir + "/api/cache/contact/rate.json", now = Math.floor(Date.now() / 1000);
  fs.writeFileSync(rate, JSON.stringify({ all: Array(99).fill(now) }));
  assert.equal(await send({ website: "x" }), "sent");
  assert.equal(await send({}), "sent");
  assert.equal(await send({}), "rate");
  console.log(`ok: contact form, ${mails().length} test emails`);
})().then(() => 0, e => { console.error(e); return 1; }).then(code => {
  php.on("exit", () => { fs.rmSync(dir, { recursive: true, force: true }); process.exit(code); });
  php.kill();
});
