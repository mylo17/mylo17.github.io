import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mylo17.github.io",
  // old Hugo URLs
  redirects: {
    "/about": "/#about",
    "/cv": "/#work",
  },
});
