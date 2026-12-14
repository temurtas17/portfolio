import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Dosya yolu dili belirler: projects/tr/gtbys.md → id "tr/gtbys".
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    summary: z.string(),
    client: z.string().optional(),
    role: z.string(),
    start: z.string(),
    end: z.string().nullable().default(null),
    status: z.enum(['done', 'in-progress']).default('done'),
    award: z.string().optional(),
    stack: z.array(z.string()),
    liveUrl: z.url().optional(),
    sourceUrl: z.url().optional(),
    // Ek bağlantılar (ör. uygulamanın gizlilik ve destek sayfaları); etiket dosyanın dilinde yazılır.
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
