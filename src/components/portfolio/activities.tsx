import { Award, ShieldCheck, ArrowRight, Sparkles, Check, Clock } from "lucide-react";
import { buildathon, courses, ciscoTitle, ciscoSubtitle, profverse } from "@/data/activities";
import { ui } from "@/data/i18n";
import { PageHeader, Reveal } from "./common";
import { usePortfolio } from "./layout";
export function ActivitiesPage() {
  const { lang, openLightbox } = usePortfolio();
  return (
    <>
      <PageHeader page="activities" />
      <Reveal>
        <article className="neo-card buildathon-card">
          <div className="section-heading">
            <div>
              <span className="status-chip">{buildathon.subtitle[lang]}</span>
              <h2>{buildathon.title}</h2>
            </div>
            <Award size={42} />
          </div>
          <h3>
            ANYQ <span className="small-chip">{ui.team[lang]}</span>
          </h3>
          <p>{buildathon.description[lang]}</p>
          <p>{buildathon.participation[lang]}</p>
          <ol className="story-timeline">
            {buildathon.timeline.map((step, i) => (
              <li key={step.en}>
                <span>0{i + 1}</span>
                {step[lang]}
                {i < 3 && <ArrowRight size={17} aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <button
            className="button secondary-button"
            onClick={() =>
              openLightbox(
                [
                  {
                    src: buildathon.certificate,
                    alt: buildathon.alt[lang],
                    caption: buildathon.alt[lang],
                  },
                ],
                0,
              )
            }
          >
            <Award size={18} />
            {ui.certificate[lang]}
            <ArrowRight size={16} />
          </button>
        </article>
      </Reveal>
      <section className="content-section">
        <Reveal>
          <p className="eyebrow">// cisco networking academy</p>
          <h2>{ciscoTitle[lang]}</h2>
          <p className="section-subtitle">{ciscoSubtitle[lang]}</p>
        </Reveal>
        <div className="course-grid">
          {courses.map((course, i) => (
            <Reveal key={course.title} delay={i * 65}>
              <article className="neo-card course-card">
                {course.badge ? (
                  <img
                    className="course-badge"
                    src={course.badge}
                    alt={course.alt?.[lang] ?? course.title}
                    width="180"
                    height="180"
                    loading="lazy"
                  />
                ) : (
                  <div className="course-placeholder">
                    <ShieldCheck size={50} />
                  </div>
                )}
                <h3>{course.title}</h3>
                <span className={`status-chip ${course.completed ? "" : "pending"}`}>
                  {course.completed ? <Check size={13} /> : <Clock size={13} />}{" "}
                  {course.completed ? ui.completed[lang] : ui.inProgress[lang]}
                </span>
                {course.date && <p className="course-date">{course.date[lang]}</p>}
                {course.certificate && (
                  <button
                    className="text-button"
                    onClick={() =>
                      openLightbox(
                        [
                          {
                            src: course.certificate ?? "",
                            alt: `${course.title} — ${ui.certificate[lang]}`,
                            caption: course.title,
                          },
                        ],
                        0,
                      )
                    }
                  >
                    {ui.certificate[lang]}
                    <ArrowRight size={15} />
                  </button>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <Reveal>
        <article className="neo-card profverse-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">// smm & design</p>
              <h2>{profverse.title}</h2>
            </div>
            <Sparkles size={36} />
          </div>
          <span className="small-chip">{profverse.subtitle[lang]}</span>
          <p>{profverse.text[lang]}</p>
          <button
            className="button secondary-button"
            onClick={() =>
              openLightbox(
                [
                  {
                    src: profverse.certificate,
                    alt: profverse.alt[lang],
                    caption: profverse.title,
                  },
                ],
                0,
              )
            }
          >
            <Award size={18} />
            {ui.certificate[lang]}
            <ArrowRight size={17} />
          </button>
        </article>
      </Reveal>
    </>
  );
}
