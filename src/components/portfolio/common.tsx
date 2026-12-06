import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { pages, ui, type Page } from "@/data/i18n";
import { usePortfolio } from "./layout";
export function PageHeader({ page }: { page: Page }) {
  const { lang } = usePortfolio();
  return (
    <header className="page-heading">
      <p className="eyebrow">// {ui[page][lang].toLowerCase()}</p>
      <h1>{pages[page].title[lang]}</h1>
      <p className="page-subtitle">{pages[page].subtitle[lang]}</p>
    </header>
  );
}
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { animations } = usePortfolio();
  useEffect(() => {
    const node = ref.current;
    if (!node || !animations) return;
    node.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            node.classList.add("revealed");
            observer.disconnect();
          }
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [animations]);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
export function ExternalButton({
  href,
  children,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      className="button secondary-button"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
    >
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}
