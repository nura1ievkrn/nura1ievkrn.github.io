// ===== 1. ЖОБА КАРТОЧКАЛАРЫН ЖАСАУ =====
// projects.js ішіндегі PROJECTS тізімінен әр жобаға HTML карточка құрамыз.
const grid = document.getElementById("projects-grid");

PROJECTS.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "card project reveal";
  card.style.setProperty("--d", i + 1);

  const links = [];
  if (p.demo) links.push(`<a href="${p.demo}" target="_blank" rel="noopener">Live demo ↗</a>`);
  if (p.code) links.push(`<a href="${p.code}" target="_blank" rel="noopener">Code ↗</a>`);

  card.innerHTML = `
    <span class="badge ${p.status}">${p.status === "live" ? "● Live" : "In progress"}</span>
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
    ${links.length ? `<div class="links">${links.join("")}</div>` : ""}
  `;
  grid.appendChild(card);
});

// Дайын жобалар санын «About» бөліміне жазамыз
document.getElementById("projects-count").textContent =
  PROJECTS.filter(p => p.status === "live").length;

// ===== 2. ЖАЗЫЛЫП ЖАТҚАН МӘТІН (typing effect) =====
const roles = [
  "Software Engineering Student",
  "Web Developer",
  "Open Source Builder",
  "Hackathon Enthusiast"
];
const typed = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = roles[roleIndex];
  typed.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) charIndex++;        // әріп қосу
  else if (deleting && charIndex > 0) charIndex--;              // әріп өшіру
  else if (!deleting) { deleting = true; return setTimeout(type, 1600); } // сөз толық — кідіріс
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }  // келесі сөз

  setTimeout(type, deleting ? 40 : 80);
}
type();

// ===== 3. SCROLL REVEAL =====
// IntersectionObserver элемент экранға кірген сәтті бақылайды.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // бір рет шықса жеткілікті
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== 4. ТЫШҚАН АРТЫНАН ЖҮРЕТІН ЖАРЫҚ =====
document.addEventListener("mousemove", e => {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});

// ===== 5. НАВИГАЦИЯ: көлеңке және белсенді бөлім =====
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav nav a");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);

  let current = "";
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

// ===== 6. FOOTER ЖЫЛЫ =====
document.getElementById("year").textContent = new Date().getFullYear();
