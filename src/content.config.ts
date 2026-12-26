import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        /** 처음 설치의 몇 번째 단계인지. 있으면 진행 표시와 큰 "다음" 버튼이 나옵니다. */
        setupStep: z.number().int().min(1).max(5).optional(),
        /** 본문에 없는 말로도 찾아지게 하는 검색용 낱말. 화면에는 나오지 않습니다. */
        searchWords: z.array(z.string()).default([]),
      }),
    }),
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
