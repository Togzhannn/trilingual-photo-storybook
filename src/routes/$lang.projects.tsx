import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/portfolio/projects";
import { isLang } from "@/data/i18n";
import { pageHead } from "@/data/metadata";
export const Route = createFileRoute("/$lang/projects")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => pageHead("projects", params.lang),
  component: ProjectsPage,
});
