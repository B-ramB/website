// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

import { site } from './src/site.config.ts';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: site.url,
  // Fully static output: the build in dist/ can be uploaded to any webhost.
  output: 'static',
  integrations: [mdx(), sitemap()],
});
