import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const resources = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(), description: z.string(), kind: z.enum(['Checklist', 'Guide']), order: z.number(),
    download: z.object({ href: z.string(), label: z.string() }).optional(),
  }),
});
export const collections = { resources };
