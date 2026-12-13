import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'blog'>;

/** "tr/gtbys" → "gtbys" */
export const slugOf = (id: string) => id.split('/').slice(1).join('/');

export async function getProjects(lang: Lang) {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getPosts(lang: Lang) {
  const all = await getCollection('blog', (p) => p.id.startsWith(`${lang}/`) && !p.data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function projectPeriod(p: Project, presentLabel: string) {
  const { start, end, status } = p.data;
  if (end === start) return start;
  if (end) return `${start} – ${end}`;
  return status === 'in-progress' ? start : `${start} – ${presentLabel}`;
}
