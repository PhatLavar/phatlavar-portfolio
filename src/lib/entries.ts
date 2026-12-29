import { getCollection, type CollectionEntry } from 'astro:content';
import { hasResume, text } from './data';

export type Project = CollectionEntry<'projects'>;
export type Moment = CollectionEntry<'journey'>;
export type Post = CollectionEntry<'writing'>;

/** Drafts show only in the local preview. */
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

const newestFirst = (a: Project | Moment | Post, b: Project | Moment | Post) =>
  b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title);

/** The special project first, then newest to oldest. */
export async function getProjects() {
  const projects = (await getCollection('projects', visible)).sort(newestFirst);
  return projects.sort((a, b) => Number(b.data.special) - Number(a.data.special));
}

export const getMoments = async () => (await getCollection('journey', visible)).sort(newestFirst);

export const getPosts = async () => (await getCollection('writing', visible)).sort(newestFirst);

/** The newest by date, whatever order the list is in. */
export const newest = <Entry extends Project | Moment | Post>(entries: Entry[]): Entry | undefined => [...entries].sort(newestFirst)[0];

/** The pages in the menu. Writing and Resume appear once they exist. */
export async function getMenu() {
  const words = text.menu;
  return [
    { icon: 'projects' as const, name: words.projects, href: url('/projects/') },
    { icon: 'journey' as const, name: words.journey, href: url('/journey/') },
    ...((await getPosts()).length ? [{ icon: 'writing' as const, name: words.writing, href: url('/writing/') }] : []),
    ...(hasResume ? [{ icon: 'resume' as const, name: words.resume, href: url('/files/resume.pdf') }] : []),
  ];
}

/** Your picture, from data/site.yaml. */
export const getOwnerPhoto = async () => (await getCollection('site'))[0]?.data.photo;

/** Adds the folder the site is published in, such as /phatlavar-portfolio. */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const year = (date: string) => date.slice(0, 4);

export const monthYear = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** "June to September 2026", "May 2025 to June 2026" or "September 2026 to now". */
export function period(start: string, end?: string) {
  const { to, now } = text.labels;
  if (!end) return `${monthYear(start)} ${to} ${now}`;
  if (monthYear(start) === monthYear(end)) return monthYear(end);
  const from = year(start) === year(end) ? monthYear(start).split(' ')[0] : monthYear(start);
  return `${from} ${to} ${monthYear(end)}`;
}
