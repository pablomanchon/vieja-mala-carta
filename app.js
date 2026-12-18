if (!window.cartaLista || window.CARTA_ERROR) sinCarta();
else {
  document.addEventListener("carta:error", sinCarta, { once: true });
  window.cartaLista((datos) => {
    clearTimeout(limiteCarga);
    try {
      dibujar(datos);
      document.documentElement.classList.remove("cargando", "sin-carta");
    } catch (error) {
      sinCarta();
      throw error;
    }
  });
}

function dibujar({ carta, local, origen: fuente }) {
  const $ = (s, el = document) => el.querySelector(s);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = (n) => n == null ? "Consultar" : "$" + n.toLocaleString("es-AR");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // ---------- render de la carta ----------
  const main = $("#carta");
  const track = $("#catsTrack");
  const aviso = $("#aviso");
  aviso.hidden = carta.length > 0 && fuente === "api";
  if (!carta.length) aviso.textContent = "Por ahora no hay platos publicados.";
  else if (fuente !== "api") aviso.textContent = "Estás viendo una copia guardada. Confirmá precios y disponibilidad con el local.";
  $("#q").disabled = !carta.length;
  let html = "";

  // lista plana para el modal (anterior / siguiente)
  const TODOS = [];
  let catActual = null, subActual = null;
  const itemHTML = (it, i) => {
    const idx = TODOS.push({ ...it, cat: catActual, sub: subActual }) - 1;
    return `
    <li class="item${it.casa ? " casa" : ""}" style="--d:${i % 6}" data-q="${esc(norm(it.n + " " + (it.alias || "") + " " + (it.d || "") + " " + (it.g || "")))}">
      ${it.casa ? '<span class="stamp">De la casa</span>' : ""}
      <button class="row" type="button" data-i="${idx}" aria-haspopup="dialog">
        <span class="tit"><span class="nom">${esc(it.n)}</span>${it.alias ? `<span class="alias">${esc(it.alias)}</span>` : ""}
          ${it.disponible === false ? '<span class="agotado">Agotado</span>' : ""}</span>
        <span class="dots"></span>
        <span class="price" data-p="${it.p ?? ""}">${fmt(it.p)}</span>
        <span class="mas" aria-hidden="true">+</span>
      </button>
    </li>`;
  };

  carta.forEach((cat) => {
    catActual = cat; subActual = null;
    track.insertAdjacentHTML("beforeend", `<a href="#${esc(cat.id)}">${esc(cat.nombre.replace(/ de la vieja/i, ""))}</a>`);
    html += `<section class="cat" id="${esc(cat.id)}"><h2 class="sec-title"><span>${esc(cat.nombre)}</span></h2>`;
    if (cat.items?.length) html += `<ul class="items">${cat.items.map(itemHTML).join("")}</ul>`;
    (cat.sub || []).forEach((s) => {
      subActual = s.nombre;
      const list = `<ul class="items">${s.items.map(itemHTML).join("")}</ul>`;
      html += s.plegable
        ? `<details class="pleg"><summary><span>${esc(s.nombre)}<small>${s.items.length} etiquetas</small></span><i aria-hidden="true"></i></summary>${list}</details>`
        : `<div class="subgrupo"><h3 class="sub">${esc(s.nombre)}</h3>${list}</div>`;
    });
    if (cat.frase) html += `<div class="frase"><span class="cara"><img src="abuela.svg" alt=""></span><q>${esc(cat.frase)}</q></div>`;
    html += `</section>`;
  });
  track.insertAdjacentHTML("beforeend", `<a href="#info">La casa</a>`);
  main.insertAdjacentHTML("beforeend", html);

  // ---------- aparición al scrollear ----------
  const countUp = (el) => {
    const target = Number(el.dataset.p);
    if (reduce || !target) return;
    const t0 = performance.now(), dur = 650;
    const tick = (t) => {
      if (Number(el.dataset.p) !== target) return;
      const k = Math.min(1, Math.max(0, (t - t0) / dur));
      const v = Math.round((target * (1 - Math.pow(1 - k, 3))) / 100) * 100;
      el.textContent = fmt(k < 1 ? v : target);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.classList.contains("item")) {
        const p = e.target.querySelector(".price");
        if (p && !p.dataset.done) { p.dataset.done = 1; countUp(p); }
      }
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".item, .cat, .frase, .casa-info").forEach((el) => io.observe(el));
  // los ítems dentro de plegables se muestran al abrir
  document.querySelectorAll("details.pleg").forEach((d) => d.addEventListener("toggle", () => {
    if (!d.open) return;
    d.querySelectorAll(".item").forEach((it, i) => {
      it.style.setProperty("--d", i % 8);
      it.classList.remove("in"); void it.offsetWidth; it.classList.add("in");
      const p = it.querySelector(".price"); if (p) countUp(p);
    });
  }));

  // ---------- navegación con píldora que sigue a la sección ----------
  const links = [...track.querySelectorAll("a")];
  const pill = $("#pill");
  const movePill = (a) => {
    if (!a) return;
    links.forEach((l) => l.classList.toggle("on", l === a));
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
    track.scrollTo({ left: a.offsetLeft - track.clientWidth / 2 + a.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
  };
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) movePill(byId.get(e.target.id)); });
  }, { rootMargin: "-35% 0px -60% 0px" });
  document.querySelectorAll("section.cat, #info").forEach((s) => spy.observe(s));
  requestAnimationFrame(() => movePill(links[0]));
  document.fonts?.addEventListener("loadingdone", () => movePill(track.querySelector("a.on") || links[0]));
  window.addEventListener("resize", () => movePill(track.querySelector("a.on") || links[0]));

  // ---------- progreso y volver arriba ----------
  const prog = $("#progress"), up = $("#arriba");
  const onScroll = () => {
    const h = document.documentElement;
    const k = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    prog.style.transform = `scaleX(${k})`;
    up.classList.toggle("on", h.scrollTop > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  up.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

  // ---------- buscador ----------
  const q = $("#q"), empty = $("#empty");
  const items = [...document.querySelectorAll(".item")];
  q.addEventListener("input", () => {
    const term = norm(q.value.trim());
    let hits = 0;
    items.forEach((it) => {
      const ok = !term || it.dataset.q.includes(term);
      it.classList.toggle("oculto", !ok);
      if (ok) { hits++; it.classList.add("in"); }
      const nom = it.querySelector(".nom");
      if (!nom.dataset.raw) nom.dataset.raw = nom.textContent;
      const raw = nom.dataset.raw;
      if (term && ok) {
        const idx = norm(raw).indexOf(term);
        nom.innerHTML = idx < 0 ? esc(raw)
          : esc(raw.slice(0, idx)) + "<mark>" + esc(raw.slice(idx, idx + term.length)) + "</mark>" + esc(raw.slice(idx + term.length));
      } else nom.textContent = raw;
    });
    document.querySelectorAll("details.pleg").forEach((d) => {
      const any = [...d.querySelectorAll(".item")].some((it) => !it.classList.contains("oculto"));
      d.classList.toggle("oculto", !any);
      if (term) d.open = any;
    });
    document.querySelectorAll(".subgrupo, section.cat").forEach((g) => {
      const any = [...g.querySelectorAll(".item")].some((it) => !it.classList.contains("oculto"));
      g.classList.toggle("oculto", !any);
    });
    document.querySelectorAll(".frase").forEach((f) => f.classList.toggle("oculto", !!term));
    empty.hidden = hits > 0;
  });

  // ---------- la vieja habla ----------
  const frases = [
    "¡Comé, que se enfría!",
    "¿Y esa cara? Pedite unos tallarines del berrinche.",
    "Estás muy flaco, nene.",
    "¿Postre? Obvio que hay postre.",
    "¡No me toques que estoy cocinando!",
    "Acá el plato vuelve limpio, ¿eh?",
    "Sentate derecho.",
    "¿Otra vez el celular en la mesa?",
    "Un vinito no le hace mal a nadie.",
    "¡Qué tupé!",
  ];
  const abuela = $("#abuela"), bubble = $("#bubble"), hint = $("#hint");
  let last = -1, timer;
  abuela.addEventListener("click", () => {
    let i; do { i = Math.floor(Math.random() * frases.length); } while (i === last && frases.length > 1);
    last = i;
    bubble.textContent = frases[i];
    bubble.classList.remove("on"); void bubble.offsetWidth; bubble.classList.add("on");
    abuela.classList.remove("salta"); void abuela.offsetWidth; abuela.classList.add("salta");
    hint.classList.add("chau");
    try { navigator.vibrate && navigator.vibrate(18); } catch (e) {}
    clearTimeout(timer);
    timer = setTimeout(() => bubble.classList.remove("on"), 2600);
  });

  // ---------- detalle de cada plato en un modal ----------
  const DICE = {
    picotear: "Para picar mientras esperás… pero no te llenes, ¿eh?",
    lomitos: "Agarralo con las dos manos, que se desarma.",
    milas: "La milanesa se come con la mano, no me importa lo que digan.",
    carnes: "Pedilo jugoso, no me hagas renegar.",
    pastas: "Acá el plato vuelve limpio o no vuelve.",
    pizzas: "La pizza fría al otro día también es desayuno.",
    papas: "Las papas se comparten. Bueno… a veces.",
    nietos: "A los nietos se los malcría. Es la ley.",
    postres: "¿Cómo que no hay lugar para el postre?",
    bebidas: "Tomá agua también, que mañana trabajás.",
    vinos: "Un vinito no le hace mal a nadie. Dos, tampoco.",
  };
  const fmt2 = (n) => "$" + n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sheet = $("#sheet"), bg = $("#sheetBg"), body = $("#sheetBody");
  const S = {
    cat: $("#sheetCat"), stamp: $("#sheetStamp"), title: $("#sheetTitle"), alias: $("#sheetAlias"),
    desc: $("#sheetDesc"), guar: $("#sheetGuar"), price: $("#sheetPrice"), neto: $("#sheetNeto"),
    foto: $("#sheetFoto"), agotado: $("#sheetAgotado"),
    dice: $("#sheetDice"), prev: $("#sheetPrev"), next: $("#sheetNext"), pos: $("#sheetPos"),
  };
  let actual = -1, origen = null, abierto = false;
  S.foto.onerror = () => { S.foto.hidden = true; };
  const restart = (el) => { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; };
  const visibles = () => TODOS.map((_, i) => i).filter((i) => {
    const b = main.querySelector(`.row[data-i="${i}"]`);
    return b && !b.closest(".item").classList.contains("oculto");
  });

  const pintar = (i, dir) => {
    const it = TODOS[i];
    actual = i;
    S.cat.textContent = it.sub ? `${it.cat.nombre} · ${it.sub}` : it.cat.nombre;
    S.stamp.hidden = !it.casa;
    S.title.textContent = it.n;
    S.alias.hidden = !it.alias; S.alias.textContent = it.alias || "";
    S.desc.hidden = !it.d; S.desc.textContent = it.d || "";
    S.guar.hidden = !it.g; S.guar.querySelector("span").textContent = it.g || "";
    S.agotado.hidden = it.disponible !== false;
    S.foto.hidden = !it.imagen;
    if (it.imagen) S.foto.src = it.imagen;
    else S.foto.removeAttribute("src");
    S.price.dataset.p = it.p ?? ""; S.price.textContent = fmt(it.p);
    S.neto.textContent = it.p == null ? "" : "Sin impuestos nacionales: " + fmt2(Math.round((it.p / 1.21) * 100) / 100);
    S.dice.textContent = `“${DICE[it.cat.id] || frases[Math.floor(Math.random() * frases.length)]}”`;
    const lista = visibles(), k = lista.indexOf(i);
    S.prev.disabled = k <= 0; S.next.disabled = k < 0 || k >= lista.length - 1;
    S.pos.textContent = k >= 0 ? `${k + 1} de ${lista.length}` : "";
    body.scrollTop = 0;
    body.classList.remove("izq", "der"); void body.offsetWidth;
    if (dir) body.classList.add(dir);
    [S.stamp, S.dice, sheet.querySelector(".sheet-dice .cara"), sheet.querySelector(".sheet-mantel")].forEach(restart);
    countUp(S.price);
  };

  const abrir = (i, btn) => {
    origen = btn;
    pintar(i);
    bg.hidden = false; sheet.hidden = false;
    document.body.classList.add("lock");
    requestAnimationFrame(() => requestAnimationFrame(() => { bg.classList.add("on"); sheet.classList.add("on"); }));
    if (!abierto) { try { history.pushState({ plato: 1 }, ""); } catch (e) {} }
    abierto = true;
    try { navigator.vibrate && navigator.vibrate(10); } catch (e) {}
    setTimeout(() => $("#sheetX").focus({ preventScroll: true }), 60);
  };

  const cerrar = (desdeHistorial) => {
    if (!abierto) return;
    abierto = false;
    sheet.classList.remove("on", "drag"); sheet.style.transform = "";
    bg.classList.remove("on");
    document.body.classList.remove("lock");
    setTimeout(() => { if (!abierto) { sheet.hidden = true; bg.hidden = true; } }, reduce ? 0 : 420);
    if (origen) origen.focus({ preventScroll: true });
    if (!desdeHistorial && history.state && history.state.plato) { try { history.back(); } catch (e) {} }
  };

  const mover = (paso) => {
    const lista = visibles(), k = lista.indexOf(actual) + paso;
    if (k < 0 || k >= lista.length) return;
    pintar(lista[k], paso > 0 ? "der" : "izq");
  };

  main.addEventListener("click", (e) => {
    const b = e.target.closest(".row[data-i]");
    if (b) abrir(Number(b.dataset.i), b);
  });
  $("#sheetX").addEventListener("click", () => cerrar());
  bg.addEventListener("click", () => cerrar());
  S.prev.addEventListener("click", () => mover(-1));
  S.next.addEventListener("click", () => mover(1));
  window.addEventListener("popstate", () => cerrar(true));
  document.addEventListener("keydown", (e) => {
    if (!abierto) return;
    if (e.key === "Escape") cerrar();
    else if (e.key === "ArrowRight") mover(1);
    else if (e.key === "ArrowLeft") mover(-1);
    else if (e.key === "Tab") { // foco atrapado dentro del modal
      const f = [...sheet.querySelectorAll("button:not([disabled])")];
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // gestos: deslizar hacia abajo para cerrar, a los costados para cambiar de plato
  let t0 = null;
  sheet.addEventListener("touchstart", (e) => {
    const p = e.touches[0];
    t0 = { x: p.clientX, y: p.clientY, t: Date.now(), desdeArriba: body.scrollTop <= 0 || e.target.closest("#grab"), modo: null };
  }, { passive: true });
  sheet.addEventListener("touchmove", (e) => {
    if (!t0) return;
    const p = e.touches[0], dx = p.clientX - t0.x, dy = p.clientY - t0.y;
    if (!t0.modo) t0.modo = Math.abs(dy) > Math.abs(dx) ? "v" : "h";
    if (t0.modo === "v" && t0.desdeArriba && dy > 0 && window.innerWidth < 720) {
      sheet.classList.add("drag");
      sheet.style.transform = `translateY(${dy}px)`;
    }
  }, { passive: true });
  sheet.addEventListener("touchend", (e) => {
    if (!t0) return;
    const p = e.changedTouches[0], dx = p.clientX - t0.x, dy = p.clientY - t0.y;
    const rapido = Date.now() - t0.t < 300;
    sheet.classList.remove("drag");
    if (t0.modo === "v" && sheet.style.transform && (dy > 120 || (rapido && dy > 50))) cerrar();
    else {
      sheet.style.transform = "";
      if (t0.modo === "h" && Math.abs(dx) > 60) mover(dx < 0 ? 1 : -1);
    }
    t0 = null;
  });

  // ---------- datos del local ----------
  if (local) {
    const direccion = [local.direccion, local.localidad].filter(Boolean).join(", ");
    const enlace = (selector, url) => {
      const a = $(selector);
      a.hidden = !url;
      if (url) a.href = url;
      else a.removeAttribute("href");
    };
    if (direccion !== $("#direccion").textContent) {
      $("#direccion").textContent = direccion;
      enlace("#mapa", direccion && "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(direccion));
    }
    enlace(".wa", local.whatsapp && "https://api.whatsapp.com/send?phone=" + encodeURIComponent(local.whatsapp));
    const tel = local.telefono || (local.whatsapp && "+" + local.whatsapp);
    enlace("#llamar", tel && "tel:" + tel.replace(/[^+\d]/g, ""));
    enlace("#instagram", local.instagram && "https://www.instagram.com/" + encodeURIComponent(local.instagram) + "/");
    if (local.nota) $(".foot-note").textContent = local.nota;
  }

  // ---------- abierto / cerrado (hora de Mendoza) ----------
  const dias = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"];
  const horarios = local ? local.horarios : {
    dom: [{ abre: "12:00", cierra: "16:00" }],
    mie: [{ abre: "20:00", cierra: "00:30" }], jue: [{ abre: "20:00", cierra: "00:30" }],
    vie: [{ abre: "20:00", cierra: "01:30" }], sab: [{ abre: "20:00", cierra: "01:30" }],
  };
  const turnos = (dia) => horarios[dias[dia]] || [];
  document.querySelectorAll("#hours li").forEach((fila) => {
    const lista = turnos(fila.dataset.d);
    fila.classList.toggle("closed", !lista.length);
    fila.lastElementChild.textContent = lista.map(t => t.abre + " a " + t.cierra).join("\n") || "cerrado";
  });
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Argentina/Mendoza", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    const hora = get("hour") + ":" + get("minute");
    const prev = (day + 6) % 7;
    const open = turnos(day).some(({ abre, cierra }) => hora >= abre && (cierra <= abre || hora < cierra)) ||
      turnos(prev).some(({ abre, cierra }) => cierra <= abre && hora < cierra);
    const row = document.querySelector(`#hours li[data-d="${day}"]`);
    if (row) row.classList.add("today");
    const s = $("#status");
    s.textContent = open ? "Abierto ahora · la vieja ya prendió el horno" : "Ahora cerrado · la vieja está durmiendo la siesta";
    s.classList.add(open ? "open" : "shut");
    s.hidden = false;
  } catch (e) {}

  if (!reduce) $(".hero").classList.add("temblor");
}
