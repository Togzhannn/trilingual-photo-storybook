import { createFileRoute, notFound } from "@tanstack/react-router";
import { SubjectsPage } from "@/components/portfolio/subjects";
import { isLang } from "@/data/i18n";
import { pageHead } from "@/data/metadata";
export const Route = createFileRoute("/$lang/subjects")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => pageHead("subjects", params.lang),
  validateSearch: (search: Record<string, unknown>) => ({
    filter: typeof search["filter"] === "string" ? search["filter"] : "all",
  }),
  component: SubjectsPage,
});
