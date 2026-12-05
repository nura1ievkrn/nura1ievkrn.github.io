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
  },
  {
    title: { en: "IIN / BIN Validator", kk: "ЖСН / БСН валидаторы", ru: "Валидатор ИИН / БИН" },
    description: {
      en: "A lightweight library that validates Kazakhstani IINs and BINs and extracts the date of birth and gender from an IIN.",
      kk: "ЖСН мен БСН-нің дұрыстығын тексеретін, ЖСН бойынша туған күн мен жынысты анықтайтын шағын кітапхана.",
      ru: "Компактная библиотека для проверки ИИН и БИН; по ИИН определяет дату рождения и пол."
    },
    tags: ["JavaScript", "npm"],
    status: "soon"
  },
  {
    title: { en: "Kazakh Latin Converter", kk: "Кирилл–латын түрлендіргіші", ru: "Конвертер казахской латиницы" },
    description: {
      en: "Converts Kazakh text between Cyrillic and the 2021 Latin alphabet. Available as a web app and a library.",
      kk: "Қазақ мәтінін кириллицадан 2021 жылғы латын әліпбиіне және керісінше көшіреді. Веб-қосымша және кітапхана түрінде қолжетімді.",
      ru: "Конвертирует казахский текст из кириллицы в латиницу (алфавит 2021 года) и обратно. Доступен как веб-приложение и библиотека."
    },
    tags: ["JavaScript", "Web"],
    status: "soon"
  },
  {
    title: { en: "UNT Practice Platform", kk: "ҰБТ-ға дайындық платформасы", ru: "Платформа подготовки к ЕНТ" },
    description: {
      en: "A free platform for practising for the Unified National Test, with questions contributed by the community.",
      kk: "ҰБТ-ға дайындалуға арналған тегін платформа. Сұрақтар базасын қолданушылардың өздері толықтырады.",
      ru: "Бесплатная платформа для подготовки к ЕНТ; базу вопросов пополняют сами пользователи."
    },
    tags: ["JavaScript", "Database"],
    status: "soon"
  },
  {
    title: { en: "Student Telegram Bot", kk: "Студенттерге арналған Telegram-бот", ru: "Telegram-бот для студентов" },
    description: {
      en: "A Telegram bot that helps students with class schedules and reminders.",
      kk: "Студенттерге сабақ кестесін көрсетіп, маңызды істерді еске салатын Telegram-бот.",
      ru: "Telegram-бот, который показывает расписание занятий и напоминает о важных делах."
    },
    tags: ["Python", "Telegram API"],
    status: "soon"
  }
];
