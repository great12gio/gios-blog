import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SITE, SITE_KEY } from './sites.mjs';

// 사이트별 _redirects 를 공통 규칙 뒤에 붙임
const siteRedirects = {
  name: 'site-redirects',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const out = fileURLToPath(new URL('_redirects', dir));
      const extra = `./content/${SITE_KEY}/_redirects`;
      if (fs.existsSync(extra)) fs.appendFileSync(out, '\n# --- ' + SITE_KEY + ' ---\n' + fs.readFileSync(extra, 'utf8'));
    },
  },
};

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  build: { format: 'directory' },
  outDir: `./dist/${SITE_KEY}`,
  publicDir: './public',
  integrations: [sitemap(), siteRedirects],
});
