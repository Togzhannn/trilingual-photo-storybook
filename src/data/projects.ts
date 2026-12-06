import { tr, type Localized } from "./i18n";
export const anyqDescription = tr(
  "ANYQ is a trilingual (KK/RU/EN) website that guides women through early breast cancer detection.",
  "ANYQ — әйелдерге сүт безі обырын ерте анықтау бойынша бағыт беретін үш тілдегі (KK/RU/EN) веб-сайт.",
  "ANYQ — трёхъязычный (KK/RU/EN) сайт, который помогает женщинам разобраться в раннем выявлении рака молочной железы.",
);
export type Project = {
  title: string;
  course: string;
  description: Localized;
  role: Localized | null;
  repository: string;
  image?: string;
  alt?: Localized;
  tags: string[];
};
export const projects: Project[] = [
  {
    title: "ZenFlow",
    course: "Web Development",
    description: tr(
      "A web app with a daily check-in that calculates a capacity score from sleep, mood, food and energy, an urgent/important task list, recommendations, a watchlist and a booklist.",
      "Ұйқы, көңіл күй, тамақ пен энергия бойынша әлеует көрсеткішін есептейтін күнделікті сауалнамасы, шұғыл/маңызды тапсырмалар тізімі, ұсыныстары, фильмдер мен кітаптар тізімі бар веб-қосымша.",
      "Веб-приложение с ежедневным опросом, который рассчитывает показатель возможностей на основе сна, настроения, питания и энергии, списком срочных/важных задач, рекомендациями, списками фильмов и книг.",
    ),
    role: null,
    repository: "https://github.com/mnurai/ZenFlow",
    image: "/images/projects/zenflow-dashboard.webp",
    alt: tr(
      "ZenFlow dashboard with score, task count, sleep and a list of focus tasks",
      "Көрсеткіш, тапсырмалар саны, ұйқы және негізгі тапсырмалар тізімі бар ZenFlow панелі",
      "Панель ZenFlow с показателем, количеством задач, сном и списком главных задач",
    ),
    tags: ["Web Development", "Wellbeing"],
  },
  {
    title: "Object-Oriented Programming and Design",
    course: "Object-Oriented Programming and Design",
    description: tr(
      "A university system with model, enums, exceptions and utility packages and generated Javadoc (4 contributors).",
      "Model, enums, exceptions және utility пакеттері, жасалған Javadoc құжаттамасы бар университет жүйесі (4 қатысушы).",
      "Университетская система с пакетами model, enums, exceptions и utility и сгенерированным Javadoc (4 участника).",
    ),
    role: null,
    repository: "https://github.com/Togzhannn/Object-Oriented-Programming-Project",
    tags: ["Java", "Javadoc"],
  },
  {
    title: "ANYQ",
    course: "Women Who AI Buildathon",
    description: anyqDescription,
    role: tr(
      "I took part in all stages of development.",
      "Дамытудың барлық кезеңдеріне қатыстым.",
      "Я участвовала во всех этапах разработки.",
    ),
    repository: "",
    image: "/images/projects/anyq-mobile.webp",
    alt: tr(
      "ANYQ mobile home page with a language switcher and the headline “Breast cancer made clear”",
      "Тіл ауыстырғышы және «Breast cancer made clear» тақырыбы бар ANYQ мобильді басты беті",
      "Мобильная главная страница ANYQ с переключателем языков и заголовком «Breast cancer made clear»",
    ),
    tags: ["Femtech", "KK / RU / EN"],
  },
];
