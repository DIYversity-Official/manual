/** 아직 옮기지 않은 내용은 지금 쓰는 위키 매뉴얼로 보냅니다. 쪽을 옮기면 여기서 지웁니다. */
const page = (name: string) =>
  'https://github.com/DIYversity-Official/User-Manual-/wiki/' + encodeURIComponent(name);

export const wiki = {
  home: page('DIYversity-메뉴얼'),
  downlight: page('다운라이트-01-제품-알아보기'),
  safety: page('안전을-위해-주의하기'),
  light: page('라인조명-03-라이트'),
  settings: page('라인조명-04-제어기-설정'),
  lineHelp: page('라인조명-06-고장-신고-전-확인'),
  group: page('공통-09-그룹-연결'),
  sequence: page('공통-11-시퀀스'),
  reset: page('공통-12-공장초기화'),
  help: page('공통-13-문제-해결'),
};

export const stores = {
  android: 'https://play.google.com/store/apps/details?id=kr.co.diyversity.ledcontrol',
  ios: 'https://apps.apple.com/app/id6802171621',
};
