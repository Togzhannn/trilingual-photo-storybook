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
- Read browser preferences only after hydration and write only language, theme and animation settings; no app-owned accounts or tracking.
- Use native dialog elements for modal focus trapping and restore lightbox trigger focus; all ongoing animations obey the shared motion preference and reduced-motion setting.
- Keep Apache static output in the separate vite.static.config.ts and scripts export pipeline; npm run build exports only dist/static while the default config preserves Lovable preview/hosting.
- Normalize static asset URLs only during export and retain the domain-root HTML base plus Apache fallback; this keeps localized deep links working without changing portfolio presentation or translations.
- Keep the static-only base in RootShell and wrap the portfolio in ClientOnly only for static exports; a shared localized shell must not hydrate root-page markup on a different deep link, and the base must precede preload tags in exported HTML.
