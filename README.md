# gios.blog (Astro)

run / tech / life 세 블로그를 하나의 저장소에서 빌드합니다. `SITE` 환경변수로 사이트를 고릅니다.
(shoes는 run.gios.blog/shoes/ 아래에 예전 정적 HTML 그대로 보관, 기존 Pages 배포본에서 제공)

## 새 글 쓰기
1. `content/<사이트>/posts/` 에 `.md` 파일 추가 (파일 이름은 자유, 예: `2026-12-13-hello.md`)
2. 맨 위에 frontmatter:
   ```
   ---
   title: "제목"
   date: 2026-12-13T10:00:00+09:00
   slug: url-에-들어갈-이름
   categories: [카테고리 이름]
   tags: [태그1, 태그2]
   ---
   ```
   주소는 `/YYYY/MM/DD/slug/` 가 됩니다. 임시 저장은 `draft: true`.
   이미지는 `public/images/...` 에 두고 `![설명](/images/...)`.
3. 미리보기: `npm install` 후 `SITE=life npm run dev` → http://localhost:4321
4. `git push` 하면 Cloudflare가 자동으로 빌드·배포합니다.

## 구조
- `content/<site>/posts/*.md` 글. 옮겨온 글은 `wpId`, `permalink` 로 원래 주소 유지
- `content/<site>/terms.json` 카테고리 경로·이름, 태그 slug (워드프레스에서 가져옴)
- `content/<site>/_redirects` 사이트별 예전 주소 리다이렉트 (`public/_redirects` 공통 규칙 뒤에 붙음)
- `worker/index.js` `/wp-content/*` (예전 이미지)와 run의 `/shoes/*` 를 기존 Pages 배포본에서 가져옴
- `scripts/wp-import.mjs` 워드프레스 XML + 정적 HTML → Markdown 변환기 (1회용)

## 배포 (Cloudflare Workers Builds)
사이트마다 Worker 하나, 같은 저장소 연결:
| Worker | 빌드 명령 | 배포 명령 |
|---|---|---|
| run-gios-blog-astro | `npm run build:run` | `npx wrangler deploy -c wrangler.run.jsonc` |
| tech-gios-blog-astro | `npm run build:tech` | `npx wrangler deploy -c wrangler.tech.jsonc` |
| life-gios-blog-astro | `npm run build:life` | `npx wrangler deploy -c wrangler.life.jsonc` |

주의: 기존 Pages 프로젝트(run/tech/life-gios-blog)는 이미지 보관소 역할을 하므로 지우면 안 됩니다.
