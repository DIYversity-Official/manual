// 빌드한 사이트에서 깨진 내부 링크, 없는 그림, 설명 글(alt) 없는 그림, 두 번 쓰인 자리 이름, 그대로 드러난 기호(** :::), "기입 예정", noindex가 빠진 쪽을 찾습니다. 하나라도 있으면 게시를 멈춥니다.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(import.meta.dirname, '../dist');
const base = '/manual/';
const files = fs.readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const problems = [];

const resolveFile = (pathname) => {
  if (!pathname.startsWith(base)) return null;
  const file = path.join(dist, decodeURIComponent(pathname.slice(base.length)));
  const target = pathname.endsWith('/') ? path.join(file, 'index.html') : file;
  return fs.existsSync(target) && fs.statSync(target).isFile() ? target : null;
};

for (const file of files) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8');
  const url = 'https://site' + base + file.replaceAll(path.sep, '/').replace(/index\.html$/, '');
  for (const [, attr, value] of html.matchAll(/\s(href|src|poster)="([^"]*)"/g)) {
    const target = new URL(value.replaceAll('&amp;', '&'), url);
    if (target.origin !== 'https://site') continue;
    const found = resolveFile(target.pathname);
    if (!found) problems.push(`${file}: 없는 주소 ${attr}="${value}"`);
    else if (attr === 'href' && target.hash && found.endsWith('.html')) {
      const id = decodeURIComponent(target.hash.slice(1));
      if (!fs.readFileSync(found, 'utf8').includes(`id="${id}"`)) problems.push(`${file}: 없는 자리 ${value}`);
    }
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  const twice = ids.find((id, i) => /[가-힣]/.test(id) && ids.indexOf(id) !== i);
  if (twice) problems.push(`${file}: 같은 자리 이름이 두 번 나옵니다 "${twice}"`);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt(=|\s|>)/.test(tag)) problems.push(`${file}: 설명 글이 없는 그림 ${tag.slice(0, 90)}`);
  }
  // 굵은 글씨나 알림 상자의 기호가 그대로 보이는 곳
  const text = html.replace(/<(script|style)\b.*?<\/\1>/gs, '').replace(/<[^>]+>/g, ' ');
  const raw = text.match(/.{0,30}(\*\*|:::).{0,30}/);
  if (raw) problems.push(`${file}: 기호가 그대로 보입니다 "${raw[0].trim()}"`);
  if (!/<meta name="robots" content="noindex/.test(html)) problems.push(`${file}: 검색 엔진에 나오지 않게 하는 noindex가 없습니다`);
  if (html.includes('기입 예정')) problems.push(`${file}: "기입 예정"이 보입니다`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`쪽 ${files.length}개 확인: 깨진 링크와 빠진 그림이 없습니다.`);
