// Property guide text: one Markdown file per guide in src/content/guides/, named after the guide's slug.
// The fields match the guide type in the Studio, so the guides can move into Sanity later.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  guides: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/guides' }),
    schema: z.object({
      seoTitle: z.string(),
      description: z.string(),
      excerpt: z.string(),
      publishedAt: z.coerce.date().optional(),
      updatedAt: z.coerce.date().optional(),
    }),
  }),
};
