// 조건(When) 판정과 시간 계산. 순수 함수.

/** @typedef {import('./types.js').When} When */
/** @typedef {import('./types.js').RunState} RunState */
/** @typedef {import('./types.js').Content} Content */
/** @typedef {import('./types.js').RoleDef} RoleDef */
/** @typedef {import('./types.js').Range} Range */
/** @typedef {import('./types.js').AnomalyDef} AnomalyDef */

export const UNIT_DAYS = { week: 7, quarter: 91, half: 182, year: 365 };

/**
 * @param {Content} content
 * @param {string} roleId
 * @returns {RoleDef}
 */
export function roleOf(content, roleId) {
  const r = content.roles.find((x) => x.id === roleId);
  if (!r) throw new Error(`알 수 없는 역할: ${roleId}`);
  return r;
}

/**
 * 이 판의 실제 SCP 개체 정의. 실제 SCP 판이 아니거나 정의가 사라졌으면 null.
 * @param {Content} content
 * @param {RunState} state
 * @returns {AnomalyDef | null}
 */
export function anomalyOf(content, state) {
  const id = state.char.anomaly;
  if (!id) return null;
  return content.anomalies.find((a) => a.id === id) ?? null;
}

/**
 * 경과 일수(해당 턴이 끝난 시점).
 * @param {RunState} state
 * @param {Content} content
 * @param {number} [turn]
 */
export function elapsedDays(state, content, turn = state.turn) {
  return turn * UNIT_DAYS[roleOf(content, state.roleId).unit];
}

/**
 * 현재 나이. 나이가 없는 역할(협력 SCP)은 null.
 * @param {RunState} state
 * @param {Content} content
 * @param {number} [turn]
 * @returns {number | null}
 */
export function ageOf(state, content, turn = state.turn) {
  if (state.char.startAge === null) return null;
  return state.char.startAge + Math.floor(elapsedDays(state, content, turn) / 365);
}

/** @param {number} v @param {Range | undefined} r */
function inRange(v, r) {
  if (!r) return true;
  if (r.min !== undefined && v < r.min) return false;
  if (r.max !== undefined && v > r.max) return false;
  return true;
}

/**
 * @param {When | undefined} when
 * @param {RunState} state
 * @param {Content} content
 * @returns {boolean}
 */
export function matches(when, state, content) {
  if (!when) return true;
  if (when.minTurn !== undefined && state.turn < when.minTurn) return false;
  if (when.maxTurn !== undefined && state.turn > when.maxTurn) return false;
  if (when.minAge !== undefined || when.maxAge !== undefined) {
    const age = ageOf(state, content);
    if (age === null) return false;
    if (when.minAge !== undefined && age < when.minAge) return false;
    if (when.maxAge !== undefined && age > when.maxAge) return false;
  }
  if (!inRange(state.clearance, when.clearance)) return false;
  if (when.stats) {
    for (const [k, r] of Object.entries(when.stats)) {
      if (!inRange(state.stats[/** @type {import('./types.js').StatKey} */ (k)], r)) return false;
    }
  }
  if (when.flags && !when.flags.every((f) => state.flags.includes(f))) return false;
  if (when.notFlags && when.notFlags.some((f) => state.flags.includes(f))) return false;
  if (when.traits && !when.traits.some((t) => state.char.traits.includes(t))) return false;
  if (when.backgrounds && !when.backgrounds.includes(state.char.background)) return false;
  if (when.anomaly && !when.anomaly.includes(state.char.anomaly ?? 'original')) return false;
  return true;
}
