/** @type {import('astro')} */
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  markdown: {
    shikiConfig: {
      theme: "github-light-high-contrast",
    },
  },
  site: "https://florian.geierstanger.org",
  integrations: [mdx()],
  build: {
    // The CSS is tiny (~1.5 kB compressed): inlining avoids render-blocking requests.
    inlineStylesheets: "always",
  },
});
