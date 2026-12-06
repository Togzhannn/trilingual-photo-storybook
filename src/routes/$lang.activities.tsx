import { createFileRoute, notFound } from "@tanstack/react-router";
import { ActivitiesPage } from "@/components/portfolio/activities";
import { isLang } from "@/data/i18n";
import { pageHead } from "@/data/metadata";
export const Route = createFileRoute("/$lang/activities")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => pageHead("activities", params.lang),
  component: ActivitiesPage,
});
