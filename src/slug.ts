/** 접힌 칸의 제목을 주소(#...)로 바꿉니다. Trouble.astro와 Messages.astro가 같은 값을 써야 합니다. */
export const slug = (title: string) =>
  title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
