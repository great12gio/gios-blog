import rss from '@astrojs/rss';
import { SITE } from '../../sites.mjs';
import { allPosts, postPath } from '../lib/posts';
export async function GET(ctx: { site: URL }) {
  const posts = (await allPosts()).slice(0, 30);
  return rss({
    title: SITE.title, description: SITE.description, site: ctx.site,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, link: postPath(p), description: p.data.description })),
  });
}
