import { defineConfig } from "astro/config";

// Site estático. As URLs terminam em "/" e são as mesmas do site original.
export default defineConfig({
  site: "https://macchioengenharia.com.br",
  trailingSlash: "always",
  build: { format: "directory" },
  compressHTML: true,
  devToolbar: { enabled: false },
});
