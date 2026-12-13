// ===== ЖОБАЛАР ТІЗІМІ =====
// Жаңа жоба жасасаң, осы тізімге бір { ... } блогын қос — сайт өзі карточка шығарады.
// status: "live" — дайын, "soon" — әзірленуде.
// title мен description үш тілде: en, kk, ru.
// images: скриншоттар тізімі. Суретті images/projects/ папкасына салып, атын осында жаз.
//   Бірінші сурет карточканың мұқабасы болады, басқанда барлығы үлкейіп ашылады.

const PROJECTS = [
  {
    title: { en: "JOLAQY", kk: "JOLAQY", ru: "JOLAQY" },
    description: {
      en: "A free web tool for intercity trips in Kazakhstan: splits the fare fairly between passengers so the driver still earns, prices parcels sent with a driver, and compares the price with the market. Searches any town or village, picks the trip date and time, and warns about snow and ice on the road. Works on any phone, in Kazakh and Russian.",
      kk: "Қалааралық сапарға арналған тегін веб-құрал: жол ақысын жолаушылар арасында әділ бөледі, жүргізуші де пайда табады. Жүргізушімен жіберілетін сәлемдеменің бағасын есептеп, нарықтағы бағамен салыстырады. Кез келген қала мен ауылды табады, сапар күні мен уақытын таңдатады, жолдағы қар мен көктайғақ туралы ескертеді. Кез келген телефонда, қазақша және орысша.",
      ru: "Бесплатный веб-сервис для поездок между городами Казахстана: честно делит стоимость между пассажирами так, чтобы водитель тоже зарабатывал, считает цену посылки и сравнивает её с рынком. Находит любой город и село, даёт выбрать дату и время, предупреждает о снеге и гололёде в пути. Работает на любом телефоне, на казахском и русском."
    },
    tags: ["JavaScript", "PWA", "OpenStreetMap", "Open-Meteo", "GitHub Pages"],
    status: "live",
    images: ["images/projects/jolaqy-1.png", "images/projects/jolaqy-2.png"],
    demo: "https://nura1ievkrn.github.io/jolaky/",
    code: "https://github.com/nura1ievkrn/jolaky"
  },
  {
    title: { en: "Grades+", kk: "Grades+", ru: "Grades+" },
    description: {
      en: "Browser extension and bookmark tool for the Platonus gradebook at ENU: exam score targets, admission forecast and stipend radar. Works on phone and computer, no password, three languages. Formulas match Platonus in 7 of 7 subjects.",
      kk: "ЕҰУ-дің Platonus журналына арналған кеңейтім мен бетбелгі: емтихан балы, допуск болжамы және стипендия радары. Телефонда да, компьютерде де жұмыс істейді, пароль сұрамайды, үш тілде. Формулалар Platonus-пен 7 пәннің 7-уінде дәл сәйкес келеді.",
      ru: "Расширение и закладка для журнала Platonus в ЕНУ: баллы на экзамен, прогноз допуска и радар стипендии. Работает на телефоне и компьютере, без пароля, на трёх языках. Формулы совпадают с Platonus в 7 из 7 дисциплин."
    },
    tags: ["JavaScript", "Chrome Extension", "Node.js tests", "GitHub Pages"],
    status: "live",
    images: ["images/projects/grades-plus-1.png", "images/projects/grades-plus-2.png"],
    demo: "https://nura1ievkrn.github.io/grades-plus/",
    code: "https://github.com/nura1ievkrn/grades-plus"
  },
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
