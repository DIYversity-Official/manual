import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const base = '/manual';

export default defineConfig({
  base,
  trailingSlash: 'always',
  // 앱과 제어기는 go/ 주소만 엽니다. 쪽을 옮기면 오른쪽만 고칩니다. 왼쪽은 지우거나 바꾸지 않습니다.
  redirects: {
    '/go/line': `${base}/line/`,
    '/go/line/start': `${base}/line/start/1-box/`,
  },
  integrations: [
    starlight({
      title: 'DIYversity 매뉴얼',
      locales: { root: { label: '한국어', lang: 'ko' } },
      favicon: '/favicon.svg',
      customCss: [
        'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css',
        './src/styles/manual.css',
      ],
      markdown: { headingLinks: false },
      head: [
        // 검증이 끝나 공개할 때 이 줄을 지웁니다.
        { tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } },
      ],
      components: {
        MarkdownContent: './src/components/MarkdownContent.astro',
        Banner: './src/components/Banner.astro',
        PageTitle: './src/components/PageTitle.astro',
        Pagination: './src/components/Pagination.astro',
        SiteTitle: './src/components/SiteTitle.astro',
      },
      sidebar: [
        { label: '라인조명', link: '/line/' },
        {
          label: '처음 설치',
          items: [
            { label: '1. 준비하기', slug: 'line/start/1-box' },
            { label: '2. 연결하기', slug: 'line/start/2-connect' },
            { label: '3. 켜고 확인하기', slug: 'line/start/3-power' },
            { label: '4. 앱에서 등록하기', slug: 'line/start/4-add' },
            { label: '5. 앱에서 켜 보기', slug: 'line/start/5-use' },
          ],
        },
        {
          label: '문제 해결',
          items: [{ label: '앱으로 등록이 안 될 때', slug: 'line/help/manual-setup' }],
        },
      ],
    }),
  ],
});
