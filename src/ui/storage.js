// localStorage 저장(설정, 지난 기록 보관소, 발견한 엔딩·역할). 저장이 막힌 환경에서도 게임은 돌아가야 한다.

const PREFIX = 'clr:v1:';
export const ARCHIVE_LIMIT = 50;

/**
 * 쓰기 시험 없이 저장소만 꺼낸다. 용량이 차서 쓰기가 막혀도 읽기(보관소·이어 하기)는 되게 한다.
 * 읽기·쓰기·지우기는 각자 예외를 잡는다.
 * @returns {Storage | null}
 */
function store() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * @template T
 * @param {string} key
 * @param {T} fallback
 * @returns {T}
 */
export function load(key, fallback) {
  const s = store();
  if (!s) return fallback;
  try {
    const raw = s.getItem(PREFIX + key);
    return raw == null ? fallback : /** @type {T} */ (JSON.parse(raw));
  } catch {
    return fallback;
  }
}

/**
 * @param {string} key
 * @param {unknown} value
 * @returns {boolean} 저장 성공 여부
 */
export function save(key, value) {
  const s = store();
  if (!s) return false;
  try {
    s.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** @param {string} key */
export function remove(key) {
  const s = store();
  try {
    if (s) s.removeItem(PREFIX + key);
  } catch {
    /* 지우지 못해도 게임은 계속된다 */
  }
}
