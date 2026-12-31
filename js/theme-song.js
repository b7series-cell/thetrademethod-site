/* theme-song.js — the "Play theme song" button in the homepage hero.
   The song never starts on its own, and the file is only fetched on the first press. */
(function () {
  var box = document.querySelector(".song"), dlg = document.getElementById("song-lyrics");
  if (!box) return;
  var play = box.querySelector(".song-play"), label = box.querySelector(".song-label"), time = box.querySelector(".song-time");
  var bar = box.querySelector(".song-bar i"), msg = box.querySelector(".song-msg"), words = box.querySelector(".song-words");
  var audio = null;

  function clock(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function show() {
    var on = !audio.paused && !audio.ended;
    box.classList.toggle("playing", on);
    label.textContent = on ? "Pause theme song" : "Play theme song";
  }
  function tick() {
    if (!audio.duration || !isFinite(audio.duration)) return;
    time.textContent = clock(audio.duration - audio.currentTime);
    bar.style.transform = "scaleX(" + audio.currentTime / audio.duration + ")";
  }
  function failed() {
    audio = null;                       // next press starts fresh
    box.classList.remove("playing", "started");
    label.textContent = "Play theme song";
    msg.textContent = "The song didn't load. Please try again.";
  }
  function make() {
    var a = audio = new Audio(box.getAttribute("data-src"));
    ["play", "pause"].forEach(function (e) { a.addEventListener(e, function () { if (a === audio) show(); }); });
    a.addEventListener("timeupdate", function () { if (a === audio) tick(); });
    a.addEventListener("ended", function () { a.currentTime = 0; show(); tick(); });
    a.addEventListener("error", function () { if (a === audio) failed(); });
  }

  play.addEventListener("click", function () {
    msg.textContent = "";
    if (!audio) make();
    if (!audio.paused) { audio.pause(); return; }
    box.classList.add("started");
    var a = audio, p = a.play();
    // pausing before it has loaded also rejects (AbortError); that one isn't a failure
    if (p) p.catch(function (e) { if (a === audio && e.name !== "AbortError") failed(); });
  });

  words.addEventListener("click", function () { dlg.showModal(); });
  dlg.querySelector(".song-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
})();
