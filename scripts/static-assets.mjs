// Start normalizes Vite's './' base to '/./' in its server manifest.
// Public media literals aren't processed by Vite, so relativize those too.
// Only URL prefixes change; text, translations and styles remain untouched.
export function relativeAssetUrls(source) {
  return source
    .replace(/(["'`])\/(?:\.\/)?(assets|images|fonts)\//g, "$1./$2/")
    .replace(/(["'`])\/favicon\.png/g, "$1./favicon.png");
}

export function staticShell(source) {
  // Apache serves the same document at /en/home and other deep links. Resolve
  // relative entry/media URLs from htdocs, not from the current page's folder.
  // React hoists base tags after preloads; move it first so the browser does
  // not eagerly request modules relative to /kk/ or /ru/ before seeing it.
  const html = relativeAssetUrls(source).replace(/<base\s[^>]*>/g, "");
  return html.replace(/<head>/, '<head><base href="/"/>');
}
