import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const productionSchema = z.object({
  title: z.string(),
  slug: z.string(),
  lang: z.enum(['en', 'de', 'fr', 'es']),
  status: z.enum([
    'in-development',
    'in-production',
    'post-production',
    'completed',
    'upcoming',
  ]),
  year: z.number().int(),
  logline: z.string(),
  synopsis: z.string().optional(),
  featured: z.boolean().default(false),
  duration: z.string().optional(),
  format: z.string().optional(),
  aspectRatio: z.enum(['16:9', '2.39:1', '4:3', '1.85:1']).default('16:9'),
  language: z.string().optional(),
  country: z.string().optional(),
  director: z.string().optional(),
  producer: z.string().optional(),
  cinematographer: z.string().optional(),
  editor: z.string().optional(),
  genre: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  posterAlt: z.string().optional(),
  trailerUrl: z.string().optional(),
  trailerProvider: z.enum(['vimeo', 'bunny', 'youtube']).optional(),
  trailerId: z.string().optional(),
  order: z.number().int().default(100),
  seoDescription: z.string().optional(),
});

const serviceSchema = z.object({
  title: z.string(),
  slug: z.string(),
  lang: z.enum(['en', 'de', 'fr', 'es']),
  summary: z.string(),
  audience: z.string().optional(),
  order: z.number().int().default(100),
});

const productions = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/productions',
    // Include lang folder so en/ and de/ entries do not collide on slug
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: productionSchema,
});

const services = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/services',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: serviceSchema,
});

export const collections = { productions, services };
