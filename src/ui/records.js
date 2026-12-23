// 보관소·수집 기록(localStorage). 끝난 판의 상태를 그대로 저장해 인사 기록을 다시 연다.
// 진행 중인 판도 한 칸에 저장해 표지에서 이어 한다(난수는 턴마다 시드에서 다시 만들므로 상태만 있으면 된다).
import { load, save, remove, ARCHIVE_LIMIT } from './storage.js';
import { eventById } from '../engine/turn.js';
import { hashSeed } from '../engine/rng.js';

/** @typedef {import('../engine/types.js').RunState} RunState */
/** @typedef {import('../engine/types.js').Content} Content */
/** @typedef {{ id: string, finishedAt: string, state: RunState }} ArchiveRecord */
/** @typedef {Record<string, { count: number, first: string }>} EndingBook */

/** @returns {ArchiveRecord[]} */
export function loadArchive() {
  const list = load('archive', /** @type {ArchiveRecord[]} */ ([]));
  return Array.isArray(list) ? list.filter((r) => r && r.state && r.state.ended) : [];
}

/** @returns {EndingBook} */
export function loadEndings() {
  const e = load('endings', /** @type {EndingBook} */ ({}));
  return e && typeof e === 'object' && !Array.isArray(e) ? e : {};
}

/** 실제 SCP 도감: 개체 id → 횟수·처음 @returns {EndingBook} */
export function loadAnomalies() {
  const e = load('anomalies', /** @type {EndingBook} */ ({}));
  return e && typeof e === 'object' && !Array.isArray(e) ? e : {};
}

/** @returns {string[]} */
export function loadRoles() {
  const r = load('roles', /** @type {string[]} */ ([]));
  return Array.isArray(r) ? r : [];
}

/**
 * 판의 기록(어느 턴에 어떤 사건이 나와 무엇을 골랐고 어떤 결과가 났는가)을 짧은 글자로 줄인다.
 * 같은 시드를 다른 선택으로 다시 플레이하면 턴 수와 결말이 같아도 값이 달라진다.
 * 자동 선택 표시(auto)는 넣지 않는다: 같은 선택이면 손으로 골랐든 자동으로 골랐든 같은 판이다.
 * 손상된 기록 줄이 섞여 있어도 오류를 내지 않는다(표지가 저장본을 읽다가 여기를 지난다).
 * @param {RunState} state
 */
function logDigest(state) {
  /** @type {any[]} */
  const log = Array.isArray(state.log) ? state.log : [];
  const lines = log.map((e) => (e && typeof e === 'object' ? `${e.turn},${e.eventId},${e.choiceId ?? ''},${e.outcome}` : '?'));
  return hashSeed(lines.join(';')).toString(36);
}

/**
 * 끝난 판을 보관소에 넣고 엔딩·역할 수집을 갱신한다. 같은 판을 두 번 넣지 않는다
 * (끝난 화면에서 언어를 바꾸면 다시 불린다). 같은 시드라도 선택이 달랐던 판은 다른 판이다.
 * 보관소에 쓰지 못하면(저장 공간 부족·저장 차단) 수집 횟수도 올리지 않고 null을 돌려준다.
 * 호출한 쪽은 진행 중인 판을 지우지 않아야 한다.
 * @param {RunState} state
 * @param {Date} [now]
 * @returns {ArchiveRecord | null}
 */
export function recordRun(state, now = new Date()) {
  if (!state.ended) throw new Error('끝나지 않은 판');
  const id = `${state.seed}:${state.roleId}:${state.turn}:${state.ended.code}:${state.log.length}${state.char.anomaly ? `:${state.char.anomaly}` : ''}:${logDigest(state)}`;
  const list = loadArchive();
  const existing = list.find((r) => r.id === id);
  if (existing) return existing;
  const rec = { id, finishedAt: now.toISOString(), state };
  if (!save('archive', [rec, ...list].slice(0, ARCHIVE_LIMIT))) return null;

  const endings = loadEndings();
  const prev = endings[state.ended.code];
  endings[state.ended.code] = { count: (prev?.count ?? 0) + 1, first: prev?.first ?? rec.finishedAt };
  save('endings', endings);

  const roles = loadRoles();
  if (!roles.includes(state.roleId)) save('roles', [...roles, state.roleId]);

  if (state.char.anomaly) {
    const book = loadAnomalies();
    const was = book[state.char.anomaly];
    book[state.char.anomaly] = { count: (was?.count ?? 0) + 1, first: was?.first ?? rec.finishedAt };
    save('anomalies', book);
  }
  return rec;
}

export function clearRecords() {
  remove('archive');
  remove('endings');
  remove('roles');
  remove('anomalies');
}

// ── 진행 중인 판(한 칸) ──
const CURRENT = 'current';
const STAT_KEYS = ['health', 'mind', 'trust', 'exposure'];

/** 판마다 붙이는 저장 번호. 탭이 여럿이어도 자기 판만 지우게 한다(게임 난수와는 무관). */
export function newSaveId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * 진행 중인 판을 저장한다. 끝난 판은 저장하지 않는다(보관소로 간다).
 * 칸은 하나다. 새로 시작하거나 이어 할 때(claim)만 칸을 차지하고, 자동 저장은 칸이 비었거나 자기 판일 때만 쓴다.
 * 그래서 다른 탭에서 나중에 시작·이어 한 판을 뒤에서 돌던 탭이 덮어쓰지 않는다.
 * @param {RunState} state
 * @param {string} id 저장 번호(newSaveId)
 * @param {{ claim?: boolean, now?: Date }} [opts]
 * @returns {'saved' | 'taken' | 'failed'} taken: 다른 판이 칸을 차지함
 */
export function saveCurrent(state, id, opts = {}) {
  if (state.ended) return 'failed';
  if (!opts.claim) {
    const raw = load(CURRENT, /** @type {unknown} */ (null));
    if (isObj(raw) && typeof raw.id === 'string' && raw.id !== id) return 'taken';
  }
  return save(CURRENT, { v: 1, id, savedAt: (opts.now ?? new Date()).toISOString(), state }) ? 'saved' : 'failed';
}

/**
 * 저장된 진행 중인 판을 지운다. id를 주면 칸에 그 판이 들어 있을 때만 지운다(다른 탭이 새로 저장한 판은 남김).
 * @param {string} [id]
 */
export function clearCurrent(id) {
  if (id !== undefined) {
    const raw = load(CURRENT, /** @type {unknown} */ (null));
    if (!isObj(raw) || raw.id !== id) return;
  }
  remove(CURRENT);
}

/** @param {unknown} v @returns {v is Record<string, any>} */
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
/** @param {unknown} v */
const isInt = (v) => Number.isInteger(v);

/**
 * 이 콘텐츠로 이어 갈 수 있는 판 상태인가(형식, 역할·개체 존재).
 * @param {unknown} s
 * @param {Content} content
 * @returns {s is RunState}
 */
function isRunState(s, content) {
  if (!isObj(s)) return false;
  if (typeof s.seed !== 'string' || !s.seed) return false;
  if (!content.roles.some((r) => r.id === s.roleId)) return false;
  const c = s.char;
  if (!isObj(c) || typeof c.designation !== 'string' || typeof c.background !== 'string' || !Array.isArray(c.traits) || !isInt(c.site)) return false;
  if (!(c.startAge === null || typeof c.startAge === 'number')) return false;
  // 이름·국적·코드명은 목록 위치로 저장된다. 범위를 벗어나면 화면을 그릴 수 없다.
  const nat = content.people.NATIONALITIES[c.nat];
  if (!isInt(c.nat) || !nat || !isInt(c.given) || !nat.given[c.given] || !isInt(c.family) || !nat.family[c.family]) return false;
  if (c.codename !== undefined && !(isInt(c.codename) && content.people.CODENAMES[c.codename])) return false;
  if (c.anomaly != null && !content.anomalies.some((a) => a.id === c.anomaly)) return false;
  if (!isObj(s.stats) || !STAT_KEYS.every((k) => typeof s.stats[k] === 'number')) return false;
  if (!isInt(s.clearance) || !isInt(s.turn) || s.turn < 0 || !isInt(s.minorStreak)) return false;
  if (!Array.isArray(s.flags) || !Array.isArray(s.used) || !Array.isArray(s.log) || !isObj(s.lastSeen)) return false;
  if (s.pending !== null && !(isObj(s.pending) && typeof s.pending.eventId === 'string')) return false;
  if (s.ended !== null && !(isObj(s.ended) && typeof s.ended.code === 'string')) return false;
  return true;
}

/**
 * 저장된 진행 중인 판. 없거나 이 콘텐츠로 이어 갈 수 없으면 null(저장본은 지우지 않고 다음 새 판이 덮어쓴다).
 * 기다리던 큰 사건이 콘텐츠에서 사라졌으면 그 턴을 처음부터 다시 뽑게 되돌린다.
 * 이미 끝난 판이면 보관소에 넣고(같은 판은 두 번 들어가지 않음) 지운다. 보관소에 쓰지 못하면 지우지 않는다.
 * @param {Content} content
 * @returns {{ id: string, state: RunState, savedAt: string } | null}
 */
export function loadCurrent(content) {
  const raw = load(CURRENT, /** @type {unknown} */ (null));
  if (!isObj(raw) || raw.v !== 1 || !isRunState(raw.state, content)) return null;
  let state = /** @type {RunState} */ (raw.state);
  if (state.ended) {
    if (recordRun(state)) clearCurrent();
    return null;
  }
  if (state.pending && !eventById(content, state.pending.eventId)) state = { ...state, pending: null, turn: Math.max(0, state.turn - 1) };
  return { id: typeof raw.id === 'string' ? raw.id : '', state, savedAt: typeof raw.savedAt === 'string' ? raw.savedAt : '' };
}
