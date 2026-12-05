import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Publicat pe GitHub Pages la https://mihaidm.github.io/book2web/
export default defineConfig({
  site: 'https://mihaidm.github.io',
  base: '/book2web',
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
