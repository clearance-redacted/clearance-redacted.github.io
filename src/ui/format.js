// 화면 표시용 문자열 만들기. DOM을 쓰지 않는 순수 함수라 Node 테스트에서도 쓴다.
import { tr, fill } from '../engine/i18n.js';
import { roleOf, ageOf, anomalyOf } from '../engine/conditions.js';
import { eventById, FILLER_ID } from '../engine/turn.js';
import { rarityOfRun } from '../engine/setup.js';

/** @typedef {import('../engine/types.js').Content} Content */
/** @typedef {import('../engine/types.js').RunState} RunState */
/** @typedef {import('../engine/types.js').LogEntry} LogEntry */
/** @typedef {import('../engine/types.js').Effects} Effects */
/** @typedef {import('../engine/i18n.js').Lang} Lang */

/**
 * 화면 문구 함수. 없는 키는 눈에 띄게 [[키]]로 돌려준다(e2e가 잡음).
 * @param {Content} content
 * @param {Lang} lang
 * @returns {(key: string, vars?: Record<string, string | number>) => string}
 */
export function makeT(content, lang) {
  return (key, vars = {}) => {
    const s = content.strings[key];
    if (!s) return `[[${key}]]`;
    return fill(tr(s, lang), vars);
  };
}

/**
 * 실제 SCP 판이면 그 개체 정의와 출처. 정의가 사라진 옛 기록이면 a는 null, lost는 true.
 * @param {RunState} state
 * @param {Content} content
 */
export function realAnomaly(state, content) {
  const id = state.char.anomaly;
  if (!id) return null;
  const a = anomalyOf(content, state);
  return { id, a, source: content.sources.SOURCES[id] ?? null, lost: !a };
}

/**
 * 이름(사건의 {name}). 실제 SCP는 별칭.
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 */
export function personName(state, content, lang) {
  const real = realAnomaly(state, content);
  if (real) return real.a ? tr(real.a.alias, lang) : makeT(content, lang)('lost.entry');
  const nat = content.people.NATIONALITIES[state.char.nat];
  const given = tr(nat.given[state.char.given], lang);
  const family = tr(nat.family[state.char.family], lang);
  if (lang === 'ko' && nat.id === 'kr') return family + given;
  return nat.familyFirst ? `${family} ${given}` : `${given} ${family}`;
}

/** @param {RunState} state @param {Content} content @param {Lang} lang */
export function nationalityName(state, content, lang) {
  return tr(content.people.NATIONALITIES[state.char.nat].name, lang);
}

/** 코드명(사건의 {codename}). 실제 SCP는 별칭. @param {RunState} state @param {Content} content @param {Lang} lang */
export function codenameOf(state, content, lang) {
  if (state.char.anomaly) return personName(state, content, lang);
  const c = state.char.codename === undefined ? undefined : content.people.CODENAMES[state.char.codename];
  return c ? tr(c, lang) : '';
}

/** 협력 SCP의 능력 한 줄(실제 SCP는 정의, 오리지널은 코드명). 없으면 ''. @param {RunState} state @param {Content} content @param {Lang} lang */
export function abilityOf(state, content, lang) {
  const real = realAnomaly(state, content);
  if (real) return real.a ? tr(real.a.ability, lang) : '';
  const c = state.char.codename === undefined ? undefined : content.people.CODENAMES[state.char.codename];
  return c?.ability ? tr(c.ability, lang) : '';
}

/**
 * 실제 SCP 판의 신상 칸(별칭·이름·국적·나이·확보 경위). 실제 SCP가 아니면 null.
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 * @returns {{ alias: string, name: string, nationality: string, age: string, intake: string } | null}
 */
export function anomalyFacts(state, content, lang) {
  const real = realAnomaly(state, content);
  if (!real) return null;
  const t = makeT(content, lang);
  const none = t('age.none');
  const a = real.a;
  if (!a) {
    const lost = t('lost.entry');
    return { alias: lost, name: none, nationality: none, age: none, intake: lost };
  }
  return {
    alias: tr(a.alias, lang),
    name: a.name ? tr(a.name, lang) : none,
    nationality: a.nationality ? tr(a.nationality, lang) : none,
    age: tr(a.age, lang),
    intake: tr(a.intake, lang),
  };
}

/**
 * 인사 기록의 수치 칸 이름(strings 키). 사건 결과로 끝난 판(즉사·실종·방출 등)은
 * 그 결과가 수치에 반영되지 않으므로 "종료 직전 상태"라고 밝힌다.
 * @param {RunState} state
 */
export function statsFieldKey(state) {
  return state.ended?.cause.type === 'event' ? 'field.stats.before' : 'field.stats';
}

/**
 * 엔딩 설명. 실제 SCP는 개체별 문구, 그다음 끝낸 사건의 문구(예: 조기 방출 심사), 역할별 문구, 공통 문구.
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 */
export function endingSummary(state, content, lang) {
  const code = state.ended?.code;
  const own = code ? anomalyOf(content, state)?.endingText[code] : undefined;
  if (own) return tr(own, lang);
  const ending = content.endings.find((e) => e.code === code);
  if (!ending) return '';
  const cause = state.ended?.cause;
  const byEvent = cause?.type === 'event' && cause.ref ? ending.summaryByEvent?.[cause.ref] : undefined;
  return tr(byEvent ?? ending.summaryByRole?.[state.roleId] ?? ending.summary, lang);
}

/**
 * 사건 출처 가운데 이 판 개체 자신의 출처를 뺀 것(자기 출처는 따로 늘 보인다).
 * @param {string[]} sources
 * @param {RunState} state
 */
export function otherSources(sources, state) {
  return state.char.anomaly ? sources.filter((id) => id !== state.char.anomaly) : sources;
}

/** @param {string} roleId @param {Content} content @param {Lang} lang */
export function roleName(roleId, content, lang) {
  return tr(roleOf(content, roleId).name, lang);
}

/** 출신 배경(실제 SCP는 확보 경위). @param {RunState} state @param {Content} content @param {Lang} lang */
export function backgroundName(state, content, lang) {
  const facts = anomalyFacts(state, content, lang);
  if (facts) return facts.intake;
  const bg = roleOf(content, state.roleId).backgrounds.find((b) => b.id === state.char.background);
  return bg ? tr(bg.name, lang) : state.char.background;
}

/** @param {string} s 같은 길이(3–12)의 █ */
export function blackout(s) {
  return '█'.repeat(Math.min(12, Math.max(3, [...s].length)));
}

/**
 * 진행 중인 판 한 줄: "RES-1234 · 이름 · 연구원 · 3년차 2분기"(협력 SCP는 지정 번호와 코드명).
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 */
export function runSummary(state, content, lang) {
  const who = state.roleId === 'scp' ? `${state.char.designation} “${codenameOf(state, content, lang)}”` : `${state.char.designation} · ${personName(state, content, lang)}`;
  return `${who} · ${roleName(state.roleId, content, lang)} · ${timeLabel(state, content, lang, state.turn)}`;
}

/**
 * 사건 텍스트 변수. sealed(기록 말소)이면 이름·지정 번호·코드명을 █로 바꾼다.
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 * @param {{ sealed?: boolean }} [opts]
 */
export function varsFor(state, content, lang, opts = {}) {
  const t = makeT(content, lang);
  const name = personName(state, content, lang);
  const codename = codenameOf(state, content, lang);
  return {
    name: opts.sealed ? blackout(name) : name,
    id: opts.sealed ? blackout(state.char.designation) : state.char.designation,
    site: t('site.name', { n: state.char.site }),
    role: roleName(state.roleId, content, lang),
    codename: opts.sealed && codename ? blackout(codename) : codename,
  };
}

/**
 * 기록 줄머리(그 턴의 시점).
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 * @param {number} turn
 */
export function timeLabel(state, content, lang, turn) {
  const t = makeT(content, lang);
  if (turn <= 0) return t('time.intake');
  const unit = roleOf(content, state.roleId).unit;
  if (unit === 'week') return t('time.week', { n: turn });
  if (unit === 'quarter') return t('time.quarter', { y: Math.floor((turn - 1) / 4) + 1, q: ((turn - 1) % 4) + 1 });
  if (unit === 'half') {
    const y = Math.floor((turn - 1) / 2) + 1;
    return t((turn - 1) % 2 === 0 ? 'time.half1' : 'time.half2', { y });
  }
  return t('time.year', { y: turn });
}

/** 턴 하나가 몇 개월인지(week는 따로 셈) */
const MONTHS = { week: 0, quarter: 3, half: 6, year: 12 };

/**
 * 근속 기간.
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 */
export function tenureLabel(state, content, lang) {
  const t = makeT(content, lang);
  const role = roleOf(content, state.roleId);
  if (role.unit === 'week') return state.turn === 1 ? t('tenure.week1') : t('tenure.weeks', { n: state.turn });
  // 분기 3개월, 반기 6개월, 연 12개월로 센다(일수로 나누면 91일이 2개월로 내림됨).
  const months = state.turn * MONTHS[role.unit];
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return t('tenure.m', { m: Math.max(m, 1) });
  if (m === 0) return t('tenure.y', { y });
  return t('tenure.ym', { y, m });
}

/** @param {RunState} state @param {Content} content @param {Lang} lang @param {number} [turn] */
export function ageLabel(state, content, lang, turn) {
  const t = makeT(content, lang);
  const age = ageOf(state, content, turn);
  return age === null ? t('age.none') : t('age.value', { n: age });
}

/**
 * 능력치 이름(협력 SCP는 노출 대신 변칙성).
 * @param {string} key
 * @param {string} roleId
 * @param {Content} content
 * @param {Lang} lang
 */
export function statLabel(key, roleId, content, lang) {
  const t = makeT(content, lang);
  if (key === 'exposure' && roleId === 'scp') return t('stat.exposure.scp');
  return t(`stat.${key}`);
}

/**
 * "정신 −3 · 신뢰 +5" 같은 변화 표시. 등급 변화는 따로 표시하므로 뺀다.
 * @param {Effects | undefined} delta
 * @param {string} roleId
 * @param {Content} content
 * @param {Lang} lang
 */
export function deltaLabel(delta, roleId, content, lang) {
  if (!delta) return '';
  return /** @type {const} */ (['health', 'mind', 'trust', 'exposure'])
    .filter((k) => delta[k])
    .map((k) => `${statLabel(k, roleId, content, lang)} ${(delta[k] ?? 0) > 0 ? '+' : '−'}${Math.abs(delta[k] ?? 0)}`)
    .join(' · ');
}

/**
 * 기록 한 줄의 원문 조각들(편집 문법은 남겨 둔다). 사건이 사라졌으면 lost=true.
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 * @param {LogEntry} entry
 * @param {{ sealed?: boolean }} [opts]
 * @returns {{ title?: string, body?: string, choice?: string, outcome?: string, sources: string[], lost?: boolean }}
 */
export function entryTexts(state, content, lang, entry, opts = {}) {
  const t = makeT(content, lang);
  const vars = varsFor(state, content, lang, opts);
  if (entry.kind === 'start') {
    const key = state.char.anomaly ? 'play.startReal' : 'play.start';
    return { body: t(key, { site: vars.site, background: backgroundName(state, content, lang) }), sources: [] };
  }
  if (entry.eventId === FILLER_ID) return { body: t('filler.minor'), sources: [] };
  if (entry.kind === 'end') {
    const ending = content.endings.find((e) => e.code === state.ended?.code);
    return { title: ending ? tr(ending.name, lang) : state.ended?.code, sources: [] };
  }
  const ev = eventById(content, entry.eventId);
  if (!ev) return { body: t('lost.entry'), sources: [], lost: true };
  const f = (/** @type {import('../engine/i18n.js').LocText | undefined} */ x) => (x ? fill(tr(x, lang), vars) : undefined);
  if (entry.kind === 'major') {
    const choice = ev.choices?.find((c) => c.id === entry.choiceId);
    const outcome = choice?.outcomes[entry.outcome];
    return { title: f(ev.title), body: f(ev.text), choice: f(choice?.label), outcome: f(outcome?.text), sources: ev.sources };
  }
  const outcome = ev.outcomes?.[entry.outcome];
  return { title: f(ev.title), body: f(ev.text), outcome: f(outcome?.text), sources: ev.sources };
}

/**
 * 출처 짧은 표기: SCP-173 — "Moto42"
 * @param {string[]} ids
 * @param {Content} content
 */
export function sourceShort(ids, content) {
  return ids
    .map((id) => content.sources.SOURCES[id])
    .filter(Boolean)
    .map((s) => `${s.title} — ${s.authors.map((a) => `"${a}"`).join(', ')} (${s.license})`)
    .join('; ');
}

/**
 * 종료 사유 문장.
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 * @param {{ sealed?: boolean }} [opts]
 */
export function causeLabel(state, content, lang, opts = {}) {
  const t = makeT(content, lang);
  const cause = state.ended?.cause;
  if (!cause) return '';
  if (cause.type === 'event' && cause.ref) {
    const ev = eventById(content, cause.ref);
    return ev?.title ? fill(tr(ev.title, lang), varsFor(state, content, lang, opts)) : t('lost.entry');
  }
  if (cause.type === 'stat' && cause.ref) return t('dossier.causeStat', { stat: statLabel(cause.ref, state.roleId, content, lang) });
  if (cause.type === 'age') return t('dossier.causeAge');
  return t('dossier.causeCap');
}

/**
 * 1/N 표시용 숫자. 10 미만은 소수 한 자리, 나머지는 반올림 정수(천 단위 구분).
 * @param {number} n
 * @param {Lang} lang
 */
export function formatOdds(n, lang) {
  if (!Number.isFinite(n)) return '∞';
  if (n < 10) return (Math.round(n * 10) / 10).toLocaleString(lang === 'ko' ? 'ko-KR' : 'en-US');
  return Math.round(n).toLocaleString(lang === 'ko' ? 'ko-KR' : 'en-US');
}

/**
 * 공유 문구(사건 내용은 넣지 않음).
 * @param {RunState} state
 * @param {Content} content
 * @param {Lang} lang
 * @param {string} baseUrl 쿼리 없는 현재 주소
 */
export function shareText(state, content, lang, baseUrl) {
  const t = makeT(content, lang);
  const ending = content.endings.find((e) => e.code === state.ended?.code);
  const sealed = !!ending?.sealed;
  const id = sealed ? blackout(state.char.designation) : state.char.designation;
  const real = realAnomaly(state, content);
  const src = real?.source;
  let query = `?seed=${encodeURIComponent(state.seed)}`;
  if (state.forced) query += `&role=${state.roleId}`;
  // 지정 배정한 협력 SCP 판은 개체까지 지정해야 같은 판이 열린다(옛 기록은 오리지널).
  // 정의가 사라진 개체는 다시 열 수 없으므로 개체 지정을 붙이지 않는다.
  if (state.forced && state.roleId === 'scp' && !real?.lost) query += `&scp=${real ? real.id.replace(/^scp-/, '') : 'original'}`;
  return [
    t('share.line1', { seed: state.seed }),
    t('share.line2', { id, role: roleName(state.roleId, content, lang), n: real?.lost ? '?' : formatOdds(rarityOfRun(content, state), lang), tenure: tenureLabel(state, content, lang) }),
    t('share.line3', { ending: ending ? tr(ending.name, lang) : '', code: state.ended?.code ?? '' }),
    ...(src ? [t('share.source', { title: src.title, authors: src.authors.join(', ') })] : []),
    `${baseUrl}${query}`,
  ].join('\n');
}

/**
 * 크레딧의 문서 저자 줄. note가 있으면(개작 등) 그 문구만 쓴다.
 * @param {import('../engine/types.js').Source} s
 * @param {Content} content
 * @param {Lang} lang
 */
export function creditLine(s, content, lang) {
  return s.note ? tr(s.note, lang) : `${makeT(content, lang)('credits.by')} ${s.authors.map((a) => `"${a}"`).join(', ')}`;
}
