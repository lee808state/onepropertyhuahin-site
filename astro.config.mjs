import { defineConfig } from 'astro/config';

// Lowercase, hyphenated URLs with trailing slashes (decisions log, 12 Dec 2026).
export default defineConfig({
  site: 'https://www.onepropertyhuahin.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
