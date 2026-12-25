import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { root } from './src/lib/root.mjs';

// Restart the local preview when a file in data/ changes.
const watchData = {
  name: 'watch-data',
  hooks: {
    'astro:config:setup': ({ addWatchFile, config }) => {
      for (const file of ['site', 'text', 'skills']) {
        addWatchFile(new URL(`./data/${file}.yaml`, config.root));
      }
    },
  },
};

export default defineConfig({
  // With a custom domain: put it in `site` and remove `base`.
  site: 'https://phatlavar.github.io',
  base: '/phatlavar-portfolio',
  publicDir: `${root}/public`,
  outDir: process.env.SITE_OUT ?? './dist',
  devToolbar: { enabled: false },
  integrations: [mdx(), sitemap(), watchData],
});
