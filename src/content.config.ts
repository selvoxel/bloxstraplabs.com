import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  docs: defineCollection({ 
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        banner: z.object({ content: z.string() }).default({
          content: '<a href="/newsletter/2026-11-05-bloxstrap-is-now-corestrap">As of November 28th, Bloxstrap is now Corestrap, and has moved from bloxstraplabs.com to corestrap.app.</a>',
        }),
      }),
    })
  }),
  newsletter: defineCollection({
    loader: glob({ base: './src/content/newsletter', pattern: '**/*.{md, mdx}' }),
    schema: ({ image }) => z.object({
      title: z.string(),
      cover: image(),
      coverAlt: z.string(),
      author: z.string(),
      pubDate: z.coerce.date()
    })
  })
};
