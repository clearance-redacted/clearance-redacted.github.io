// 텍스트 문법: 변수 {name}, 한국어 조사 {name:은}, 보안 등급 편집 {{n|문장}}.
// 처리 순서는 변수 → 편집.

/** 조사 종류: 표준형 → [받침 있을 때, 받침 없을 때] (으로는 ㄹ 받침이면 '로') */
const JOSA = /** @type {const} */ ({
  은: ['은', '는'],
  이: ['이', '가'],
  을: ['을', '를'],
  과: ['과', '와'],
  으로: ['으로', '로'],
});

/** 쓰는 쪽이 짝의 다른 형태를 적어도 같은 조사로 처리한다. */
const JOSA_ALIAS = /** @type {Record<string, keyof typeof JOSA>} */ ({
  은: '은', 는: '은', 이: '이', 가: '이', 을: '을', 를: '을', 과: '과', 와: '과', 으로: '으로', 로: '으로',
});

export const JOSA_KINDS = Object.keys(JOSA_ALIAS);

/** 숫자를 한국어로 읽을 때 받침: 0 영, 1 일, 3 삼, 6 육, 7 칠, 8 팔 */
const DIGIT_BATCHIM = /** @type {Record<string, 'none' | 'rieul' | 'other'>} */ ({
  0: 'other', 1: 'rieul', 2: 'none', 3: 'other', 4: 'none', 5: 'none', 6: 'other', 7: 'rieul', 8: 'rieul', 9: 'none',
});

/**
 * 마지막 글자의 받침 종류. 한글·숫자 외 글자는 받침 없음으로 본다.
 * @param {string} word
 * @returns {'none' | 'rieul' | 'other'}
 */
export function batchimOf(word) {
  const chars = [...word.trim()];
  const last = chars[chars.length - 1];
  if (!last) return 'none';
  const code = last.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const jong = (code - 0xac00) % 28;
    if (jong === 0) return 'none';
    if (jong === 8) return 'rieul';
    return 'other';
  }
  if (last in DIGIT_BATCHIM) return DIGIT_BATCHIM[last];
  return 'none';
}

/**
 * 단어 뒤에 붙일 조사를 고른다.
 * @param {string} word
 * @param {string} kind '은','는','이','가','을','를','과','와','으로','로' 중 하나
 * @returns {string}
 */
export function josa(word, kind) {
  const std = JOSA_ALIAS[kind];
  if (!std) throw new Error(`알 수 없는 조사: ${kind}`);
  const b = batchimOf(word);
  const [withB, without] = JOSA[std];
  if (std === '으로') return b === 'other' ? withB : without;
  return b === 'none' ? without : withB;
}

const VAR_RE = /\{([a-zA-Z_][a-zA-Z0-9_]*)(?::([가-힣]{1,2}))?\}/g;

/**
 * 변수와 조사를 채운다. 모르는 변수는 그대로 둔다.
 * `{{n|` 편집 문법의 중괄호는 건드리지 않는다.
 * @param {string} s
 * @param {Record<string, string | number>} vars
 * @returns {string}
 */
export function fillText(s, vars) {
  return s.replace(VAR_RE, (m, key, kind) => {
    if (!(key in vars)) return m;
    const value = String(vars[key]);
    if (!kind) return value;
    if (!JOSA_ALIAS[kind]) return m;
    return value + josa(value, kind);
  });
}

/**
 * @typedef {{ t: 'text', s: string } | { t: 'redacted', s: string, level: number } | { t: 'revealed', s: string, level: number }} Segment
 */

const REDACT_RE = /\{\{([1-5])\|([^{}|]*)\}\}/g;
export const BLOCK = '█';

/** 변수 자리를 X로 바꾼다(검증용: 편집 문법 안에 변수가 있어도 형식을 볼 수 있게). */
const maskVars = (/** @type {string} */ s) => s.replace(VAR_RE, 'X');

/**
 * 편집 문법을 조각으로 나눈다. 현재 등급보다 높은 조각은 █로 바뀐다.
 * @param {string} s
 * @param {number} clearance
 * @returns {Segment[]}
 */
export function parseRedaction(s, clearance) {
  /** @type {Segment[]} */
  const out = [];
  let last = 0;
  for (const m of s.matchAll(REDACT_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push({ t: 'text', s: s.slice(last, idx) });
    const level = Number(m[1]);
    const inner = m[2];
    if (clearance < level) {
      const n = Math.min(12, Math.max(3, [...inner].length));
      out.push({ t: 'redacted', s: BLOCK.repeat(n), level });
    } else {
      out.push({ t: 'revealed', s: inner, level });
    }
    last = idx + m[0].length;
  }
  if (last < s.length) out.push({ t: 'text', s: s.slice(last) });
  return out;
}

/**
 * 편집을 적용한 평문(공유 문구·테스트용).
 * @param {string} s
 * @param {number} clearance
 */
export function redactToString(s, clearance) {
  return parseRedaction(s, clearance).map((g) => g.s).join('');
}

/**
 * 편집 문법만 걷어 낸 원문.
 * @param {string} s
 */
export function stripRedaction(s) {
  return s.replace(REDACT_RE, (_m, _n, inner) => inner);
}

/**
 * 편집 문법 형식 오류를 찾는다(검증기용).
 * @param {string} s
 * @returns {string[]}
 */
export function redactionErrors(s) {
  /** @type {string[]} */
  const errs = [];
  const rest = maskVars(s).replace(REDACT_RE, (_m, _n, inner) => {
    if (inner.trim() === '') errs.push('빈 편집 조각');
    return '';
  });
  if (rest.includes('{{') || rest.includes('}}')) errs.push('잘못된 편집 문법(중첩, 등급 범위 1–5, 또는 | 누락)');
  return errs;
}

/**
 * 변수 사용 목록(검증기용).
 * @param {string} s
 * @returns {{ key: string, kind: string | undefined }[]}
 */
export function varsUsed(s) {
  return [...s.matchAll(VAR_RE)].map((m) => ({ key: m[1], kind: m[2] }));
}

/**
 * 변수·편집 문법을 걷어 낸 뒤 남은 중괄호가 있는지(검증기용).
 * @param {string} s
 */
export function hasStrayBraces(s) {
  return /[{}]/.test(stripRedaction(maskVars(s)));
}

/**
 * 길이 검사용: 편집 문법을 걷고 변수는 4글자로 친다.
 * @param {string} s
 */
export function displayLength(s) {
  return [...stripRedaction(s.replace(VAR_RE, '____'))].length;
}
