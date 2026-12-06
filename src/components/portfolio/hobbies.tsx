import { Link, useSearch } from "@tanstack/react-router";
import { Paintbrush, Music, Mic, Camera, Expand } from "lucide-react";
import { gallery } from "@/data/gallery";
import { hobbies, galleryTitle, ui, labels } from "@/data/i18n";
import { PageHeader, Reveal } from "./common";
import { usePortfolio } from "./layout";
export function HobbiesPage() {
  const { lang, openLightbox } = usePortfolio();
  const { filter } = useSearch({ from: "/$lang/hobbies" });
  const active = filter === "painting" || filter === "photography" ? filter : "all";
  const visible = gallery.filter((item) => active === "all" || item.category === active);
  const icons = [Paintbrush, Music, Mic, Camera];
  return (
    <>
      <PageHeader page="hobbies" />
      <div className="hobby-grid">
        {hobbies.map((hobby, i) => {
          const Icon = icons[i] ?? Camera;
          return (
            <Reveal key={hobby.key} delay={i * 70}>
              <article className={`neo-card hobby-card hobby-${hobby.key}`} tabIndex={0}>
                <div className="hobby-icon">
                  <Icon size={28} />
                  <span className="hobby-bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <h2>{hobby.title[lang]}</h2>
                <p>{hobby.text[lang]}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
      <section className="content-section">
        <p className="eyebrow">{labels.moments[lang]}</p>
        <h2>{galleryTitle[lang]}</h2>
        <div className="filter-chips" aria-label={galleryTitle[lang]}>
          {(["all", "painting", "photography"] as const).map((key) => (
            <Link
              key={key}
              to="/$lang/hobbies"
              params={{ lang }}
              search={{ filter: key }}
              className={`filter-chip ${active === key ? "selected" : ""}`}
            >
              {ui[key][lang]}
            </Link>
          ))}
        </div>
        <div className="masonry-gallery">
          {visible.map((item, i) => (
            <Reveal key={item.src} delay={i * 60}>
              <figure className="gallery-figure">
                <button
                  className="image-button gallery-image"
                  aria-label={item.caption[lang]}
                  onClick={() =>
                    openLightbox(
                      visible.map((photo) => ({
                        src: photo.src,
                        alt: photo.alt[lang],
                        caption: photo.caption[lang],
                      })),
                      i,
                    )
                  }
                >
                  <img
                    src={item.src}
                    alt={item.alt[lang]}
                    width="800"
                    height="1000"
                    loading="lazy"
                  />
                  <span className="image-expand">
                    <Expand size={20} />
                  </span>
                </button>
                <figcaption>
                  {item.caption[lang]}
                  <span>{ui[item.category][lang]}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
