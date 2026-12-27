/** @type {import('astro')} */
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  markdown: {
    shikiConfig: {
      theme: "github-light-high-contrast",
      transformers: [
        {
          // The theme's comment grey misses 4.5:1 on our code background.
          name: "darken-comments",
          span(node) {
            node.properties.style = node.properties.style?.replace(
              /#66707b/i,
              "#57606a"
            );
          },
        },
      ],
    },
  },
  site: "https://florian.geierstanger.org",
  integrations: [mdx()],
  build: {
    inlineStylesheets: "never",
  },
});
