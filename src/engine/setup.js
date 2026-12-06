// 새 판 만들기: 역할·배경·특성·인물을 시드로 뽑는다. 순수 함수.
import { Rng } from './rng.js';
import { roleOf } from './conditions.js';

/** @typedef {import('./types.js').Content} Content */
/** @typedef {import('./types.js').RunState} RunState */
/** @typedef {import('./types.js').RoleId} RoleId */
/** @typedef {import('./types.js').Stats} Stats */
/** @typedef {import('./types.js').Effects} Effects */

const STAT_KEYS = /** @type {const} */ (['health', 'mind', 'trust', 'exposure']);
/** 시작 능력치 범위 */
export const START_MIN = 5;
export const START_MAX = 95;

/** @param {number} v @param {number} lo @param {number} hi */
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * 협력 SCP 판의 실제 SCP 개체를 정한다. 기존 setup 난수와 다른 줄을 써서
 * 다른 역할과 오리지널 개체 판은 같은 시드에서 결과가 바뀌지 않게 한다.
 * @param {string} seed
 * @param {Content} content
 * @param {string | null | undefined} force 'original' 또는 개체 id
 * @returns {import('./types.js').AnomalyDef | null}
 */
function drawAnomaly(seed, content, force) {
  if (force === 'original') return null;
  if (force) {
    const a = content.anomalies.find((x) => x.id === force);
    if (!a) throw new Error(`알 수 없는 개체: ${force}`);
    return a;
  }
  const share = roleOf(content, 'scp').anomalyShare ?? 0;
  if (content.anomalies.length === 0 || share <= 0) return null;
  const rng = Rng.fromSeed(`${seed}:anomaly:0`);
  if (!rng.chance(share / 1000)) return null;
  return rng.weighted(content.anomalies, (a) => a.weight);
}

/**
 * @param {string} seed
 * @param {Content} content
 * @param {{ forceRole?: RoleId | null, forceAnomaly?: string | null }} [opts]
 *   forceAnomaly('original' 또는 개체 id)를 주면 역할도 협력 SCP로 정한다.
 * @returns {RunState}
 */
export function createRun(seed, content, opts = {}) {
  if (opts.forceAnomaly) opts = { ...opts, forceRole: 'scp' };
  const rng = Rng.fromSeed(`${seed}:setup:0`);
  const forced = !!opts.forceRole;

  // 역할은 강제 여부와 상관없이 같은 순서로 난수를 소비해, 나머지 속성이 강제 지정에 덜 흔들리게 한다.
  const drawn = rng.weighted(content.roles, (r) => r.permille);
  const role = forced ? roleOf(content, /** @type {string} */ (opts.forceRole)) : drawn;
  if (!role) throw new Error('역할 확률이 모두 0');

  const bg = rng.weighted(role.backgrounds, (b) => b.weight);
  if (!bg) throw new Error(`배경 가중치가 모두 0: ${role.id}`);

  const traitCount = rng.chance(0.6) ? 1 : 2;
  /** @type {string[]} */
  const traits = [];
  const pool = content.traits.map((t) => t.id);
  while (traits.length < traitCount && pool.length > 0) {
    const i = rng.int(0, pool.length - 1);
    traits.push(pool.splice(i, 1)[0]);
  }

  const nats = content.people.NATIONALITIES;
  const nat = rng.weighted(nats.map((_, i) => i), (i) => nats[i].weight) ?? 0;
  const given = rng.int(0, nats[nat].given.length - 1);
  const family = rng.int(0, nats[nat].family.length - 1);
  const startAge = role.age ? rng.int(role.age.min, role.age.max) : null;
  const site = rng.int(20, 89);
  const seat = rng.int(1, 13);
  const designation = role.designation
    .replace(/#/g, () => String(rng.int(0, 9)))
    .replace('{site}', String(site))
    .replace('{seat}', String(seat));
  const codename = role.id === 'scp' ? rng.int(0, content.people.CODENAMES.length - 1) : undefined;

  /** @type {Stats} */
  const stats = { ...role.stats };
  /** @type {Effects[]} */
  const mods = [bg.mods ?? {}, ...traits.map((id) => content.traits.find((t) => t.id === id)?.mods ?? {})];
  for (const m of mods) for (const k of STAT_KEYS) stats[k] += m[k] ?? 0;
  for (const k of STAT_KEYS) stats[k] = clamp(stats[k], START_MIN, START_MAX);
  let clearance = role.clearance.start;
  let flags = [...(bg.flags ?? [])];

  /** @type {import('./types.js').Character} */
  const char = {
    nat,
    given,
    family,
    startAge,
    traits,
    background: bg.id,
    designation,
    site,
    ...(codename !== undefined ? { codename } : {}),
  };

  const a = role.id === 'scp' ? drawAnomaly(seed, content, opts.forceAnomaly) : null;
  if (a) {
    // 실제 SCP는 원작 성격이 정해져 있어 배경·특성 보정 없이 정의 값을 그대로 쓴다.
    char.anomaly = a.id;
    char.designation = content.sources.SOURCES[a.id]?.title ?? designation;
    char.traits = [...a.traits];
    delete char.codename;
    for (const k of STAT_KEYS) stats[k] = clamp(a.stats[k], START_MIN, START_MAX);
    clearance = a.clearance;
    flags = [...(a.flags ?? [])];
  }

  return {
    seed,
    roleId: role.id,
    forced,
    char,
    stats,
    clearance,
    turn: 0,
    flags,
    used: [],
    lastSeen: {},
    minorStreak: 0,
    log: [{ turn: 0, eventId: '_start', kind: 'start', outcome: -1, clearance }],
    pending: null,
    ended: null,
  };
}

/**
 * 이 신분(역할×배경)으로 뽑힐 확률의 역수 N(1/N).
 * @param {Content} content
 * @param {string} roleId
 * @param {string} bgId
 */
export function rarityN(content, roleId, bgId) {
  const role = roleOf(content, roleId);
  const bg = role.backgrounds.find((b) => b.id === bgId);
  const p = (role.permille / 1000) * ((bg?.weight ?? 100) / 100);
  return p > 0 ? 1 / p : Infinity;
}

/**
 * 이 판으로 뽑힐 확률의 역수 N. 협력 SCP는 실제 SCP 비율을 반영한다.
 * @param {Content} content
 * @param {RunState} state
 */
export function rarityOfRun(content, state) {
  if (state.roleId !== 'scp') return rarityN(content, state.roleId, state.char.background);
  const role = roleOf(content, 'scp');
  const share = (role.anomalyShare ?? 0) / 1000;
  const id = state.char.anomaly;
  let p;
  if (id) {
    const total = content.anomalies.reduce((n, x) => n + x.weight, 0);
    const a = content.anomalies.find((x) => x.id === id);
    p = (role.permille / 1000) * share * (a && total > 0 ? a.weight / total : 0);
  } else {
    const bg = role.backgrounds.find((b) => b.id === state.char.background);
    p = (role.permille / 1000) * (1 - (content.anomalies.length > 0 ? share : 0)) * ((bg?.weight ?? 100) / 100);
  }
  return p > 0 ? 1 / p : Infinity;
}

/**
 * 희귀도 등급(배지 색).
 * @param {number} n
 * @returns {'common' | 'uncommon' | 'rare' | 'legendary'}
 */
export function rarityTier(n) {
  if (n >= 500) return 'legendary';
  if (n >= 50) return 'rare';
  if (n >= 10) return 'uncommon';
  return 'common';
}
