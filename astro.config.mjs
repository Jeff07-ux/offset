// @ts-check
import { readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// PLACEHOLDER: the live domain. Keep in step with SITE.url in src/data/site.ts.
const site = 'https://www.example.com';

// /work stays out of the sitemap until the first case study is published.
const hasWork = readdirSync('./src/content/work').some((f) => f.endsWith('.md') && !f.startsWith('_'));

// Pages kept out of the sitemap. They also carry a noindex tag.
const hidden = [/\/lab\//, /\/gallery\/v\d/, /\/404/, ...(hasWork ? [] : [/\/work\/?$/])];

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (page) => !hidden.some((re) => re.test(page)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
