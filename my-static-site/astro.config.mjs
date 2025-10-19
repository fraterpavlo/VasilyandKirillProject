// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  build: {
    format: "file",
    assets: "_assets",
    inlineStylesheets: "always",
  },
  trailingSlash: "never",
  vite: {
    build: {
      minify: false,
      cssMinify: false,
    },
  },
});
