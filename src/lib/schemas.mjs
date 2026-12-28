// The settings each entry and data file must have. Used by the site and by the content checker.
import { z } from 'astro/zod';

const words = z.string().trim().min(1);

// Some YAML readers turn a date without quotes into a Date object, so both forms are accepted.
const day = z
  .union([z.string(), z.date()])
  .transform((value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value))
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, 'must be a real date written as "YYYY-MM-DD"');

/**
 * @template {z.ZodType<{ date: string, endDate?: string }>} Schema
 * @param {Schema} schema
 */
const endsAfterStart = (schema) =>
  schema.refine((entry) => !entry.endDate || entry.endDate >= entry.date, {
    path: ['endDate'],
    error: "can't be before `date`",
  });

export const projectCategories = /** @type {const} */ (['software', 'ai-ml', 'research', 'game']);
export const momentCategories = /** @type {const} */ (['career', 'learning', 'milestone', 'collecting']);
export const postTypes = /** @type {const} */ (['learning-note', 'article', 'tutorial']);

/**
 * The settings for each kind of entry.
 * @template {z.ZodType} Image
 * @param {Image} image Astro's image helper on the site, or a plain path in the checker.
 */
export function entrySchemas(image) {
  const picture = z.strictObject({ src: image, alt: words });
  const shared = { title: words, description: words, date: day, draft: z.boolean() };

  return {
    projects: endsAfterStart(
      z.strictObject({
        ...shared,
        endDate: day.optional(),
        category: z.enum(projectCategories),
        role: words,
        tags: z.array(words).min(1),
        cover: picture,
        special: z.boolean().default(false),
        featured: z.boolean().default(false),
        links: z
          .strictObject({ github: z.url().optional(), demo: z.url().optional(), report: z.url().optional() })
          .default({}),
      }),
    ),
    journey: endsAfterStart(
      z.strictObject({
        ...shared,
        endDate: day.optional(),
        category: z.enum(momentCategories),
        place: words.optional(),
        photos: z.array(picture).min(1),
      }),
    ),
    writing: z.strictObject({
      ...shared,
      type: z.enum(postTypes),
      topics: z.array(words).min(1),
      cover: picture.optional(),
    }),
  };
}

/**
 * The details in data/site.yaml.
 * @template {z.ZodType} Image
 * @param {Image} image As in entrySchemas.
 */
export const siteSchema = (image) =>
  z.strictObject({
    name: words,
    nickname: words,
    tagline: words,
    intro: words,
    photo: z.strictObject({ src: image, alt: words }).optional(),
    links: z.array(z.strictObject({ label: words, url: z.url() })).min(1),
  });

/**
 * A group of words where every key is required.
 * @template {string} Key
 * @param {readonly Key[]} keys
 */
const wordsFor = (keys) =>
  z.strictObject(/** @type {Record<Key, typeof words>} */ (Object.fromEntries(keys.map((key) => [key, words]))));

export const dataSchemas = {
  site: siteSchema(z.string().startsWith('./', 'must start with ./')),
  skills: z.array(
    z
      .strictObject({ group: words, items: z.array(words).min(1), best: z.array(words).default([]) })
      .refine((skill) => skill.best.every((name) => skill.items.includes(name)), {
        path: ['best'],
        error: 'every name must also be in `items`, spelled the same way',
      }),
  ),
  text: z.strictObject({
    menu: wordsFor(['projects', 'journey', 'writing', 'resume', 'open', 'night', 'day']),
    home: wordsFor([
      'projectsButton', 'journeyButton', 'alias', 'aboutMe', 'latestProject', 'latestWriting', 'latestMoment', 'projectsTitle', 'projectsLink', 'storyButton',
      'factsTitle', 'factsLink', 'writingTitle', 'writingLink',
    ]).extend({ facts: z.array(z.strictObject({ title: words, text: words })) }),
    projects: wordsFor(['title', 'intro']),
    project: wordsFor(['back', 'role', 'when', 'tags', 'github', 'demo', 'report', 'contents', 'next']),
    journey: wordsFor(['title', 'intro', 'skillsTitle', 'all']),
    moment: wordsFor(['back', 'newer', 'older']),
    writing: wordsFor(['title', 'intro', 'back']),
    notFound: wordsFor(['title', 'text', 'button']),
    footer: wordsFor(['title']),
    labels: wordsFor([...projectCategories, ...momentCategories, ...postTypes, 'draft', 'to', 'now']),
    screenReader: wordsFor(['skip', 'menu', 'filters']),
  }),
};
