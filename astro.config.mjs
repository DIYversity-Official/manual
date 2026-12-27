import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { products } from './src/products.ts';

const base = '/manual';

const goTargets = {
  '': '',
  '/start': 'start/1-box/',
  '/light': 'screen/light/',
  '/group': 'screen/group/',
  '/sequence': 'screen/sequence/',
  '/settings': 'screen/settings/',
  '/help': 'help/',
  '/update': 'help/update/',
  '/reset': 'help/reset/',
  '/wifi': 'help/wifi/',
  '/power': 'help/power/',
};
const go = (product) =>
  Object.fromEntries(
    Object.entries(goTargets).map(([from, to]) => [`/go/${product}${from}`, `${base}/${product}/${to}`]),
  );

/** 두 제품의 옆 목차. only가 있으면 그 제품에만 나옵니다. */
const pages = [
  ['이렇게 쓰고 싶어요', 'how', [
    ['색과 연출 바꾸기', 'color', 'line'],
    ['색온도와 연출 바꾸기', 'color', 'downlight'],
    ['전구 배치와 묶음 정하기', 'layout', 'downlight'],
    ['전구 사이 거리 넣기', 'length', 'downlight'],
    ['라인조명과 함께 설치하기', 'with-line', 'downlight'],
    ['여러 조명을 함께 움직이기', 'group-add'],
    ['제어기 전원이 들어올 때 연출 넣기', 'wall-switch'],
    ['센서나 스위치 신호로 켜기', 'sensor'],
    ['정한 시각에 켜기', 'schedule'],
    ['버튼 하나로 여러 조명 바꾸기', 'routine'],
    ['폰 홈 화면에서 켜기', 'widget'],
    ['LED 한 줄을 두 줄로 쓰기', 'tambour', 'line'],
    ['다른 공유기로 바꾸기', 'change-router'],
    ['마법사로 한 번에 설정하기', 'group-wizard'],
  ]],
  ['화면 설명', 'screen', [
    ['앱 홈', 'app-home'],
    ['기기 추가와 편집', 'app-devices'],
    ['앱 메뉴와 설정', 'app-settings'],
    ['라이트 탭', 'light'],
    ['그룹 연결 탭', 'group'],
    ['사이 거리와 여백', 'group-gap'],
    ['시퀀스 탭', 'sequence'],
    ['설정 탭', 'settings'],
  ]],
  ['문제 해결', 'help', [
    ['증상으로 찾기', ''],
    ['앱으로 등록이 안 될 때', 'manual-setup'],
    ['WiFi와 연결', 'wifi'],
    ['앱', 'app'],
    ['조명이 이상할 때', 'light'],
    ['전원 보호와 경고', 'power'],
    ['그룹과 마법사', 'group'],
    ['시퀀스와 센서', 'sequence'],
    ['업데이트', 'update'],
    ['공장초기화', 'reset'],
    ['화면에 뜬 문구로 찾기', 'messages'],
    ['문의하기', 'contact'],
  ]],
  ['제품 정보', 'info', [
    ['각 부분의 이름', 'parts'],
    ['안전을 위해 주의하기', 'safety'],
    ['제품 규격', 'spec'],
    ['용어', 'terms'],
    ['버전별로 달라진 점', 'versions'],
  ]],
];
const productSidebar = (product) => ({
  label: products[product].name,
  items: [
    { label: `${products[product].name} 처음`, link: `/${product}/` },
    {
      label: '처음 설치',
      collapsed: true,
      items: products[product].steps.map(({ slug, label }, i) => ({ label: `${i + 1}. ${label}`, slug: `${product}/start/${slug}` })),
    },
    ...pages.map(([name, folder, items]) => ({
      label: name,
      collapsed: true,
      items: items
        .filter(([, , only]) => !only || only === product)
        .map(([title, page]) => ({ label: title, slug: [product, folder, page].filter(Boolean).join('/') })),
    })),
  ],
});

export default defineConfig({
  base,
  trailingSlash: 'always',
  // 앱과 제어기는 go/ 주소만 엽니다. 쪽을 옮기면 오른쪽만 고칩니다. 왼쪽은 지우거나 바꾸지 않습니다.
  redirects: {
    '/go': `${base}/`,
    '/go/search': `${base}/#find`,
    ...go('line'),
    ...go('downlight'),
  },
  integrations: [
    starlight({
      // 기본값(termSimilarity 9)은 '초기화'를 찾을 때 공장초기화 쪽보다 부품 이름 쪽을 앞세웁니다.
      pagefind: { ranking: { termSimilarity: 0 } },
      title: 'DIYversity 매뉴얼',
      locales: { root: { label: '한국어', lang: 'ko' } },
      favicon: '/favicon.svg',
      customCss: [
        'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css',
        './src/styles/manual.css',
      ],
      markdown: { headingLinks: false, processedDirs: ['./src/shared/'] },
      head: [
        // 주소를 아는 사람만 보도록 검색 엔진에 나오지 않게 합니다(2026-12-27 결정). 지우지 마세요.
        // robots.txt로 막으면 검색 엔진이 이 줄을 읽지 못하니 만들지 않습니다.
        { tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } },
      ],
      components: {
        MarkdownContent: './src/components/MarkdownContent.astro',
        PageTitle: './src/components/PageTitle.astro',
        Pagination: './src/components/Pagination.astro',
        Search: './src/components/Search.astro',
        SiteTitle: './src/components/SiteTitle.astro',
      },
      routeMiddleware: './src/routeData.ts',
      // 제품 쪽에서는 그 제품의 목차만 보입니다. (src/routeData.ts)
      sidebar: [productSidebar('line'), productSidebar('downlight')],
    }),
  ],
});
