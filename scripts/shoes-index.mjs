#!/usr/bin/env node
// shoes.gios.blog XML → content/run/shoes.json (run.gios.blog/shoes/ 보관본 목록)
// 사용법: node scripts/shoes-index.mjs <shoelog.xml>
import fs from 'node:fs';
import * as cheerio from 'cheerio';

const $ = cheerio.load(fs.readFileSync(process.argv[2], 'utf8'), { xml: true });
const SKIP = new Set(['메인페이지', '임시', '판매중', 'Uncategorized', '미분류']);
const items = [];
$('item').each((_, el) => {
  const it = $(el);
  const t = (s) => it.children(s).first().text();
  if (t('wp\\:post_type') !== 'post' || t('wp\\:status') !== 'publish') return;
  const path = '/shoes' + decodeURIComponent(new URL(t('link')).pathname).normalize('NFC');
  const body = t('content\\:encoded');
  const img = (body.match(/<img[^>]+src="([^"]+)"/) || [])[1];
  let cover;
  if (img) { try { const u = new URL(img); if (u.host === 'shoes.gios.blog') cover = '/shoes' + u.pathname.replace(/-\d+x\d+(\.\w+)$/, '$1'); } catch {} }
  const cats = it.children('category[domain="category"]').map((_, c) => $(c).text().trim()).get().filter((c) => !SKIP.has(c));
  items.push({ id: Number(t('wp\\:post_id')), title: t('title').trim(), date: new Date(t('wp\\:post_date_gmt').replace(' ', 'T') + 'Z').toISOString(), path, cover, cats });
});
items.sort((a, b) => b.date.localeCompare(a.date));
fs.writeFileSync('content/run/shoes.json', JSON.stringify(items, null, 1) + '\n');
console.log(items.length, 'posts;', items.filter((i) => i.cover).length, 'with cover');
