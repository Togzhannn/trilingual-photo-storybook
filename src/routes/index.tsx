import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { HomePage } from "@/components/portfolio/home";
import { isLang } from "@/data/i18n";
import { pageHead } from "@/data/metadata";
export const Route = createFileRoute("/")({ head: () => pageHead("home"), component: Index });
function Index() {
  const navigate = useNavigate();
  useEffect(() => {
    try {
      const lang = localStorage.getItem("portfolio-language");
      if (isLang(lang) && lang !== "en")
        void navigate({ to: "/$lang/home", params: { lang }, replace: true });
    } catch {
      // Browser preferences are optional when storage is unavailable.
    }
  }, [navigate]);
  return <HomePage />;
}
