import { isLang, pages, ui, type Page } from "./i18n";
export function pageHead(page: Page, language: string = "en") {
  const lang = isLang(language) ? language : "en";
  const title = `${ui[page][lang]} · Togzhan Razuan`;
  const description = pages[page].subtitle[lang];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
