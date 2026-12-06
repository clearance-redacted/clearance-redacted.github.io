// 시드 기반 난수. 상태가 32비트 정수 하나라 저장·복원이 쉽다(mulberry32).

/**
 * 문자열 시드를 32비트 정수로 바꾼다(FNV-1a).
 * @param {string} seed
 * @returns {number}
 */
export function hashSeed(seed) {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** 사람이 읽고 옮겨 적기 쉬운 시드(헷갈리는 글자 0/O, 1/I 제외). */
const SEED_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * @param {() => number} [random] 0 이상 1 미만 난수 함수(기본 Math.random)
 * @returns {string} 예: "K7QD-M2XA"
 */
export function makeSeed(random = Math.random) {
  let s = '';
  for (let i = 0; i < 8; i++) {
    if (i === 4) s += '-';
    s += SEED_CHARS[Math.floor(random() * SEED_CHARS.length)];
  }
  return s;
}

/**
 * 시드 문자열을 정규화한다. 쓸 수 없는 값이면 null.
 * @param {unknown} raw
 * @returns {string | null}
 */
export function normalizeSeed(raw) {
  if (typeof raw !== 'string') return null;
  const s = raw.trim().toUpperCase();
  return /^[A-Z0-9-]{1,32}$/.test(s) ? s : null;
}

export class Rng {
  /** @param {number} state */
  constructor(state) {
    this.state = state >>> 0;
  }

  /** @param {string} seed */
  static fromSeed(seed) {
    return new Rng(hashSeed(seed));
  }

  /** @returns {number} 0 이상 1 미만 */
  next() {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /**
   * min 이상 max 이하 정수
   * @param {number} min
   * @param {number} max
   */
  int(min, max) {
    return min + Math.floor(this.next() * (max - min + 1));
  }

  /** @param {number} p 0~1 */
  chance(p) {
    return this.next() < p;
  }

  /**
   * @template T
   * @param {readonly T[]} items
   * @returns {T}
   */
  pick(items) {
    if (items.length === 0) throw new Error('pick: 빈 배열');
    return items[Math.floor(this.next() * items.length)];
  }

  /**
   * 가중치 비례로 하나 고른다. 가중치가 모두 0 이하면 null.
   * @template T
   * @param {readonly T[]} items
   * @param {(item: T) => number} weightOf
   * @returns {T | null}
   */
  weighted(items, weightOf) {
    let total = 0;
    const weights = items.map((it) => {
      const w = Math.max(0, weightOf(it));
      total += w;
      return w;
    });
    if (total <= 0) return null;
    let r = this.next() * total;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r < 0) return items[i];
    }
    // 부동소수 오차 대비: 마지막 양수 가중치 항목
    for (let i = items.length - 1; i >= 0; i--) if (weights[i] > 0) return items[i];
    return null;
  }
}
