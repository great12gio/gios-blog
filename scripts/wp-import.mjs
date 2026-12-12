#!/usr/bin/env node
// 워드프레스 내보내기 XML + 정적 HTML(크롤링본) → Astro Markdown
// 메타데이터(ID, 날짜, 주소, 카테고리, 태그)는 XML에서, 본문은 실제로 보이던 정적 HTML에서 가져옵니다.
// 사용법: node scripts/wp-import.mjs --site tech --xml tech.xml --static ./tech-static [--out content]
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), []),
);
const { site, xml, static: staticDir } = args;
const outRoot = args.out || 'content';
if (!site || !xml || !staticDir) {
  console.error('usage: --site <run|tech|life> --xml <file> --static <dir>');
  process.exit(1);
}
const postsDir = path.join(outRoot, site, 'posts');
fs.rmSync(postsDir, { recursive: true, force: true });
fs.mkdirSync(postsDir, { recursive: true });

const $x = cheerio.load(fs.readFileSync(xml, 'utf8'), { xml: true });
const baseUrl = $x('channel > link').first().text().replace(/\/$/, '');
const host = new URL(baseUrl).host;

// ---------- 본문 정리 ----------
function cleanHtml(html) {
  const $ = cheerio.load(html, null, false);
  $('script, style, noscript, ins.adsbygoogle, .sharedaddy, .wpdiscuz_top_clearing, #wpdcom, .ez-toc-container, #ez-toc-container, .wp-block-post-navigation-link').remove();
  $('img').each((_, el) => {
    const $el = $(el);
    const src = $el.attr('data-src') || $el.attr('data-lazy-src') || $el.attr('src');
    $el.attr('src', localize(src));
    for (const a of ['srcset', 'sizes', 'data-src', 'data-lazy-src', 'data-srcset', 'loading', 'decoding', 'class', 'style', 'fetchpriority', 'data-id']) $el.removeAttr(a);
  });
  $('a').each((_, el) => { const h = $(el).attr('href'); if (h) $(el).attr('href', localize(h)); });
  $('iframe').each((_, el) => { $(el).removeAttr('style').removeAttr('class'); });
  return $.html();
}

// 같은 블로그 주소는 상대 경로로 (/wp-content/..., /2020/...)
function localize(u) {
  if (!u) return u;
  try {
    const url = new URL(u, baseUrl);
    if (url.host === host) return url.pathname + url.search + url.hash;
  } catch {}
  return u;
}

const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-', emDelimiter: '*' });
td.use(gfm);
td.addRule("listItem", { filter: "li", replacement: (c, n, o) => { c = c.replace(/^\n+/, "").replace(/\n+$/, "\n").replace(/\n/gm, "\n  "); const p = n.parentNode; const prefix = p.nodeName === "OL" ? `${Array.prototype.indexOf.call(p.children, n) + Number(p.getAttribute("start") || 1)}. ` : "- "; return prefix + c + (n.nextSibling && !/\n$/.test(c) ? "\n" : ""); } });
// 그대로 HTML로 남길 것들
td.keep(['iframe', 'video', 'audio', 'figcaption']);
td.addRule('keepEmbeds', {
  filter: (n) => n.nodeName === 'FIGURE' && /wp-block-embed|wp-block-video|wp-block-audio/.test(n.getAttribute('class') || ''),
  replacement: (_c, n) => {
    const f = n.querySelector('iframe, video, audio');
    if (f) return '\n\n' + f.outerHTML + '\n\n';
    const url = (n.textContent || '').trim();
    return url ? `\n\n<${url}>\n\n` : '';
  },
});
td.addRule('codeLang', {
  filter: (n) => n.nodeName === 'PRE',
  replacement: (_c, n) => {
    const code = n.querySelector('code') || n;
    const text = code.textContent.replace(/\n$/, '');
    const fence = text.includes('```') ? '~~~' : '```';
    return `\n\n${fence}\n${text}\n${fence}\n\n`;
  },
});

// ---------- 정적 HTML 찾기 ----------
function staticBody(permalink) {
  const rel = decodeURIComponent(permalink).normalize('NFC').replace(/^\/|\/$/g, '');
  for (const cand of [rel, rel.normalize('NFD')]) {
    const f = path.join(staticDir, cand, 'index.html');
    if (fs.existsSync(f)) {
      const $ = cheerio.load(fs.readFileSync(f, 'utf8'));
      const c = $('.entry-content').first();
      if (c.length) return c.html();
    }
  }
  return null;
}

// ---------- 글 변환 ----------
const yaml = (s) => JSON.stringify(s); // JSON 문자열은 YAML에서도 유효
// 카테고리 계층: nicename → { name, parent }
const catInfo = {};
$x('wp\\:category').each((_, c) => {
  const $c = $x(c);
  const nice = decodeURIComponent($c.find('wp\\:category_nicename').text()).normalize('NFC');
  catInfo[nice] = { name: $c.find('wp\\:cat_name').text().trim(), parent: decodeURIComponent($c.find('wp\\:category_parent').text()).normalize('NFC') };
});
const catPath = (nice) => { const parts = []; let n = nice, guard = 0; while (n && guard++ < 10) { parts.unshift(n); n = catInfo[n]?.parent; } return parts.join('/'); };
const terms = { categories: {}, tags: {} };
for (const nice of Object.keys(catInfo)) terms.categories[catPath(nice)] = catInfo[nice].name;
const report = { ok: 0, fallback: [], empty: [] };

$x('item').each((_, el) => {
  const it = $x(el);
  const t = (sel) => it.children(sel).first().text();
  if (t('wp\\:post_type') !== 'post' || t('wp\\:status') !== 'publish') return;

  const id = Number(t('wp\\:post_id'));
  const title = t('title').trim();
  const gmt = t('wp\\:post_date_gmt');
  const date = new Date(gmt.replace(' ', 'T') + 'Z');
  const modGmt = t('wp\\:post_modified_gmt');
  const permalink = decodeURIComponent(new URL(t('link')).pathname).normalize('NFC');
  const cats = [], tags = [];
  it.children('category').each((_, c) => {
    const $c = $x(c);
    const name = $c.text().trim();
    const nice = decodeURIComponent($c.attr('nicename') || '').normalize('NFC');
    if ($c.attr('domain') === 'category') cats.push(catPath(nice));
    else if ($c.attr('domain') === 'post_tag') { terms.tags[nice] = name; tags.push(name); }
  });
  const excerpt = t('excerpt\\:encoded').trim();

  let html = staticBody(permalink);
  if (html == null) {
    report.fallback.push(permalink);
    html = t('content\\:encoded'); // 정적 본이 없으면 XML 원문
  }
  let md = td.turndown(cleanHtml(html)).replace(/^[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
  if (!md) report.empty.push(permalink);

  // 첫 이미지 = 대표 이미지
  const cover = (md.match(/!\[[^\]]*\]\((\/wp-content\/[^)\s]+)/) || [])[1];

  const fm = [
    '---',
    `title: ${yaml(title)}`,
    `date: ${date.toISOString()}`,
    modGmt && modGmt !== gmt ? `updated: ${new Date(modGmt.replace(' ', 'T') + 'Z').toISOString()}` : null,
    `wpId: ${id}`,
    `permalink: ${yaml(permalink)}`,
    `categories: [${cats.filter((c) => !/^(uncategorized|미-?분류)$/.test(c)).map(yaml).join(', ')}]`,
    `tags: [${tags.map(yaml).join(', ')}]`,
    excerpt ? `description: ${yaml(excerpt.replace(/\s+/g, ' '))}` : null,
    cover ? `cover: ${yaml(cover)}` : null,
    '---',
  ].filter(Boolean).join('\n');

  const fname = `${date.toISOString().slice(0, 10)}-${id}.md`;
  fs.writeFileSync(path.join(postsDir, fname), fm + '\n\n' + md + '\n');
  report.ok++;
});

fs.writeFileSync(path.join(outRoot, site, 'terms.json'), JSON.stringify(terms, null, 2) + '\n');
console.log(`${site}: ${report.ok}개 변환, 정적 본 없음 ${report.fallback.length}, 빈 본문 ${report.empty.length}`);
for (const p of report.fallback) console.log('  fallback', p);
for (const p of report.empty) console.log('  empty', p);
