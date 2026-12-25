const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
document.documentElement.classList.add("js");
const domains = [["Software and Application Development", "Websites, web, mobile and desktop apps, SaaS, APIs and developer tools."], ["Artificial Intelligence and Data Science", "Machine learning, deep learning, generative AI, language models and analytics."], ["Robotics and Automation", "Autonomous systems, industrial automation, drones and intelligent machines."], ["Electronics and Hardware Engineering", "Embedded systems, computer hardware, PCB design, semiconductors and IoT."], ["Mechanical, Electrical and Industrial Engineering", "Mechatronics, manufacturing, electrical and industrial systems."], ["Game Development and Interactive Technologies", "Games, engines, graphics programming, VR, AR and simulation."], ["Movies, Animation and Visual Effects", "Filmmaking, 2D and 3D animation, CGI, VFX, motion graphics and short films."], ["Comics and Digital Art", "Comics, manga, illustration, digital drawing and visual storytelling."], ["Music and Audio Production", "Composition, sound design, audio engineering, podcasts and audiobooks."], ["Science and Technology Research", "Mathematics, physics, chemistry, biology, astronomy and computational science."], ["Research and Publications", "Scientific papers, technical reports, journals and open research."], ["Knowledge and Education", "Tutorials, technical blogs, courses, videos, books and learning resources."], ["Cybersecurity and Cloud Infrastructure", "Security, ethical hacking, cloud, DevOps, networking and distributed systems."], ["Agriculture and Biotechnology", "Smart farming, biotechnology, bioinformatics and agricultural automation."], ["Financial and Business Technologies", "FinTech, quantitative finance, trading research and business intelligence."], ["Aerospace and Space Technologies", "Space science, satellites, aerospace engineering, propulsion and space robotics."], ["Medical and Biomedical Technologies", "Biomedical engineering, medical devices and healthcare software."], ["Energy and Environmental Technologies", "Renewable energy, batteries, storage, climate and environmental engineering."], ["Quantum Technologies", "Quantum computing, algorithms and research."], ["Consumer Products and Technologies", "Consumer electronics, smart devices and product engineering."], ["Community and Innovation", "Open source, developer communities, collaboration and experiments."]];
// Icons: Lucide (ISC License), https://lucide.dev
const icons = ["<path d=\"m18 16 4-4-4-4\" /> <path d=\"m6 8-4 4 4 4\" /> <path d=\"m14.5 4-5 16\" />", "<path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\" /> <path d=\"M9 13a4.5 4.5 0 0 0 3-4\" /> <path d=\"M6.003 5.125A3 3 0 0 0 6.401 6.5\" /> <path d=\"M3.477 10.896a4 4 0 0 1 .585-.396\" /> <path d=\"M6 18a4 4 0 0 1-1.967-.516\" /> <path d=\"M12 13h4\" /> <path d=\"M12 18h6a2 2 0 0 1 2 2v1\" /> <path d=\"M12 8h8\" /> <path d=\"M16 8V5a2 2 0 0 1 2-2\" /> <circle cx=\"16\" cy=\"13\" r=\".5\" /> <circle cx=\"18\" cy=\"3\" r=\".5\" /> <circle cx=\"20\" cy=\"21\" r=\".5\" /> <circle cx=\"20\" cy=\"8\" r=\".5\" />", "<path d=\"M12 8V4H8\" /> <rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" /> <path d=\"M2 14h2\" /> <path d=\"M20 14h2\" /> <path d=\"M15 13v2\" /> <path d=\"M9 13v2\" />", "<rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\" /> <rect width=\"6\" height=\"6\" x=\"9\" y=\"9\" rx=\"1\" /> <path d=\"M15 2v2\" /> <path d=\"M15 20v2\" /> <path d=\"M2 15h2\" /> <path d=\"M2 9h2\" /> <path d=\"M20 15h2\" /> <path d=\"M20 9h2\" /> <path d=\"M9 2v2\" /> <path d=\"M9 20v2\" />", "<path d=\"M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z\" /> <path d=\"M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z\" /> <path d=\"M12 2v2\" /> <path d=\"M12 22v-2\" /> <path d=\"m17 20.66-1-1.73\" /> <path d=\"M11 10.27 7 3.34\" /> <path d=\"m20.66 17-1.73-1\" /> <path d=\"m3.34 7 1.73 1\" /> <path d=\"M14 12h8\" /> <path d=\"M2 12h2\" /> <path d=\"m20.66 7-1.73 1\" /> <path d=\"m3.34 17 1.73-1\" /> <path d=\"m17 3.34-1 1.73\" /> <path d=\"m11 13.73-4 6.93\" />", "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\" />", "<path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z\" /> <path d=\"m6.2 5.3 3.1 3.9\" /> <path d=\"m12.4 3.4 3.1 4\" /> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z\" />", "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\" />", "<path d=\"M2 10v3\" /> <path d=\"M6 6v11\" /> <path d=\"M10 3v18\" /> <path d=\"M14 8v7\" /> <path d=\"M18 5v13\" /> <path d=\"M22 10v3\" />", "<circle cx=\"12\" cy=\"12\" r=\"1\" /> <path d=\"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z\" /> <path d=\"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z\" />", "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />", "<path d=\"M7 20h10\" /> <path d=\"M10 20c5.5-2.5.8-6.4 3-10\" /> <path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\" /> <path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\" />", "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"m19 9-5 5-4-4-3 3\" />", "<path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z\" /> <path d=\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z\" /> <path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\" /> <path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" />", "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" /> <path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />", "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\" /> <path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\" />", "<circle cx=\"12\" cy=\"12\" r=\"3\" /> <circle cx=\"19\" cy=\"5\" r=\"2\" /> <circle cx=\"5\" cy=\"19\" r=\"2\" /> <path d=\"M10.4 21.9a10 10 0 0 0 9.941-15.416\" /> <path d=\"M13.5 2.1a10 10 0 0 0-9.841 15.416\" />", "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />", "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />"];
domains.forEach(([name, text], i) => {
  const b = document.createElement("button");
  b.className = "card";
  b.dataset.soon = name;
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[i]}</svg><span>${String(i + 1).padStart(2, "0")}</span><h3>${name}</h3><p>${text}</p>`;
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
let queued = false;
addEventListener("scroll", () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; onScroll(); });
}, { passive: true });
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
