import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "oclock",
    compatibilityDate: "2026-06-13",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
