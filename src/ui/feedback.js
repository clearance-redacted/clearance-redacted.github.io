// "의견 보내기" 링크. 누르기 전에는 아무것도 보내지 않고, 누르면 설문지가 새 창으로 열린다.
import { h } from './dom.js';
import { FEEDBACK } from '../config.js';

/** @typedef {import('../engine/types.js').RunState} RunState */
/** @typedef {{ form: string, runField: string }} FeedbackConfig */
/** @typedef {'title' | 'credits' | 'dossier'} FeedbackFrom */

/**
 * 설문지 "판 정보" 칸에 미리 채울 한 줄. 이름 같은 인물 정보는 넣지 않고, 같은 판을 다시 여는 데 필요한 값만 넣는다.
 * `seed`·`role`·`scp`는 주소 매개변수(`?seed=…&role=…&scp=…`)와 같은 값이다(`role`·`scp`는 강제로 고른 판에서만 필요).
 * @param {RunState | null} s
 * @param {string} lang
 * @param {FeedbackFrom} from
 * @returns {string}
 */
export function runInfo(s, lang, from) {
  /** @type {string[]} */
  const parts = [];
  if (s) {
    parts.push(`seed=${s.seed}`, `role=${s.roleId}`);
    if (s.roleId === 'scp') parts.push(`scp=${s.char.anomaly ? s.char.anomaly.replace(/^scp-/, '') : 'original'}`);
    if (s.forced) parts.push('forced');
    if (s.ended) parts.push(`end=${s.ended.code}`);
    parts.push(`turn=${s.turn}`);
  }
  parts.push(`lang=${lang}`, `from=${from}`);
  return parts.join(' ');
}

/**
 * 설문지 주소. 설정이 없거나 https가 아니면 null(링크를 숨긴다).
 * @param {FeedbackConfig} cfg
 * @param {string} info 판 정보 칸에 채울 값
 * @returns {string | null}
 */
export function feedbackUrl(cfg, info) {
  if (!cfg.form) return null;
  /** @type {URL} */
  let u;
  try {
    u = new URL(cfg.form);
  } catch {
    return null;
  }
  if (u.protocol !== 'https:') return null;
  if (/^entry\.\d+$/.test(cfg.runField)) {
    u.searchParams.set('usp', 'pp_url');
    u.searchParams.set(cfg.runField, info);
  }
  return u.toString();
}

/**
 * 화면에 넣을 링크. 설정이 없으면 null.
 * @param {{ lang: string }} app
 * @param {string} text
 * @param {RunState | null} s
 * @param {FeedbackFrom} from
 * @param {FeedbackConfig} [cfg]
 * @returns {HTMLElement | null}
 */
export function feedbackLink(app, text, s, from, cfg = FEEDBACK) {
  const href = feedbackUrl(cfg, runInfo(s, app.lang, from));
  if (!href) return null;
  return h('a', { href, class: 'feedback-link', target: '_blank', rel: 'noopener noreferrer', 'data-testid': 'feedback' }, `${text} ↗`);
}

/** 의견 설문지가 설정돼 있는가 */
export function feedbackOn(cfg = FEEDBACK) {
  return feedbackUrl(cfg, '') !== null;
}
