import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ base: './src/content/journal', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().trim().min(1).max(100),
    description: z.string().max(200).optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    category: z.enum(['Bakery notes', 'Seasonal', 'People']).default('Bakery notes'),
    tags: z.array(z.string()).default([]),
    heroImage: image().optional(),
    heroImageAlt: z.string().trim().max(240).optional(),
    heroImageCaption: z.string().max(240).optional(),
  }).refine(({ heroImage, heroImageAlt }) => !heroImage || heroImageAlt, {
    path: ['heroImageAlt'],
    message: 'Add a description of the journal image.',
  }),
});

export const collections = { journal };
