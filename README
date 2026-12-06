# Togzhan Razuan — Trilingual Personal Website

Personal portfolio website of Togzhan Razuan, a student at Kazakh-British Technical University (KBTU).
The site is available in **Kazakh (KK), Russian (RU) and English (EN)** and works on desktop and mobile.

Built for **TSIS #01 — Software Engineering (KBTU)** as a vibe-coded project with a documented
requirements → design → coding → testing → launch process.

- **Live site:** https://togzhanrazuan.freedev.app
- **Repository:** https://github.com/Togzhannn/trilingual-photo-storybook
- **Release:** see the latest tag under *Releases* (final commit is recorded in `04_Demo.txt` of the submission)

## What the site contains

Seven localized pages, each available under `/kk/…`, `/ru/…` and `/en/…`:

| Page | Path | Content |
| --- | --- | --- |
| Home | `/{lang}/home` | Short introduction and language selector |
| Education | `/{lang}/education` | KBTU, major, previous high school |
| Subjects | `/{lang}/subjects` | Completed subjects and learning portfolio |
| Activities | `/{lang}/activities` | Achievements, certificates, extracurricular activities |
| Hobbies | `/{lang}/hobbies` | Hobbies and photo gallery |
| Projects | `/{lang}/projects` | Selected projects |
| Contact | `/{lang}/contact` | Professional links, future plans, privacy statement |

`{lang}` is `kk`, `ru` or `en`. The root `/` shows the English home page, or redirects to the language
saved in the visitor's browser.

## Tech stack

- [TanStack Start](https://tanstack.com/start) and TanStack Router (file-based routes, SPA mode)
- React and TypeScript
- Tailwind CSS (v4) with a small set of shadcn/ui components (Radix UI)
- Vite for builds, Vitest for automated tests, ESLint and Prettier for code quality
- Fonts (Inter, JetBrains Mono, Manrope) and all images are stored locally in `public/`
  — the site makes no remote image or font requests.

## Project structure

```
src/
  routes/            File-based routes: __root.tsx, index.tsx, $lang.<page>.tsx
  components/
    portfolio/       Shared layout and page components
    ui/              shadcn/ui primitives
  data/              All content and KK/RU/EN translations (i18n.ts, subjects.ts, projects.ts, …)
  test/              Vitest tests (routing, contact validation, static hosting)
public/              Local images, fonts, favicon, robots.txt
scripts/             Static export pipeline for Apache hosting
docs/                Diagram sources (Mermaid): architecture, language switching, sitemap
AGENTS.md            Instructions for AI coding assistants
```

Content is kept separate from presentation: text and translations live in `src/data`,
and components only render it.

## Commands

```sh
npm install        # install dependencies
npm run dev        # local development server
npm test           # run automated tests (Vitest)
npm run lint       # ESLint
npm run build      # static export for Apache hosting → dist/static
```

## Deployment (InfinityFree)

1. Run `npm run build`.
2. Upload the **contents** of `dist/static/` (including the hidden `.htaccess`) into `htdocs`
   via the InfinityFree File Manager (Zip & Extract) or FTP.
3. Open the HTTPS URL of the free InfinityFree subdomain.

The `.htaccess` file serves real files directly and routes every other page URL to `index.html`,
so deep links such as `/kk/projects` work after a page reload.

## Language switching

The visitor can change the language from the header on every page. The page path changes
(`/en/…` → `/kk/…`), `<html lang>`, the page title and the meta description are updated, and the chosen
language is saved in the browser (`localStorage`, key `portfolio-language`). Theme and animation
preferences are stored the same way. No accounts, cookies for tracking or analytics are used.

## Privacy

The site publishes only information the owner chose to make public: education, subjects, activities,
projects and professional links. It does not publish a phone number, home address, grades, documents or
private identifiers. Contact is through the GitHub and LinkedIn links on the Contact page; the e-mail form
is displayed only if a public contact address is configured in `src/data/contact.ts`.

## Documentation of the engineering process

The submission report (requirements, user stories, privacy review, design decisions, traceability matrix,
test evidence, AI-assisted workflow and reflection) is submitted separately as `01_Report.pdf`.
Editable diagram sources are in [`docs/`](docs/).

## Licenses of main third-party components

| Component | License |
| --- | --- |
| React, React DOM | MIT |
| TanStack Start, TanStack Router, TanStack Query | MIT |
| Tailwind CSS, tw-animate-css | MIT |
| shadcn/ui components, Radix UI | MIT |
| lucide-react (icons) | ISC |
| Vite, Vitest | MIT |
| Inter, JetBrains Mono, Manrope fonts | SIL Open Font License 1.1 |

Photographs, certificates and project screenshots in `public/images/` belong to the site owner.
Project code is © Togzhan Razuan; third-party components keep their own licenses.

## Known limitations

- Static hosting on InfinityFree free tier: no server-side code, so the site is a static single-page app.
- A newly created InfinityFree subdomain can take time to become reachable because of DNS propagation.
- Translations were reviewed by the owner; automated translation was used only as an aid.
