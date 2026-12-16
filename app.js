// Horarios en minutos desde la medianoche (hora de Mendoza). Cierres después de medianoche pasan al día siguiente.
const SCHEDULE = {
  0: [[12 * 60 + 30, 15 * 60 + 30]],          // domingo
  3: [[20 * 60, 24 * 60 + 30]],               // miércoles
  4: [[20 * 60, 24 * 60 + 30]],               // jueves
  5: [[20 * 60, 25 * 60 + 30]],               // viernes
  6: [[20 * 60, 25 * 60 + 30]],               // sábado
};

function nowInMendoza() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Argentina/Mendoza",
    weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, mins: Number(get("hour")) * 60 + Number(get("minute")) };
}

function isOpen({ day, mins }) {
  const today = (SCHEDULE[day] || []).some(([a, b]) => mins >= a && mins < b);
  const prev = (day + 6) % 7;
  const spill = (SCHEDULE[prev] || []).some(([, b]) => b > 1440 && mins < b - 1440);
  return today || spill;
}

try {
  const now = nowInMendoza();
  const row = document.querySelector(`#hours li[data-d="${now.day}"]`);
  if (row) row.classList.add("today");
  const s = document.getElementById("status");
  const open = isOpen(now);
  s.textContent = open ? "Abierto ahora · la abuela ya prendió el horno" : "Ahora cerrado · la abuela está durmiendo la siesta";
  s.classList.add(open ? "open" : "shut");
  s.hidden = false;
} catch (e) { /* sin estado si el navegador no soporta zonas horarias */ }

// Resalta la sección visible en la barra
const links = [...document.querySelectorAll(".cats a")];
const nav = document.getElementById("cats");
const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.classList.remove("on"));
    const a = byId.get(e.target.id);
    if (a) {
      a.classList.add("on");
      nav.scrollTo({ left: a.offsetLeft - 14, behavior: "smooth" });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section.cat").forEach((s) => obs.observe(s));
