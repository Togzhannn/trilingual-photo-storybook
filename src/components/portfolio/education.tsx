import { GraduationCap, School } from "lucide-react";
import { education } from "@/data/i18n";
import { PageHeader, Reveal } from "./common";
import { usePortfolio } from "./layout";
export function EducationPage() {
  const { lang, openLightbox } = usePortfolio();
  return (
    <>
      <PageHeader page="education" />
      <div className="education-timeline">
        {education.map((item, index) => (
          <Reveal key={item.title} delay={index * 100}>
            <article className="neo-card education-card">
              <span className="timeline-dot" />
              <span className="status-chip">{item.status[lang]}</span>
              <div className="education-title">
                {index === 0 ? <GraduationCap size={28} /> : <School size={28} />}
                <h2>{item.title}</h2>
              </div>
              <p className="education-course">
                {typeof item.subtitle === "string" ? item.subtitle : item.subtitle[lang]}
              </p>
              <p>{item.text[lang]}</p>
              {"image" in item && item.image && item.alt && (
                <button
                  className="image-button school-image"
                  aria-label={item.alt[lang]}
                  onClick={() =>
                    openLightbox([{ src: item.image, alt: item.alt[lang], caption: item.title }], 0)
                  }
                >
                  <img
                    src={item.image}
                    alt={item.alt[lang]}
                    width="1100"
                    height="750"
                    loading="lazy"
                  />
                </button>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
