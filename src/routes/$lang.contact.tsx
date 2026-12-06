import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContactPage } from "@/components/portfolio/contact";
import { isLang } from "@/data/i18n";
import { pageHead } from "@/data/metadata";
export const Route = createFileRoute("/$lang/contact")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => pageHead("contact", params.lang),
  component: ContactPage,
});
