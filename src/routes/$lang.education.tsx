import { createFileRoute, notFound } from "@tanstack/react-router";
import { EducationPage } from "@/components/portfolio/education";
import { isLang } from "@/data/i18n";
import { pageHead } from "@/data/metadata";
export const Route = createFileRoute("/$lang/education")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => pageHead("education", params.lang),
  component: EducationPage,
});
