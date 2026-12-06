import { tr } from "./i18n";
export const contact = {
  github: "https://github.com/Togzhannn",
  linkedin: "https://www.linkedin.com/in/togzhan-razuan-b4373b332",
  email: "",
};
export const plans = [
  {
    label: tr("Now", "Қазір", "Сейчас"),
    title: "Cybersecurity Essentials",
    text: tr(
      "Continuing my cybersecurity learning journey.",
      "Киберқауіпсіздік бойынша білімімді жалғастыру.",
      "Продолжаю изучать кибербезопасность.",
    ),
  },
  {
    label: tr("Next", "Келесі", "Далее"),
    title: tr("Go a little deeper", "Тереңірек зерттеу", "Углубить знания"),
    text: tr(
      "Deepen cybersecurity, software engineering and UI/UX.",
      "Киберқауіпсіздік, бағдарламалық инженерия және UI/UX білімін тереңдету.",
      "Углубить знания в кибербезопасности, программной инженерии и UI/UX.",
    ),
  },
  {
    label: tr("Later", "Кейін", "Позже"),
    title: tr("Keep exploring", "Ізденуді жалғастыру", "Продолжать исследовать"),
    text: tr(
      "Learn Chinese, Spanish and Japanese. My career goal is to work in my field at companies such as Kaspi Bank, Google, Kcell, BCC Bank and Pinterest.",
      "Қытай, испан және жапон тілдерін үйрену. Мансаптық мақсатым — Kaspi Bank, Google, Kcell, BCC Bank және Pinterest сияқты компанияларда өз салам бойынша жұмыс істеу.",
      "Выучить китайский, испанский и японский. Моя карьерная цель — работать по специальности в компаниях, таких как Kaspi Bank, Google, Kcell, BCC Bank и Pinterest.",
    ),
  },
];
export const contactCopy = {
  outside: tr("Outside of work", "Жұмыстан тыс", "Вне работы"),
  outsideText: tr(
    "Attend a Neighbourhood concert in Almaty, and later concerts of my favorite bands.",
    "Алматыдағы Neighbourhood концертіне, кейін сүйікті топтарымның концерттеріне бару.",
    "Посетить концерт Neighbourhood в Алматы, а позже — концерты любимых групп.",
  ),
  connect: tr("Let’s connect.", "Байланысайық.", "Будем на связи."),
  fallback: tr(
    "You can reach me through GitHub or LinkedIn.",
    "Менімен GitHub немесе LinkedIn арқылы байланыса аласыз.",
    "Со мной можно связаться через GitHub или LinkedIn.",
  ),
  privacyTitle: tr("Privacy statement", "Құпиялық мәлімдемесі", "Заявление о конфиденциальности"),
  privacy: tr(
    "This site publishes only information I chose to share. There is no tracking or analytics. Only language, theme and animation choices are stored in your browser. A message sent through the form goes through your own email app.",
    "Бұл сайтта тек өзім бөлісуді таңдаған ақпарат жарияланады. Бақылау немесе аналитика жоқ. Браузерде тек тіл, тақырып және анимация таңдауы сақталады. Форма арқылы жіберілген хабарлама өзіңіздің электрондық пошта қолданбаңыз арқылы өтеді.",
    "На сайте опубликована только информация, которой я решила поделиться. Здесь нет отслеживания и аналитики. В браузере сохраняются только настройки языка, темы и анимаций. Сообщение из формы отправляется через ваше собственное почтовое приложение.",
  ),
  name: tr("Name", "Аты", "Имя"),
  email: tr("Email", "Электрондық пошта", "Электронная почта"),
  message: tr("Message", "Хабарлама", "Сообщение"),
  send: tr("Open email app", "Пошта қолданбасын ашу", "Открыть почтовое приложение"),
  required: tr("Please fill in all fields.", "Барлық өрістерді толтырыңыз.", "Заполните все поля."),
  invalidEmail: tr(
    "Please enter a valid email address.",
    "Дұрыс электрондық пошта мекенжайын енгізіңіз.",
    "Введите корректный адрес электронной почты.",
  ),
  confirmation: tr(
    "Your email app is ready to send your message.",
    "Пошта қолданбаңыз хабарламаңызды жіберуге дайын.",
    "Ваше почтовое приложение готово отправить сообщение.",
  ),
};
export function validateContact(
  name: string,
  email: string,
  message: string,
): "required" | "invalidEmail" | null {
  if (!name.trim() || !email.trim() || !message.trim()) return "required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "invalidEmail";
  return null;
}
