import { Link, useSearch } from "@tanstack/react-router";
import { BookOpen, Sparkles } from "lucide-react";
import {
  categories,
  subjects,
  funFact,
  currentCourse,
  type SubjectCategory,
} from "@/data/subjects";
import { ui } from "@/data/i18n";
import { PageHeader, Reveal } from "./common";
import { usePortfolio } from "./layout";
export function SubjectsPage() {
  const { lang } = usePortfolio();
  const { filter } = useSearch({ from: "/$lang/subjects" });
  const active = filter && filter in categories ? (filter as SubjectCategory) : "all";
  return (
    <>
      <PageHeader page="subjects" />
      <div className="filter-chips" aria-label={ui.subjects[lang]}>
        <Link
          to="/$lang/subjects"
          params={{ lang }}
          search={{ filter: "all" }}
          className={`filter-chip ${active === "all" ? "selected" : ""}`}
        >
          {ui.all[lang]}
        </Link>
        {(Object.keys(categories) as SubjectCategory[]).map((key) => (
          <Link
            key={key}
            to="/$lang/subjects"
            params={{ lang }}
            search={{ filter: key }}
            className={`filter-chip ${active === key ? "selected" : ""}`}
          >
            {categories[key][lang]}
          </Link>
        ))}
      </div>
      <div className="subject-grid">
        {subjects
          .filter((item) => active === "all" || item.category === active)
          .map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 65}>
              <article className="neo-card subject-card">
                <BookOpen size={23} />
                <span className="subject-category">{categories[item.category][lang]}</span>
                <h2>{item.title}</h2>
                {item.current && <span className="status-chip">{currentCourse[lang]}</span>}
                <p>{item.description[lang]}</p>
              </article>
            </Reveal>
          ))}
      </div>
      <Reveal>
        <aside className="fun-fact">
          <Sparkles size={23} />
          <p>{funFact[lang]}</p>
        </aside>
      </Reveal>
    </>
  );
}
