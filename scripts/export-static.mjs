import { cp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { relativeAssetUrls, staticShell } from "./static-assets.mjs";

const client = "dist/client";
const destination = "dist/static";
await stat(join(client, "index.html"));
await rm(destination, { recursive: true, force: true });
await cp(client, destination, { recursive: true });
// Ensure dotfiles survive the build and upload; Vite may omit them on copy.
await cp("public/.htaccess", join(destination, ".htaccess"));

async function transform(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await transform(path);
    } else if (/\.(html|js|css)$/.test(entry.name)) {
      const source = await readFile(path, "utf8");
      const result = entry.name === "index.html" ? staticShell(source) : relativeAssetUrls(source);
      if (result !== source) await writeFile(path, result);
    }
  }
}

await transform(destination);
// Vite metadata is build tooling, not something Apache needs to serve.
await rm(join(destination, ".vite"), { recursive: true, force: true });
console.log(
  "Static site ready: upload the CONTENTS of dist/static to htdocs, including .htaccess.",
);
