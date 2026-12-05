// ===== АУДАРМАЛАР (KAZ / RU / EN) =====
// HTML-дегі data-i18n="кілт" бар элементтер осы сөздіктен мәтін алады.
// Мәтінді өзгерту үшін тек осы файлды түзетсең жеткілікті.

const LANGS = [
  { code: "kk", label: "KAZ" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" }
];

const I18N = {
  en: {
    "nav.about": "About", "nav.skills": "Skills", "nav.experience": "Experience",
    "nav.projects": "Projects", "nav.education": "Education", "nav.contact": "Contact",

    "hero.hello": "Hi, I'm",
    "hero.lead": "I build back-end and front-end applications and automate workflows with AI. A background in design helps me create clear, polished interfaces.",
    "hero.btnProjects": "View projects", "hero.btnContact": "Contact me",

    "about.title": "About me",
    "about.p1": "I'm a 3rd-year <strong>Computer Engineering and Software</strong> student at <strong>L.N. Gumilyov Eurasian National University</strong> in Astana, Kazakhstan.",
    "about.p2": "My main interests are full-stack development and AI automation. I started out in design, which shapes how I approach user interfaces. Alongside my studies, I run the Oyan.tech tech-content project, where I automate short-video production with AI tools.",
    "stat.yearNum": "3rd", "stat.year": "year student",
    "stat.gpa": "GPA out of 4.0", "stat.tech": "languages &amp; technologies",

    "skills.title": "Skills", "skills.languages": "Languages", "skills.web": "Web",
    "skills.db": "Databases", "skills.tools": "Tools", "skills.ai": "AI tools",
    "skills.aiNote": "I use AI as a pair programmer for code review, debugging and learning new technologies, and to automate repetitive work. I understand every line of code I write.",

    "exp.title": "Experience",
    "e1.date": "Present", "e1.role": "Content Creator &amp; AI Automation",
    "e1.desc": "Run a tech-focused Instagram account. Built an AI-assisted workflow for short videos that covers scripting, voice-over generation and automated editing.",
    "e2.date": "1 year", "e2.role": "UNT Preparation Curator",
    "e2.desc": "Worked with school students for a year, supporting their preparation for the Unified National Test.",

    "projects.title": "Projects",

    "gh.title": "GitHub in numbers", "gh.repos": "Repositories", "gh.stars": "Stars",
    "gh.followers": "Followers", "gh.langs": "Languages across my repositories",
    "gh.live": "Live data from the GitHub API", "gh.error": "GitHub data is unavailable right now.",

    "edu.title": "Education",
    "edu.uni": "L.N. Gumilyov Eurasian National University",
    "edu.degree": "Bachelor's degree, Computer Engineering and Software",
    "cert.date": "July 2026",
    "cert.title": "AI-Sana, Stage 2: Intelligent Technologies and Entrepreneurial Thinking",
    "cert.desc": "135 academic hours. National program of the Ministry of Science and Higher Education of Kazakhstan.",
    "cert.view": "View certificate ↗",
    "langs.title": "Languages",
    "langs.kk": "Kazakh", "langs.kkLevel": "Native",
    "langs.ru": "Russian", "langs.ruLevel": "Conversational",
    "langs.en": "English", "langs.enLevel": "Elementary (A2)",

    "term.title": "Terminal", "term.hint": "Type <code>help</code> and press Enter.",

    "contact.title": "Contact",
    "contact.lead": "Open to internships and junior positions.",

    "footer.built": "Built from scratch with HTML, CSS and JavaScript",

    "p.live": "Live", "p.soon": "In progress", "p.demo": "Live demo ↗", "p.code": "Source code ↗",

    "menu": "Menu",
    roles: ["Computer Engineering Student", "Full-Stack Development", "AI Automation"]
  },

  kk: {
    "nav.about": "Мен туралы", "nav.skills": "Дағдылар", "nav.experience": "Тәжірибе",
    "nav.projects": "Жобалар", "nav.education": "Білім", "nav.contact": "Байланыс",

    "hero.hello": "Сәлеметсіз бе, мен —",
    "hero.lead": "Бэкенд пен фронтенд қосымшаларын әзірлеймін, жұмыс процестерін ЖИ көмегімен автоматтандырамын. Дизайн саласындағы тәжірибем түсінікті әрі көрікті интерфейс жасауға көмектеседі.",
    "hero.btnProjects": "Жобаларды көру", "hero.btnContact": "Хабарласу",

    "about.title": "Мен туралы",
    "about.p1": "<strong>Л.Н. Гумилев атындағы Еуразия ұлттық университетінің</strong> <strong>«Есептеу техникасы және бағдарламалық қамтамасыз ету»</strong> мамандығы бойынша 3-курста оқимын (Астана, Қазақстан).",
    "about.p2": "Негізгі қызығушылығым — full-stack әзірлеу және ЖИ арқылы автоматтандыру. Бұл салаға дизайннан келдім, сондықтан интерфейстің көрнекі жағына ерекше мән беремін. Оқумен қатар Oyan.tech технологиялық контент жобасын жүргіземін: қысқа видеоларды дайындау процесін ЖИ құралдарымен автоматтандырдым.",
    "stat.yearNum": "3", "stat.year": "курс",
    "stat.gpa": "GPA (4.0 шкаласы)", "stat.tech": "тіл мен технология",

    "skills.title": "Дағдылар", "skills.languages": "Бағдарламалау тілдері", "skills.web": "Веб",
    "skills.db": "Деректер базасы", "skills.tools": "Құралдар", "skills.ai": "ЖИ құралдары",
    "skills.aiNote": "ЖИ-ді бағдарламалаудағы көмекші ретінде пайдаланамын: кодты тексеру, қателерді табу, жаңа технологияларды үйрену және қайталанатын жұмысты автоматтандыру үшін. Жазған кодымның әр жолын түсінемін.",

    "exp.title": "Тәжірибе",
    "e1.date": "Қазіргі уақытта", "e1.role": "Контент жасаушы және ЖИ-автоматтандыру",
    "e1.desc": "Технология тақырыбындағы Instagram аккаунтын жүргіземін. Қысқа видеоларға арналған ЖИ негізіндегі жұмыс процесін құрдым: сценарий жазу, дауыс жасау және автоматты монтаж.",
    "e2.date": "1 жыл", "e2.role": "ҰБТ-ға дайындау кураторы",
    "e2.desc": "Бір жыл бойы мектеп оқушыларымен жұмыс істеп, оларды ҰБТ-ға дайындауға көмектестім.",

    "projects.title": "Жобалар",

    "gh.title": "GitHub көрсеткіштері", "gh.repos": "Репозиторийлер", "gh.stars": "Жұлдыздар",
    "gh.followers": "Жазылушылар", "gh.langs": "Репозиторийлердегі тілдер үлесі",
    "gh.live": "Деректер GitHub API арқылы нақты уақытта жүктеледі", "gh.error": "GitHub деректерін қазір жүктеу мүмкін емес.",

    "edu.title": "Білім",
    "edu.uni": "Л.Н. Гумилев атындағы Еуразия ұлттық университеті",
    "edu.degree": "Бакалавриат, «Есептеу техникасы және бағдарламалық қамтамасыз ету»",
    "cert.date": "2026 жылғы шілде",
    "cert.title": "AI-Sana, 2-кезең: «Интеллектуалды технологиялар және кәсіпкерлік ойлау»",
    "cert.desc": "135 академиялық сағат. ҚР Ғылым және жоғары білім министрлігінің ұлттық бағдарламасы.",
    "cert.view": "Сертификатты көру ↗",
    "langs.title": "Тілдер",
    "langs.kk": "Қазақ тілі", "langs.kkLevel": "Ана тілі",
    "langs.ru": "Орыс тілі", "langs.ruLevel": "Ауызекі сөйлеу деңгейі",
    "langs.en": "Ағылшын тілі", "langs.enLevel": "Бастапқы деңгей (A2)",

    "term.title": "Терминал", "term.hint": "<code>help</code> деп жазып, Enter пернесін басыңыз.",

    "contact.title": "Байланыс",
    "contact.lead": "Тағылымдама мен junior-әзірлеуші қызметі бойынша ұсыныстарды қарастыруға дайынмын.",

    "footer.built": "HTML, CSS және JavaScript-пен нөлден бастап жазылған",

    "p.live": "Іске қосылған", "p.soon": "Әзірленуде", "p.demo": "Сайтты ашу ↗", "p.code": "Бастапқы код ↗",

    "menu": "Мәзір",
    roles: ["Есептеу техникасы студенті", "Full-stack әзірлеу", "ЖИ-автоматтандыру"]
  },

  ru: {
    "nav.about": "Обо мне", "nav.skills": "Навыки", "nav.experience": "Опыт",
    "nav.projects": "Проекты", "nav.education": "Образование", "nav.contact": "Контакты",

    "hero.hello": "Здравствуйте, я —",
    "hero.lead": "Разрабатываю бэкенд и фронтенд приложений, автоматизирую рабочие процессы с помощью ИИ. Опыт в дизайне помогает мне делать понятные и аккуратные интерфейсы.",
    "hero.btnProjects": "Смотреть проекты", "hero.btnContact": "Связаться",

    "about.title": "Обо мне",
    "about.p1": "Студент 3-го курса <strong>Евразийского национального университета имени Л.Н. Гумилёва</strong> (Астана, Казахстан), специальность <strong>«Вычислительная техника и программное обеспечение»</strong>.",
    "about.p2": "Основные интересы — full-stack разработка и автоматизация с помощью ИИ. В IT я пришёл из дизайна, поэтому уделяю особое внимание визуальной стороне интерфейсов. Параллельно с учёбой веду технологический контент-проект Oyan.tech, где автоматизировал производство коротких видео с помощью ИИ-инструментов.",
    "stat.yearNum": "3", "stat.year": "курс",
    "stat.gpa": "GPA (из 4.0)", "stat.tech": "языков и технологий",

    "skills.title": "Навыки", "skills.languages": "Языки программирования", "skills.web": "Веб",
    "skills.db": "Базы данных", "skills.tools": "Инструменты", "skills.ai": "Инструменты ИИ",
    "skills.aiNote": "Использую ИИ как помощника в программировании: для ревью кода, отладки, изучения новых технологий и автоматизации рутинных задач. При этом понимаю каждую строку своего кода.",

    "exp.title": "Опыт",
    "e1.date": "Настоящее время", "e1.role": "Контент-мейкер и ИИ-автоматизация",
    "e1.desc": "Веду Instagram-аккаунт о технологиях. Построил процесс производства коротких видео на основе ИИ: написание сценария, генерация озвучки и автоматический монтаж.",
    "e2.date": "1 год", "e2.role": "Куратор по подготовке к ЕНТ",
    "e2.desc": "В течение года работал со школьниками, помогая им готовиться к ЕНТ.",

    "projects.title": "Проекты",

    "gh.title": "GitHub в цифрах", "gh.repos": "Репозитории", "gh.stars": "Звёзды",
    "gh.followers": "Подписчики", "gh.langs": "Языки в моих репозиториях",
    "gh.live": "Данные загружаются из GitHub API в реальном времени", "gh.error": "Не удалось загрузить данные GitHub.",

    "edu.title": "Образование",
    "edu.uni": "Евразийский национальный университет имени Л.Н. Гумилёва",
    "edu.degree": "Бакалавриат, «Вычислительная техника и программное обеспечение»",
    "cert.date": "Июль 2026",
    "cert.title": "AI-Sana, 2-й этап: «Интеллектуальные технологии и предпринимательское мышление»",
    "cert.desc": "135 академических часов. Национальная программа Министерства науки и высшего образования РК.",
    "cert.view": "Открыть сертификат ↗",
    "langs.title": "Языки",
    "langs.kk": "Казахский", "langs.kkLevel": "Родной",
    "langs.ru": "Русский", "langs.ruLevel": "Разговорный",
    "langs.en": "Английский", "langs.enLevel": "Начальный (A2)",

    "term.title": "Терминал", "term.hint": "Введите <code>help</code> и нажмите Enter.",

    "contact.title": "Контакты",
    "contact.lead": "Рассматриваю предложения о стажировке и junior-позициях.",

    "footer.built": "Сделано с нуля на HTML, CSS и JavaScript",

    "p.live": "Запущен", "p.soon": "В разработке", "p.demo": "Открыть сайт ↗", "p.code": "Исходный код ↗",

    "menu": "Меню",
    roles: ["Студент-программист", "Full-stack разработка", "ИИ-автоматизация"]
  }
};
