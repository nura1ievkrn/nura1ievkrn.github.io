// ===== ЖОБАЛАР ТІЗІМІ =====
// Жаңа жоба жасасаң, осы тізімге бір { ... } блогын қос — сайт өзі карточка шығарады.
// status: "live" — дайын, "soon" — әзірленуде.
// title мен description үш тілде: en, kk, ru.
// images: скриншоттар тізімі. Суретті images/projects/ папкасына салып, атын осында жаз.
//   Бірінші сурет карточканың мұқабасы болады, басқанда барлығы үлкейіп ашылады.

const PROJECTS = [
  {
    title: { en: "Portfolio Website", kk: "Портфолио сайты", ru: "Сайт-портфолио" },
    description: {
      en: "This website: a responsive dark design, live GitHub statistics, an interactive terminal and three languages. No frameworks.",
      kk: "Осы сайттың өзі: кез келген құрылғыға бейімделген қараңғы дизайн, нақты уақыттағы GitHub статистикасы, интерактивті терминал және үш тілдік нұсқа. Фреймворксіз жасалған.",
      ru: "Этот сайт: адаптивный тёмный дизайн, статистика GitHub в реальном времени, интерактивный терминал и три языка. Без фреймворков."
    },
    tags: ["HTML", "CSS", "JavaScript"],
    status: "live",
    images: ["images/projects/portfolio-1.png", "images/projects/portfolio-2.png"],
    demo: "https://nura1ievkrn.github.io",
    code: "https://github.com/nura1ievkrn/nura1ievkrn.github.io"
  }
];
