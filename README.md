# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Static deployment to Apache shared hosting

```sh
npm install
npm run build
```

Upload the **contents of `dist/static/`** to your domain's **`htdocs/`** folder.
This includes `index.html`, `assets/`, `images/`, `fonts/`, `favicon.png`,
`robots.txt`, and the hidden **`.htaccess`** file. Enable hidden-file display
in your FTP client or hosting file manager. Do not upload `dist/server`,
`node_modules`, or the source code. No Node.js server is needed on the host.

The separate static configuration uses TanStack Start's SPA shell with the
existing file routes. JavaScript renders the same portfolio and localized
metadata in the browser. Initial HTML is a shell, so crawlers that do not run
JavaScript may see less content than with server rendering.

Asset URLs are relative. A root `<base href="/">` makes them resolve correctly
when Apache serves `index.html` at `/kk/projects`, `/ru/education`, or
`/en/activities`. This setup targets the domain root (`htdocs`), not a nested
subdirectory. `.htaccess` preserves real files and folders and falls back to
`index.html` for page requests, including direct opens and reloads. Missing
files under assets/images/fonts remain 404s.

Apache needs **mod_rewrite** enabled and permission to use the `.htaccess`
directives (`AllowOverride FileInfo Options Indexes`, or `AllowOverride All`).
If the host returns 500, check its error log and allowed directives. If deep
links return 404, check that `.htaccess` was uploaded and overrides are enabled.

After upload, directly open and reload `/en/activities`, `/kk/projects`, and
`/ru/education`. `npm run dev` still uses the original Lovable preview
configuration; the Apache build does not replace the router or change content.
