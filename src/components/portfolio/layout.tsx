import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Link, useLocation, useHydrated } from "@tanstack/react-router";
import {
  Home,
  GraduationCap,
  BookOpen,
  Trophy,
  Palette,
  FolderCode,
  Send,
  Sun,
  Moon,
  Sparkles,
  Menu,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShieldCheck,
} from "lucide-react";
import { identity, isLang, pages, ui, type Lang, type Page } from "@/data/i18n";
import { contact } from "@/data/contact";
export const destinations = {
  home: "/$lang/home",
  education: "/$lang/education",
  subjects: "/$lang/subjects",
  activities: "/$lang/activities",
  hobbies: "/$lang/hobbies",
  projects: "/$lang/projects",
  contact: "/$lang/contact",
} as const;
const navIcons = {
  home: Home,
  education: GraduationCap,
  subjects: BookOpen,
  activities: Trophy,
  hobbies: Palette,
  projects: FolderCode,
  contact: Send,
};
export type LightboxItem = { src: string; alt: string; caption: string };
const PortfolioContext = createContext<{
  lang: Lang;
  animations: boolean;
  openLightbox: (items: LightboxItem[], index: number) => void;
}>({ lang: "en", animations: false, openLightbox: () => {} });
export const usePortfolio = () => useContext(PortfolioContext);
export function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.09c-3.14.68-3.8-1.34-3.8-1.34-.51-1.31-1.25-1.66-1.25-1.66-1.03-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1 1.78 1.1 3.29.75.1-.73.39-1.22.71-1.5-2.5-.29-5.14-1.25-5.14-5.57 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.31 3.08 1.16a10.7 10.7 0 0 1 5.62 0c2.14-1.47 3.08-1.16 3.08-1.16.61 1.55.23 2.69.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.33-2.64 5.27-5.15 5.55.41.35.77 1.04.77 2.1v3.29c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}
export function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8v-4.64c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.51V9.2h2.83v1.3h.04c.39-.75 1.36-1.55 2.8-1.55 2.99 0 3.57 1.97 3.57 4.53v5.27Z" />
    </svg>
  );
}
function trapModalFocus(event: ReactKeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const controls = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>(
      'button, a[href], input, textarea, [tabindex="0"]',
    ),
  ).filter((node) => node.getClientRects().length > 0 && !node.hasAttribute("disabled"));
  const first = controls[0],
    last = controls.at(-1);
  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
export function PortfolioLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const segments = location.pathname.split("/");
  const lang: Lang = isLang(segments[1]) ? segments[1] : "en";
  const last = segments[2];
  const page: Page = last && last in pages ? (last as Page) : "home";
  const hydrated = useHydrated();
  const [dark, setDark] = useState(false);
  const [animations, setAnimations] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [egg, setEgg] = useState(false);
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const menuDialog = useRef<HTMLDialogElement>(null);
  const eggDialog = useRef<HTMLDialogElement>(null);
  const priorFocus = useRef<HTMLElement | null>(null);
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let savedTheme: string | null = null,
      savedMotion: string | null = null;
    try {
      savedTheme = localStorage.getItem("portfolio-theme");
      savedMotion = localStorage.getItem("portfolio-animations");
    } catch {
      // Browser preferences are optional when storage is unavailable.
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setDark(
      savedTheme
        ? savedTheme === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
    setAnimations(!reduced.matches && savedMotion !== "off");
    const motionChange = () => {
      if (reduced.matches) setAnimations(false);
    };
    reduced.addEventListener("change", motionChange);
    return () => reduced.removeEventListener("change", motionChange);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.dataset["motion"] = animations ? "on" : "off";
  }, [dark, animations]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${ui[page][lang]} · Togzhan Razuan`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", pages[page].subtitle[lang]);
    try {
      localStorage.setItem("portfolio-language", lang);
    } catch {
      // Browser preferences are optional when storage is unavailable.
    }
    setDrawer(false);
  }, [lang, page]);
  useEffect(() => {
    if (drawer) menuDialog.current?.showModal();
    else menuDialog.current?.close();
  }, [drawer]);
  useEffect(() => {
    if (lightbox) {
      modal.current?.showModal();
    } else {
      modal.current?.close();
      priorFocus.current?.focus();
    }
  }, [lightbox]);
  useEffect(() => {
    if (!confetti) return;
    const timer = setTimeout(() => setConfetti(false), 1000);
    return () => clearTimeout(timer);
  }, [confetti]);
  useEffect(() => {
    if (!egg) return;
    eggDialog.current?.showModal();
    const timer = setTimeout(() => setEgg(false), 6000);
    return () => clearTimeout(timer);
  }, [egg]);
  useEffect(() => {
    let text = "",
      sequence = "";
    const code =
      "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEgg(false);
        setDrawer(false);
        setLightbox(null);
      }
      if (
        event.target instanceof HTMLElement &&
        event.target.closest('input, textarea, [contenteditable="true"]')
      )
        return;
      text = (text + event.key.toLowerCase()).slice(-4);
      sequence = (sequence + "," + event.key).split(",").slice(-10).join(",");
      if (text === "hack" || sequence === code) setEgg(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    if (!animations || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      if (cursor.current) {
        cursor.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      }
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [animations]);
  const changeTheme = () => {
    setDark(!dark);
    try {
      localStorage.setItem("portfolio-theme", !dark ? "dark" : "light");
    } catch {
      // Browser preferences are optional when storage is unavailable.
    }
  };
  const changeAnimations = () => {
    const value = !animations && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAnimations(value);
    try {
      localStorage.setItem("portfolio-animations", value ? "on" : "off");
    } catch {
      // Browser preferences are optional when storage is unavailable.
    }
  };
  const languages = (
    <div className="language-switch" aria-label={ui.language[lang]}>
      {(["kk", "ru", "en"] as const).map((language, index) => (
        <span key={language}>
          {index > 0 && (
            <span className="language-divider" aria-hidden="true">
              |
            </span>
          )}
          <Link
            to={destinations[page]}
            params={{ lang: language }}
            lang={language}
            aria-current={language === lang ? "true" : undefined}
          >
            {language === "kk" ? "ҚАЗ" : language === "ru" ? "РУС" : "ENG"}
          </Link>
        </span>
      ))}
    </div>
  );
  const sidebarContent = (
    <>
      <div className="profile-block">
        <button
          className="avatar-button"
          aria-label={ui.portraitButton[lang]}
          onClick={() => animations && setConfetti(true)}
        >
          <img
            src="/images/profile.webp"
            alt={identity.avatar[lang]}
            width="640"
            height="640"
            fetchPriority="high"
          />
          <span className="avatar-flower" aria-hidden="true">
            ✿
          </span>
          {confetti && (
            <span className="confetti" aria-hidden="true">
              ✦ <Heart size={16} /> ✧ ✿
            </span>
          )}
        </button>
        <h2>{identity.name}</h2>
        <p>{identity.study[lang]}</p>
        <span className="profile-rule" aria-hidden="true" />
      </div>
      <nav aria-label={ui.menu[lang]} className="navigation">
        {(Object.keys(destinations) as Page[]).map((key) => {
          const Icon = navIcons[key];
          return (
            <Link
              key={key}
              to={destinations[key]}
              params={{ lang }}
              className={`nav-link ${page === key ? "active" : ""}`}
              aria-current={page === key ? "page" : undefined}
            >
              <Icon size={19} />
              <span>{ui[key][lang]}</span>
              {page === key && <span className="active-dot" aria-hidden="true" />}
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-bottom">
        {languages}
        <div className="preferences">
          <button
            onClick={changeTheme}
            className="setting-button"
            aria-label={dark ? ui.light[lang] : ui.dark[lang]}
          >
            {dark ? <Moon size={18} /> : <Sun size={18} />}
            <span>{dark ? ui.dark[lang] : ui.light[lang]}</span>
            <span className={`toggle ${dark ? "checked" : ""}`} aria-hidden="true">
              <i />
            </span>
          </button>
          <button onClick={changeAnimations} className="setting-button" aria-pressed={animations}>
            <Sparkles size={18} />
            <span>{animations ? ui.animationsOn[lang] : ui.animationsOff[lang]}</span>
            <span className={`toggle ${animations ? "checked" : ""}`} aria-hidden="true">
              <i />
            </span>
          </button>
        </div>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-github"
        >
          <GithubIcon />
          <span>GitHub</span>
          <ArrowUpRight size={16} />
        </a>
        <p className="sidebar-note">{ui.footer[lang]}</p>
      </div>
    </>
  );
  const image = lightbox?.items[lightbox.index];
  const nextImage = (direction: number) =>
    setLightbox((value) =>
      value
        ? { ...value, index: (value.index + direction + value.items.length) % value.items.length }
        : null,
    );
  return (
    <PortfolioContext.Provider
      value={{
        lang,
        animations,
        openLightbox: (items, index) => {
          priorFocus.current =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
          setLightbox({ items, index });
        },
      }}
    >
      <a className="skip-link" href="#main-content">
        {ui.skip[lang]}
      </a>
      <aside className="desktop-sidebar">{sidebarContent}</aside>
      <header className="mobile-header">
        <button onClick={() => setDrawer(true)} aria-label={ui.menu[lang]}>
          <Menu size={22} />
        </button>
        <img src="/images/profile.webp" alt={identity.avatar[lang]} width="36" height="36" />
        <span>{identity.name}</span>
        {languages}
      </header>
      <dialog
        ref={menuDialog}
        className="drawer"
        onKeyDown={trapModalFocus}
        onCancel={() => setDrawer(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setDrawer(false);
        }}
      >
        <button
          className="drawer-close icon-button"
          aria-label={ui.close[lang]}
          onClick={() => setDrawer(false)}
        >
          <X />
        </button>
        {sidebarContent}
      </dialog>
      <div className={`main-shell background-${page}`}>
        <div className="background-blobs" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="announcement" tabIndex={0}>
          <div className="ticker-track">
            <span>
              {ui.ticker[lang]} <span aria-hidden="true"> ✳ </span>
            </span>
            <span aria-hidden="true">{ui.ticker[lang]} ✳ </span>
          </div>
        </div>
        <main id="main-content" className="main-content" tabIndex={-1} key={`${lang}-${page}`}>
          {children}
        </main>
        <footer className="footer">
          <span>{ui.footer[lang]}</span>
          <span className="footer-heart" aria-hidden="true">
            ♡
          </span>
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.linkedinAriaLabel[lang]}
            >
              <LinkedinIcon />
              <span>{ui.linkedin[lang]}</span>
            </a>
          )}
          <Link to="/$lang/contact" params={{ lang }} hash="privacy">
            <ShieldCheck size={14} />
            {ui.privacy[lang]}
          </Link>
        </footer>
      </div>
      {hydrated && <span hidden data-testid="client-ready" />}
      {animations && (
        <div ref={cursor} className="cursor-sparkle" aria-hidden="true">
          ✧
        </div>
      )}
      <dialog
        ref={modal}
        className="lightbox"
        aria-label={image?.caption ?? ui.screenshot[lang]}
        onCancel={() => setLightbox(null)}
        onKeyDown={(event) => {
          trapModalFocus(event);
          if (event.key === "ArrowLeft") nextImage(-1);
          if (event.key === "ArrowRight") nextImage(1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setLightbox(null);
        }}
      >
        {image && (
          <div className="lightbox-content">
            <button
              className="icon-button lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label={ui.close[lang]}
            >
              <X />
            </button>
            <img src={image.src} alt={image.alt} width="1400" height="1000" />
            <div className="lightbox-caption">
              <span>{image.caption}</span>
              <span>
                {(lightbox?.index ?? 0) + 1} / {lightbox?.items.length}
              </span>
            </div>
            {(lightbox?.items.length ?? 0) > 1 && (
              <div className="lightbox-controls">
                <button
                  className="icon-button"
                  aria-label={ui.previous[lang]}
                  onClick={() => nextImage(-1)}
                >
                  <ChevronLeft />
                </button>
                <button
                  className="icon-button"
                  aria-label={ui.next[lang]}
                  onClick={() => nextImage(1)}
                >
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
      {egg && (
        <dialog
          ref={eggDialog}
          className="easter-egg"
          onKeyDown={trapModalFocus}
          aria-label={ui.egg[lang]}
          onCancel={() => setEgg(false)}
        >
          <button
            autoFocus
            className="icon-button"
            onClick={() => setEgg(false)}
            aria-label={ui.close[lang]}
          >
            <X />
          </button>
          {animations && (
            <div className="code-rain" aria-hidden="true">
              {Array.from({ length: 16 }, (_, i) => (
                <span key={i} style={{ animationDelay: `${i * -0.4}s` }}>
                  01
                  <br />
                  101
                  <br />
                  0101
                  <br />
                  {"{}"}
                  <br />
                  1010
                  <br />
                  {"</>"}
                  <br />
                  0101
                  <br />
                  101
                  <br />
                  01
                </span>
              ))}
            </div>
          )}
          <p>{ui.egg[lang]}</p>
        </dialog>
      )}
    </PortfolioContext.Provider>
  );
}
