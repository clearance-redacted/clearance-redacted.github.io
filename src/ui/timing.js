// 자동 진행에서 기다리는 시간. 큰 사건 카드와 결과 카드는 읽을 글자 수에 맞춰 정한다.
// DOM을 쓰지 않는 순수 함수라 Node 테스트에서도 쓴다.
import { stripRedaction } from '../engine/text.js';

/** @typedef {'slow' | 'normal' | 'fast'} Speed */
/** @typedef {import('../engine/i18n.js').Lang} Lang */

/** 소사건 한 줄이 넘어가는 간격(ms) */
export const SPEED_MS = { slow: 1500, normal: 800, fast: 250 };

/** 천천히 읽는 사람 기준의 초당 글자 수(공백·문장부호 포함) */
export const READ_CPS = { ko: 10, en: 17 };

/** 속도 설정에 따른 읽기 시간 배수. 빠름에서도 대강 읽을 시간은 남긴다. */
export const READ_FACTOR = { slow: 1.5, normal: 1, fast: 0.6 };

/** 자동으로 고른 선택지를 강조해 보여 주는 시간(ms) */
export const HOLD_MS = { slow: 3000, normal: 2000, fast: 1200 };

/**
 * 화면에 보이는 글자 수(편집 문법 기호는 빼고 셈).
 * @param {(string | undefined | null)[]} texts
 */
export function visibleChars(texts) {
  return texts.reduce((n, s) => n + (s ? [...stripRedaction(s)].length : 0), 0);
}

/**
 * @param {(string | undefined | null)[]} texts
 * @param {Lang} lang
 * @param {Speed} speed
 * @param {{ base: number, min: number, max: number }} range 배수를 곱하기 전 값(ms)
 */
function readMs(texts, lang, speed, range) {
  const ms = range.base + (visibleChars(texts) / READ_CPS[lang]) * 1000;
  return Math.round(Math.min(range.max, Math.max(range.min, ms)) * READ_FACTOR[speed]);
}

/**
 * 큰 사건 카드(제목·본문·선택지)를 읽고 자동 선택하기까지 기다리는 시간.
 * @param {(string | undefined | null)[]} texts
 * @param {Lang} lang
 * @param {Speed} speed
 */
export function autoWaitMs(texts, lang, speed) {
  return readMs(texts, lang, speed, { base: 2000, min: 5000, max: 40000 });
}

/**
 * 큰 사건 결과 카드(제목·고른 선택지·결과)를 보여 주는 시간.
 * @param {(string | undefined | null)[]} texts
 * @param {Lang} lang
 * @param {Speed} speed
 */
export function resultWaitMs(texts, lang, speed) {
  return readMs(texts, lang, speed, { base: 1500, min: 3000, max: 25000 });
}
