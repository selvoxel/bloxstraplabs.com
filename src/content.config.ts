import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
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
