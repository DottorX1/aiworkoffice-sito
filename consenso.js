// Banner dei cookie e pixel di Meta di AI Work Office.
// Il pixel parte SOLO se il visitatore accetta. La scelta vale per aiworkoffice.com e prenota.aiworkoffice.com
// (cookie sul dominio principale) e si può cambiare con un link «Gestisci cookie» (classe .gestisci-cookie).
(function () {
  var PIXEL = "1930306568137616";
  var NOME = "aiwo_consenso";
  var inglese = (document.documentElement.lang || "it").slice(0, 2) === "en";
  var T = inglese
    ? { testo: "We use Meta's pixel to measure our ads, only if you agree. No other tracking.", si: "Accept", no: "Decline", info: "Privacy notice", privacy: "https://aiworkoffice.com/en/privacy.html" }
    : { testo: "Usiamo il pixel di Meta per misurare le nostre pubblicità, solo se sei d'accordo. Nessun altro tracciamento.", si: "Accetto", no: "Rifiuto", info: "Informativa privacy", privacy: "https://aiworkoffice.com/privacy.html" };

  function leggi() {
    var m = document.cookie.match(new RegExp("(?:^|; )" + NOME + "=(si|no)"));
    return m ? m[1] : null;
  }
  function scrivi(v) {
    var dominio = /aiworkoffice\.com$/.test(location.hostname) ? "; domain=.aiworkoffice.com" : "";
    document.cookie = NOME + "=" + v + "; path=/; max-age=" + 180 * 86400 + "; SameSite=Lax" + dominio + (location.protocol === "https:" ? "; Secure" : "");
  }
  function caricaPixel() {
    if (window.fbq) return;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL);
    window.fbq("track", "PageView");
  }
  /** Eventi della pagina (es. prenotazione completata): partono solo con il consenso. */
  window.aiwoEvento = function (nome, dati) {
    if (leggi() === "si" && window.fbq) window.fbq("track", nome, dati || {});
  };

  function banner() {
    if (document.getElementById("aiwo-cookie")) return;
    var b = document.createElement("div");
    b.id = "aiwo-cookie";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Cookie");
    b.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:640px;margin:0 auto;background:#1b2433;color:#faf7f2;border-radius:14px;padding:16px 18px;box-shadow:0 10px 30px rgba(0,0,0,.25);font:15px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
    b.innerHTML = '<div style="margin-bottom:12px">' + T.testo + ' <a href="' + T.privacy + '#cookie" style="color:#f0b37e">' + T.info + "</a></div>" +
      '<div style="display:flex;gap:10px;justify-content:flex-end">' +
      '<button type="button" data-v="no" style="font:inherit;padding:9px 16px;border-radius:10px;border:1px solid rgba(250,247,242,.5);background:transparent;color:#faf7f2;cursor:pointer">' + T.no + "</button>" +
      '<button type="button" data-v="si" style="font:inherit;padding:9px 16px;border-radius:10px;border:0;background:#d17f33;color:#fff;cursor:pointer;font-weight:600">' + T.si + "</button></div>";
    b.addEventListener("click", function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute("data-v");
      if (!v) return;
      scrivi(v);
      b.remove();
      if (v === "si") caricaPixel();
      else if (window.fbq) window.fbq("consent", "revoke"); // consenso tolto: il pixel smette di inviare
    });
    document.body.appendChild(b);
  }

  function avvia() {
    var c = leggi();
    if (c === "si") caricaPixel();
    else if (c === null) banner();
    var links = document.querySelectorAll(".gestisci-cookie");
    for (var i = 0; i < links.length; i++) links[i].addEventListener("click", function (e) { e.preventDefault(); banner(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", avvia);
  else avvia();
})();
