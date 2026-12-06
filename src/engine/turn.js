// 턴 진행, 선택, 종료 판정. 모두 순수 함수이며 새 상태를 돌려준다(입력 상태는 바꾸지 않는다).
import { Rng } from './rng.js';
import { matches, roleOf, ageOf, anomalyOf } from './conditions.js';
import { clamp } from './setup.js';

/** @typedef {import('./types.js').Content} Content */
/** @typedef {import('./types.js').RunState} RunState */
/** @typedef {import('./types.js').EventDef} EventDef */
/** @typedef {import('./types.js').Outcome} Outcome */
/** @typedef {import('./types.js').Effects} Effects */
/** @typedef {import('./types.js').EndInfo} EndInfo */
/** @typedef {import('./types.js').StatKey} StatKey */

/** 같은 사건이 다시 나오기까지 쉬는 턴 수 */
export const COOLDOWN = 5;
/** 큰 사건 확률: BASE + STEP × 연속 소사건 수 */
export const MAJOR_BASE = 0.1;
export const MAJOR_STEP = 0.1;
export const FILLER_ID = '_filler';

const STAT_KEYS = /** @type {const} */ (['health', 'mind', 'trust', 'exposure']);

/** @type {WeakMap<Content, Map<string, EventDef>>} */
const indexCache = new WeakMap();

/**
 * @param {Content} content
 * @param {string} id
 * @returns {EventDef | undefined}
 */
export function eventById(content, id) {
  let idx = indexCache.get(content);
  if (!idx) {
    idx = new Map(content.events.map((e) => [e.id, e]));
    indexCache.set(content, idx);
  }
  return idx.get(id);
}

/** @param {RunState} s @returns {RunState} */
function clone(s) {
  return structuredClone(s);
}

/**
 * 지금 고를 수 있는 사건 후보.
 * @param {RunState} state  turn이 이미 올라간 상태
 * @param {Content} content
 * @param {'minor' | 'major'} kind
 */
export function candidates(state, content, kind) {
  const skip = anomalyOf(content, state)?.excludeEvents;
  return content.events.filter((e) => {
    if (e.kind !== kind) return false;
    if (e.roles !== '*' && !e.roles.includes(state.roleId)) return false;
    if (skip?.includes(e.id)) return false;
    if (e.once && state.used.includes(e.id)) return false;
    const seen = state.lastSeen[e.id];
    if (seen !== undefined && state.turn - seen <= COOLDOWN) return false;
    return matches(e.when, state, content);
  });
}

/**
 * 결과 하나를 추첨한다(adj 반영).
 * @param {Outcome[]} outcomes
 * @param {RunState} state
 * @param {Content} content
 * @param {Rng} rng
 * @returns {number} 인덱스
 */
export function rollOutcome(outcomes, state, content, rng) {
  const idx = outcomes.map((_, i) => i);
  const pick = rng.weighted(idx, (i) => {
    const o = outcomes[i];
    let p = o.p;
    for (const a of o.adj ?? []) if (matches(a.if, state, content)) p += a.add;
    return Math.max(0, p);
  });
  return pick ?? 0;
}

/**
 * 결과 효과를 적용하고 실제로 바뀐 양을 돌려준다(state를 직접 바꾼다).
 * @param {RunState} s
 * @param {Content} content
 * @param {Outcome} o
 * @returns {Effects}
 */
function applyOutcome(s, content, o) {
  const role = roleOf(content, s.roleId);
  /** @type {Effects} */
  const delta = {};
  const fx = o.effects ?? {};
  for (const k of STAT_KEYS) {
    if (fx[k] === undefined) continue;
    const before = s.stats[k];
    s.stats[k] = clamp(before + fx[k], 0, 100);
    if (s.stats[k] !== before) delta[k] = s.stats[k] - before;
  }
  if (fx.clearance !== undefined) {
    const before = s.clearance;
    s.clearance = clamp(before + fx.clearance, role.clearance.min, role.clearance.max);
    if (s.clearance !== before) delta.clearance = s.clearance - before;
  }
  for (const f of o.clearFlags ?? []) s.flags = s.flags.filter((x) => x !== f);
  for (const f of o.setFlags ?? []) if (!s.flags.includes(f)) s.flags.push(f);
  return delta;
}

/**
 * 턴당 변화. 소수 부분은 확률적으로 반올림한다.
 * @param {RunState} s
 * @param {Content} content
 */
function applyDrift(s, content) {
  const drift = anomalyOf(content, s)?.drift ?? roleOf(content, s.roleId).drift;
  const rng = Rng.fromSeed(`${s.seed}:drift:${s.turn}`);
  for (const k of STAT_KEYS) {
    const d = drift[k];
    if (!d) continue;
    const whole = Math.trunc(d);
    const frac = Math.abs(d - whole);
    const step = whole + (frac > 0 && rng.chance(frac) ? Math.sign(d) : 0);
    s.stats[k] = clamp(s.stats[k] + step, 0, 100);
  }
}

/**
 * 종료 판정. 맞는 첫 번째 규칙 하나만 쓴다.
 * ① 결과의 end ② 체력 0 ③ 노출 100 ④ 정신 0 ⑤ 신뢰 0 ⑥ 신뢰 100(D계급) ⑦ 정년 ⑧ 턴 상한
 * @param {RunState} state
 * @param {Content} content
 * @param {{ end?: string, eventId?: string }} [fromEvent]
 * @returns {EndInfo | null}
 */
export function checkEnd(state, content, fromEvent = {}) {
  const role = roleOf(content, state.roleId);
  const zero = anomalyOf(content, state)?.zeroEndings ?? role.zeroEndings;
  if (fromEvent.end) return { code: fromEvent.end, cause: { type: 'event', ref: fromEvent.eventId } };
  if (state.stats.health <= 0) return { code: zero.health, cause: { type: 'stat', ref: 'health' } };
  if (state.stats.exposure >= 100) return { code: zero.exposure, cause: { type: 'stat', ref: 'exposure' } };
  if (state.stats.mind <= 0) return { code: zero.mind, cause: { type: 'stat', ref: 'mind' } };
  if (state.stats.trust <= 0) return { code: zero.trust, cause: { type: 'stat', ref: 'trust' } };
  if (role.trustMaxEnding && state.stats.trust >= 100) return { code: role.trustMaxEnding, cause: { type: 'stat', ref: 'trust' } };
  if (role.retireAge !== null && role.ageEnding) {
    const age = ageOf(state, content);
    if (age !== null && age >= role.retireAge) return { code: role.ageEnding, cause: { type: 'age' } };
  }
  if (state.turn >= role.cap) return { code: role.capEnding, cause: { type: 'cap' } };
  return null;
}

/**
 * 턴 마무리: 턴당 변화 → 종료 판정.
 * @param {RunState} s
 * @param {Content} content
 * @param {{ end?: string, eventId?: string }} fromEvent
 */
function finishTurn(s, content, fromEvent) {
  if (!fromEvent.end) applyDrift(s, content);
  const ended = checkEnd(s, content, fromEvent);
  if (ended) {
    s.ended = ended;
    s.log.push({ turn: s.turn, eventId: ended.cause.ref && ended.cause.type === 'event' ? ended.cause.ref : '_end', kind: 'end', outcome: -1, clearance: s.clearance });
  }
}

/**
 * 한 턴 진행. 큰 사건이 나오면 pending에서 멈춘다(choose로 이어 감).
 * @param {RunState} state
 * @param {Content} content
 * @returns {RunState}
 */
export function step(state, content) {
  if (state.ended) throw new Error('이미 끝난 판');
  if (state.pending) throw new Error('선택을 기다리는 중');
  const s = clone(state);
  s.turn += 1;
  const rng = Rng.fromSeed(`${s.seed}:turn:${s.turn}`);
  const wantMajor = rng.chance(Math.min(1, MAJOR_BASE + MAJOR_STEP * s.minorStreak));
  /** @type {('major' | 'minor')[]} */
  const order = wantMajor ? ['major', 'minor'] : ['minor', 'major'];

  /** @type {EventDef | null} */
  let ev = null;
  for (const kind of order) {
    ev = rng.weighted(candidates(s, content, kind), (e) => e.weight);
    if (ev) break;
  }

  if (!ev) {
    s.minorStreak += 1;
    s.log.push({ turn: s.turn, eventId: FILLER_ID, kind: 'minor', outcome: -1, clearance: s.clearance });
    finishTurn(s, content, {});
    return s;
  }

  s.lastSeen[ev.id] = s.turn;
  if (ev.once) s.used.push(ev.id);

  if (ev.kind === 'major') {
    s.pending = { eventId: ev.id };
    return s;
  }

  const outcomes = ev.outcomes ?? [];
  const oi = rollOutcome(outcomes, s, content, Rng.fromSeed(`${s.seed}:outcome:${s.turn}`));
  const o = outcomes[oi];
  const delta = o ? applyOutcome(s, content, o) : {};
  s.minorStreak += 1;
  s.log.push({ turn: s.turn, eventId: ev.id, kind: 'minor', outcome: oi, clearance: s.clearance, delta });
  finishTurn(s, content, { end: o?.end, eventId: ev.id });
  return s;
}

/**
 * 큰 사건의 선택지를 고른다. opts.auto이면 기록에 자동 선택 표시를 남긴다(결과에는 영향 없음).
 * @param {RunState} state
 * @param {Content} content
 * @param {string} choiceId
 * @param {{ auto?: boolean }} [opts]
 * @returns {RunState}
 */
export function choose(state, content, choiceId, opts = {}) {
  if (state.ended) throw new Error('이미 끝난 판');
  if (!state.pending) throw new Error('고를 사건이 없음');
  const ev = eventById(content, state.pending.eventId);
  if (!ev) throw new Error(`사건이 없음: ${state.pending.eventId}`);
  const choice = (ev.choices ?? []).find((c) => c.id === choiceId);
  if (!choice) throw new Error(`선택지가 없음: ${choiceId}`);

  const s = clone(state);
  s.pending = null;
  const oi = rollOutcome(choice.outcomes, s, content, Rng.fromSeed(`${s.seed}:outcome:${s.turn}:${choiceId}`));
  const o = choice.outcomes[oi];
  const delta = applyOutcome(s, content, o);
  s.minorStreak = 0;
  s.log.push({ turn: s.turn, eventId: ev.id, kind: 'major', choiceId, outcome: oi, clearance: s.clearance, delta, ...(opts.auto ? { auto: true } : {}) });
  finishTurn(s, content, { end: o.end, eventId: ev.id });
  return s;
}

/**
 * 선택 자동: 선택지를 균등하게 고른다.
 * @param {RunState} state
 * @param {Content} content
 * @returns {string}
 */
export function autoChoice(state, content) {
  if (!state.pending) throw new Error('고를 사건이 없음');
  const ev = eventById(content, state.pending.eventId);
  const choices = ev?.choices ?? [];
  if (choices.length === 0) throw new Error('선택지가 없음');
  return Rng.fromSeed(`${state.seed}:auto:${state.turn}`).pick(choices).id;
}
