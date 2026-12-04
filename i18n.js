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
    "nav.about": "About", "nav.skills": "Skills", "nav.projects": "Projects",
    "nav.journey": "Journey", "nav.terminal": "Terminal", "nav.contact": "Contact",

    "hero.hello": "Hi, I'm",
    "hero.lead": "I build web apps and tools that solve real problems. Currently focused on open source and hackathons.",
    "hero.btnProjects": "View projects", "hero.btnContact": "Contact me",

    "about.title": "About me",
    "about.p1": "I'm a 3rd-year <strong>Computer Engineering and Software</strong> student at <strong>L.N. Gumilyov Eurasian National University</strong> in Astana, Kazakhstan.",
    "about.p2": "I enjoy turning ideas into working products — from databases and back-end logic to clean, fast interfaces. My goal is to build open-source tools that people actually use, compete in hackathons and grow as an engineer in a strong team.",
    "stat.yearNum": "3rd", "stat.year": "year student",
    "stat.tech": "languages &amp; technologies", "stat.projects": "live projects",

    "now.title": "Now", "now.updated": "Updated: December 2026",
    "now.1": "Building an open-source IIN/BIN validation library",
    "now.2": "Learning Git workflows, JavaScript and open-source practices",
    "now.3": "Preparing for my first hackathons",

    "skills.title": "Skills", "skills.languages": "Languages", "skills.web": "Web",
    "skills.db": "Databases", "skills.tools": "Tools", "skills.ai": "AI tools",
    "skills.aiNote": "I use AI as a pair programmer for code review, debugging and learning new technologies. I understand every line I ship.",

    "gh.title": "GitHub in numbers", "gh.repos": "Repositories", "gh.stars": "Stars",
    "gh.followers": "Followers", "gh.langs": "Languages across my repositories",
    "gh.live": "Live data from the GitHub API", "gh.error": "GitHub data is unavailable right now.",

    "projects.title": "Projects",

    "journey.title": "Journey",
    "t1.date": "2024", "t1.title": "Started university",
    "t1.desc": "Enrolled in Computer Engineering and Software at L.N. Gumilyov ENU.",
    "t2.date": "2024 – 2026", "t2.title": "Built the foundations",
    "t2.desc": "Learned C, C++, Java, C#, ASP.NET and SQL through lab work, coursework and database projects.",
    "t3.date": "December 2026", "t3.title": "Started building in public",
    "t3.desc": "Launched this portfolio and began working on open-source projects.",
    "t4.date": "2027", "t4.title": "Next: hackathons and a first job",
    "t4.desc": "Ship five open-source projects, compete in hackathons and join a strong engineering team.",

    "term.title": "Terminal", "term.hint": "Type <code>help</code> and press Enter.",

    "contact.title": "Contact",
    "contact.lead": "Open to internships, junior positions and hackathon teams.",

    "footer.built": "Built from scratch with HTML, CSS and JavaScript",

    "p.live": "Live", "p.soon": "In progress", "p.demo": "Live demo ↗", "p.code": "Source code ↗",

    "menu": "Menu",
    roles: ["Computer Engineering Student", "Web Developer", "Open-Source Contributor", "Hackathon Participant"]
  },

  kk: {
    "nav.about": "Мен туралы", "nav.skills": "Дағдылар", "nav.projects": "Жобалар",
    "nav.journey": "Жолым", "nav.terminal": "Терминал", "nav.contact": "Байланыс",

    "hero.hello": "Сәлеметсіз бе, мен —",
    "hero.lead": "Нақты мәселелерді шешетін веб-қосымшалар мен құралдар әзірлеймін. Қазір негізгі назарым — open source жобалары мен хакатондар.",
    "hero.btnProjects": "Жобаларды көру", "hero.btnContact": "Хабарласу",

    "about.title": "Мен туралы",
    "about.p1": "<strong>Л.Н. Гумилев атындағы Еуразия ұлттық университетінің</strong> <strong>«Есептеу техникасы және бағдарламалық қамтамасыз ету»</strong> мамандығы бойынша 3-курста оқимын (Астана, Қазақстан).",
    "about.p2": "Идеяны толыққанды жұмыс істейтін өнімге айналдыру маған қызық: деректер базасы мен серверлік логикадан бастап, жылдам әрі ыңғайлы интерфейске дейін. Мақсатым — адамдар күнделікті қолданатын open source құралдар жасау, хакатондарға қатысу және мықты командада инженер ретінде өсу.",
    "stat.yearNum": "3", "stat.year": "курс",
    "stat.tech": "тіл мен технология", "stat.projects": "іске қосылған жоба",

    "now.title": "Қазір", "now.updated": "Жаңартылды: 2026 жылғы желтоқсан",
    "now.1": "ЖСН/БСН тексеретін open source кітапхана әзірлеп жатырмын",
    "now.2": "Git, JavaScript және open source жобаларындағы жұмыс тәсілдерін меңгеріп жүрмін",
    "now.3": "Алғашқы хакатондарға дайындалып жатырмын",

    "skills.title": "Дағдылар", "skills.languages": "Бағдарламалау тілдері", "skills.web": "Веб",
    "skills.db": "Деректер базасы", "skills.tools": "Құралдар", "skills.ai": "ЖИ құралдары",
    "skills.aiNote": "ЖИ-ді бағдарламалаудағы көмекші ретінде пайдаланамын: кодты тексеру, қателерді табу және жаңа технологияларды үйрену үшін. Жазған кодымның әр жолын түсінемін.",

    "gh.title": "GitHub көрсеткіштері", "gh.repos": "Репозиторийлер", "gh.stars": "Жұлдыздар",
    "gh.followers": "Жазылушылар", "gh.langs": "Репозиторийлердегі тілдер үлесі",
    "gh.live": "Деректер GitHub API арқылы нақты уақытта жүктеледі", "gh.error": "GitHub деректерін қазір жүктеу мүмкін емес.",

    "projects.title": "Жобалар",

    "journey.title": "Жолым және мақсаттарым",
    "t1.date": "2024", "t1.title": "Университетке түстім",
    "t1.desc": "Л.Н. Гумилев атындағы ЕҰУ, «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығы.",
    "t2.date": "2024 – 2026", "t2.title": "Бағдарламалау негіздерін меңгердім",
    "t2.desc": "Зертханалық, курстық жұмыстар және деректер базасы жобалары арқылы C, C++, Java, C#, SQL тілдерін және ASP.NET-ті меңгердім.",
    "t3.date": "2026 жылғы желтоқсан", "t3.title": "Портфолио ашып, open source жобаларын қолға алдым",
    "t3.desc": "Осы сайтты іске қосып, open source жобаларын әзірлей бастадым.",
    "t4.date": "2027", "t4.title": "Алдағы мақсат: хакатондар және алғашқы жұмыс",
    "t4.desc": "Бес open source жобасын шығару, хакатондарға қатысу және мықты инженерлік командаға қосылу.",

    "term.title": "Терминал", "term.hint": "<code>help</code> деп жазып, Enter пернесін басыңыз.",

    "contact.title": "Байланыс",
    "contact.lead": "Тағылымдама, junior-әзірлеуші қызметі және хакатон командасына қосылу туралы ұсыныстарды қарастыруға дайынмын.",

    "footer.built": "HTML, CSS және JavaScript-пен нөлден бастап жазылған",

    "p.live": "Іске қосылған", "p.soon": "Әзірленуде", "p.demo": "Сайтты ашу ↗", "p.code": "Бастапқы код ↗",

    "menu": "Мәзір",
    roles: ["Есептеу техникасы студенті", "Веб-әзірлеуші", "Open source жобаларына үлес қосушы", "Хакатон қатысушысы"]
  },

  ru: {
    "nav.about": "Обо мне", "nav.skills": "Навыки", "nav.projects": "Проекты",
    "nav.journey": "Путь", "nav.terminal": "Терминал", "nav.contact": "Контакты",

    "hero.hello": "Здравствуйте, я —",
    "hero.lead": "Создаю веб-приложения и инструменты, которые решают реальные задачи. Сейчас сосредоточен на open source и хакатонах.",
    "hero.btnProjects": "Смотреть проекты", "hero.btnContact": "Связаться",

    "about.title": "Обо мне",
    "about.p1": "Студент 3-го курса <strong>Евразийского национального университета имени Л.Н. Гумилёва</strong> (Астана, Казахстан), специальность <strong>«Вычислительная техника и программное обеспечение»</strong>.",
    "about.p2": "Мне нравится превращать идеи в работающие продукты — от баз данных и серверной логики до быстрых и удобных интерфейсов. Моя цель — создавать open-source инструменты, которыми действительно пользуются, участвовать в хакатонах и расти как инженер в сильной команде.",
    "stat.yearNum": "3", "stat.year": "курс",
    "stat.tech": "языков и технологий", "stat.projects": "Запущенные проекты",

    "now.title": "Сейчас", "now.updated": "Обновлено: декабрь 2026",
    "now.1": "Разрабатываю open-source библиотеку для проверки ИИН/БИН",
    "now.2": "Изучаю Git, JavaScript и принципы работы в open source",
    "now.3": "Готовлюсь к первым хакатонам",

    "skills.title": "Навыки", "skills.languages": "Языки программирования", "skills.web": "Веб",
    "skills.db": "Базы данных", "skills.tools": "Инструменты", "skills.ai": "Инструменты ИИ",
    "skills.aiNote": "Использую ИИ как помощника в программировании: для ревью кода, отладки и изучения новых технологий. При этом понимаю каждую строку своего кода.",

    "gh.title": "GitHub в цифрах", "gh.repos": "Репозитории", "gh.stars": "Звёзды",
    "gh.followers": "Подписчики", "gh.langs": "Языки в моих репозиториях",
    "gh.live": "Данные загружаются из GitHub API в реальном времени", "gh.error": "Не удалось загрузить данные GitHub.",

    "projects.title": "Проекты",

    "journey.title": "Путь и цели",
    "t1.date": "2024", "t1.title": "Поступил в университет",
    "t1.desc": "ЕНУ имени Л.Н. Гумилёва, специальность «Вычислительная техника и программное обеспечение».",
    "t2.date": "2024 – 2026", "t2.title": "Освоил основы программирования",
    "t2.desc": "C, C++, Java, C#, ASP.NET и SQL: лабораторные и курсовые работы, проекты с базами данных.",
    "t3.date": "Декабрь 2026", "t3.title": "Запустил портфолио и взялся за open-source проекты",
    "t3.desc": "Опубликовал этот сайт и начал работу над проектами с открытым исходным кодом.",
    "t4.date": "2027", "t4.title": "Дальше: хакатоны и первая работа",
    "t4.desc": "Выпустить пять open-source проектов, участвовать в хакатонах и присоединиться к сильной инженерной команде.",

    "term.title": "Терминал", "term.hint": "Введите <code>help</code> и нажмите Enter.",

    "contact.title": "Контакты",
    "contact.lead": "Рассматриваю предложения о стажировке и junior-позициях, а также приглашения в команды на хакатоны.",

    "footer.built": "Сделано с нуля на HTML, CSS и JavaScript",

    "p.live": "Запущен", "p.soon": "В разработке", "p.demo": "Открыть сайт ↗", "p.code": "Исходный код ↗",

    "menu": "Меню",
    roles: ["Студент-программист", "Веб-разработчик", "Open-source разработчик", "Участник хакатонов"]
  }
};
