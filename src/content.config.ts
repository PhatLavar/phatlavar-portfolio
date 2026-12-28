import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { root } from './lib/root.mjs';
import { entrySchemas, siteSchema } from './lib/schemas.mjs';

const entries = (folder: string) =>
  glob({
    pattern: '*/index.mdx',
    base: `${root}/content/${folder}`,
    generateId: ({ entry }) => entry.split('/')[0],
  });

export const collections = {
  // Only for your photo, so it gets the same treatment as every other image.
  site: defineCollection({
    loader: glob({ pattern: 'site.yaml', base: `${root}/data` }),
    schema: ({ image }) => siteSchema(image()),
  }),
  projects: defineCollection({
    loader: entries('projects'),
    schema: ({ image }) => entrySchemas(image()).projects,
  }),
  journey: defineCollection({
    loader: entries('journey'),
    schema: ({ image }) => entrySchemas(image()).journey,
  }),
  writing: defineCollection({
    loader: entries('writing'),
    schema: ({ image }) => entrySchemas(image()).writing,
  }),
};
