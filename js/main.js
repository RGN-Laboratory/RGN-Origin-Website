const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
document.documentElement.classList.add("js");
const domains = [
  [
    "Artificial Intelligence",
    "Machine learning, generative AI and intelligent agents.",
  ],
  ["Biology", "Life sciences, biotechnology and computational biology."],
  [
    "Business & Entrepreneurship",
    "Strategy, management and building ventures.",
  ],
  ["Chemistry", "Molecules, materials and chemical processes."],
  [
    "Civil Engineering & Architecture",
    "Structures, infrastructure and computational design.",
  ],
  [
    "Computer Graphics",
    "Rendering, GPU programming, simulation and animation.",
  ],
  ["Computer Science", "Software, systems, databases and networks."],
  [
    "Competitive Programming",
    "Algorithms, data structures and problem solving.",
  ],
  [
    "Electrical, Electronics & Communication",
    "Circuits, embedded systems and signals.",
  ],
  ["Finance", "Markets, quantitative methods and modelling."],
  ["Mathematics", "Pure, applied, statistical and computational."],
  [
    "Mechanical Engineering & Robotics",
    "Machines, control, CAD and automation.",
  ],
  ["Physics", "From classical mechanics to quantum theory."],
  [
    "Agriculture & Farming",
    "Precision, automation and sustainable food production.",
  ],
];
const icons = [
  '<path d="M14 16L32 24L50 32M14 16L32 44L50 32M14 48L32 24M14 48L32 44L14 32L32 24"/><circle cx="14" cy="16" r="4"/><circle cx="14" cy="32" r="4"/><circle cx="14" cy="48" r="4"/><circle cx="32" cy="24" r="4"/><circle cx="32" cy="44" r="4"/><circle cx="50" cy="32" r="4"/>',
  '<path d="M20 6C20 22 44 22 44 32S20 42 20 58M44 6C44 22 20 22 20 32S44 42 44 58M23 12H41M25 18H39M25 46H39M23 52H41"/>',
  '<path d="M8 56H56M14 56V42H22V56M28 56V34H36V56M42 56V24H50V56M12 30L28 18L36 22L52 8M42 8H52V18"/>',
  '<path d="M24 8H40M27 8V24L13 52Q11 57 17 57H47Q53 57 51 52L37 24V8M19 42H45"/><circle cx="28" cy="49" r="2.5"/><circle cx="37" cy="46" r="1.5"/>',
  '<path d="M8 22L32 8L56 22ZM12 27H52M16 27V50M26 27V50M38 27V50M48 27V50M12 50H52M8 57H56"/>',
  '<path d="M32 6L55 19V45L32 58L9 45V19ZM9 19L32 32L55 19M32 32V58"/>',
  '<path d="M7 12H57V52H7ZM7 22H57M16 31L25 37L16 43M30 44H44"/><circle cx="13" cy="17" r="1"/><circle cx="19" cy="17" r="1"/>',
  '<path d="M20 18L6 32L20 46M44 18L58 32L44 46M37 12L27 52"/>',
  '<path d="M18 18H46V46H18ZM26 26H38V38H26ZM24 8V18M32 8V18M40 8V18M24 46V56M32 46V56M40 46V56M8 24H18M8 32H18M8 40H18M46 24H56M46 32H56M46 40H56"/>',
  '<path d="M16 14V22M16 44V52M11 22H21V44H11ZM32 8V16M32 36V46M27 16H37V36H27ZM48 18V28M48 48V56M43 28H53V48H43Z"/>',
  '<path d="M48 18V10H14L34 32L14 54H48V46"/>',
  '<path d="M28 6H36L38 14L43 16L50 12L55 18L50 24L52 29L59 30V36L52 37L50 42L55 49L49 55L43 50L38 52L36 59H28L26 52L21 50L15 55L9 49L14 42L12 37L5 36V30L12 29L14 24L9 18L15 12L21 16L26 14Z"/><circle cx="32" cy="33" r="10"/>',
  '<ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(0 32 32)"/><ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(120 32 32)"/><circle cx="32" cy="32" r="3"/>',
  '<path d="M32 56V28M32 36C18 38 10 28 10 18C24 16 32 24 32 36M32 28C32 16 42 8 54 10C54 22 46 30 32 28M10 56H54"/>',
];
domains.forEach(([name, text], i) => {
  const b = document.createElement("button");
  b.className = "card";
  b.dataset.soon = name;
  b.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${icons[i]}</svg><span>${String(i + 1).padStart(2, "0")}</span><h3>${name}</h3><p>${text}</p>`;
  $("#grid").append(b);
  $("#flist").insertAdjacentHTML(
    "beforeend",
    `<li><a href="#domains">${name}</a></li>`,
  );
});
const menu = $("#menu"),
  nav = $("#nav");
const setMenu = (o) => {
  nav.classList.toggle("open", o);
  menu.setAttribute("aria-expanded", o);
};
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = () => setMenu(false);
$(".moons").innerHTML = "<i></i>".repeat(9);
function movePill(a) {
  const s = $("#pill").style;
  s.opacity = a ? 1 : 0;
  if (a) {
    s.width = a.offsetWidth + "px";
    s.translate = a.offsetLeft + "px 0";
  }
}
$$("#nav a").forEach((a) => (a.onpointerenter = () => movePill(a)));
nav.onpointerleave = () => movePill($("#nav a.on"));
addEventListener("resize", () => movePill($("#nav a.on")));
document.fonts && document.fonts.ready.then(() => movePill($("#nav a.on")));
function onScroll() {
  $("header").classList.toggle("scrolled", scrollY > 30);
  const p = scrollY / (document.body.scrollHeight - innerHeight || 1);
  $$(".moons i").forEach((m, i) =>
    m.classList.toggle("on", i <= Math.round(p * 8)),
  );
  let id = "home";
  $$("main section").forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight / 2) id = s.id;
  });
  $$("#nav a").forEach((a) =>
    a.classList.toggle(
      "on",
      a.hash === "#" + (id === "approach" ? "work" : id),
    ),
  );
  movePill($("#nav a.on"));
  $("#bar").style.scale = `${Math.min(p, 1)} 1`;
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => e.isIntersecting && e.target.classList.add("seen")),
    { threshold: 0.1, rootMargin: "0px 0px -5%" },
  );
  $$("main section").forEach((s) => io.observe(s));
} else $$("section").forEach((s) => s.classList.add("seen"));
if (
  matchMedia("(pointer:fine)").matches &&
  !matchMedia("(prefers-reduced-motion:reduce)").matches
) {
  addEventListener(
    "pointermove",
    () => document.documentElement.classList.add("fine"),
    { once: true },
  );
  $("#cur").innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>';
  $("#trail").innerHTML =
    '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" stroke-dasharray="18.7 8" stroke-dashoffset="-4"/><path d="M24 1V9M24 39V47M1 24H9M39 24H47"/></svg>';
  addEventListener("pointerdown", () => $("#trail").classList.add("press"));
  addEventListener("pointerup", () => $("#trail").classList.remove("press"));
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0;
  addEventListener("pointermove", (e) => {
    x = e.clientX;
    y = e.clientY;
    $("#cur").style.translate = `${x}px ${y}px`;
    $("#trail").classList.toggle("big", !!e.target.closest("a,button"));
    $(".emblem").style.setProperty("--mx", (x / innerWidth - 0.5) * 24 + "px");
    $(".emblem").style.setProperty("--my", (y / innerHeight - 0.5) * 24 + "px");
  });
  (function f() {
    tx += (x - tx) * 0.15;
    ty += (y - ty) * 0.15;
    $("#trail").style.translate = `${tx}px ${ty}px`;
    requestAnimationFrame(f);
  })();
}
const done = () => $("#loader").classList.add("done");
addEventListener("load", done);
setTimeout(done, 2500);
// reflection on each glass panel follows the pointer
$$(".card,.fcta,.future,.three article").forEach((el) =>
  el.addEventListener("pointermove", (e) => {
    const b = el.getBoundingClientRect();
    el.style.setProperty("--x", e.clientX - b.left + "px");
    el.style.setProperty("--y", e.clientY - b.top + "px");
  }),
);
// "Coming soon" pop-up: a plain overlay, so the custom cursor stays on top of it
const soon = $("#soon"),
  behind = $$("header,main,footer");
let opener;
function setSoon(open) {
  soon.hidden = !open;
  behind.forEach((el) => (el.inert = open));
  (open ? soon.querySelector("button") : opener)?.focus({
    preventScroll: true,
  });
}
$$("[data-soon]").forEach((b) =>
  b.addEventListener("click", () => {
    opener = b;
    $("#soonT").textContent = b.dataset.soon;
    setSoon(true);
  }),
);
soon.addEventListener("click", (e) => {
  if (e.target === soon || e.target.closest("button")) setSoon(false);
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !soon.hidden) setSoon(false);
});
