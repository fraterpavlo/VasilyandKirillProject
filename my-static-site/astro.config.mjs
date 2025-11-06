// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  build: {
    format: "file",
    assets: "_astro", // Папка для CSS (по умолчанию)
    inlineStylesheets: "never", // Выносить CSS в отдельные файлы
  },
  trailingSlash: "never",
  vite: {
    build: {
      minify: false,
      cssMinify: false,
      rollupOptions: {
        output: {
          assetFileNames: '_astro/[name].[hash][extname]', // Файлы в папке _astro
          entryFileNames: '_astro/[name].[hash].js',
          chunkFileNames: '_astro/[name].[hash].js',
        }
      }
    },
    css: {
      // Отключить CSS modules для избежания scoped стилей
      modules: false,
    },
  },
  scopedStyleStrategy: "where", // Использовать :where() вместо data-атрибутов
});
