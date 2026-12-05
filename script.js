// =====================================================
//  ПОРТФОЛИО СКРИПТІ — әр бөлім түсініктемемен
// =====================================================

const GITHUB_USER = "nura1ievkrn";

// ===== 0. КӨМЕКШІ ФУНКЦИЯЛАР =====
// localStorage кей браузерлерде қате береді, сондықтан try/catch ішінде
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};

// Санды 0-ден мақсатқа дейін біртіндеп өсіру (count-up анимациясы)
function countUp(el, target, ms = 1200) {
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / ms, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); // ease-out
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ===== 1. ТІЛ (KAZ / RU / EN) =====
let lang = store.get("lang");
if (!I18N[lang]) lang = "en";
const t = key => I18N[lang][key] ?? key;   // кілт бойынша аударма алу

// LANGS тізімінен (i18n.js) тіл батырмаларын жасаймыз
const langSwitch = document.getElementById("lang-switch");
LANGS.forEach(({ code, label }) => {
  const b = document.createElement("button");
  b.textContent = label;
  b.dataset.lang = code;
  b.addEventListener("click", () => setLang(code));
  langSwitch.appendChild(b);
});

function setLang(code) {
  lang = code;
  store.set("lang", lang);
  applyLang();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.innerHTML = t(el.dataset.i18n);
  });
  langSwitch.querySelectorAll("button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
    b.setAttribute("aria-pressed", b.dataset.lang === lang);
  });
  renderProjects();
  restartTyping();
}

// ===== 1.1 ТЕЛЕФОН МӘЗІРІ (burger) =====
const header = document.querySelector(".nav");
const burger = document.getElementById("burger");
burger.addEventListener("click", () => {
  const open = header.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
// Сілтемені басқанда мәзір жабылады
document.querySelectorAll(".nav nav a").forEach(a =>
  a.addEventListener("click", () => { header.classList.remove("open"); burger.setAttribute("aria-expanded", false); })
);

// ===== 2. ЖОБА КАРТОЧКАЛАРЫ =====
const grid = document.getElementById("projects-grid");
let revealReady = false;

function renderProjects() {
  grid.innerHTML = "";
  PROJECTS.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "card project reveal" + (revealReady ? " visible" : "");
    card.style.setProperty("--d", i + 1);

    const links = [];
    if (p.demo) links.push(`<a href="${p.demo}" target="_blank" rel="noopener">${t("p.demo")}</a>`);
    if (p.code) links.push(`<a href="${p.code}" target="_blank" rel="noopener">${t("p.code")}</a>`);

    // Скриншот бар болса — мұқаба ретінде көрсетеміз
    const cover = p.images && p.images.length
      ? `<button class="cover" data-project="${i}" aria-label="${p.title[lang]}">
           <img src="${p.images[0]}" alt="${p.title[lang]}" loading="lazy">
           ${p.images.length > 1 ? `<span class="cover-count">1 / ${p.images.length}</span>` : ""}
         </button>`
      : "";

    card.innerHTML = cover + `
      <span class="badge ${p.status}">${p.status === "live" ? t("p.live") : t("p.soon")}</span>
      <h3>${p.title[lang]}</h3>
      <p>${p.description[lang]}</p>
      <ul class="tags">${p.tags.map(tag => `<li>${tag}</li>`).join("")}</ul>
      ${links.length ? `<div class="links">${links.join("")}</div>` : ""}
    `;
    grid.appendChild(card);
  });
}

// ===== 2.1 LIGHTBOX: скриншоттарды үлкейтіп көру =====
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
let lbImages = [], lbIndex = 0, lbTitle = "";

function showLb() {
  lbImg.src = lbImages[lbIndex];
  lbCap.textContent = `${lbTitle} · ${lbIndex + 1} / ${lbImages.length}`;
  lb.classList.toggle("single", lbImages.length < 2);
}
function openLb(project) {
  lbImages = project.images; lbIndex = 0; lbTitle = project.title[lang];
  showLb();
  lb.hidden = false;
  requestAnimationFrame(() => lb.classList.add("show"));
  document.body.style.overflow = "hidden";
}
function closeLb() {
  lb.classList.remove("show");
  document.body.style.overflow = "";
  setTimeout(() => { lb.hidden = true; }, 250);
}
function stepLb(d) { lbIndex = (lbIndex + d + lbImages.length) % lbImages.length; showLb(); }

grid.addEventListener("click", e => {
  const btn = e.target.closest(".cover");
  if (btn) openLb(PROJECTS[btn.dataset.project]);
});
lb.querySelector(".lb-close").addEventListener("click", closeLb);
lb.querySelector(".lb-prev").addEventListener("click", () => stepLb(-1));
lb.querySelector(".lb-next").addEventListener("click", () => stepLb(1));
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
});

// ===== 3. ЖАЗЫЛЫП ЖАТҚАН МӘТІН (typing effect) =====
const typed = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false, typingTimer;

function type() {
  const roles = t("roles");
  const word = roles[roleIndex % roles.length];
  typed.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) charIndex++;                   // әріп қосу
  else if (deleting && charIndex > 0) charIndex--;                         // әріп өшіру
  else if (!deleting) { deleting = true; typingTimer = setTimeout(type, 1600); return; } // кідіріс
  else { deleting = false; roleIndex++; }                                  // келесі сөз

  typingTimer = setTimeout(type, deleting ? 40 : 80);
}
function restartTyping() {
  clearTimeout(typingTimer);
  roleIndex = 0; charIndex = 0; deleting = false;
  type();
}

// ===== 4. SCROLL REVEAL =====
// IntersectionObserver элемент экранға кірген сәтті бақылайды
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// ===== 5. GITHUB ТІРІ СТАТИСТИКАСЫ =====
// GitHub API ашық, кілтсіз жұмыс істейді (сағатына 60 сұрау)
async function loadGitHub() {
  const langsBox = document.getElementById("gh-langs");
  try {
    const [user, repos] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`).then(r => r.json()),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`).then(r => r.json())
    ]);
    if (!Array.isArray(repos)) throw new Error("API limit");

    const stars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
    countUp(document.getElementById("gh-repos"), user.public_repos);
    countUp(document.getElementById("gh-stars"), stars);
    countUp(document.getElementById("gh-followers"), user.followers);

    // Әр репозиторийдің негізгі тілін санап, пайызға айналдырамыз
    const counts = {};
    repos.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;

    langsBox.innerHTML = Object.entries(counts)
      .sort((a, b) => b[1] - a[1]).slice(0, 5)
      .map(([name, n]) => {
        const pct = Math.round(n / total * 100);
        return `<div class="bar"><span>${name}</span><span>${pct}%</span>
                  <div class="track"><div class="fill" style="--w:${pct}%"></div></div></div>`;
      }).join("");
    requestAnimationFrame(() => langsBox.classList.add("go")); // жолақтар толып шығады
  } catch {
    langsBox.innerHTML = `<p>${t("gh.error")}</p>`;
  }
}

// ===== 6. ИНТЕРАКТИВТІ ТЕРМИНАЛ =====
const out = document.getElementById("term-out");
const input = document.getElementById("term-in");
const history = [];
let historyPos = 0;

const COMMANDS = {
  help: () => `Available commands:
  whoami     who is Ali
  about      short bio
  skills     tech stack
  projects   list of projects
  contact    how to reach me
  education  education and certificates
  github     open my GitHub
  lang       switch language (KAZ / RU / EN)
  date       current date
  clear      clear the screen`,
  whoami: () => "Kayrali Nuraliyev — Computer Engineering student, L.N. Gumilyov ENU, Astana",
  about: () => "3rd-year Computer Engineering and Software student (GPA 3.67/4.0).\nInterests: full-stack development and AI automation.",
  skills: () => "JavaScript · Python · C++ · C · C# · Java · HTML/CSS · ASP.NET · PostgreSQL · SQL Server · Git",
  projects: () => PROJECTS.map(p => `${p.status === "live" ? "[live]" : "[soon]"} ${p.title.en}`).join("\n"),
  education: () => "L.N. Gumilyov ENU — Computer Engineering and Software, 2024–2028, GPA 3.67/4.0\nAI-Sana, Stage 2 — 135 academic hours, July 2026",
  contact: () => "email:    nmukhamedali8@gmail.com\ntelegram: @nura1iev_krn\nlinkedin: /in/kayrali-nuraliyev-9852243b0",
  github: () => { window.open(`https://github.com/${GITHUB_USER}`, "_blank"); return "Opening GitHub..."; },
  lang: () => {
    const codes = LANGS.map(l => l.code);
    setLang(codes[(codes.indexOf(lang) + 1) % codes.length]);
    return `Language: ${LANGS.find(l => l.code === lang).label}`;
  },
  date: () => new Date().toString(),
  sudo: () => "Permission denied.\nBut you can always reach me: nmukhamedali8@gmail.com",
  clear: () => { out.innerHTML = ""; return null; }
};

function print(text, cls = "") {
  const line = document.createElement("pre");
  line.className = cls;
  line.textContent = text;
  out.appendChild(line);
  out.scrollTop = out.scrollHeight;
}

input.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    const raw = input.value.trim();
    input.value = "";
    if (!raw) return;
    history.push(raw); historyPos = history.length;
    print(`ali@portfolio:~$ ${raw}`, "cmd");
    const name = raw.split(" ")[0].toLowerCase();
    const result = COMMANDS[name] ? COMMANDS[name]() : `command not found: ${name}. Type 'help'.`;
    if (result) print(result);
  }
  // ↑ / ↓ — бұрынғы командалар тарихы
  if (e.key === "ArrowUp" && historyPos > 0) { input.value = history[--historyPos]; e.preventDefault(); }
  if (e.key === "ArrowDown") { historyPos = Math.min(historyPos + 1, history.length); input.value = history[historyPos] || ""; }
});

print("Welcome! Type 'help' to see available commands.", "muted");

// ===== 7. ТЫШҚАН АРТЫНАН ЖҮРЕТІН ЖАРЫҚ =====
document.addEventListener("mousemove", e => {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});

// ===== 8. НАВИГАЦИЯ: көлеңке және белсенді бөлім =====
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav nav a");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
  let current = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

// ===== 9. ІСКЕ ҚОСУ =====
document.getElementById("year").textContent = new Date().getFullYear();
applyLang();
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
revealReady = true;
loadGitHub();
