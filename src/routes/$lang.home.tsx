import { createFileRoute, notFound } from "@tanstack/react-router";
import { HomePage } from "@/components/portfolio/home";
import { isLang } from "@/data/i18n";
import { pageHead } from "@/data/metadata";
export const Route = createFileRoute("/$lang/home")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => pageHead("home", params.lang),
  component: HomePage,
});
