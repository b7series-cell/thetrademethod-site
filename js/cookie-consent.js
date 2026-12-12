/*!
 * Compact cookie banner: one click, remembered for 12 months.
 *
 * Add one line before </body> on any site:
 *   <script src="/cookie-consent.js" defer
 *           data-accent="#07407b"          (button color, optional)
 *           data-theme="light"              (light | dark, optional)
 *           data-privacy="/privacy-policy/" (link shown in the banner, optional)
 *           data-position="left"></script>  (left | right | center, optional)
 *
 * Either button closes it for good on that browser. Visitors whose browser
 * sends Global Privacy Control are treated as "declined" and never see it.
 *
 * Other scripts can check the choice:
 *   window.cookieConsent.get()  -> "accepted" | "declined" | null
 *   window.addEventListener("cookieconsent", e => e.detail.choice)
 *   window.cookieConsent.reset()  (shows the banner again, e.g. from a footer link)
 */
(function () {
  "use strict";
  var KEY = "cookie-consent";
  var DAYS = 365;
  var me = document.currentScript || {};
  var opt = function (name, fallback) {
    return (me.getAttribute && me.getAttribute("data-" + name)) || fallback;
  };

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "null");
      if (v && v.t && Date.now() - v.t < DAYS * 864e5) return v.c;
    } catch (e) {}
    var m = document.cookie.match(new RegExp("(?:^|; )" + KEY + "=(accepted|declined)"));
    return m ? m[1] : null;
  }

  function save(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: choice, t: Date.now() })); } catch (e) {}
    document.cookie = KEY + "=" + choice + "; max-age=" + DAYS * 86400 + "; path=/; SameSite=Lax" +
      (location.protocol === "https:" ? "; Secure" : "");
    window.dispatchEvent(new CustomEvent("cookieconsent", { detail: { choice: choice } }));
  }

  window.cookieConsent = {
    get: read,
    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      document.cookie = KEY + "=; max-age=0; path=/";
      show();
    }
  };

  if (read()) return;
  if (navigator.globalPrivacyControl === true) { save("declined"); return; }

  function show() {
    if (document.getElementById("cc-bar")) return;
    var dark = opt("theme", "light") === "dark";
    var accent = opt("accent", "#1f4fd1");
    var pos = opt("position", "left");
    var privacy = opt("privacy", "");

    var css =
      "#cc-bar{position:fixed;z-index:2147483000;bottom:16px;" +
      (pos === "right" ? "right:16px;" : pos === "center" ? "left:50%;transform:translateX(-50%);" : "left:16px;") +
      "max-width:min(440px,calc(100vw - 32px));display:flex;align-items:center;gap:12px;flex-wrap:wrap;" +
      "padding:10px 12px 10px 16px;border-radius:12px;font:14px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;" +
      "background:" + (dark ? "#15181d" : "#fff") + ";color:" + (dark ? "#e8eaed" : "#1d2430") + ";" +
      "border:1px solid " + (dark ? "#2c313a" : "#e3e6ea") + ";box-shadow:0 6px 24px rgba(0,0,0," + (dark ? ".45" : ".14") + ");" +
      "animation:cc-in .25s ease-out}" +
      "#cc-bar p{margin:0;flex:1 1 180px}" +
      "#cc-bar a{color:inherit;text-decoration:underline;text-underline-offset:2px;opacity:.8}" +
      "#cc-bar .cc-b{display:flex;gap:6px;margin-left:auto}" +
      "#cc-bar button{font-family:inherit;font-weight:600;font-size:13px;line-height:1;min-height:36px;padding:0 14px;border-radius:8px;cursor:pointer;border:1px solid transparent}" +
      "#cc-bar .cc-no{background:transparent;color:inherit;border-color:" + (dark ? "#3a404a" : "#d5d9de") + "}" +
      "#cc-bar .cc-ok{background:" + accent + ";color:#fff}" +
      "#cc-bar button:focus-visible{outline:2px solid " + accent + ";outline-offset:2px}" +
      "#cc-bar.cc-out{opacity:0;transition:opacity .2s}" +
      "@keyframes cc-in{from{opacity:0;translate:0 8px}to{opacity:1;translate:0 0}}" +
      "@media (prefers-reduced-motion:reduce){#cc-bar{animation:none}#cc-bar.cc-out{transition:none}}" +
      "@media (max-width:480px){#cc-bar{left:8px;right:8px;bottom:8px;transform:none;max-width:none}}";

    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var bar = document.createElement("div");
    bar.id = "cc-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie notice");
    bar.innerHTML =
      "<p>We use cookies to improve your visit." +
      (privacy ? ' <a href="' + privacy.replace(/"/g, "&quot;") + '">Privacy</a>' : "") +
      "</p><div class=\"cc-b\"><button type=\"button\" class=\"cc-no\">Decline</button>" +
      "<button type=\"button\" class=\"cc-ok\">Accept</button></div>";

    function close(choice) {
      save(choice);
      bar.classList.add("cc-out");
      setTimeout(function () { bar.remove(); style.remove(); }, 220);
    }
    bar.querySelector(".cc-ok").onclick = function () { close("accepted"); };
    bar.querySelector(".cc-no").onclick = function () { close("declined"); };
    document.body.appendChild(bar);
  }

  if (document.body) show();
  else document.addEventListener("DOMContentLoaded", show);
})();
