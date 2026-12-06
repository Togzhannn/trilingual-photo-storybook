import { createFileRoute, notFound } from "@tanstack/react-router";
import { HobbiesPage } from "@/components/portfolio/hobbies";
import { isLang } from "@/data/i18n";
import { pageHead } from "@/data/metadata";
export const Route = createFileRoute("/$lang/hobbies")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => pageHead("hobbies", params.lang),
  validateSearch: (search: Record<string, unknown>) => ({
    filter: typeof search["filter"] === "string" ? search["filter"] : "all",
  }),
  component: HobbiesPage,
});
