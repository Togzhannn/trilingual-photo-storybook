import { tr } from "./i18n";
export const categories = {
  mathematics: tr("Mathematics", "Математика", "Математика"),
  programming: tr("Programming", "Бағдарламалау", "Программирование"),
  systems: tr("Data and Systems", "Деректер және жүйелер", "Данные и системы"),
  humanities: tr(
    "Humanities and Language",
    "Гуманитарлық пәндер және тіл",
    "Гуманитарные науки и язык",
  ),
};
export type SubjectCategory = keyof typeof categories;
export const subjects: {
  title: string;
  category: SubjectCategory;
  description: ReturnType<typeof tr>;
  current?: boolean;
}[] = [
  {
    title: "Calculus 1 and 2",
    category: "mathematics",
    description: tr(
      "Functions, limits, derivatives and integrals.",
      "Функциялар, шектер, туындылар және интегралдар.",
      "Функции, пределы, производные и интегралы.",
    ),
  },
  {
    title: "Programming Principles 1 and 2",
    category: "programming",
    description: tr(
      "The foundations of programming and problem-solving.",
      "Бағдарламалау және есеп шешу негіздері.",
      "Основы программирования и решения задач.",
    ),
  },
  {
    title: "Module of Socio-Political Knowledge",
    category: "humanities",
    description: tr(
      "An introduction to society, politics and human behaviour.",
      "Қоғам, саясат және адам мінез-құлқына кіріспе.",
      "Введение в общество, политику и поведение человека.",
    ),
  },
  {
    title: "Algorithms and Data Structures",
    category: "programming",
    description: tr(
      "Organizing data and approaching problems efficiently.",
      "Деректерді ұйымдастыру және есептерді тиімді шешу.",
      "Организация данных и эффективное решение задач.",
    ),
  },
  {
    title: "Databases",
    category: "systems",
    description: tr(
      "Structuring, storing and querying data.",
      "Деректерді құрылымдау, сақтау және сұрау.",
      "Структурирование, хранение и запросы к данным.",
    ),
  },
  {
    title: "Statistics",
    category: "mathematics",
    description: tr(
      "Understanding data, probability and statistical reasoning.",
      "Деректер, ықтималдық және статистикалық пайымдауды түсіну.",
      "Понимание данных, вероятности и статистического мышления.",
    ),
  },
  {
    title: "Web Development",
    category: "programming",
    description: tr(
      "Building websites and interactive web applications.",
      "Веб-сайттар мен интерактивті веб-қосымшалар жасау.",
      "Создание сайтов и интерактивных веб-приложений.",
    ),
  },
  {
    title: "Object-Oriented Programming and Design",
    category: "programming",
    description: tr(
      "Designing software with objects and reusable structures.",
      "Объектілер мен қайта қолданылатын құрылымдар арқылы бағдарламалар жобалау.",
      "Проектирование программ с объектами и повторно используемыми структурами.",
    ),
  },
  {
    title: "Enterprise Architecture",
    category: "systems",
    description: tr(
      "How technology and business systems fit together.",
      "Технологиялар мен бизнес-жүйелердің өзара байланысы.",
      "Как технологии и бизнес-системы связаны между собой.",
    ),
  },
  {
    title: "Professional Kazakh Language (C2)",
    category: "humanities",
    description: tr(
      "Professional communication in Kazakh.",
      "Қазақ тіліндегі кәсіби қарым-қатынас.",
      "Профессиональное общение на казахском языке.",
    ),
  },
  {
    title: "Software Engineering",
    category: "programming",
    current: true,
    description: tr(
      "Requirements, design, testing and delivery of software. This portfolio is my project for this course.",
      "Бағдарламалық жасақтаманың талаптары, дизайны, тестілеуі және жеткізілуі. Бұл портфолио — осы пән бойынша жобам.",
      "Требования, проектирование, тестирование и поставка ПО. Это портфолио — мой проект по этому курсу.",
    ),
  },
];
export const funFact = tr(
  "Fun fact: this site was built with AI tools, and every prompt is documented in my report.",
  "Қызықты дерек: бұл сайт AI құралдарымен жасалды, әр промпт есепте құжатталған.",
  "Интересный факт: этот сайт создан с помощью AI-инструментов, и каждый промпт задокументирован в моём отчёте.",
);
export const currentCourse = tr("Current course", "Қазіргі пән", "Текущий курс");
