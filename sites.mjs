// 사이트별 설정. 빌드할 사이트는 환경변수 SITE (run | tech | life)
export const SITES = {
  run:  { url: 'https://run.gios.blog',  title: '러닝로그',  description: '달리기 기록' },
  tech: { url: 'https://tech.gios.blog', title: '테크로그',  description: '리눅스·윈도우·클라우드 노트' },
  life: { url: 'https://life.gios.blog', title: 'Life',      description: '일상과 리뷰' },
};
export const SITE_KEY = process.env.SITE || 'tech';
export const SITE = SITES[SITE_KEY];
if (!SITE) throw new Error(`알 수 없는 SITE: ${SITE_KEY}`);
