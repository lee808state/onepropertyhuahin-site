import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Lowercase, hyphenated URLs with trailing slashes (decisions log, 12 Dec 2026).
export default defineConfig({
  site: 'https://www.onepropertyhuahin.com',
  trailingSlash: 'always',
  // Sitemap of every indexable page; the saved page is private to each visitor.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/favorites/') })],
  build: { format: 'directory' },
});
