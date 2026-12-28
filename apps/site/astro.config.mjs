// @ts-check
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

/**
 * Site configuration.
 *
 * The production origin enables canonical and `hreflang` links.
 *
 * Italian is served without a prefix and English under `/en/`, which mirrors
 * the language switch in the editor.
 */
export default defineConfig({
  site: 'https://riparti.app',
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
