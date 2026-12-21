// src/content.config.ts
import { defineCollection} from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const actu = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/actu' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string().max(160),
        date: z.coerce.date(),
        author: z.string().default('Admin'),
        tags: z.array(z.string()).default([]),
        image: z.object({
            url: image(),
            alt: z.string(),
        }).optional(),
        draft: z.boolean().default(false),
    }),
});

export const collections = { actu };