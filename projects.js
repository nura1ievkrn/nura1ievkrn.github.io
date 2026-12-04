// ===== ЖОБАЛАР ТІЗІМІ =====
// Жаңа жоба жасасаң, осы тізімге бір { ... } блогын қос — сайт өзі карточка шығарады.
// status: "live" — дайын, "soon" — жасалып жатыр.
// title мен description екі тілде: en (English) және kk (Қазақша).

const PROJECTS = [
  {
    title: { en: "Portfolio Website", kk: "Портфолио сайты" },
    description: {
      en: "This site. Dark minimal design, smooth animations, live GitHub stats, an interactive terminal and EN/KK languages — no frameworks.",
      kk: "Осы сайт. Қараңғы минимализм, анимациялар, GitHub-тың тірі статистикасы, интерактивті терминал және екі тіл — фреймворксіз."
    },
    tags: ["HTML", "CSS", "JavaScript"],
    status: "live",
    demo: "https://nura1ievkrn.github.io",
    code: "https://github.com/nura1ievkrn/nura1ievkrn.github.io"
  },
  {
    title: { en: "IIN / BIN Validator", kk: "ЖСН / БСН валидаторы" },
    description: {
      en: "A tiny library that validates Kazakhstan IIN and BIN numbers and extracts birth date and gender.",
      kk: "Қазақстандық ЖСН мен БСН нөмірлерін тексеріп, туған күн мен жынысты анықтайтын шағын кітапхана."
    },
    tags: ["JavaScript", "npm"],
    status: "soon"
  },
  {
    title: { en: "Qazaq Latin Converter", kk: "Қазақ латын конвертері" },
    description: {
      en: "Convert Kazakh text between Cyrillic and the 2021 Latin alphabet — web app and library.",
      kk: "Қазақ мәтінін кириллицадан 2021 жылғы латын әліпбиіне және кері аударады: сайт және кітапхана."
    },
    tags: ["JavaScript", "Web"],
    status: "soon"
  },
  {
    title: { en: "ENT Quiz", kk: "ҰБТ квизі" },
    description: {
      en: "Free practice platform for the Unified National Testing with open, community-added questions.",
      kk: "ҰБТ-ға дайындалуға арналған тегін платформа, сұрақтарды кез келген адам қоса алады."
    },
    tags: ["JavaScript", "Database"],
    status: "soon"
  },
  {
    title: { en: "Telegram Bot", kk: "Telegram-бот" },
    description: {
      en: "A useful everyday Telegram bot for students — schedules and reminders.",
      kk: "Студенттерге арналған күнделікті бот: сабақ кестесі және еске салғыштар."
    },
    tags: ["Python", "Telegram API"],
    status: "soon"
  }
];
