// 출처 목록 (CC BY-SA 3.0). 특정 SCP 문서를 언급하는 사건은 여기 id를 sources에 단다.
// 저자·URL은 각 문서의 cite box와 attribution-metadata에서 확인했다(2026-12-05, scp-163·600·698·2006은 2026-12-06).
// 새 문서를 추가할 때도 반드시 실제 페이지에서 확인한 뒤 적는다.

/**
 * @typedef {object} Source
 * @property {string} id
 * @property {string} title       작품 이름(위키 표기)
 * @property {string[]} authors   위키 표기 그대로
 * @property {{ ko: string, en: string }} [note]  개작 등 저자 표기가 단순하지 않을 때 크레딧에 그대로 쓰는 문구
 * @property {string} url
 * @property {string} license
 * @property {string[]} [allowNames] 이 출처가 달린 사건·개체 정의에서만 허용하는 금지어(원작 표기)
 */

/** 위키 전체(재단 일반 개념)의 출처 */
export const WIKI_SOURCE = {
  title: 'SCP Foundation',
  url: 'https://scpwiki.com',
  license: 'CC BY-SA 3.0',
};

/** @type {Record<string, Source>} */
export const SOURCES = {
  'scp-049': {
    id: 'scp-049',
    title: 'SCP-049',
    authors: ['Gabriel Jade', 'djkaktus'],
    note: { ko: '저자 "Gabriel Jade", 개작 "djkaktus" & "Gabriel Jade"', en: 'by "Gabriel Jade", rewritten by "djkaktus" & "Gabriel Jade"' },
    url: 'https://scpwiki.com/scp-049',
    license: 'CC BY-SA 3.0',
  },
  'scp-073': {
    id: 'scp-073',
    title: 'SCP-073',
    authors: ['Kain Pathos Crow'],
    allowNames: ['Cain', '카인'],
    url: 'https://scpwiki.com/scp-073',
    license: 'CC BY-SA 3.0',
  },
  'scp-085': {
    id: 'scp-085',
    title: 'SCP-085',
    authors: ['FritzWillie'],
    url: 'https://scpwiki.com/scp-085',
    license: 'CC BY-SA 3.0',
  },
  'scp-096': {
    id: 'scp-096',
    title: 'SCP-096',
    authors: ['Dr Dan'],
    url: 'https://scpwiki.com/scp-096',
    license: 'CC BY-SA 3.0',
  },
  'scp-106': {
    id: 'scp-106',
    title: 'SCP-106',
    authors: ['Dr Gears'],
    url: 'https://scpwiki.com/scp-106',
    license: 'CC BY-SA 3.0',
  },
  'scp-163': {
    id: 'scp-163',
    title: 'SCP-163',
    authors: ['Flah'],
    url: 'https://scpwiki.com/scp-163',
    license: 'CC BY-SA 3.0',
  },
  'scp-173': {
    id: 'scp-173',
    title: 'SCP-173',
    authors: ['Moto42'],
    url: 'https://scpwiki.com/scp-173',
    license: 'CC BY-SA 3.0',
  },
  'scp-294': {
    id: 'scp-294',
    title: 'SCP-294',
    authors: ['Arcibi'],
    url: 'https://scpwiki.com/scp-294',
    license: 'CC BY-SA 3.0',
  },
  'scp-500': {
    id: 'scp-500',
    title: 'SCP-500',
    authors: ['snorlison'],
    url: 'https://scpwiki.com/scp-500',
    license: 'CC BY-SA 3.0',
  },
  'scp-507': {
    id: 'scp-507',
    title: 'SCP-507',
    authors: ['PennywiseTheClown'],
    url: 'https://scpwiki.com/scp-507',
    license: 'CC BY-SA 3.0',
  },
  'scp-600': {
    id: 'scp-600',
    title: 'SCP-600',
    authors: ['Rejekyll', 'murphy_slaw'],
    note: { ko: '저자 "Rejekyll", 개작 "murphy_slaw"', en: 'by "Rejekyll", rewritten by "murphy_slaw"' },
    url: 'https://scpwiki.com/scp-600',
    license: 'CC BY-SA 3.0',
  },
  'scp-682': {
    id: 'scp-682',
    title: 'SCP-682',
    authors: ['Dr Gears', 'Epic Phail Spy'],
    url: 'https://scpwiki.com/scp-682',
    license: 'CC BY-SA 3.0',
  },
  'scp-698': {
    id: 'scp-698',
    title: 'SCP-698',
    authors: ['Player 02', 'Voct'],
    note: { ko: '저자 "Player 02", 개작 "Voct"', en: 'by "Player 02", rewritten by "Voct"' },
    url: 'https://scpwiki.com/scp-698',
    license: 'CC BY-SA 3.0',
  },
  'scp-914': {
    id: 'scp-914',
    title: 'SCP-914',
    authors: ['Dr Gears'],
    url: 'https://scpwiki.com/scp-914',
    license: 'CC BY-SA 3.0',
  },
  'scp-999': {
    id: 'scp-999',
    title: 'SCP-999',
    authors: ['ProfSnider'],
    url: 'https://scpwiki.com/scp-999',
    license: 'CC BY-SA 3.0',
  },
  'scp-2006': {
    id: 'scp-2006',
    title: 'SCP-2006',
    authors: ['weizhong'],
    url: 'https://scpwiki.com/scp-2006',
    license: 'CC BY-SA 3.0',
  },
};
