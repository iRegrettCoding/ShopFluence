// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: replace with the real domain once it's set up on Cloudflare Pages.
// Used for the sitemap, canonical URL and Open Graph image URLs.
const SITE_URL = 'https://shopfluence.pages.dev';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  // Demo sites under /demos/ are concepts: keep them out of the sitemap
  // (they also carry a noindex tag).
  integrations: [sitemap({ filter: (page) => !page.includes('/demos/') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
