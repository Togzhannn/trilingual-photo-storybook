export type Lang = "en" | "kk" | "ru";
export type Localized = Record<Lang, string>;
export const tr = (en: string, kk: string, ru: string): Localized => ({ en, kk, ru });
export const isLang = (value: unknown): value is Lang =>
  value === "en" || value === "kk" || value === "ru";
export const identity = {
  name: "Togzhan Razuan",
  avatar: tr("Portrait of Togzhan Razuan", "Тоғжан Разуанның портреті", "Портрет Тогжан Разуан"),
  study: tr(
    "Computer Science student, KBTU — Information Systems",
    "Computer Science студенті, KBTU — Information Systems",
    "Студентка Computer Science, KBTU — Information Systems",
  ),
};
export const ui = {
  home: tr("Home", "Басты бет", "Главная"),
  education: tr("Education", "Білім", "Образование"),
  subjects: tr("Subjects", "Пәндер", "Предметы"),
  activities: tr(
    "Activities & achievements",
    "Іс-шаралар мен жетістіктер",
    "Активности и достижения",
  ),
  hobbies: tr("Hobbies", "Қызығушылықтар", "Увлечения"),
  projects: tr("Projects", "Жобалар", "Проекты"),
  contact: tr("Plans & contact", "Жоспарлар және байланыс", "Планы и контакты"),
  linkedin: tr("LinkedIn", "LinkedIn", "LinkedIn"),
  linkedinAriaLabel: tr(
    "Togzhan Razuan on LinkedIn (opens in a new tab)",
    "Тоғжан Разуан LinkedIn желісінде (жаңа қойындыда ашылады)",
    "Тогжан Разуан в LinkedIn (открывается в новой вкладке)",
  ),
  privacy: tr("Privacy", "Құпиялық", "Конфиденциальность"),
  skip: tr("Skip to content", "Мазмұнға өту", "Перейти к содержимому"),
  menu: tr("Open navigation", "Мәзірді ашу", "Открыть меню"),
  close: tr("Close", "Жабу", "Закрыть"),
  next: tr("Next image", "Келесі сурет", "Следующее изображение"),
  previous: tr("Previous image", "Алдыңғы сурет", "Предыдущее изображение"),
  light: tr("Light theme", "Жарық тақырып", "Светлая тема"),
  dark: tr("Dark theme", "Қараңғы тақырып", "Тёмная тема"),
  animationsOn: tr("Animations on", "Анимациялар қосулы", "Анимации включены"),
  animationsOff: tr("Animations off", "Анимациялар өшірулі", "Анимации выключены"),
  language: tr("Language", "Тіл", "Язык"),
  open: tr("open me", "мені аш", "открой меня"),
  thanks: tr("thanks for visiting", "келгеніңізге рақмет", "спасибо за визит"),
  team: tr("Team project", "Командалық жоба", "Командный проект"),
  repository: tr("Repository", "Репозиторий", "Репозиторий"),
  certificate: tr("View certificate", "Сертификатты көру", "Посмотреть сертификат"),
  completed: tr("Completed", "Аяқталды", "Завершено"),
  inProgress: tr("In progress", "Орындалуда", "В процессе"),
  all: tr("All", "Барлығы", "Все"),
  painting: tr("Painting", "Сурет салу", "Рисование"),
  photography: tr("Photography", "Фотосурет", "Фотография"),
  tools: tr(
    "What I learned / tools used",
    "Не үйрендім / қолданған құралдар",
    "Чему я научилась / инструменты",
  ),
  egg: tr(
    "just kidding — security is my favourite topic",
    "жай әзіл — қауіпсіздік менің сүйікті тақырыбым",
    "шучу — безопасность моя любимая тема",
  ),
  portraitButton: tr("A little celebration", "Кішкентай мереке", "Маленький праздник"),
  screenshot: tr("View screenshot", "Скриншотты көру", "Посмотреть скриншот"),
  footer: tr(
    "Togzhan Razuan · Portfolio · 2026",
    "Togzhan Razuan · Портфолио · 2026",
    "Togzhan Razuan · Портфолио · 2026",
  ),
  ticker: tr(
    "student · creator · explorer — cybersecurity · software engineering · UI/UX — welcome to my portfolio",
    "студент · жасаушы · зерттеуші — киберқауіпсіздік · бағдарламалық инженерия · UI/UX — портфолиома қош келдіңіз",
    "студентка · создатель · исследователь — кибербезопасность · программная инженерия · UI/UX — добро пожаловать в моё портфолио",
  ),
};
export const pages = {
  home: {
    title: tr("Hi, I’m", "Сәлем, мен", "Привет, я"),
    subtitle: tr(
      "Computer Science (Information Systems) student at KBTU. I am interested in cybersecurity, software engineering and UI/UX.",
      "KBTU университетіндегі Computer Science (Information Systems) студентімін. Киберқауіпсіздік, бағдарламалық инженерия және UI/UX салаларына қызығамын.",
      "Студентка Computer Science (Information Systems) в KBTU. Интересуюсь кибербезопасностью, программной инженерией и UI/UX.",
    ),
  },
  education: {
    title: tr("Always learning.", "Үнемі үйренемін.", "Всегда учусь."),
    subtitle: tr(
      "The places, people and experiences that shape my journey.",
      "Менің жолымды қалыптастырған орындар, адамдар және тәжірибелер.",
      "Места, люди и опыт, которые формируют мой путь.",
    ),
  },
  subjects: {
    title: tr("Inside my notebook.", "Дәптерімнің ішінде.", "Внутри моей тетради."),
    subtitle: tr(
      "A growing toolkit of ideas, systems and lines of code.",
      "Идеялар, жүйелер мен код жолдарынан құралған білімім.",
      "Растущий набор идей, систем и строк кода.",
    ),
  },
  activities: {
    title: tr("Beyond the classroom.", "Сабақтан тыс.", "За пределами аудитории."),
    subtitle: tr(
      "Building together, showing up and trying something new.",
      "Бірге жасау, қатысу және жаңалықты байқап көру.",
      "Создаю вместе с другими, участвую и пробую новое.",
    ),
  },
  hobbies: {
    title: tr("A little creative space.", "Шығармашылық бұрышым.", "Немного творчества."),
    subtitle: tr(
      "The things that make me pause, move and see the world differently.",
      "Маған тынығуға, қозғалып, әлемге басқаша қарауға көмектесетін нәрселер.",
      "То, что помогает остановиться, двигаться и видеть мир иначе.",
    ),
  },
  projects: {
    title: tr("Ideas into reality.", "Идеядан нәтижеге.", "От идеи к реальности."),
    subtitle: tr(
      "Thoughtful solutions, shared effort and a lot of learning along the way.",
      "Ойластырылған шешімдер, ортақ еңбек және жол бойындағы білім.",
      "Продуманные решения, командная работа и много нового на этом пути.",
    ),
  },
  contact: {
    title: tr("What’s next?", "Алда не бар?", "Что дальше?"),
    subtitle: tr(
      "A few goals, a little curiosity and an open door to connect.",
      "Бірнеше мақсат, қызығушылық және байланысқа ашық есік.",
      "Несколько целей, немного любопытства и открытость к общению.",
    ),
  },
};
export type Page = keyof typeof pages;
export const home = {
  label: tr(
    "student · creator · explorer",
    "студент · жасаушы · зерттеуші",
    "студентка · создатель · исследователь",
  ),
  about: tr("A little about me", "Мен туралы қысқаша", "Немного обо мне"),
  aboutSub: tr(
    "Three interests. One curious mind.",
    "Үш қызығушылық. Бір ізденімпаз ой.",
    "Три интереса. Один любознательный ум.",
  ),
  explore: tr("a few things I’m into", "қызығатын нәрселерім", "то, что мне интересно"),
  currently: tr("currently exploring", "қазір зерттеп жүрмін", "сейчас изучаю"),
  made: tr(
    "a little code, a little creativity",
    "аздап код, аздап шығармашылық",
    "немного кода, немного творчества",
  ),
  welcome: tr(
    "Make yourself at home.",
    "Өзіңізді үйдегідей сезініңіз.",
    "Чувствуйте себя как дома.",
  ),
  welcomeSub: tr(
    "Take a look around — there’s a little bit of me on every page.",
    "Айналаға көз салыңыз — әр бетте мен туралы бір нәрсе бар.",
    "Оглянитесь — на каждой странице есть частичка меня.",
  ),
  interests: [
    {
      title: tr("Cybersecurity", "Киберқауіпсіздік", "Кибербезопасность"),
      description: tr(
        "Understanding how to make the digital world safer.",
        "Цифрлық әлемді қалай қауіпсіз етуге болатынын түсіну.",
        "Понимать, как сделать цифровой мир безопаснее.",
      ),
      icon: "shield",
    },
    {
      title: tr("Software engineering", "Бағдарламалық инженерия", "Программная инженерия"),
      description: tr(
        "Building thoughtful solutions through code.",
        "Код арқылы ойластырылған шешімдер жасау.",
        "Создавать продуманные решения с помощью кода.",
      ),
      icon: "code",
    },
    {
      title: tr("UI/UX", "UI/UX", "UI/UX"),
      description: tr(
        "Making digital experiences clear and intuitive.",
        "Цифрлық тәжірибені түсінікті әрі ыңғайлы ету.",
        "Делать цифровой опыт понятным и интуитивным.",
      ),
      icon: "design",
    },
  ],
};
export const education = [
  {
    title: "Kazakh-British Technical University",
    subtitle: "Computer Science (Information Systems)",
    status: tr("Current studies", "Қазіргі оқуым", "Сейчас учусь"),
    text: tr(
      "Member of the student organization Studex (SMM & Design).",
      "Studex студенттік ұйымының мүшесімін (SMM & Design).",
      "Участница студенческой организации Studex (SMM & Design).",
    ),
  },
  {
    title: "JOO High School Almaty",
    subtitle: tr("Previous education", "Алдыңғы білімім", "Предыдущее образование"),
    status: tr("Previous education", "Алдыңғы білімім", "Предыдущее образование"),
    text: tr(
      "I won two grants: one from KBTU and an internal grant from the school. I also met many good friends there.",
      "Екі грант жеңіп алдым: біреуі KBTU-дан, екіншісі мектептің ішкі гранты. Сондай-ақ сол жерде көптеген жақсы достар таптым.",
      "Я выиграла два гранта: один от KBTU и внутренний грант школы. А ещё встретила там много хороших друзей.",
    ),
    image: "/images/education/joo-high-school.webp",
    alt: tr(
      "JOO High School building under a blue sky with a blossoming tree in front",
      "Көгілдір аспан астындағы, алдында гүлдеп тұрған ағашы бар JOO High School ғимараты",
      "Здание JOO High School под синим небом, на переднем плане цветущее дерево",
    ),
  },
];
export const hobbies = [
  {
    key: "painting",
    title: ui.painting,
    text: tr(
      "I enjoy expressing myself through painting.",
      "Сурет салу арқылы өзімді білдіргенді ұнатамын.",
      "Мне нравится выражать себя через рисование.",
    ),
  },
  {
    key: "dancing",
    title: tr("Dancing", "Би", "Танцы"),
    text: tr(
      "I enjoy movement and music through dance.",
      "Би арқылы қозғалыс пен музыканы сезінгенді ұнатамын.",
      "Мне нравится движение и музыка через танец.",
    ),
  },
  {
    key: "singing",
    title: tr("Singing", "Ән айту", "Пение"),
    text: tr(
      "I enjoy singing and connecting with music.",
      "Ән айтып, музыкамен байланысты сезінгенді ұнатамын.",
      "Мне нравится петь и чувствовать связь с музыкой.",
    ),
  },
  {
    key: "photography",
    title: ui.photography,
    text: tr(
      "I enjoy capturing moments through photography.",
      "Сәттерді фотосуретке түсіргенді ұнатамын.",
      "Мне нравится запечатлевать моменты на фотографиях.",
    ),
  },
];
export const galleryTitle = tr(
  "Through my lens & brush",
  "Объективім мен қылқаламым арқылы",
  "Через объектив и кисть",
);

export const labels = {
  about: tr("// about me", "// мен туралы", "// обо мне"),
  hello: tr("// a small hello", "// шағын сәлем", "// маленький привет"),
  artHello: tr("hello, world!", "сәлем, әлем!", "привет, мир!"),
  curiosity: tr("// made with curiosity", "// қызығушылықпен жасалды", "// создано с любопытством"),
  moments: tr("// little moments", "// шағын сәттер", "// маленькие моменты"),
  sayHello: tr("// say hello", "// сәлем айт", "// скажите привет"),
};
