// ===== АУДАРМАЛАР (English / Қазақша) =====
// HTML-дегі data-i18n="кілт" бар элементтер осы сөздіктен мәтін алады.
// Мәтінді өзгерту үшін тек осы жерді түзетсең жеткілікті.

const I18N = {
  en: {
    "nav.about": "About", "nav.skills": "Skills", "nav.projects": "Projects",
    "nav.journey": "Journey", "nav.terminal": "Terminal", "nav.contact": "Contact",

    "hero.hello": "Hi, I'm",
    "hero.lead": "I build web apps and tools that solve real problems. Currently focused on open source and hackathons.",
    "hero.btnProjects": "View projects", "hero.btnContact": "Contact me",

    "about.title": "About me",
    "about.p1": "I'm a 3rd-year <strong>Computer Engineering and Software</strong> student at <strong>L.N. Gumilyov Eurasian National University</strong> in Astana, Kazakhstan.",
    "about.p2": "I enjoy turning ideas into working products — from databases and back-end logic to clean, fast interfaces. My goal is to build open-source tools that people actually use, win hackathons and grow as an engineer in a strong team.",
    "stat.yearNum": "3rd", "stat.year": "year student",
    "stat.tech": "languages &amp; tech", "stat.projects": "projects live",

    "now.title": "Now", "now.updated": "Updated: December 2026",
    "now.1": "🔨 Building an open-source IIN/BIN validator library",
    "now.2": "📚 Learning Git workflow, JavaScript and open-source practices",
    "now.3": "🏆 Preparing for my first hackathons",

    "skills.title": "Skills", "skills.languages": "Languages", "skills.web": "Web",
    "skills.db": "Databases", "skills.tools": "Tools", "skills.ai": "AI tools",
    "skills.aiNote": "I use AI as a pair programmer — for code review, debugging and learning new tech. I understand every line I ship.",

    "gh.title": "GitHub in numbers", "gh.repos": "public repos", "gh.stars": "stars earned",
    "gh.followers": "followers", "gh.langs": "Languages across my repos",
    "gh.live": "Live data from the GitHub API", "gh.error": "Could not load GitHub data right now.",

    "projects.title": "Projects",

    "journey.title": "Journey",
    "t1.date": "2024", "t1.title": "Started university",
    "t1.desc": "Entered L.N. Gumilyov ENU — Computer Engineering and Software.",
    "t2.date": "2024 – 2026", "t2.title": "Built the foundations",
    "t2.desc": "C, C++, Java, C#, ASP.NET, SQL — labs, coursework and databases.",
    "t3.date": "Dec 2026", "t3.title": "Went public",
    "t3.desc": "Launched this portfolio and started building in open source.",
    "t4.date": "2027", "t4.title": "Next: hackathons &amp; first job",
    "t4.desc": "Ship 5 open-source projects, compete in hackathons, join a strong team.",

    "term.title": "Terminal", "term.hint": "Type <code>help</code> and press Enter.",

    "contact.title": "Contact",
    "contact.lead": "Open to internships, junior roles and hackathon teams. Let's build something together.",

    "footer.built": "Built from scratch with HTML, CSS &amp; JS",

    "p.live": "● Live", "p.soon": "In progress", "p.demo": "Live demo ↗", "p.code": "Code ↗",

    roles: ["Software Engineering Student", "Web Developer", "Open Source Builder", "Hackathon Enthusiast"]
  },

  kk: {
    "nav.about": "Мен туралы", "nav.skills": "Дағдылар", "nav.projects": "Жобалар",
    "nav.journey": "Жолым", "nav.terminal": "Терминал", "nav.contact": "Байланыс",

    "hero.hello": "Сәлем, мен —",
    "hero.lead": "Нақты мәселелерді шешетін веб-қосымшалар мен құралдар жасаймын. Қазір open source пен хакатондарға назар аударып жүрмін.",
    "hero.btnProjects": "Жобаларды көру", "hero.btnContact": "Байланысу",

    "about.title": "Мен туралы",
    "about.p1": "Мен <strong>Л.Н. Гумилев атындағы Еуразия ұлттық университетінің</strong> <strong>«Есептеу техникасы және бағдарламалық қамтамасыз ету»</strong> мамандығының 3-курс студентімін (Астана, Қазақстан).",
    "about.p2": "Идеяны жұмыс істейтін өнімге айналдырғанды ұнатамын: деректер базасы мен серверлік логикадан бастап, жылдам әрі таза интерфейске дейін. Мақсатым — адамдар шынымен қолданатын open source құралдар жасау, хакатондарда жеңу және мықты командада инженер ретінде өсу.",
    "stat.yearNum": "3", "stat.year": "курс студенті",
    "stat.tech": "тіл мен технология", "stat.projects": "іске қосылған жоба",

    "now.title": "Қазір", "now.updated": "Жаңартылды: 2026 жыл, желтоқсан",
    "now.1": "🔨 Open source ЖСН/БСН валидатор кітапханасын жасап жатырмын",
    "now.2": "📚 Git, JavaScript және open source тәжірибесін үйреніп жүрмін",
    "now.3": "🏆 Алғашқы хакатондарыма дайындалып жүрмін",

    "skills.title": "Дағдылар", "skills.languages": "Тілдер", "skills.web": "Веб",
    "skills.db": "Деректер базасы", "skills.tools": "Құралдар", "skills.ai": "ЖИ құралдары",
    "skills.aiNote": "ЖИ-ді серіктес бағдарламашы ретінде қолданамын: кодты тексеру, қате іздеу, жаңа технологияны үйрену үшін. Жариялайтын кодымның әр жолын түсінемін.",

    "gh.title": "GitHub сандармен", "gh.repos": "ашық репозиторий", "gh.stars": "жинаған жұлдыз",
    "gh.followers": "жазылушы", "gh.langs": "Репозиторийлердегі тілдер",
    "gh.live": "GitHub API-дан алынған нақты деректер", "gh.error": "GitHub деректерін қазір жүктеу мүмкін болмады.",

    "projects.title": "Жобалар",

    "journey.title": "Менің жолым",
    "t1.date": "2024", "t1.title": "Университетке түстім",
    "t1.desc": "Л.Н. Гумилев атындағы ЕҰУ, «Есептеу техникасы және БҚ» мамандығы.",
    "t2.date": "2024 – 2026", "t2.title": "Негіз қаладым",
    "t2.desc": "C, C++, Java, C#, ASP.NET, SQL: зертханалық, курстық жұмыстар және деректер базасы.",
    "t3.date": "2026, желтоқсан", "t3.title": "Жария болдым",
    "t3.desc": "Осы портфолионы іске қостым, open source жобаларын бастадым.",
    "t4.date": "2027", "t4.title": "Келесі: хакатондар және алғашқы жұмыс",
    "t4.desc": "5 open source жоба шығару, хакатондарға қатысу, мықты командаға қосылу.",

    "term.title": "Терминал", "term.hint": "<code>help</code> деп жазып, Enter бас.",

    "contact.title": "Байланыс",
    "contact.lead": "Тағылымдамаға, junior қызметке және хакатон командаларына ашықпын. Бірге бірдеңе жасайық!",

    "footer.built": "HTML, CSS және JS арқылы нөлден жасалды",

    "p.live": "● Іске қосылған", "p.soon": "Жасалуда", "p.demo": "Сайтты ашу ↗", "p.code": "Код ↗",

    roles: ["Бағдарламалық инженерия студенті", "Веб-әзірлеуші", "Open source жасаушы", "Хакатон әуесқойы"]
  }
};
