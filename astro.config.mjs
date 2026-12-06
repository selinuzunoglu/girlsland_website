import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://girlsland.app',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
