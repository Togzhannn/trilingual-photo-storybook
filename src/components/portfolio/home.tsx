import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  GraduationCap,
  Code2,
  ShieldCheck,
  PenTool,
  Heart,
  X,
  Sparkles,
} from "lucide-react";
import { home, pages, ui, labels, identity } from "@/data/i18n";
import { usePortfolio } from "./layout";
import { Reveal } from "./common";
function Laptop() {
  const { lang } = usePortfolio();
  return (
    <div className="hero-illustration" aria-hidden="true">
      <div className="art-orbit" />
      <span className="art-plus plus-one">+</span>
      <span className="art-plus plus-two">+</span>
      <span className="art-star">✧</span>
      <span className="art-flower">✿</span>
      <div className="art-note">
        {labels.artHello[lang]} <Heart size={18} />
      </div>
      <div className="laptop-float">
        <svg className="laptop" viewBox="0 0 400 310">
          <path
            className="laptop-shell"
            d="M65 24 Q65 12 78 12 H331 Q344 12 344 25 L329 218 H47 Z"
          />
          <path className="laptop-screen" d="M81 34 H324 L310 197 H66 Z" />
          <circle className="laptop-camera" cx="205" cy="23" r="3" />
          <path
            className="laptop-base"
            d="M47 218 H329 L375 272 Q380 279 368 282 H13 Q3 280 10 272 Z"
          />
          <path className="laptop-keys" d="M64 231 H315 L337 258 H40Z" />
          <path
            className="laptop-key-lines"
            d="M63 241H323M51 251H333M87 231L76 258M120 231L114 258M154 231L152 258M190 231V258M225 231L229 258M261 231L269 258M292 231L305 258"
          />
          <path className="laptop-trackpad" d="M153 263H232L238 276H148Z" />
          <text x="188" y="130" textAnchor="middle" className="screen-code">
            &lt; / &gt;
          </text>
          <path className="screen-heart" d="M253 67 C243 56 228 69 253 87 C278 69 263 56 253 67Z" />
        </svg>
        <span className="laptop-sticker">✳</span>
      </div>
      <div className="art-bottom-note">{labels.curiosity[lang]}</div>
    </div>
  );
}
export function HomePage() {
  const { lang, animations } = usePortfolio();
  const [word, setWord] = useState(0);
  const [characters, setCharacters] = useState(100);
  const [panel, setPanel] = useState(false);
  useEffect(() => {
    if (!animations) return;
    let index = 0,
      count = 0,
      pause = 0;
    setCharacters(0);
    setWord(0);
    const id = setInterval(() => {
      const length = home.interests[index]?.title[lang].length ?? 0;
      if (count < length) {
        count += 1;
        setCharacters(count);
      } else if (pause < 36) pause += 1;
      else {
        index = (index + 1) % home.interests.length;
        count = 0;
        pause = 0;
        setWord(index);
        setCharacters(0);
      }
    }, 85);
    return () => clearInterval(id);
  }, [animations, lang]);
  const icons = [ShieldCheck, Code2, PenTool];
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            {home.label[lang]}
          </p>
          <h1>
            {pages.home.title[lang]}
            <br />
            <span className="name-highlight">
              {identity.name.split(" ")[0]}
              <br />
              {identity.name.split(" ")[1]}
              <span className="name-period">.</span>
            </span>
          </h1>
          <p className="hero-description">{pages.home.subtitle[lang]}</p>
          <div className="hero-buttons">
            <Link to="/$lang/education" params={{ lang }} className="button primary-button">
              <GraduationCap size={19} />
              {ui.education[lang]}
              <ArrowRight size={18} />
            </Link>
            <Link to="/$lang/projects" params={{ lang }} className="button secondary-button">
              <Code2 size={19} />
              {ui.projects[lang]}
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="exploring">
            <span>{home.currently[lang]}</span>
            <span className="typing-word" key={word}>
              {animations
                ? home.interests[word]?.title[lang].slice(0, characters)
                : home.interests[0]?.title[lang]}
              <span className="typing-caret" aria-hidden="true">
                _
              </span>
            </span>
          </div>
        </div>
        <Laptop />
      </section>
      <div className="sticker-row" aria-label={home.explore[lang]}>
        <span className="sticker sticker-pink">
          <Sparkles size={15} />
          SMM & Design
        </span>
        <span className="sticker sticker-green">
          <ShieldCheck size={15} />
          {home.interests[0]?.title[lang]}
        </span>
        <span className="sticker sticker-cream">
          <PenTool size={15} />
          UI/UX
        </span>
        <span className="sticker-caption">
          {home.made[lang]} <span aria-hidden="true">↗</span>
        </span>
      </div>
      <section className="about-section">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">{labels.about[lang]}</p>
              <h2>{home.about[lang]}</h2>
            </div>
            <span className="section-flower" aria-hidden="true">
              ✳
            </span>
          </div>
          <p className="section-subtitle">{home.aboutSub[lang]}</p>
        </Reveal>
        <div className="interest-grid">
          {home.interests.map((interest, index) => {
            const Icon = icons[index] ?? Code2;
            return (
              <Reveal key={interest.icon} delay={index * 90}>
                <article className={`interest-card neo-card interest-${index}`}>
                  <span className="card-number">0{index + 1}</span>
                  <div className="interest-icon">
                    <Icon size={28} />
                  </div>
                  <h3>{interest.title[lang]}</h3>
                  <p>{interest.description[lang]}</p>
                  <span className="card-corner" aria-hidden="true">
                    ↗
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
      <Reveal>
        <section className="welcome-card neo-card">
          <div className="welcome-text">
            <p className="eyebrow">{labels.hello[lang]}</p>
            <h2>{home.welcome[lang]}</h2>
            <p>{home.welcomeSub[lang]}</p>
          </div>
          <div className={`wall-panel ${panel ? "opened" : ""}`}>
            <div className="wall-heart" aria-hidden={!panel}>
              <Heart fill="currentColor" size={62} />
              <span>{ui.thanks[lang]}</span>
              {panel && (
                <button
                  className="icon-button"
                  aria-label={ui.close[lang]}
                  onClick={() => setPanel(false)}
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <button
              className="wall-door"
              onClick={() => setPanel(true)}
              aria-expanded={panel}
              tabIndex={panel ? -1 : 0}
            >
              <span className="door-flower" aria-hidden="true">
                ✿
              </span>
              <span className="door-knob" />
              <span>
                {ui.open[lang]} <span aria-hidden="true">↗</span>
              </span>
            </button>
          </div>
        </section>
      </Reveal>
    </>
  );
}
