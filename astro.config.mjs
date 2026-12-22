// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://hassan.umari.dev',
  integrations: [mdx()],
  redirects: {
    '/documents': '/documents.pdf',
    '/education': '/education.pdf',
    '/experience': '/experience.pdf',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
