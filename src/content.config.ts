import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { SITE_KEY } from '../sites.mjs';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./content/${SITE_KEY}/posts` }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    wpId: z.number().optional(),
    // 기존 워드프레스 주소 그대로. 새 글은 비워두면 /YYYY/MM/DD/slug/ 로 자동 생성
    permalink: z.string().optional(),
    slug: z.string().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
