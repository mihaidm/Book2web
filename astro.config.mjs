import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Publicat pe GitHub Pages la https://mihaidm.github.io/Book2web/
export default defineConfig({
  site: 'https://mihaidm.github.io',
  base: '/Book2web',
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
