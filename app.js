(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = (n) => "$" + n.toLocaleString("es-AR");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // ---------- render de la carta ----------
  const main = $("#carta");
  const track = $("#catsTrack");
  let html = "";

  const itemHTML = (it, i) => `
    <li class="item${it.casa ? " casa" : ""}" style="--d:${i % 6}" data-q="${esc(norm(it.n + " " + (it.alias || "") + " " + (it.d || "")))}">
      ${it.casa ? '<span class="stamp">De la casa</span>' : ""}
      <div class="row">
        <h3><span class="nom">${esc(it.n)}</span>${it.alias ? `<span class="alias">${esc(it.alias)}</span>` : ""}</h3>
        <span class="dots"></span>
        <span class="price" data-p="${it.p}">${fmt(it.p)}</span>
      </div>
      ${it.d ? `<p>${esc(it.d)}</p>` : ""}
    </li>`;

  window.CARTA.forEach((cat) => {
    track.insertAdjacentHTML("beforeend", `<a href="#${cat.id}">${esc(cat.nombre.replace(/ de la vieja/i, ""))}</a>`);
    html += `<section class="cat" id="${cat.id}"><h2 class="sec-title"><span>${esc(cat.nombre)}</span></h2>`;
    if (cat.items) html += `<ul class="items">${cat.items.map(itemHTML).join("")}</ul>`;
    (cat.sub || []).forEach((s) => {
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
      const k = Math.min(1, (t - t0) / dur);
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

  // ---------- abierto / cerrado (hora de Mendoza) ----------
  const SCHEDULE = { 0: [[12 * 60, 16 * 60]], 3: [[20 * 60, 24 * 60 + 30]], 4: [[20 * 60, 24 * 60 + 30]], 5: [[20 * 60, 25 * 60 + 30]], 6: [[20 * 60, 25 * 60 + 30]] };
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Argentina/Mendoza", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    const mins = Number(get("hour")) * 60 + Number(get("minute"));
    const prev = (day + 6) % 7;
    const open = (SCHEDULE[day] || []).some(([a, b]) => mins >= a && mins < b) ||
      (SCHEDULE[prev] || []).some(([, b]) => b > 1440 && mins < b - 1440);
    const row = document.querySelector(`#hours li[data-d="${day}"]`);
    if (row) row.classList.add("today");
    const s = $("#status");
    s.textContent = open ? "Abierto ahora · la vieja ya prendió el horno" : "Ahora cerrado · la vieja está durmiendo la siesta";
    s.classList.add(open ? "open" : "shut");
    s.hidden = false;
  } catch (e) {}

  if (!reduce) $(".hero").classList.add("temblor");
})();
