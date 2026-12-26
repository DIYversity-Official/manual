/** 제품별 이름과 "처음 설치"의 단계. 제품을 더하면 여기와 astro.config.mjs의 옆 목차에 더합니다. */
export const products = {
  line: {
    name: '라인조명',
    steps: [
      { slug: '1-box', label: '준비하기' },
      { slug: '2-connect', label: '연결하기' },
      { slug: '3-power', label: '켜고 확인하기' },
      { slug: '4-add', label: '앱에서 등록하기' },
      { slug: '5-use', label: '앱에서 켜 보기' },
    ],
  },
  downlight: {
    name: '다운라이트',
    steps: [
      { slug: '1-box', label: '준비하기' },
      { slug: '2-connect', label: '연결하기' },
      { slug: '3-power', label: '켜고 확인하기' },
      { slug: '4-add', label: '앱에서 등록하기' },
      { slug: '5-use', label: '전구 배치하고 켜 보기' },
    ],
  },
} as const;

export const sections = {
  how: '이렇게 쓰고 싶어요',
  screen: '화면 설명',
  help: '문제 해결',
  info: '제품 정보',
} as const;

export type ProductId = keyof typeof products;

/** 쪽 주소(line/how/routine)에서 제품과 묶음을 읽습니다. 첫 화면처럼 제품이 없는 쪽은 undefined입니다. */
export function whereIs(id: string) {
  const [first, second, third] = id.split('/');
  const product = first in products ? (first as ProductId) : undefined;
  const section = second in sections ? (second as keyof typeof sections) : undefined;
  return { product, section, isSectionTop: Boolean(section) && !third };
}
