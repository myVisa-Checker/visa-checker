/* Connexion avec Google (espaces candidat et entreprise Ausbildung). Le bouton officiel de Google remplace le bouton de repli ; le jeton est envoyé au Worker, qui le vérifie.
   L'identifiant ci-dessous est public (même client que Host & Go, même domaine). Aucun code secret n'est utilisé ici. */
(function () {
  var CLIENT_ID = "158022581063-bhe1bjm1nmq4qv3aj8m1cnf33r1jbsul.apps.googleusercontent.com";
  window.AusGoogle = {
    start: function (onCredential) {
      var sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.async = true; sc.defer = true;
      sc.onload = function () {
        if (!window.google || !google.accounts || !google.accounts.id) return;
        google.accounts.id.initialize({ client_id: CLIENT_ID, callback: function (r) { onCredential(r && r.credential); }, auto_select: false, ux_mode: "popup" });
        var lang = document.documentElement.lang || "fr", loc = lang === "pt" ? "pt-PT" : lang === "zh" ? "zh-CN" : lang, w = Math.max(200, Math.min(400, (window.innerWidth || 360) - 48));
        [].forEach.call(document.querySelectorAll(".gbtn"), function (b) {
          var box = document.createElement("div"); box.className = "gbox"; b.parentNode.insertBefore(box, b);
          google.accounts.id.renderButton(box, { type: "standard", theme: "outline", size: "large", text: "continue_with", shape: "pill", width: w, locale: loc });
          b.style.setProperty("display", "none", "important");
        });
      };
      document.head.appendChild(sc);
    }
  };
})();
