import fs from 'node:fs';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_KEY } from '../../sites.mjs';

export type Post = CollectionEntry<'posts'>;
export const PAGE_SIZE = 10;

const pad = (n: number) => String(n).padStart(2, '0');

/** 글 주소: frontmatter permalink 우선, 없으면 /YYYY/MM/DD/slug/ (한국 시간 기준) */
export function postPath(p: Post): string {
  if (p.data.permalink) return p.data.permalink.replace(/^\/?/, '/').replace(/\/?$/, '/');
  const d = new Date(p.data.date.getTime() + 9 * 3600 * 1000);
  const slug = p.data.slug || p.id.split('/').pop()!;
  return `/${d.getUTCFullYear()}/${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())}/${slug}/`;
}

export async function allPosts(): Promise<Post[]> {
  const list = await getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft);
  return list.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function paginate<T>(items: T[], page: number) {
  const total = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  return { items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), page, total };
}

/** content/<site>/terms.json (변환 스크립트가 만듦)
 *  categories: { "리눅스/dump": "Dump" }  (WP 주소 경로 → 표시 이름)
 *  tags:       { "wp-slug": "태그 이름" } */
const TERMS: { categories: Record<string, string>; tags: Record<string, string> } = (() => {
  try { return JSON.parse(fs.readFileSync(`./content/${SITE_KEY}/terms.json`, 'utf8')); } catch { return { categories: {}, tags: {} }; }
})();
const slugify = (s: string) => s.trim().toLowerCase().replace(/[\s/,]+/g, '-');
const tagSlugByName: Record<string, string> = Object.fromEntries(Object.entries(TERMS.tags).map(([slug, name]) => [name, slug]));
const catPathByName: Record<string, string> = {};
for (const [p, name] of Object.entries(TERMS.categories)) if (!(name in catPathByName)) catPathByName[name] = p;

/** 카테고리 값 → 주소 경로. 경로("리눅스/dump")나 이름("Dump") 둘 다 받음 */
export const catPath = (v: string) => (v in TERMS.categories ? v : catPathByName[v] ?? slugify(v));
export const catName = (path: string) => TERMS.categories[path] ?? path.split('/').pop()!;
export const tagSlug = (name: string) => tagSlugByName[name] ?? slugify(name);

export interface Term { slug: string; name: string; posts: Post[] }

/** 카테고리는 상위 카테고리 페이지에도 글을 포함 (워드프레스와 동일) */
export function categoryGroups(posts: Post[]): Term[] {
  const m = new Map<string, Post[]>();
  for (const p of posts) {
    const keys = new Set<string>();
    for (const c of p.data.categories) {
      const parts = catPath(c).split('/');
      parts.forEach((_, i) => keys.add(parts.slice(0, i + 1).join('/')));
    }
    for (const k of keys) m.set(k, [...(m.get(k) || []), p]);
  }
  return [...m].map(([slug, ps]) => ({ slug, name: catName(slug), posts: ps }));
}

export function tagGroups(posts: Post[]): Term[] {
  const m = new Map<string, Post[]>();
  for (const p of posts) for (const t of p.data.tags) m.set(t, [...(m.get(t) || []), p]);
  return [...m].map(([name, ps]) => ({ slug: tagSlug(name), name, posts: ps }));
}

export const fmtDate = (d: Date) =>
  new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: 'long', day: 'numeric' }).format(d);
