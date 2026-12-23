// 콘텐츠 검증기. 오류 문자열 목록을 돌려준다(빈 목록이면 통과).
// 규칙은 docs/plans/mvp.md "검증기 규칙"을 따른다.
import { varsUsed, hasStrayBraces, redactionErrors, displayLength, JOSA_KINDS } from './text.js';

/** @typedef {import('./types.js').Content} Content */
/** @typedef {import('./types.js').EventDef} EventDef */
/** @typedef {import('./types.js').Outcome} Outcome */
/** @typedef {import('./types.js').When} When */
/** @typedef {import('./types.js').RoleId} RoleId */
/** @typedef {import('./i18n.js').LocText} LocText */

export const COMMON_FLAGS = ['injured', 'reprimanded', 'commended', 'watched'];
const STAT_KEYS = ['health', 'mind', 'trust', 'exposure'];
const EFFECT_KEYS = [...STAT_KEYS, 'clearance'];
const EVENT_FIELDS = ['id', 'kind', 'roles', 'when', 'weight', 'once', 'sources', 'title', 'text', 'outcomes', 'choices'];
const CHOICE_FIELDS = ['id', 'label', 'outcomes'];
const OUTCOME_FIELDS = ['p', 'adj', 'text', 'effects', 'setFlags', 'clearFlags', 'end'];
const WHEN_FIELDS = ['minTurn', 'maxTurn', 'minAge', 'maxAge', 'clearance', 'stats', 'flags', 'notFlags', 'traits', 'backgrounds', 'anomaly'];
/** 실제 SCP 전용 사건 파일 이름(scp999 → 개체 scp-999) */
const ANOMALY_FILE = /^scp(\d{3,4})$/;
/** 실제 SCP 개체 전용 파일만으로 채워야 하는 최소 수 */
export const ANOMALY_MIN = { freeMinor: 8, major: 6, freeMajor: 4, endEvents: 1 };
/** 코드명·개체 능력 한 줄의 길이 상한 */
export const ABILITY_LIMIT = { ko: 40, en: 80 };
const EVENT_VARS = ['name', 'id', 'site', 'role', 'codename'];

/** 길이 상한(편집 문법을 걷고 변수는 4글자로 센다) */
export const LIMITS = {
  minorText: { ko: 60, en: 110 },
  majorText: { ko: 160, en: 260 },
  outcome: { ko: 80, en: 140 },
  title: { ko: 20, en: 40 },
  label: { ko: 20, en: 40 },
};
/**
 * 영어 서술문의 2인칭 낱말. 서술은 3인칭 보고서체라 you·your를 쓰지 않는다.
 * 따옴표 안 대사와 "thank-you"는 세지 않는다. 없으면 null.
 * @param {string} s
 * @returns {string | null}
 */
export function secondPerson(s) {
  const bare = s.replace(/"[^"]*"|“[^”]*”/g, '').replace(/thank-you/gi, '');
  return bare.match(/\b(you|your|yours|yourself|yourselves)\b/i)?.[0] ?? null;
}

/** 효과 절댓값 상한 */
export const EFFECT_LIMIT = { minor: 5, major: 40 };

/**
 * 문장에 적힌 SCP 번호 표기. 대소문자, 띄어 쓰기·붙여 쓰기, 여러 붙임표, 전각 문자를 모두 잡는다.
 * found는 적힌 그대로가 아니라 NFKC로 정리한 꼴이고, title은 sources.js의 제목 꼴(SCP-번호)이다.
 * 번호만 쓴 경우("914")나 설정만 빌린 묘사는 잡지 않는다.
 * @param {string} s
 * @returns {{ found: string, title: string }[]}
 */
export function scpMentions(s) {
  const re = /(?<![a-z])scp[\s\p{Pd}\u2212_\u00ad\u200b]*(\d+)/giu;
  return [...s.normalize('NFKC').matchAll(re)].map((m) => ({ found: m[0], title: `SCP-${m[1]}` }));
}

/**
 * 화면 텍스트 금지어. 참고작 이름, 유명 위키 캐릭터, 관심 단체·특정 부대 실명, HTML·링크.
 * @type {[RegExp, string][]}
 */
export const BANNED = [
  [/80억|8 ?billion|1in8b/i, '참고작 이름'],
  [/\bDr\.? ?(Bright|Clef|Kondraki|Gears|Glass|Light|Mann|Crow|King|Iceberg|Rights)\b/i, '유명 위키 캐릭터'],
  [/브라이트|클레프|콘드라키|기어스|글래스 박사|아이스버그/, '유명 위키 캐릭터'],
  [/\b(Iris|Abel|Cain|Able)\b/, '유명 위키 캐릭터'],
  [/카인|아벨/, '유명 위키 캐릭터'],
  [/\bGrabnok\b|그랩녹/i, '원작 고유 표현(SCP-507 별명)'],
  [/\bRo-Man\b|Robot Monster|로-맨|로맨(?=$|[\s.,!?"'이은을의가와도])|로봇 몬스터/i, '원작 고유 표현(SCP-2006이 흉내 내는 실존 영화 괴물)'],
  [/cower in fea+r|eat your so+ul|fear me,? mortal|it'?s what I do,? doc|영혼을 (잡아)?먹|그게 내 일이야,? 박사/i, '원작 고유 표현(SCP-2006 대사)'],
  [/jade elephant|옥\s?코끼리|Enjoy Judgmental Turtle|entertainment purposes only|오락용으로만|\((approximate|untranslatable|대략|번역 불가)\)|major life (choices|decisions)|인생의 큰 결정/i, '원작 고유 표현(SCP-698)'],
  [/the SCP-600 case|consummate professional|beer after work|SCP-600 (건|사례)/i, '원작 고유 표현(SCP-600)'],
  [/Chaos Insurgency|Global Occult Coalition|\bGOC\b|Serpent'?s Hand|Marshall, Carter|MC&D|Broken God|Sarkic|Are We Cool Yet|Wondertainment|Prometheus Labs|Anderson Robotics|Horizon Initiative|Black Queen|Fifthist|Hanged King|Ambrose/i, '관심 단체 실명'],
  [/혼돈의 반란|세계 오컬트 연합|뱀의 손|마셜, 카터|부서진 신|사르킥|원더테인먼트|프로메테우스|앤더슨 로보틱스|호라이즌 이니셔티브|검은 여왕|다섯째교|교수형 왕/, '관심 단체 실명'],
  [/Nine-?Tailed Fox|Red Right Hand|Hammer Down|See No Evil|Maz Hatters|Samsara|\b(Alpha|Beta|Epsilon|Eta|Nu|Omega|Tau|Lambda|Zeta)-\d+\b/i, '특정 기동특무부대 이름'],
  [/구미호|붉은 오른손|망치를 내려라/, '특정 기동특무부대 이름'],
  [/The Administrator|SCP-KO|SCP-\d+-[A-Z]{2}/i, '특정 문서·지부 설정'],
  [/[<>]|https?:|www\./i, 'HTML·링크'],
];

/**
 * 사건이 대상(역할, 협력 SCP면 개체)에게 나올 수 있는지. 다른 조건(when의 나머지)은 보지 않는다.
 * @param {EventDef} ev
 * @param {string} roleId
 * @param {string | null} [anomaly] 협력 SCP 대상일 때 'original' 또는 개체 id
 */
export function reaches(ev, roleId, anomaly = null) {
  if (ev.roles !== '*' && !(Array.isArray(ev.roles) && ev.roles.includes(/** @type {RoleId} */ (roleId)))) return false;
  if (anomaly && ev.when?.anomaly && !ev.when.anomaly.includes(anomaly)) return false;
  return true;
}

/**
 * reaches에 더해 개체의 excludeEvents까지 본다.
 * @param {Content} content
 * @param {EventDef} ev
 * @param {string} roleId
 * @param {string | null} anomaly
 */
function reachesTarget(content, ev, roleId, anomaly) {
  return reaches(ev, roleId, anomaly) && !content.anomalies.find((a) => a.id === anomaly)?.excludeEvents?.includes(ev.id);
}

/**
 * 대상이 판을 시작할 때 갖거나 사건 결과로 얻을 수 있는 표시. 표시를 요구하는 사건의 결과는
 * 그 표시를 얻을 수 있게 된 뒤에만 센다(다른 조건은 보지 않는다).
 * @param {Content} content
 * @param {string} roleId
 * @param {string | null} anomaly
 * @returns {Set<string>}
 */
function obtainableFlags(content, roleId, anomaly) {
  const a = content.anomalies.find((x) => x.id === anomaly);
  const start = a ? a.flags ?? [] : content.roles.find((r) => r.id === roleId)?.backgrounds.flatMap((b) => b.flags ?? []) ?? [];
  const flags = new Set(start);
  const mine = content.events.filter((e) => reachesTarget(content, e, roleId, anomaly));
  for (let size = -1; size !== flags.size;) {
    size = flags.size;
    for (const ev of mine) {
      if (!(ev.when?.flags ?? []).every((f) => flags.has(f))) continue;
      for (const o of allOutcomes(ev)) for (const f of o.setFlags ?? []) flags.add(f);
    }
  }
  return flags;
}

/**
 * 대상에게 조건 없이 나오는 사건인지(when이 없거나 anomaly만 있음).
 * @param {EventDef} ev
 */
export function isFree(ev) {
  return !ev.when || Object.keys(ev.when).every((k) => k === 'anomaly');
}

/**
 * 협력 SCP 대상 목록: 오리지널과 실제 개체 각각. 실제 개체가 없으면 역할 하나로 본다.
 * @param {Content} content
 * @returns {{ key: string, roleId: string, anomaly: string | null }[]}
 */
export function targets(content) {
  /** @type {{ key: string, roleId: string, anomaly: string | null }[]} */
  const list = [];
  for (const r of content.roles) {
    if (r.id === 'scp' && content.anomalies.length > 0) {
      list.push({ key: 'scp:original', roleId: 'scp', anomaly: 'original' });
      for (const a of content.anomalies) list.push({ key: `scp:${a.id}`, roleId: 'scp', anomaly: a.id });
    } else list.push({ key: r.id, roleId: r.id, anomaly: null });
  }
  return list;
}

/** @param {unknown} v */
const isObj = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
/** @param {unknown} v */
const isInt = (v) => typeof v === 'number' && Number.isInteger(v);

/**
 * @param {Content} content
 * @param {{ onlyFiles?: string[] }} [opts] 주면 그 파일의 사건만 검사하고 역할 단위 검사는 건너뛴다.
 * @returns {string[]}
 */
export function validateContent(content, opts = {}) {
  /** @type {string[]} */
  const errs = [];
  /** @param {string} where @param {string} msg */
  const err = (where, msg) => errs.push(`${where}: ${msg}`);
  const only = opts.onlyFiles ? new Set(opts.onlyFiles) : null;

  const roleIds = new Set(content.roles.map((r) => r.id));
  const endingByCode = new Map(content.endings.map((e) => [e.code, e]));
  const traitIds = new Set(content.traits.map((t) => t.id));
  /** @type {Map<string, Set<string>>} 역할 → 배경 id */
  const bgByRole = new Map(content.roles.map((r) => [r.id, new Set(r.backgrounds.map((b) => b.id))]));
  const allBgIds = new Set(content.roles.flatMap((r) => r.backgrounds.map((b) => b.id)));
  const sources = content.sources.SOURCES;
  const anomalyIds = new Set(content.anomalies.map((a) => a.id));

  /**
   * 화면 텍스트 공통 검사(LocText 형태, 금지어, SCP 번호).
   * @param {string} where
   * @param {unknown} t
   * @param {{ allowSCP?: Set<string>, allowNames?: Set<string>, person?: boolean }} [o] person: false면 2인칭 검사를 건너뜀(선택지 명령형, 화면 안내 문구)
   * @returns {t is LocText}
   */
  function checkLoc(where, t, o = {}) {
    if (!isObj(t)) {
      err(where, '{ ko, en } 객체가 아님');
      return false;
    }
    const obj = /** @type {Record<string, unknown>} */ (t);
    for (const k of Object.keys(obj)) if (k !== 'ko' && k !== 'en') err(where, `알 수 없는 언어 키 "${k}"`);
    let ok = true;
    for (const lang of /** @type {const} */ (['ko', 'en'])) {
      const s = obj[lang];
      if (typeof s !== 'string' || s.trim() === '') {
        err(`${where}.${lang}`, '비어 있음');
        ok = false;
        continue;
      }
      for (const [re, why] of BANNED) {
        const all = new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`);
        for (const m of s.matchAll(all)) {
          if (!o.allowNames?.has(m[0])) err(`${where}.${lang}`, `금지어(${why}): "${m[0]}"`);
        }
      }
      for (const m of scpMentions(s)) {
        if (!o.allowSCP?.has(m.title)) err(`${where}.${lang}`, `"${m.found}"는 이 사건의 sources에 등록된 문서가 아님`);
      }
      const you = lang === 'en' && o.person !== false ? secondPerson(s) : null;
      if (you) err(`${where}.en`, `서술문에 2인칭 "${you}"(3인칭으로 쓰고, 대사는 따옴표 안에)`);
    }
    return ok;
  }

  /**
   * 사건 텍스트 문법 검사(변수·조사·편집·길이).
   * @param {string} where
   * @param {LocText} t
   * @param {{ limit?: { ko: number, en: number }, redaction: boolean, codename: boolean }} o
   */
  function checkSyntax(where, t, o) {
    for (const lang of /** @type {const} */ (['ko', 'en'])) {
      const s = t[lang];
      const w = `${where}.${lang}`;
      for (const v of varsUsed(s)) {
        if (!EVENT_VARS.includes(v.key)) err(w, `알 수 없는 변수 {${v.key}}`);
        if (v.key === 'codename' && !o.codename) err(w, '{codename}은 roles가 [\'scp\']인 사건에서만 쓸 수 있음');
        if (v.kind) {
          if (lang === 'en') err(w, `영어에 조사 문법 {${v.key}:${v.kind}}`);
          else if (!JOSA_KINDS.includes(v.kind)) err(w, `알 수 없는 조사 "${v.kind}"`);
        }
      }
      if (s.includes('{{')) {
        if (!o.redaction) err(w, '이 자리에는 편집 문법을 쓸 수 없음');
        for (const e of redactionErrors(s)) err(w, e);
      }
      if (hasStrayBraces(s)) err(w, '남는 중괄호 { } 가 있음');
      if (o.limit && displayLength(s) > o.limit[lang]) err(w, `너무 김(${displayLength(s)}자 > ${o.limit[lang]}자)`);
    }
  }

  /**
   * @param {string} where
   * @param {unknown} when
   * @param {Set<string> | null} bgAllowed
   * @param {{ scpOnly: boolean, sourceIds: Set<string> }} [ev] 사건 정보(anomaly 조건 검사용)
   */
  function checkWhen(where, when, bgAllowed, ev = { scpOnly: false, sourceIds: new Set() }) {
    if (when === undefined) return;
    if (!isObj(when)) { err(where, 'when이 객체가 아님'); return; }
    const w = /** @type {Record<string, any>} */ (when);
    for (const k of Object.keys(w)) if (!WHEN_FIELDS.includes(k)) err(where, `알 수 없는 조건 "${k}"`);
    for (const k of ['minTurn', 'maxTurn', 'minAge', 'maxAge']) if (k in w && !isInt(w[k])) err(where, `${k}는 정수여야 함`);
    if ('clearance' in w) checkRange(`${where}.clearance`, w.clearance, 0, 5);
    if ('stats' in w) {
      if (!isObj(w.stats)) err(where, 'stats가 객체가 아님');
      else for (const [k, r] of Object.entries(w.stats)) {
        if (!STAT_KEYS.includes(k)) err(where, `알 수 없는 능력치 "${k}"`);
        checkRange(`${where}.stats.${k}`, r, 0, 100);
      }
    }
    for (const k of ['flags', 'notFlags']) {
      if (k in w) {
        if (!Array.isArray(w[k])) err(where, `${k}는 배열이어야 함`);
        else for (const f of w[k]) if (typeof f !== 'string') err(where, `${k}에 문자열이 아닌 값`); else requiredFlags.add(`${f}\u0000${where}`);
      }
    }
    if ('traits' in w) for (const t of w.traits ?? []) if (!traitIds.has(t)) err(where, `알 수 없는 특성 "${t}"`);
    if ('backgrounds' in w) for (const b of w.backgrounds ?? []) if (!(bgAllowed ?? allBgIds).has(b)) err(where, `이 사건의 역할에 없는 배경 "${b}"`);
    if ('anomaly' in w) {
      if (!ev.scpOnly) err(where, "anomaly 조건은 roles가 ['scp']인 사건에서만 쓸 수 있음");
      if (!Array.isArray(w.anomaly) || w.anomaly.length === 0) err(where, 'anomaly는 비어 있지 않은 배열이어야 함');
      else for (const a of w.anomaly) {
        if (a === 'original') continue;
        if (!anomalyIds.has(a)) err(where, `알 수 없는 개체 "${a}"(content/anomalies.js에 없음)`);
        else if (!ev.sourceIds.has(a)) err(where, `개체 "${a}"를 조건에 쓰려면 sources에 "${a}"가 있어야 함`);
      }
    }
  }

  /** @param {string} where @param {unknown} r @param {number} lo @param {number} hi */
  function checkRange(where, r, lo, hi) {
    if (!isObj(r)) { err(where, '{ min?, max? } 객체가 아님'); return; }
    const o = /** @type {Record<string, unknown>} */ (r);
    for (const k of Object.keys(o)) {
      if (k !== 'min' && k !== 'max') err(where, `알 수 없는 키 "${k}"`);
      else if (!isInt(o[k]) || /** @type {number} */ (o[k]) < lo || /** @type {number} */ (o[k]) > hi) err(where, `${k}는 ${lo}–${hi} 정수`);
    }
  }

  /** @param {string} where @param {unknown} fx @param {number} limit */
  function checkEffects(where, fx, limit) {
    if (fx === undefined) return;
    if (!isObj(fx)) { err(where, 'effects가 객체가 아님'); return; }
    for (const [k, v] of Object.entries(/** @type {Record<string, unknown>} */ (fx))) {
      if (!EFFECT_KEYS.includes(k)) err(where, `알 수 없는 효과 키 "${k}"`);
      else if (!isInt(v)) err(where, `${k}는 정수여야 함`);
      else if (k === 'clearance') {
        if (v !== 1 && v !== -1) err(where, 'clearance 효과는 +1 또는 -1');
      } else if (Math.abs(/** @type {number} */ (v)) > limit) err(where, `${k} ${v}: 절댓값 ${limit} 초과`);
    }
  }

  /** 플래그 이름 규칙: 공용 4개 또는 '<파일>.' 접두어 */
  /** @param {string} where @param {unknown} flags @param {string} file */
  function checkSetFlags(where, flags, file) {
    if (flags === undefined) return;
    if (!Array.isArray(flags)) { err(where, '배열이어야 함'); return; }
    for (const f of flags) {
      if (typeof f !== 'string') err(where, '문자열이 아닌 플래그');
      else if (!COMMON_FLAGS.includes(f) && !f.startsWith(`${file}.`)) err(where, `플래그 "${f}"는 공용 4개(${COMMON_FLAGS.join(', ')})이거나 "${file}." 접두어가 있어야 함`);
    }
  }

  // ── 플래그: 어딘가에서 세워지는지 ──
  /** @type {Set<string>} */
  const flagsSet = new Set(COMMON_FLAGS);
  for (const r of content.roles) for (const b of r.backgrounds) for (const f of b.flags ?? []) flagsSet.add(f);
  for (const ev of content.events) {
    for (const o of allOutcomes(ev)) for (const f of o.setFlags ?? []) flagsSet.add(f);
  }
  /** @type {Set<string>} "플래그\0위치" */
  const requiredFlags = new Set();

  // ── 사건 ──
  const seenIds = new Set();
  for (const [file, events] of Object.entries(content.eventFiles)) {
    if (!Array.isArray(events)) {
      err(`events/${file}.js`, 'EVENTS가 배열이 아님');
      continue;
    }
    for (const [i, ev] of events.entries()) {
      const id = isObj(ev) && typeof ev.id === 'string' ? ev.id : `${file}[${i}]`;
      if (seenIds.has(id)) { if (!only || only.has(file)) err(id, 'id 중복'); }
      seenIds.add(id);
      if (only && !only.has(file)) continue;
      checkEvent(file, id, ev);
    }
  }

  /**
   * @param {string} file
   * @param {string} id
   * @param {EventDef} ev
   */
  function checkEvent(file, id, ev) {
    const where = id;
    if (!isObj(ev)) { err(where, '객체가 아님'); return; }
    for (const k of Object.keys(ev)) if (!EVENT_FIELDS.includes(k)) err(where, `알 수 없는 필드 "${k}"`);
    if (!new RegExp(`^${file}\\.[a-z0-9_]+$`).test(ev.id)) err(where, `id는 "${file}.<snake_case>" 형식이어야 함`);
    if (ev.kind !== 'minor' && ev.kind !== 'major') err(where, 'kind는 minor 또는 major');
    if (!isInt(ev.weight) || ev.weight < 1 || ev.weight > 100) err(where, 'weight는 1–100 정수');
    if (typeof ev.once !== 'boolean') err(where, 'once는 true/false');
    if (!Array.isArray(ev.sources)) err(where, 'sources는 배열(일반 개념만 쓰면 [])');

    /** @type {RoleId[]} */
    let evRoles = [];
    if (ev.roles === '*') evRoles = /** @type {RoleId[]} */ ([...roleIds]);
    else if (Array.isArray(ev.roles) && ev.roles.length > 0) {
      for (const r of ev.roles) if (!roleIds.has(r)) err(where, `알 수 없는 역할 "${r}"`);
      evRoles = ev.roles;
    } else err(where, "roles는 역할 id 배열이거나 '*'");

    const scpOnly = Array.isArray(ev.roles) && ev.roles.length === 1 && ev.roles[0] === 'scp';
    /** @type {Set<string> | null} */
    let bgAllowed = null;
    if (ev.roles !== '*') {
      bgAllowed = new Set();
      for (const r of evRoles) for (const b of bgByRole.get(r) ?? []) bgAllowed.add(b);
    }

    /** @type {Set<string>} */
    const allowSCP = new Set();
    /** @type {Set<string>} */
    const allowNames = new Set();
    const sourceIds = new Set(Array.isArray(ev.sources) ? ev.sources : []);
    for (const s of sourceIds) {
      const src = sources[s];
      if (!src) err(where, `sources의 "${s}"가 content/sources.js에 없음`);
      else {
        allowSCP.add(src.title);
        for (const n of src.allowNames ?? []) allowNames.add(n);
      }
    }

    const fileMatch = ANOMALY_FILE.exec(file);
    if (fileMatch) {
      const aid = `scp-${fileMatch[1]}`;
      if (!scpOnly) err(where, `${file} 파일의 사건은 roles가 ['scp']여야 함`);
      const wa = isObj(ev.when) ? /** @type {Record<string, unknown>} */ (ev.when).anomaly : undefined;
      if (!Array.isArray(wa) || wa.length !== 1 || wa[0] !== aid) err(where, `${file} 파일의 사건은 when.anomaly가 ['${aid}']여야 함`);
      if (!sourceIds.has(aid)) err(where, `${file} 파일의 사건은 sources에 '${aid}'가 있어야 함`);
    }

    const whenEv = { scpOnly, sourceIds };
    checkWhen(`${where}.when`, ev.when, bgAllowed, whenEv);
    const fxLimit = ev.kind === 'minor' ? EFFECT_LIMIT.minor : EFFECT_LIMIT.major;
    const textOpts = { redaction: true, codename: scpOnly };

    if (checkLoc(`${where}.text`, ev.text, { allowSCP, allowNames })) {
      checkSyntax(`${where}.text`, ev.text, { ...textOpts, limit: ev.kind === 'major' ? LIMITS.majorText : LIMITS.minorText });
    }
    const hasEnd = allOutcomes(ev).some((o) => isObj(o) && o.end !== undefined);
    if (ev.title !== undefined) {
      if (checkLoc(`${where}.title`, ev.title, { allowSCP, allowNames })) checkSyntax(`${where}.title`, ev.title, { redaction: false, codename: scpOnly, limit: LIMITS.title });
    } else if (ev.kind === 'major' || hasEnd) err(where, 'title이 필요함(큰 사건이거나 end가 있는 사건)');

    /**
     * @param {string} w
     * @param {unknown} list
     * @param {boolean} textRequired
     */
    const checkOutcomes = (w, list, textRequired) => {
      if (!Array.isArray(list) || list.length === 0) { err(w, 'outcomes가 비어 있음'); return; }
      let sum = 0;
      for (const [j, o] of list.entries()) {
        const ow = `${w}[${j}]`;
        if (!isObj(o)) { err(ow, '객체가 아님'); continue; }
        for (const k of Object.keys(o)) if (!OUTCOME_FIELDS.includes(k)) err(ow, `알 수 없는 필드 "${k}"`);
        if (!isInt(o.p) || o.p < 0) err(ow, 'p는 0 이상 정수');
        else sum += o.p;
        if (o.adj !== undefined) {
          if (!Array.isArray(o.adj)) err(ow, 'adj는 배열');
          else for (const [k, a] of o.adj.entries()) {
            if (!isObj(a) || !isInt(a.add)) err(`${ow}.adj[${k}]`, '{ if, add(정수) } 형식이어야 함');
            else checkWhen(`${ow}.adj[${k}].if`, a.if, bgAllowed, whenEv);
          }
        }
        if (o.text !== undefined) {
          if (checkLoc(`${ow}.text`, o.text, { allowSCP, allowNames })) checkSyntax(`${ow}.text`, o.text, { ...textOpts, limit: LIMITS.outcome });
        } else if (textRequired) err(ow, '큰 사건의 결과에는 text가 필요함');
        checkEffects(`${ow}.effects`, o.effects, fxLimit);
        checkSetFlags(`${ow}.setFlags`, o.setFlags, file);
        if (o.clearFlags !== undefined && !Array.isArray(o.clearFlags)) err(`${ow}.clearFlags`, '배열이어야 함');
        if (o.end !== undefined) {
          const e = endingByCode.get(o.end);
          if (ev.roles === '*') err(ow, "roles가 '*'인 사건은 end를 쓸 수 없음");
          else if (!e) err(ow, `알 수 없는 엔딩 "${o.end}"`);
          else for (const r of evRoles) if (!e.roles.includes(r)) err(ow, `엔딩 ${o.end}는 역할 ${r}에 허용되지 않음`);
        }
      }
      if (sum !== 100) err(w, `p 합이 100이 아님(${sum})`);
    };

    if (ev.kind === 'minor') {
      if (ev.choices !== undefined) err(where, 'minor 사건에는 choices를 쓸 수 없음');
      checkOutcomes(`${where}.outcomes`, ev.outcomes, false);
    } else if (ev.kind === 'major') {
      if (ev.outcomes !== undefined) err(where, 'major 사건에는 outcomes 대신 choices를 씀');
      if (!Array.isArray(ev.choices) || ev.choices.length < 2 || ev.choices.length > 3) err(where, '선택지는 2–3개');
      const cids = new Set();
      for (const [j, c] of (Array.isArray(ev.choices) ? ev.choices : []).entries()) {
        const cw = `${where}.choices[${j}]`;
        if (!isObj(c)) { err(cw, '객체가 아님'); continue; }
        for (const k of Object.keys(c)) if (!CHOICE_FIELDS.includes(k)) err(cw, `알 수 없는 필드 "${k}"`);
        if (typeof c.id !== 'string' || !/^[a-z0-9_]+$/.test(c.id)) err(cw, 'id는 snake_case 문자열');
        else if (cids.has(c.id)) err(cw, `선택지 id "${c.id}" 중복`);
        cids.add(c.id);
        if (checkLoc(`${cw}.label`, c.label, { allowSCP, allowNames, person: false })) checkSyntax(`${cw}.label`, c.label, { redaction: false, codename: scpOnly, limit: LIMITS.label });
        checkOutcomes(`${cw}.outcomes`, c.outcomes, true);
      }
    }
  }

  // 조건에 쓴 플래그가 어디에서도 세워지지 않으면 그 사건은 영영 안 나온다.
  for (const key of requiredFlags) {
    const [flag, where] = key.split('\u0000');
    if (!flagsSet.has(flag)) err(where, `플래그 "${flag}"를 세우는 사건·배경이 없음`);
  }

  // ── 실제 SCP 개체 ──
  const scpRole = content.roles.find((r) => r.id === 'scp');
  const scpEndings = new Set(content.endings.filter((e) => e.roles.includes('scp')).map((e) => e.code));
  const seenAnomaly = new Set();
  for (const a of content.anomalies) {
    const file = `scp${a.id.slice(4)}`;
    if (only && !only.has(file)) continue;
    const w = `anomalies.${a.id}`;
    if (seenAnomaly.has(a.id)) err(w, 'id 중복');
    seenAnomaly.add(a.id);
    checkAnomaly(w, a, file);
    checkAnomalyTarget(w, a, file);
  }

  /**
   * 개체 정의 자체.
   * @param {string} w
   * @param {import('./types.js').AnomalyDef} a
   * @param {string} file
   */
  function checkAnomaly(w, a, file) {
    const src = sources[a.id];
    if (!/^scp-\d{3,4}$/.test(a.id) || !src) err(w, 'id는 content/sources.js에 등록된 "scp-NNN" 출처 id여야 함');
    if (!(file in content.eventFiles)) err(w, `전용 사건 파일 content/events/${file}.js가 content/index.js에 없음`);
    if (!(typeof a.weight === 'number' && a.weight > 0)) err(w, 'weight는 양수');
    const own = { allowSCP: new Set(src ? [src.title] : []), allowNames: new Set(src?.allowNames ?? []) };
    /** @param {string} k @param {unknown} t */
    const text = (k, t) => {
      if (!checkLoc(`${w}.${k}`, t, own)) return;
      for (const lang of /** @type {const} */ (['ko', 'en'])) if (/[{}]/.test(t[lang])) err(`${w}.${k}.${lang}`, '개체 정의에는 변수·편집 문법을 쓰지 않음');
    };
    text('alias', a.alias);
    if (a.name !== null) text('name', a.name);
    if (a.nationality !== null) text('nationality', a.nationality);
    for (const k of /** @type {const} */ (['age', 'intake', 'intro', 'ability'])) text(k, a[k]);
    for (const lang of /** @type {const} */ (['ko', 'en'])) {
      const s = a.ability?.[lang];
      if (typeof s === 'string' && displayLength(s) > ABILITY_LIMIT[lang]) err(`${w}.ability.${lang}`, `너무 김(${displayLength(s)}자 > ${ABILITY_LIMIT[lang]}자)`);
    }
    for (const t of a.traits) if (!traitIds.has(t)) err(w, `알 수 없는 특성 "${t}"`);
    for (const k of STAT_KEYS) {
      const v = a.stats?.[/** @type {import('./types.js').StatKey} */ (k)];
      if (!isInt(v) || v < 5 || v > 95) err(`${w}.stats`, `${k}는 5–95 정수`);
    }
    if (scpRole && (!isInt(a.clearance) || a.clearance < scpRole.clearance.min || a.clearance > scpRole.clearance.max)) {
      err(w, `clearance는 협력 SCP 역할 범위(${scpRole.clearance.min}–${scpRole.clearance.max}) 안의 정수`);
    }
    if (a.drift !== undefined) {
      for (const [k, v] of Object.entries(a.drift)) if (!STAT_KEYS.includes(k) || typeof v !== 'number') err(`${w}.drift`, `잘못된 항목 "${k}"`);
    }
    checkSetFlags(`${w}.flags`, a.flags, file);
    for (const id of a.excludeEvents ?? []) if (!content.events.some((e) => e.id === id)) err(`${w}.excludeEvents`, `없는 사건 "${id}"`);
    const ends = new Set(a.endings);
    for (const c of a.endings) if (!scpEndings.has(c)) err(`${w}.endings`, `협력 SCP 역할에 없는 엔딩 "${c}"`);
    for (const [k, c] of Object.entries(a.zeroEndings ?? {})) if (!ends.has(c)) err(`${w}.zeroEndings.${k}`, `"${c}"가 endings에 없음`);
    for (const k of STAT_KEYS) if (!(k in (a.zeroEndings ?? {}))) err(`${w}.zeroEndings`, `${k}가 없음`);
    if (scpRole && !ends.has(scpRole.capEnding)) err(`${w}.endings`, `상한 엔딩 ${scpRole.capEnding}가 없음`);
    for (const c of a.endings) {
      if (!a.endingText?.[c]) err(`${w}.endingText`, `${c} 설명이 없음`);
      else text(`endingText.${c}`, a.endingText[c]);
    }
    for (const c of Object.keys(a.endingText ?? {})) if (!ends.has(c)) err(`${w}.endingText`, `endings에 없는 ${c}`);
  }

  /**
   * 개체가 닿는 사건: 전용 파일 최소 수, 허용 밖 엔딩, 도달 못 하는 엔딩.
   * @param {string} w
   * @param {import('./types.js').AnomalyDef} a
   * @param {string} file
   */
  function checkAnomalyTarget(w, a, file) {
    const own = (content.eventFiles[file] ?? []).filter((e) => isObj(e));
    const freeMinor = own.filter((e) => e.kind === 'minor' && !e.once && isFree(e)).length;
    const majors = own.filter((e) => e.kind === 'major');
    const freeMajor = majors.filter(isFree).length;
    const repeatMajors = majors.filter((e) => !e.once).length;
    const endEvents = own.filter((e) => allOutcomes(e).some((o) => o.end)).length;
    if (freeMinor < ANOMALY_MIN.freeMinor) err(w, `전용 조건 없는 반복 소사건이 ${freeMinor}개(${ANOMALY_MIN.freeMinor}개 이상 필요)`);
    if (majors.length < ANOMALY_MIN.major) err(w, `전용 큰 사건이 ${majors.length}개(${ANOMALY_MIN.major}개 이상 필요)`);
    if (freeMajor < ANOMALY_MIN.freeMajor) err(w, `전용 조건 없는 큰 사건이 ${freeMajor}개(${ANOMALY_MIN.freeMajor}개 이상 필요)`);
    if (majors.length > 0 && repeatMajors * 2 < majors.length) err(w, `전용 반복 큰 사건이 ${repeatMajors}/${majors.length}개(절반 이상 필요)`);
    if (endEvents < ANOMALY_MIN.endEvents) err(w, `전용 end 사건이 ${endEvents}개(${ANOMALY_MIN.endEvents}개 이상 필요)`);
    const ends = new Set(a.endings);
    for (const ev of content.events) {
      if (!reaches(ev, 'scp', a.id) || a.excludeEvents?.includes(ev.id)) continue;
      for (const o of allOutcomes(ev)) if (o.end && !ends.has(o.end)) err(ev.id, `${a.id}에게 나오는 사건인데 그 개체에 없는 엔딩 ${o.end}로 끝남`);
    }
    for (const c of unreachableEndings(content, 'scp', a.id)) err(w, `엔딩 ${c}에 도달할 방법이 없음(능력치 규칙이나 end 사건 필요)`);
  }

  if (only) return errs;

  // 표시를 요구하는 사건은 그 사건이 닿는 대상 가운데 적어도 하나가 그 표시를 얻을 수 있어야 한다.
  // 위의 "어딘가에서 세워지는지" 검사는 공용 표시를 늘 통과시키고 대상을 가리지 않는다.
  const obtainable = targets(content).map((t) => ({ t, flags: obtainableFlags(content, t.roleId, t.anomaly) }));
  for (const ev of content.events) {
    const need = ev.when?.flags;
    if (!Array.isArray(need) || need.length === 0 || !need.every((f) => flagsSet.has(f))) continue;
    const mine = obtainable.filter(({ t }) => reachesTarget(content, ev, t.roleId, t.anomaly));
    if (mine.length > 0 && !mine.some(({ flags }) => need.every((f) => flags.has(f)))) {
      err(ev.id, `나오는 대상(${mine.map(({ t }) => t.key).join(', ')}) 가운데 표시 "${need.join(', ')}"를 얻을 수 있는 대상이 없음`);
    }
  }

  for (const r of content.roles) {
    if (r.anomalyShare === undefined) continue;
    if (r.id !== 'scp') err(`roles.${r.id}`, 'anomalyShare는 협력 SCP 역할에만 쓸 수 있음');
    else if (!isInt(r.anomalyShare) || r.anomalyShare < 0 || r.anomalyShare > 1000) err(`roles.${r.id}`, 'anomalyShare는 0–1000 정수(‰)');
  }

  // ── 역할 ──
  const ids = new Set();
  let permille = 0;
  for (const r of content.roles) {
    const w = `roles.${r.id}`;
    if (ids.has(r.id)) err(w, '역할 id 중복');
    ids.add(r.id);
    permille += r.permille;
    checkLoc(`${w}.name`, r.name);
    checkLoc(`${w}.intro`, r.intro);
    const bgSum = r.backgrounds.reduce((a, b) => a + b.weight, 0);
    if (bgSum !== 100) err(w, `배경 가중치 합이 100이 아님(${bgSum})`);
    for (const b of r.backgrounds) {
      checkLoc(`${w}.backgrounds.${b.id}.name`, b.name);
      checkEffects(`${w}.backgrounds.${b.id}.mods`, b.mods, 40);
    }
    const ends = [r.capEnding, ...Object.values(r.zeroEndings), r.ageEnding, r.trustMaxEnding].filter((x) => x !== null);
    for (const code of ends) {
      const e = endingByCode.get(/** @type {string} */ (code));
      if (!e) err(w, `알 수 없는 엔딩 "${code}"`);
      else if (!e.roles.includes(r.id)) err(w, `엔딩 ${code}가 이 역할에 허용되지 않음`);
    }
    if ((r.retireAge === null) !== (r.ageEnding === null)) err(w, 'retireAge와 ageEnding은 함께 있거나 함께 없어야 함');
    if (r.clearance.start < r.clearance.min || r.clearance.start > r.clearance.max) err(w, '시작 보안 등급이 범위 밖');
  }
  if (permille !== 1000) err('roles', `확률 합이 1000‰이 아님(${permille})`);

  // ── 엔딩·특성·사람·문구 ──
  const codes = new Set();
  for (const e of content.endings) {
    if (codes.has(e.code)) err(`endings.${e.code}`, '코드 중복');
    codes.add(e.code);
    for (const r of e.roles) if (!roleIds.has(r)) err(`endings.${e.code}`, `알 수 없는 역할 "${r}"`);
    checkLoc(`endings.${e.code}.name`, e.name);
    checkLoc(`endings.${e.code}.summary`, e.summary);
    for (const [r, t] of Object.entries(e.summaryByRole ?? {})) checkLoc(`endings.${e.code}.summaryByRole.${r}`, t);
    for (const [id, t] of Object.entries(e.summaryByEvent ?? {})) {
      const w = `endings.${e.code}.summaryByEvent.${id}`;
      checkLoc(w, t);
      const ev = content.events.find((x) => x.id === id);
      if (!ev) err(w, '알 수 없는 사건');
      else if (!allOutcomes(ev).some((o) => o.end === e.code)) err(w, `이 사건에 ${e.code}로 끝나는 결과가 없음`);
    }
  }
  for (const t of content.traits) {
    checkLoc(`traits.${t.id}.name`, t.name);
    checkLoc(`traits.${t.id}.desc`, t.desc);
    checkEffects(`traits.${t.id}.mods`, t.mods, 40);
  }
  for (const n of content.people.NATIONALITIES) {
    checkLoc(`people.${n.id}.name`, n.name);
    if (!(n.weight > 0)) err(`people.${n.id}`, 'weight는 양수');
    if (n.given.length === 0 || n.family.length === 0) err(`people.${n.id}`, '이름·성 목록이 비어 있음');
    n.given.forEach((g, k) => checkLoc(`people.${n.id}.given[${k}]`, g));
    n.family.forEach((g, k) => checkLoc(`people.${n.id}.family[${k}]`, g));
  }
  content.people.CODENAMES.forEach((c, k) => {
    const w = `people.CODENAMES[${k}]`;
    checkLoc(w, { ko: c.ko, en: c.en });
    if (checkLoc(`${w}.ability`, c.ability)) {
      for (const lang of /** @type {const} */ (['ko', 'en'])) {
        if (displayLength(c.ability[lang]) > ABILITY_LIMIT[lang]) err(`${w}.ability.${lang}`, `너무 김(${displayLength(c.ability[lang])}자 > ${ABILITY_LIMIT[lang]}자)`);
      }
    }
  });
  // 화면 문구(크레딧 고지 등)는 등록된 문서 번호를 쓸 수 있다.
  const allSourceTitles = new Set(Object.values(sources).map((s) => s.title));
  for (const [k, t] of Object.entries(content.strings)) {
    if (checkLoc(`strings.${k}`, t, { allowSCP: allSourceTitles, person: false })) {
      for (const lang of /** @type {const} */ (['ko', 'en'])) {
        const s = t[lang];
        if (/[{}]/.test(s.replace(/\{[a-zA-Z_]\w*(?::[가-힣]{1,2})?\}/g, ''))) err(`strings.${k}.${lang}`, '남는 중괄호');
        if (lang === 'en' && /\{\w+:[가-힣]/.test(s)) err(`strings.${k}.en`, '영어에 조사 문법');
      }
    }
  }

  // ── 대상별 최소 후보 수와 엔딩 도달 가능성(실제 SCP 개체는 위에서 따로 봄) ──
  for (const t of targets(content)) {
    if (t.anomaly && t.anomaly !== 'original') continue;
    const mine = content.events.filter((e) => reaches(e, t.roleId, t.anomaly));
    const freeMinor = mine.filter((e) => e.kind === 'minor' && !e.once && isFree(e)).length;
    const freeMajor = mine.filter((e) => e.kind === 'major' && isFree(e)).length;
    const majors = mine.filter((e) => e.kind === 'major');
    const repeatMajors = majors.filter((e) => !e.once).length;
    const w = `roles.${t.key}`;
    if (freeMinor < 8) err(w, `조건 없는 반복 소사건이 ${freeMinor}개(8개 이상 필요)`);
    if (freeMajor < 4) err(w, `조건 없는 큰 사건이 ${freeMajor}개(4개 이상 필요)`);
    if (majors.length > 0 && repeatMajors * 2 < majors.length) err(w, `반복 큰 사건이 ${repeatMajors}/${majors.length}개(절반 이상 필요)`);
    for (const reach of unreachableEndings(content, /** @type {RoleId} */ (t.roleId), t.anomaly)) err(w, `엔딩 ${reach}에 도달할 방법이 없음(능력치 규칙이나 end 사건 필요)`);
  }

  return errs;
}

/**
 * @param {EventDef} ev
 * @returns {Outcome[]}
 */
export function allOutcomes(ev) {
  if (!isObj(ev)) return [];
  const list = [...(Array.isArray(ev.outcomes) ? ev.outcomes : [])];
  for (const c of Array.isArray(ev.choices) ? ev.choices : []) if (isObj(c) && Array.isArray(c.outcomes)) list.push(...c.outcomes);
  return list;
}

/**
 * 대상에게 허용됐지만 도달할 방법이 없는 엔딩 코드.
 * @param {Content} content
 * @param {RoleId} roleId
 * @param {string | null} [anomaly] 협력 SCP일 때 'original' 또는 개체 id. 없으면 역할 전체로 본다.
 * @returns {string[]}
 */
export function unreachableEndings(content, roleId, anomaly = null) {
  const role = content.roles.find((r) => r.id === roleId);
  if (!role) return [];
  const a = anomaly && anomaly !== 'original' ? content.anomalies.find((x) => x.id === anomaly) : null;
  if (anomaly && anomaly !== 'original' && !a) return [];
  const zero = a ? a.zeroEndings : role.zeroEndings;
  const byRule = new Set([role.capEnding, ...Object.values(zero), role.ageEnding, role.trustMaxEnding]);
  const byEvent = new Set();
  for (const ev of content.events) {
    if (!Array.isArray(ev.roles) || !reaches(ev, roleId, anomaly) || a?.excludeEvents?.includes(ev.id)) continue;
    for (const o of allOutcomes(ev)) if (o.end) byEvent.add(o.end);
  }
  const allowed = a ? a.endings : content.endings.filter((e) => e.roles.includes(roleId)).map((e) => e.code);
  return allowed.filter((c) => !byRule.has(c) && !byEvent.has(c));
}

/**
 * 대상별 사건 현황(작성자 참고용). 실제 SCP 개체 줄의 숫자는 공유 사건을 포함한다.
 * @param {Content} content
 */
export function roleReport(content) {
  return targets(content).map((t) => {
    const a = t.anomaly && t.anomaly !== 'original' ? t.anomaly : null;
    const skip = a ? content.anomalies.find((x) => x.id === a)?.excludeEvents ?? [] : [];
    const mine = content.events.filter((e) => reaches(e, t.roleId, t.anomaly) && !skip.includes(e.id));
    return {
      role: t.key,
      minor: mine.filter((e) => e.kind === 'minor').length,
      major: mine.filter((e) => e.kind === 'major').length,
      freeMinor: mine.filter((e) => e.kind === 'minor' && !e.once && isFree(e)).length,
      freeMajor: mine.filter((e) => e.kind === 'major' && isFree(e)).length,
      unreachable: unreachableEndings(content, /** @type {RoleId} */ (t.roleId), t.anomaly),
    };
  });
}
