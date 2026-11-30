// Mesures de la page, écrites dans le pied de page. Aucun framework.
(function () {
  function taille(e) {
    return e.encodedBodySize || e.transferSize || 0;
  }

  function mesurer() {
    var nav = performance.getEntriesByType("navigation")[0];
    var res = performance.getEntriesByType("resource");
    var octets = nav ? taille(nav) : 0;
    var scripts = 0;

    for (var i = 0; i < res.length; i++) {
      octets += taille(res[i]);
      if (res[i].initiatorType === "script" || /\.js(\?|$)/.test(res[i].name)) {
        scripts++;
      }
    }
    if (!octets) return;

    var ko = octets / 1024;
    var valeurs = {
      poids: ko < 10 ? ko.toFixed(1).replace(".", ",") : String(Math.round(ko)),
      requetes: String(res.length + 1),
      scripts: String(scripts),
    };

    for (var cle in valeurs) {
      var el = document.querySelector('[data-mesure="' + cle + '"]');
      if (el) el.textContent = valeurs[cle];
    }
  }

  if (document.readyState === "complete") setTimeout(mesurer, 0);
  else
    addEventListener("load", function () {
      setTimeout(mesurer, 0);
    });
})();
