// 정적 자산(Astro 빌드)이 먼저 처리되고, run_worker_first 에 적힌 경로만 이 Worker로 옵니다.
// 워드프레스 시절 이미지(/wp-content/...)와 보관용 shoes 글(/shoes/...)은
// 기존 Pages 배포본(ARCHIVE_ORIGIN)에서 그대로 가져옵니다. 나중에 R2로 옮기면 여기만 바꾸면 됩니다.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const upstream = new URL(url.pathname + url.search, env.ARCHIVE_ORIGIN);
    const res = await fetch(upstream, {
      method: request.method,
      headers: request.headers,
      cf: { cacheEverything: true, cacheTtl: 86400 },
    });
    if (res.status === 404) {
      const page = await env.ASSETS.fetch(new Request(new URL('/404/', url)));
      return new Response(page.body, { status: 404, headers: page.headers });
    }
    const out = new Response(res.body, res);
    if (res.ok && url.pathname.startsWith('/wp-content/')) out.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    // 종료한 서비스(shoenews.gios.blog)로 가는 보관용 shoes 글의 메뉴 링크 제거
    if ((res.headers.get('Content-Type') || '').startsWith('text/html')) {
      return new HTMLRewriter()
        .on('a[href^="https://shoenews.gios.blog"]', { element: (el) => { el.remove(); } })
        .transform(out);
    }
    return out;
  },
};
