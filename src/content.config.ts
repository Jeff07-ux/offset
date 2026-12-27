import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts live in src/content/blog as Markdown. The cover path is relative to the post.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      category: z.string(),
      cover: image(),
      coverAlt: z.string(),
      featured: z.boolean().default(false),
    }),
});

// Case studies live in src/content/work as Markdown, one file per real project.
// Files starting with an underscore (like _template.md) are ignored.
const work = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One or two sentences for cards and the meta description. */
      description: z.string(),
      /** Client or property name. Leave out for an anonymous project. */
      client: z.string().optional(),
      location: z.string(),
      date: z.coerce.date(),
      /** Position on /work and in the next-project links. */
      order: z.number().default(99),
      /** Service keys: photography, videography, websites, seo, branding, design. */
      services: z.array(z.enum(['photography', 'videography', 'websites', 'seo', 'branding', 'design'])),
      cover: image(),
      coverAlt: z.string(),
      images: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      /** Live website, for web projects. */
      url: z.string().url().optional(),
    }),
});

export const collections = { blog, work };
