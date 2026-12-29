const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
document.documentElement.classList.add("js");
const domainGroups = [
  {
    name: "Software and digital infrastructure",
    domains: [
      {
        slug: "app",
        name: "Applications",
        description:
          "Central platform for applications developed by RGN Laboratory.",
        topics: [
          "Web applications",
          "Desktop software",
          "Mobile applications",
          "Scientific calculators and utilities",
          "Interactive tools and visualizers",
          "Application releases and updates",
        ],
      },
      {
        slug: "api",
        name: "APIs and Backend Services",
        description: "Backend infrastructure and programmable interfaces.",
        topics: [
          "REST APIs and GraphQL",
          "Authentication and authorization",
          "API documentation",
          "Webhooks and integrations",
          "Backend services and microservices",
          "API testing and developer endpoints",
        ],
      },
      {
        slug: "cloud",
        name: "Cloud and Infrastructure",
        description:
          "Computing infrastructure, deployment and distributed systems.",
        topics: [
          "Cloud computing",
          "DevOps and CI/CD",
          "Containers and Kubernetes",
          "Distributed systems",
          "Virtualization",
          "Server infrastructure and monitoring",
          "Storage and infrastructure automation",
        ],
      },
      {
        slug: "cyber",
        name: "Cybersecurity",
        description:
          "Cybersecurity research, defensive technologies and security engineering.",
        topics: [
          "Network and application security",
          "Ethical hacking and penetration testing",
          "Cryptography",
          "Digital forensics",
          "Malware analysis and threat intelligence",
          "Security auditing",
          "Privacy and data protection",
        ],
      },
      {
        slug: "dev",
        name: "Software Development",
        description:
          "Programming, software engineering and developer productivity.",
        topics: [
          "C, C++, Java, Python and JavaScript",
          "Frontend and backend development",
          "Software architecture and design patterns",
          "Compilers and programming languages",
          "Operating systems and systems programming",
          "Developer tools and libraries",
          "Open-source software projects",
        ],
      },
    ],
  },
  {
    name: "Computing and engineering technologies",
    domains: [
      {
        slug: "ai",
        name: "Artificial Intelligence",
        description:
          "Machine learning, intelligent systems and computational intelligence.",
        topics: [
          "Machine learning and deep learning",
          "Generative AI and large language models",
          "Computer vision and NLP",
          "Reinforcement learning",
          "AI agents and autonomous software",
          "MLOps and model deployment",
          "Data science and predictive analytics",
        ],
      },
      {
        slug: "robotics",
        name: "Robotics and Automation",
        description:
          "Intelligent machines, autonomous systems and automation technologies.",
        topics: [
          "Industrial and service robotics",
          "Robot kinematics and dynamics",
          "Autonomous navigation and SLAM",
          "Drones and unmanned systems",
          "Robot operating systems (ROS)",
          "Computer vision for robotics",
          "Robotic control and simulation",
        ],
      },
      {
        slug: "engineering",
        name: "Engineering Systems",
        description:
          "Engineering design, analysis, manufacturing and physical systems.",
        topics: [
          "Mechanical engineering",
          "Electrical engineering",
          "Industrial engineering",
          "Mechatronics",
          "Manufacturing and production",
          "CAD, CAE and engineering simulation",
          "Thermodynamics and fluid mechanics",
          "Control systems and power engineering",
        ],
      },
      {
        slug: "hardware",
        name: "Electronics and Hardware",
        description:
          "Electronic systems, computing hardware and embedded technologies.",
        topics: [
          "Digital and analog electronics",
          "Embedded systems and microcontrollers",
          "PCB design and prototyping",
          "Computer architecture and processors",
          "FPGA and hardware description languages",
          "Semiconductor technology",
          "Sensors and IoT devices",
          "Electronic instrumentation",
        ],
      },
      {
        slug: "graphics",
        name: "Computer Graphics and Visualization",
        description: "Graphics programming and interactive visual computing.",
        topics: [
          "OpenGL, Vulkan and DirectX",
          "Real-time rendering",
          "Ray tracing and path tracing",
          "3D modelling and visualization",
          "Animation systems and physics engines",
          "Virtual and augmented reality",
          "Scientific visualization",
          "GPU computing and shaders",
        ],
      },
    ],
  },
  {
    name: "Products and creative technologies",
    domains: [
      {
        slug: "store",
        name: "Store",
        description:
          "A marketplace for RGN Laboratory products and resources.",
        topics: [
          "Software products and licenses",
          "Digital downloads",
          "Educational resources and e-books",
          "Engineering and electronics products",
          "Creative assets and digital resources",
          "Product information and purchasing",
        ],
      },
      {
        slug: "studios",
        name: "RGN Studios",
        description:
          "Creative production, visual storytelling and digital media.",
        topics: [
          "2D and 3D animation",
          "Film and short-film production",
          "CGI and visual effects",
          "Motion graphics",
          "3D modelling and rendering",
          "Digital cinematography",
          "Creative storytelling and production",
        ],
      },
      {
        slug: "games",
        name: "Game Development",
        description:
          "Game technology, interactive entertainment and game engineering.",
        topics: [
          "PC and mobile games",
          "Game engines and frameworks",
          "Gameplay programming",
          "Game physics and AI",
          "Multiplayer and networking",
          "Level design and procedural generation",
          "Interactive simulations",
        ],
      },
      {
        slug: "comics",
        name: "Comics and Digital Art",
        description:
          "Illustration, comics and visual storytelling.",
        topics: [
          "Original comics and manga",
          "Character design",
          "Digital illustration",
          "Concept art",
          "Storyboarding",
          "Graphic novels",
          "Visual narratives",
        ],
      },
      {
        slug: "audio",
        name: "Music and Audio",
        description:
          "Music production, sound engineering and audio technologies.",
        topics: [
          "Original music composition",
          "Music production and mastering",
          "Sound design and effects",
          "Digital audio processing",
          "Podcasts and audiobooks",
          "Audio programming and synthesis",
          "Speech and voice technologies",
        ],
      },
    ],
  },
  {
    name: "Science and advanced research",
    domains: [
      {
        slug: "science",
        name: "Fundamental and Applied Sciences",
        description:
          "Scientific knowledge, experimentation and computational science.",
        topics: [
          "Mathematics and applied mathematics",
          "Physics and astrophysics",
          "Chemistry and chemical science",
          "Biology and life sciences",
          "Astronomy and planetary science",
          "Scientific computing",
          "Experimental science",
          "Computational modelling",
        ],
      },
      {
        slug: "biotech",
        name: "Biotechnology and Bioinformatics",
        description: "Biological engineering and biotechnology research.",
        topics: [
          "Molecular biology and genetics",
          "Genetic engineering",
          "Bioinformatics",
          "Computational biology",
          "Synthetic biology",
          "Microbiology",
          "Agricultural biotechnology",
          "Bioprocess engineering",
        ],
      },
      {
        slug: "quantum",
        name: "Quantum Technologies",
        description:
          "Quantum information science and emerging quantum systems.",
        topics: [
          "Quantum computing",
          "Quantum algorithms",
          "Quantum information theory",
          "Quantum cryptography",
          "Quantum simulation",
          "Quantum communication",
          "Quantum hardware and control",
        ],
      },
      {
        slug: "space",
        name: "Aerospace and Space Technology",
        description:
          "Space exploration, aerospace engineering and satellite systems.",
        topics: [
          "Aerospace engineering",
          "Orbital mechanics",
          "Satellite technology",
          "Spacecraft systems",
          "Rocket propulsion",
          "Space robotics",
          "Remote sensing",
          "Space science and astronomy applications",
        ],
      },
      {
        slug: "research",
        name: "Research and Publications",
        description:
          "Original research, experimentation and scientific contributions.",
        topics: [
          "Research projects and investigations",
          "Scientific papers and preprints",
          "Technical reports",
          "Experimental results and datasets",
          "Research prototypes",
          "Literature reviews",
          "Research collaborations",
          "Reproducible experiments",
        ],
      },
    ],
  },
  {
    name: "Education, business and financial technologies",
    domains: [
      {
        slug: "learn",
        name: "Learning and Education",
        description:
          "General education and structured learning resources.",
        topics: [
          "Mathematics, science and engineering lessons",
          "Programming tutorials",
          "Computer science education",
          "Courses and learning paths",
          "Technical articles and educational videos",
          "E-books and study materials",
          "Practical exercises and demonstrations",
        ],
      },
      {
        slug: "community",
        name: "Community and Collaboration",
        description:
          "A place for developers, researchers, learners and contributors.",
        topics: [
          "Open-source collaboration",
          "Developer and research communities",
          "Discussions and knowledge sharing",
          "Technical events and workshops",
          "Hackathons and competitions",
          "Community projects",
          "Contributor programmes",
        ],
      },
      {
        slug: "business",
        name: "Business and Innovation",
        description:
          "Business technology, entrepreneurship and organizational innovation.",
        topics: [
          "Business intelligence",
          "Enterprise software",
          "Business automation",
          "Startup development",
          "Product and project management",
          "Operations and supply-chain technology",
          "Business analytics and strategy",
          "Digital transformation",
        ],
      },
      {
        slug: "finance",
        name: "Finance and Financial Technology",
        description:
          "Financial computing, FinTech and quantitative financial engineering.",
        topics: [
          "Quantitative and computational finance",
          "Algorithmic trading",
          "High-frequency trading (HFT)",
          "Low-latency C++ systems",
          "Financial modelling and derivatives",
          "Portfolio optimization and risk analytics",
          "Market microstructure",
          "Investment and banking technology",
          "Financial machine learning",
          "Payment systems and blockchain finance",
        ],
      },
      {
        slug: "agri",
        name: "Agriculture and Agricultural Technology",
        description:
          "Modern agriculture, farming innovation and agricultural engineering.",
        topics: [
          "Precision and smart agriculture",
          "Agricultural automation and robotics",
          "Soil and crop monitoring",
          "Irrigation technologies",
          "Greenhouse and hydroponic systems",
          "Agricultural drones",
          "Farm management software",
          "Agricultural data analytics",
          "Sustainable farming",
        ],
      },
      {
        slug: "exams",
        name: "Competitive Examination Preparation",
        description:
          "Structured preparation for academic, professional and government examinations.",
        topics: [
          "JEE and NEET",
          "UPSC and State PSC examinations",
          "TNPSC",
          "SSC and Banking examinations",
          "Railway examinations",
          "GATE and ESE",
          "Defence examinations: NDA, CDS and AFCAT",
          "CUET and other entrance examinations",
          "GRE, GMAT, IELTS and SAT",
          "Mock tests, question banks and previous-year papers",
          "Practice exercises, solutions and performance tracking",
        ],
      },
    ],
  },
];

const grid = $("#grid");
let domainNumber = 0;
domainGroups.forEach(({ name, domains }) => {
  const heading = document.createElement("h3");
  heading.className = "domain-group-title";
  heading.textContent = name;
  grid.append(heading);

  domains.forEach((domain) => {
    domainNumber += 1;
    const url = `https://${domain.slug}.rgnlabs.in`;
    const card = document.createElement("a");
    card.className = "card";
    card.href = url;

    const icon = document.createElement("img");
    icon.className = "domain-icon";
    icon.src = `/assets/domains/${domain.slug}.png`;
    icon.alt = "";
    icon.loading = "lazy";
    icon.decoding = "async";

    const cardHead = document.createElement("div");
    cardHead.className = "domain-card-head";

    const number = document.createElement("span");
    number.className = "domain-number";
    number.textContent = String(domainNumber).padStart(2, "0");
    number.setAttribute("aria-hidden", "true");

    cardHead.append(icon, number);

    const title = document.createElement("h4");
    title.textContent = domain.name;

    const host = document.createElement("span");
    host.className = "domain-host";
    host.textContent = `${domain.slug}.rgnlabs.in`;

    const description = document.createElement("p");
    description.textContent = domain.description;

    const topics = document.createElement("ul");
    topics.className = "domain-topics";
    domain.topics.forEach((topic) => {
      const item = document.createElement("li");
      item.textContent = topic;
      topics.append(item);
    });

    const visit = document.createElement("span");
    visit.className = "domain-visit";
    visit.textContent = "Explore domain";

    card.append(cardHead, title, host, description, topics, visit);
    grid.append(card);
    $("#flist").insertAdjacentHTML(
      "beforeend",
      `<li><a href="${url}">${domain.name}</a></li>`,
    );
  });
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
