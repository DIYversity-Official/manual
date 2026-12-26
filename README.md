# DIYversity 사용 설명서

<https://diyversity-official.github.io/manual/> 에 올라가는 새 매뉴얼입니다. **지금은 준비 중인 견본**이며, 고객이 쓰는 매뉴얼은 [위키](https://github.com/DIYversity-Official/User-Manual-/wiki/DIYversity-메뉴얼)입니다.

`main`에 올리면 자동으로 게시됩니다. 깨진 링크, 없는 그림, 설명 글이 없는 그림, "기입 예정"이 있으면 게시를 멈춥니다.

## 어디를 고치나요

| 고칠 것 | 파일 |
|---|---|
| 쪽의 글 | `src/content/docs/` |
| 두 제품이 함께 쓰는 글 | `src/shared/` |
| 그림 | `src/assets/` |
| 옆 목차, `go/` 고정 주소 | `astro.config.mjs` |
| 처음 설치의 단계 이름 | `src/setup.ts` |
| 위키와 스토어 링크 | `src/links.ts` |

## 지킬 것

- 저장소 이름(`manual`)과 `go/` 주소는 바꾸지 않습니다. 앱과 제어기가 여는 주소입니다.
- 정해지지 않은 값은 "기입 예정"이라고 쓰지 말고 그 줄을 뺍니다.
- 알림 상자는 위험(`:::danger`), 주의(`:::caution`), 도움말(`:::tip`) 세 가지만 씁니다.
- 본문에 없는 말로도 찾아지게 하려면 쪽 맨 위의 `searchWords`에 낱말을 넣습니다.

## 공개할 때

`astro.config.mjs`의 `noindex` 줄과 `src/components/Banner.astro`의 "준비 중" 표시를 지웁니다.

## PC에서 보기

```
npm install
npm run dev
```
