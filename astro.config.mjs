import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mrestelli.dev",
  // old Hugo URLs
  redirects: {
    "/cv": "/Milo_Restelli_CV.pdf",
  },
});
