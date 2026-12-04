import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mylo17.github.io",
  // old Hugo URLs
  redirects: {
    "/cv": "/Milo_Restelli_CV.pdf",
  },
});
