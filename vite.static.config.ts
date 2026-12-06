import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Keep the normal config for Lovable's preview/hosting. This build uses the
// same TanStack file routes, but only its generated client shell is uploaded.
export default defineConfig({
  nitro: false,
  vite: {
    base: "./",
    define: { "import.meta.env.VITE_STATIC_HOSTING": "true" },
  },
  tanstackStart: {
    router: { basepath: "/" },
    server: { entry: "server" },
    spa: {
      enabled: true,
      prerender: { outputPath: "/index" },
    },
  },
});
