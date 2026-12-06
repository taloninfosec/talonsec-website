import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const locale = z.enum(['en', 'vi']);

const writeups = defineCollection({
  loader: glob({
    base: './src/content/writeups',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    locale: locale.default('en'),
    translationKey: z.string().optional(),
    category: z.enum(['web', 'pwn', 'crypto', 'forensics', 'osint', 'misc']),
    competition: z.string().optional(),
    difficulty: z.enum(['easy', 'medium', 'hard', 'insane']).optional(),
    author: z.union([z.string(), z.array(z.string())]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    demo: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: glob({
    base: './src/content/research',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    locale: locale.default('en'),
    translationKey: z.string().optional(),
    category: z.enum([
      'vuln-research',
      'source-analysis',
      'web',
      'reverse-engineering',
      'tooling',
      'investigation',
    ]),
    author: z.union([z.string(), z.array(z.string())]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    affectedSoftware: z
      .array(z.object({ name: z.string(), versions: z.string() }))
      .default([]),
    disclosureStatus: z.enum(['none', 'coordinated', 'patched', 'unpatched']).optional(),
    cveId: z.string().optional(),
    references: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    demo: z.boolean().default(false),
  }),
});

const members = defineCollection({
  loader: glob({
    base: './src/content/members',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: z.object({
    name: z.string(),
    handle: z.string(),
    role: z.string(),
    locale: locale.default('en'),
    avatar: z.string().optional(),
    interests: z.array(z.string()).default([]),
    biography: z.string().optional(),
    publicProfiles: z.array(z.object({ platform: z.string(), url: z.url() })).default([]),
    featured: z.boolean().default(false),
    demo: z.boolean().default(false),
  }),
});

export const collections = { writeups, research, members };
