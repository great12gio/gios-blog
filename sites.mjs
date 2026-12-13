// 사이트별 설정. 빌드할 사이트는 환경변수 SITE (run | tech | life)
export const SITES = {
  run: {
    url: 'https://run.gios.blog', title: '러닝로그', description: '달리기와 자전거, 대회 후기와 러닝화 리뷰',
    theme: 'run', cards: true,
    nav: [
      { label: '달리기', href: '/category/달리기/' },
      { label: '대회후기', href: '/category/달리기여행-및-대회후기/' },
      { label: '자전거', href: '/category/자전거/' },
      { label: '러닝화 리뷰', href: '/category/shoes/' },
    ],
  },
  tech: {
    url: 'https://tech.gios.blog', title: '테크로그', description: '리눅스·윈도우·클라우드 노트',
    theme: 'tech', cards: false,
    nav: [
      { label: 'linux', href: '/category/리눅스/' },
      { label: 'windows', href: '/category/윈도우즈/' },
      { label: 'software', href: '/category/소프트웨어/' },
      { label: 'news', href: '/category/뉴스정보/' },
    ],
  },
  life: {
    url: 'https://life.gios.blog', title: '지오의 일상노트', description: '중국 생활, 여행, 일상과 쇼핑 리뷰',
    theme: 'life', cards: true,
    nav: [
      { label: '중국생활', href: '/category/lifeinchina/' },
      { label: '여행', href: '/category/travel/' },
      { label: '쇼핑리뷰', href: '/category/쇼핑리뷰/' },
      { label: '일상기록', href: '/category/일상기록/' },
    ],
  },
};
export const SITE_KEY = process.env.SITE || 'tech';
export const SITE = SITES[SITE_KEY];
if (!SITE) throw new Error(`알 수 없는 SITE: ${SITE_KEY}`);
