import { describe, expect, it } from "vitest";
import { relativeAssetUrls, staticShell } from "../../scripts/static-assets.mjs";

describe("Apache static assets", () => {
  it("places exactly one base before eagerly requested modules", () => {
    const html = staticShell(
      '<html><head><link rel="modulepreload" href="/assets/app.js"><base href="/"/></head></html>',
    );
    expect(html.indexOf('<base href="/"/>')).toBeLessThan(html.indexOf("<link"));
    expect(html.match(/<base\s/g)).toHaveLength(1);
  });
  it("makes generated and public asset URLs relative without changing content", () => {
    expect(
      relativeAssetUrls(
        '"/./assets/app.js" "/images/profile.webp" "/favicon.png" "Тоғжан" "/kk/home"',
      ),
    ).toBe('"./assets/app.js" "./images/profile.webp" "./favicon.png" "Тоғжан" "/kk/home"');
  });

  it.each(["en", "kk", "ru"])("resolves relative assets from htdocs on a %s deep link", (lang) => {
    const html = staticShell(
      '<html><head></head><body><script src="/./assets/app.js"></script></body></html>',
    );
    const document = new DOMParser().parseFromString(html, "text/html");
    const pageUrl = `https://portfolio.example/${lang}/activities`;
    const base = new URL(document.querySelector("base").getAttribute("href"), pageUrl);
    expect(new URL(document.querySelector("script").getAttribute("src"), base).pathname).toBe(
      "/assets/app.js",
    );
  });
});
