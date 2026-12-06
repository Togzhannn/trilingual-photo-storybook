import { Code2, Expand, Users } from "lucide-react";
import { projects } from "@/data/projects";
import { ui } from "@/data/i18n";
import { PageHeader, Reveal, ExternalButton } from "./common";
import { GithubIcon, usePortfolio } from "./layout";
export function ProjectsPage() {
  const { lang, openLightbox } = usePortfolio();
  return (
    <>
      <PageHeader page="projects" />
      <div className="projects-grid">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 70}>
            <article className="neo-card project-card">
              {project.image && project.alt ? (
                <button
                  className={`image-button project-image ${project.title === "ANYQ" ? "anyq-image" : ""}`}
                  aria-label={`${ui.screenshot[lang]} — ${project.title}`}
                  onClick={() =>
                    openLightbox(
                      [
                        {
                          src: project.image ?? "",
                          alt: project.alt?.[lang] ?? project.title,
                          caption: project.title,
                        },
                      ],
                      0,
                    )
                  }
                >
                  <img
                    src={project.image}
                    alt={project.alt[lang]}
                    width="1100"
                    height="700"
                    loading="lazy"
                  />
                  <span className="image-expand">
                    <Expand size={20} />
                  </span>
                </button>
              ) : (
                <div className="project-code-art" aria-hidden="true">
                  <Code2 size={74} />
                  <span>model / enums / exceptions / utility</span>
                </div>
              )}
              <div className="project-info">
                <span className="small-chip">
                  <Users size={13} />
                  {ui.team[lang]}
                </span>
                <p className="eyebrow">{project.course}</p>
                <h2>{project.title}</h2>
                <p>{project.description[lang]}</p>
                {project.role && <p className="project-role">{project.role[lang]}</p>}
                <div className="project-tags">
                  {project.tags
                    .filter((tag) => tag !== "Wellbeing")
                    .map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                </div>
                {project.repository && (
                  <ExternalButton href={project.repository}>
                    <GithubIcon />
                    {ui.repository[lang]}
                  </ExternalButton>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
