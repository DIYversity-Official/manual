import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import type { MarkdownHeading } from 'astro';
import { products, whereIs } from './products';

const shared = import.meta.glob<{ getHeadings: () => MarkdownHeading[] }>('./shared/**/*.mdx');

export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute;
  const { product } = whereIs(route.entry.id);
  if (!product) return;

  // 옆 목차에는 지금 보는 제품만 둡니다.
  const mine = route.sidebar.find((item) => item.label === products[product].name);
  if (mine?.type === 'group') route.sidebar = mine.entries;

  if (!route.toc) return;

  // 두 제품이 함께 쓰는 글의 제목은 불러온 파일에서 읽어 목차에 넣습니다.
  const imported = route.entry.body?.matchAll(/from '~\/(shared\/[^']+\.mdx)'/g) ?? [];
  const items = [...route.toc.items];
  for (const [, path] of imported) {
    const { getHeadings } = await shared[`./${path}`]();
    for (const { depth, slug, text } of getHeadings()) {
      if (depth === 2) items.push({ depth, slug, text, children: [] });
    }
  }
  // 제목이 몇 개 없는 쪽은 목차가 없는 편이 읽기 쉽습니다. (첫 항목은 "맨 위"입니다)
  route.toc = items.length > 3 ? { ...route.toc, items } : undefined;
});
