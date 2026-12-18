/*! carta-client · Comanda · <script src="…/carta-client.js" data-slug="mi-local"></script> */
(function (w, d) {
  var s = d.currentScript, o = s.dataset, slug = o.slug, ult;
  if (!slug) return console.error("carta-client: falta data-slug");
  var url = (o.api || new URL(s.src).origin) + "/api/public/menus/" + encodeURIComponent(slug);
  var clave = "carta:" + slug;
  function error() {
    w.CARTA_ERROR = true;
    avisar("carta:error");
  }

  function plato(i) {
    var p = { n: i.nombre, p: Number.isFinite(i.precio) ? i.precio : null, disponible: i.disponible, imagen: i.imagen, iva: i.iva };
    if (i.alias) p.alias = i.alias;
    if (i.descripcion) p.d = i.descripcion;
    if (i.guarnicion) p.g = i.guarnicion;
    if (i.destacado) p.casa = true;
    return p;
  }
  function cat(c) {
    var k = { id: c.id, nombre: c.nombre, items: c.items.map(plato) };
    if (c.frase) k.frase = c.frase;
    if (c.plegable) k.plegable = true;
    if (c.sub && c.sub.length) k.sub = c.sub.map(cat);
    return k;
  }
  function avisar(tipo, det) {
    d.dispatchEvent(new CustomEvent(tipo, { bubbles: true, detail: det }));
  }
  function listo(carta, local, origen) {
    ult = { carta: carta, local: local, origen: origen };
    w.CARTA = carta;
    w.CARTA_LOCAL = local;
    w.CARTA_LISTA = true;
    avisar("carta:lista", ult);
  }
  function deApi(j, origen) {
    if (j.local.slug !== slug) throw new Error("Local incorrecto");
    listo(j.categorias.map(cat), j.local, origen);
  }

  // Para la carta: cartaLista(fn) corre fn({carta, local, origen}) ahora o cuando llegue.
  w.cartaLista = function (fn) {
    ult ? fn(ult) : d.addEventListener("carta:lista", function (e) { fn(e.detail); }, { once: true });
  };

  // Si la API no responde: 1) la última copia buena, 2) el menu.js de siempre.
  function respaldo() {
    try {
      var g = JSON.parse(localStorage.getItem(clave));
      if (g && g.inactiva) return error();
      if (g && g.categorias) return deApi(g, "cache");
    } catch (e) {}
    var t = d.createElement("script");
    t.src = o.respaldo || "menu.js";
    t.onload = function () {
      if (!Array.isArray(w.CARTA)) return error();
      listo(w.CARTA, null, "respaldo");
    };
    t.onerror = error;
    d.head.appendChild(t);
  }

  var c = w.AbortController && new AbortController();
  var corte = setTimeout(function () { c && c.abort(); }, +o.espera || 3500);
  fetch(url, { signal: c && c.signal })
    .then(function (r) {
      if (!r.ok) throw r.status;
      return r.json();
    })
    .then(function (j) {
      clearTimeout(corte);
      deApi(j, "api");
      try { localStorage.setItem(clave, JSON.stringify(j)); } catch (e) {}
    })
    .catch(function (estado) {
      clearTimeout(corte);
      // Una carta que se retiró del panel no debe reaparecer desde el respaldo.
      if (estado === 404) {
        try { localStorage.setItem(clave, JSON.stringify({ inactiva: true })); } catch (e) {}
        return error();
      }
      if (!ult) respaldo();
    });
})(window, document);
