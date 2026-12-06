<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio architecture
- Keep the supported TanStack Start file routes and shared layout around the root Outlet; this project cannot be replaced with React Router or a plain Vite SPA.
- Store all fixed portfolio content and translations in src/data, with English, Kazakh and Russian variants; this keeps presentation separate from verified facts.
- Keep images and fonts local under public because the owner explicitly requires self-contained media with no remote image requests.
- Use src/components/portfolio for shared and page presentation; each of the seven pages retains its own route and localized metadata.
- Apply the active navigation highlight directly to its link so wrapped translations determine its size and position in both navigation layouts.
- Read browser preferences only after hydration and write only language, theme and animation settings; no app-owned accounts or tracking.
- Use native dialog elements for modal focus trapping and restore lightbox trigger focus; all ongoing animations obey the shared motion preference and reduced-motion setting.
- Keep Apache static output in the separate vite.static.config.ts and scripts export pipeline; npm run build exports only dist/static while the default config preserves Lovable preview/hosting.
- Normalize static asset URLs only during export and retain the domain-root HTML base plus Apache fallback; this keeps localized deep links working without changing portfolio presentation or translations.
- Keep the static-only base in RootShell and wrap the portfolio in ClientOnly only for static exports; a shared localized shell must not hydrate root-page markup on a different deep link, and the base must precede preload tags in exported HTML.

## Project scope
Personal trilingual (Kazakh, Russian, English) portfolio website for Togzhan Razuan (KBTU), built for TSIS #01 Software Engineering. Seven pages: home, education, subjects, activities, hobbies, projects, contact. Static hosting on InfinityFree (Apache). No backend, no accounts, no analytics.

## Commands
- `npm install` — install dependencies
- `npm run dev` — local dev server
- `npm test` — Vitest tests (must pass before every commit)
- `npm run lint` — ESLint (must pass before every commit)
- `npm run build` — static export to `dist/static` (upload its contents, including `.htaccess`, to `htdocs`)

## Conventions
- TypeScript strict; Prettier formatting (`npm run format`).
- Every user-visible string must exist in all three languages (`en`, `kk`, `ru`) via the `tr(en, kk, ru)` helper in `src/data/i18n.ts`. Never add text in only one language.
- Page titles and meta descriptions come from `src/data/metadata.ts`; keep them localized.
- Semantic HTML, visible focus states, alt text for every image, keyboard-accessible navigation, respect `prefers-reduced-motion`.
- Do not add remote images, remote fonts, trackers or third-party scripts.
- Do not add dependencies without a reason; remove unused code and placeholder text.
- Commit messages: short imperative summary describing one change.

## Privacy rules
- Publish only verified, owner-approved facts. Never publish a phone number, home address, grades, documents or private identifiers.
- Do not invent achievements, subjects or project claims.
- Do not put secrets, tokens or keys in the repository.
- Permission is required before publishing information or photos about another person.

## Acceptance criteria (Definition of Done)
- Site opens over HTTPS with no broken essential links or missing assets.
- All seven pages are complete in Kazakh, Russian and English; the language can be switched from every page; `<html lang>` matches the page language; Kazakh/Cyrillic characters display correctly.
- Layout works on desktop and mobile (down to 360 px width).
- Deep links such as `/kk/projects` work after reload on the hosted site.
- `npm test` and `npm run lint` pass; changes are traceable to requirements in the report.

## Documentation
Diagram sources (Mermaid) are in `docs/`. Update them when the architecture, navigation or language-switching behavior changes.
