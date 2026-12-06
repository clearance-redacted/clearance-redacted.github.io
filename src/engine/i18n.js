// 언어 선택과 다국어 텍스트 조회.
import { fillText } from './text.js';

/** @typedef {'ko' | 'en'} Lang */
/** @typedef {{ ko: string, en: string }} LocText */

/** @type {readonly Lang[]} */
export const LANGS = ['ko', 'en'];

/**
 * 브라우저 언어 목록에서 기본 언어를 고른다. 한국어가 있으면 ko, 아니면 en.
 * @param {readonly string[] | undefined} languages
 * @returns {Lang}
 */
export function detectLang(languages) {
  for (const l of languages ?? []) {
    const base = l.toLowerCase().split('-')[0];
    if (base === 'ko') return 'ko';
    if (base === 'en') return 'en';
  }
  return 'en';
}

/**
 * @param {unknown} v
 * @returns {v is Lang}
 */
export function isLang(v) {
  return v === 'ko' || v === 'en';
}

/**
 * @param {LocText} text
 * @param {Lang} lang
 * @returns {string}
 */
export function tr(text, lang) {
  return text[lang] ?? text.en;
}

/**
 * "{name}", "{name:은}" 같은 자리표시자를 채운다(조사 처리 포함).
 * @param {string} s
 * @param {Record<string, string | number>} vars
 */
export function fill(s, vars) {
  return fillText(s, vars);
}
