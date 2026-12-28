# DIYversity 사용 설명서

<https://diyversity-official.github.io/manual/> 에 올라가는 매뉴얼입니다. 2026-12-27에 공개했습니다.

예전 [위키](https://github.com/DIYversity-Official/User-Manual-/wiki) 매뉴얼은 2026-12-27에 운영을 끝냈습니다. 이제 여기만 고칩니다.

`main`에 올리면 자동으로 게시됩니다. 깨진 링크, 없는 그림, 설명 글이 없는 그림, 그대로 드러난 `**` 기호, "기입 예정"이 있으면 게시를 멈춥니다.

## 어디를 고치나요

| 고칠 것 | 파일 |
|---|---|
| 두 제품에 똑같은 글 | `src/shared/` (한 번 고치면 두 제품에 반영) |
| 한 제품에만 있는 글 | `src/content/docs/line/`, `src/content/docs/downlight/` |
| 쪽 제목, 설명, 검색 낱말 | `src/content/docs/` 안 그 쪽의 맨 위 |
| 앱과 기기 화면 그림 | `src/assets/screen/` (폭 720px) |
| 저절로 움직이는 그림 | `src/assets/moving/` (움직이는 `.webp`, 멈춘 그림은 `still/`의 같은 이름) |
| 제품 그림 | `src/assets/line/`, `src/assets/illust/` |
| 옆 목차, `go/` 고정 주소 | `astro.config.mjs` |
| 제품 이름, 처음 설치의 단계 이름 | `src/products.ts` |
| 위키와 스토어 링크 | `src/links.ts` |

앱이나 제어기의 버전이 바뀌면 `src/shared/info/versions.mdx`도 고칩니다. 옛 위키에서 옮기지 않은 내용은 `docs/위키-대조.md`에 있습니다.

## 쪽을 쓸 때

부품은 `import { Shot, Check, Trouble } from '~/ui';`처럼 불러옵니다.

| 부품 | 쓰는 곳 |
|---|---|
| `<Shot name="13-seq/01-list" alt="…" />` | 앱과 기기 화면 그림 |
| `<Moving kind="screen" name="ui-fx" alt="…" caption="…" />` | 저절로 움직이는 그림. 자세한 것은 `src/components/Moving.astro` |
| `<Check>…</Check>` | 이 단계가 끝난 모습 |
| `<Trouble title="…">…</Trouble>` | 막힐 때만 펴 보는 칸 |
| `<Phrase text="…" />` | 본문에서 설명하는 화면 문구 |
| `<Only product="line">…</Only>` | 공통 글에서 한 제품에만 보일 부분. 안에 `##` 제목은 넣지 않습니다. |

공통 글로 새 쪽을 만들 때는 `src/shared/`에 글을 쓰고, 두 제품 폴더에 기존 쪽(예: `line/how/routine.mdx`)과 같은 모양의 짧은 파일을 만든 뒤 `astro.config.mjs`의 `pages`에 더합니다.

"화면에 뜬 문구로 찾기" 쪽은 `Trouble` 제목에 작은따옴표로 적은 문구와 `Phrase`를 모아 저절로 만듭니다.

## 지킬 것

- 인터넷 검색에는 나오지 않게 둡니다. `astro.config.mjs`의 `noindex` 줄을 지우거나 `robots.txt`, 사이트맵을 만들지 마세요.
- 앱은 `go/`(첫 화면)와 `go/search/`(검색창이 바로 열림), 제어기와 라벨 QR은 `go/line/…`, `go/downlight/…`를 엽니다. 목록은 `astro.config.mjs`의 `goTargets`입니다.
- 저장소 이름(`manual`)과 `go/` 주소는 바꾸지 않습니다. 앱과 제어기가 여는 주소입니다.
- 정해지지 않은 값은 "기입 예정"이라고 쓰지 말고 그 줄을 뺍니다.
- 알림 상자는 위험(`:::danger`), 주의(`:::caution`), 도움말(`:::tip`) 세 가지만 씁니다.
- 본문에 없는 말로도 찾아지게 하려면 그 답이 있는 자리에 낱말을 넣습니다. 접힌 칸이면 `<Trouble title="…" words="깜빡임, 깜박">`, 소제목이면 그 아래에 `<Words list="…" />`, 쪽 전체에 맞는 말이면 쪽 맨 위의 `searchWords`입니다.

## PC에서 보기

```
npm install
npm run dev
```
