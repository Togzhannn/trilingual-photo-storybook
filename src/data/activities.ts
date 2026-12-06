import { tr, type Localized } from "./i18n";
import { anyqDescription } from "./projects";
export const buildathon = {
  title: "Women Who AI Buildathon",
  subtitle: tr("Femtech track · 2026", "Femtech бағыты · 2026", "Трек Femtech · 2026"),
  description: anyqDescription,
  participation: tr(
    "I took part in all stages: choosing the topic, research, design and testing.",
    "Барлық кезеңдерге қатыстым: тақырып таңдау, зерттеу, дизайн және тестілеу.",
    "Я участвовала во всех этапах: выборе темы, исследовании, дизайне и тестировании.",
  ),
  timeline: [
    tr("Topic", "Тақырып", "Тема"),
    tr("Research", "Зерттеу", "Исследование"),
    tr("Design", "Дизайн", "Дизайн"),
    tr("Testing", "Тестілеу", "Тестирование"),
  ],
  certificate: "/images/certificates/women-who-ai-buildathon.webp",
  alt: tr(
    "Women Who AI Buildathon participation certificate, issued 15 Nov 2026",
    "Women Who AI Buildathon қатысу сертификаты, 2026 жылғы 15 қарашада берілген",
    "Сертификат участия Women Who AI Buildathon, выдан 15 ноября 2026 года",
  ),
};
export const ciscoTitle = tr("Learning with Cisco", "Cisco-мен білім алу", "Учусь с Cisco");
export const ciscoSubtitle = tr(
  "Cisco Networking Academy courses, offered by KBTU Academy.",
  "KBTU Academy ұсынған Cisco Networking Academy курстары.",
  "Курсы Cisco Networking Academy, предоставленные KBTU Academy.",
);
export const courses: {
  title: string;
  completed: boolean;
  date?: Localized;
  badge?: string;
  certificate?: string;
  alt?: Localized;
}[] = [
  {
    title: "Prompt Like an Engineer",
    completed: true,
    date: tr("11 Nov 2026", "11 қараша 2026", "11 ноября 2026"),
    badge: "/images/badges/prompt-like-an-engineer.webp",
    certificate: "/images/certificates/cisco-prompt-like-an-engineer.webp",
    alt: tr(
      "Prompt Like an Engineer course badge",
      "Prompt Like an Engineer курсының бейджі",
      "Значок курса Prompt Like an Engineer",
    ),
  },
  {
    title: "Introduction to Cybersecurity",
    completed: true,
    date: tr("25 Nov 2026", "25 қараша 2026", "25 ноября 2026"),
    badge: "/images/badges/introduction-to-cybersecurity.webp",
    certificate: "/images/certificates/cisco-introduction-to-cybersecurity.webp",
    alt: tr(
      "Introduction to Cybersecurity course badge",
      "Introduction to Cybersecurity курсының бейджі",
      "Значок курса Introduction to Cybersecurity",
    ),
  },
  {
    title: "Core Generative AI Skills",
    completed: true,
    badge: "/images/badges/core-generative-ai-skills.webp",
    alt: tr(
      "Core Generative AI Skills course badge",
      "Core Generative AI Skills курсының бейджі",
      "Значок курса Core Generative AI Skills",
    ),
  },
  { title: "Cybersecurity Essentials", completed: false },
];
export const profverse = {
  title: "ProfVerse",
  subtitle: tr(
    "7 Sep — 1 Dec 2026",
    "7 қыркүйек — 1 желтоқсан 2026",
    "7 сентября — 1 декабря 2026",
  ),
  text: tr(
    "Created more than 40 social media posts as a cover-post creator and video editor for the career-guidance project ProfVerse (7 Sep – 1 Dec 2026).",
    "ProfVerse кәсіби бағдар жобасында мұқаба-пост жасаушы және бейне редактор ретінде 40-тан астам әлеуметтік желі постын жасадым (7 қыркүйек – 1 желтоқсан 2026).",
    "Создала более 40 постов для соцсетей в качестве создателя обложек и видеоредактора профориентационного проекта ProfVerse (7 сентября – 1 декабря 2026).",
  ),
  certificate: "/images/certificates/profverse-contribution.webp",
  alt: tr(
    "ProfVerse contribution certificate",
    "ProfVerse үлес қосу сертификаты",
    "Сертификат вклада в ProfVerse",
  ),
};
