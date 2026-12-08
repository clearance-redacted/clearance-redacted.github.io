// 방문 집계. 이 게임 전용 집계 서버(`worker/`, Cloudflare Worker)에 작은 요청 하나를 보낸다. 외부 스크립트는 불러오지 않는다.
// 다음 경우에는 아무것도 보내지 않는다: 설정(endpoint)이 없음, 공개 주소(host)가 아님, 자동화 브라우저(navigator.webdriver),
// 이 브라우저가 `?count=off`로 집계에서 빠짐.
// 쿠키·식별자는 쓰지 않는다. "오늘 첫 방문·첫 방문"은 이 브라우저에 남긴 날짜(localStorage)로 여기서 판단해 표시만 보낸다.
// 주소의 매개변수(시드 등)·이름·판 내용은 보내지 않는다.
import { ANALYTICS } from '../config.js';
import { load, save, remove } from './storage.js';

/** @typedef {{ endpoint: string, host: string }} AnalyticsConfig */
/** @typedef {{ hostname: string, webdriver: boolean, optedOut: boolean }} CountEnv */
/** @typedef {{ first: string, last: string }} Seen */

/** 집계에서 뺀 브라우저 표시(localStorage) */
const OPT_OUT = 'nocount';
/** 이 브라우저의 첫 방문일·마지막 방문일(한국 시간 날짜) */
const SEEN = 'seen';
/** 날짜 경계: 한국 시간(UTC+9). 서버(`worker/src/counter.js`)와 같은 기준 */
const DAY_OFFSET_MS = 9 * 3600 * 1000;

/**
 * 집계 서버 주소의 출처(origin). https만, 로컬 확인용으로 127.0.0.1·localhost의 http도 받는다. 경로·물음표가 붙으면 null.
 * @param {string} endpoint
 * @returns {string | null}
 */
export function endpointOrigin(endpoint) {
  if (!endpoint) return null;
  /** @type {URL} */
  let u;
  try {
    u = new URL(endpoint);
  } catch {
    return null;
  }
  const local = u.protocol === 'http:' && (u.hostname === '127.0.0.1' || u.hostname === 'localhost');
  if (u.protocol !== 'https:' && !local) return null;
  if (u.pathname !== '/' || u.search || u.hash || u.username || u.password) return null;
  return u.origin;
}

/**
 * @param {AnalyticsConfig} cfg
 * @param {Record<string, string>} params
 * @returns {string | null}
 */
export function hitUrl(cfg, params) {
  const origin = endpointOrigin(cfg.endpoint);
  return origin ? `${origin}/hit?${new URLSearchParams(params)}` : null;
}

/**
 * @param {AnalyticsConfig} cfg
 * @param {CountEnv} env
 */
export function shouldCount(cfg, env) {
  return endpointOrigin(cfg.endpoint) !== null && !!cfg.host && env.hostname === cfg.host && !env.webdriver && !env.optedOut;
}

/**
 * @param {number} nowMs
 * @returns {string} YYYY-MM-DD(한국 시간)
 */
export function dayOf(nowMs) {
  return new Date(nowMs + DAY_OFFSET_MS).toISOString().slice(0, 10);
}

/**
 * 방문 요청의 매개변수와 갱신할 방문 날짜.
 * @param {Seen | null} seen 이 브라우저의 지난 방문(없으면 처음)
 * @param {string} today
 * @param {boolean} viaShare 공유 링크(?seed=)로 들어옴
 * @param {string} lang 화면 언어
 * @returns {{ params: Record<string, string>, seen: Seen }}
 */
export function visitParams(seen, today, viaShare, lang) {
  /** @type {Record<string, string>} */
  const params = { k: 'visit' };
  if (viaShare) params.s = '1';
  if (seen?.last !== today) {
    params.v = '1';
    if (!seen?.first) params.n = '1';
    params.l = lang;
  }
  return { params, seen: { first: seen?.first || today, last: today } };
}

/** @returns {CountEnv} */
function currentEnv() {
  return { hostname: location.hostname, webdriver: navigator.webdriver === true, optedOut: load(OPT_OUT, /** @type {unknown} */ (false)) === true };
}

/**
 * @param {string} url
 */
function send(url) {
  // no-cors POST: 미리 묻기(preflight) 없이 가고, 브라우저가 Origin을 붙인다(서버가 게임 주소에서 온 요청만 센다).
  fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, credentials: 'omit', cache: 'no-store' }).catch(() => {});
}

/**
 * 페이지를 열 때 한 번.
 * @param {boolean} viaShare
 * @param {string} lang
 * @param {AnalyticsConfig} [cfg]
 */
export function countVisit(viaShare, lang, cfg = ANALYTICS) {
  try {
    if (!shouldCount(cfg, currentEnv())) return;
    const raw = load(SEEN, /** @type {unknown} */ (null));
    const prev = raw && typeof raw === 'object' && typeof (/** @type {any} */ (raw).last) === 'string' ? /** @type {Seen} */ (raw) : null;
    const { params, seen } = visitParams(prev, dayOf(Date.now()), viaShare, lang);
    const url = hitUrl(cfg, params);
    if (!url) return;
    send(url);
    save(SEEN, seen);
  } catch {
    /* 집계 실패는 게임에 영향을 주지 않는다 */
  }
}

/**
 * 판 시작·종료.
 * @param {'start' | 'end'} kind
 * @param {AnalyticsConfig} [cfg]
 */
export function countEvent(kind, cfg = ANALYTICS) {
  try {
    if (!shouldCount(cfg, currentEnv())) return;
    const url = hitUrl(cfg, { k: kind });
    if (url) send(url);
  } catch {
    /* 집계 실패는 게임에 영향을 주지 않는다 */
  }
}

/**
 * `?count=off`면 이 브라우저를 집계에서 빼고, `?count=on`이면 되돌린다.
 * @param {string | null} value
 * @returns {'off' | 'on' | null} 바뀐 상태(해당 없으면 null)
 */
export function applyCountParam(value) {
  if (value === 'off') return save(OPT_OUT, true) ? 'off' : null;
  if (value === 'on') {
    remove(OPT_OUT);
    return 'on';
  }
  return null;
}

/**
 * 이 주소에서 방문 집계가 켜지는가(크레딧 안내 문구용). 서버 주소가 있고 공개 주소에서 열렸을 때만 참이다.
 * 개발·미리 보기·다른 곳의 사본에서는 실제로 아무것도 보내지 않으므로 "보내지 않음" 안내가 맞다.
 * @param {AnalyticsConfig} [cfg]
 * @param {string} [hostname]
 */
export function countingOn(cfg = ANALYTICS, hostname = globalThis.location?.hostname ?? '') {
  return endpointOrigin(cfg.endpoint) !== null && !!cfg.host && hostname === cfg.host;
}
