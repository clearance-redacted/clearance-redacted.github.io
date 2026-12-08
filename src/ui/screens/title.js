// 표지와 배정 화면.
import { h, rich } from '../dom.js';
import { tr } from '../../engine/i18n.js';
import { makeSeed, normalizeSeed } from '../../engine/rng.js';
import { createRun, rarityOfRun, rarityTier } from '../../engine/setup.js';
import { roleOf } from '../../engine/conditions.js';
import { loadEndings, loadRoles, loadCurrent, clearCurrent, newSaveId } from '../records.js';
import { topbar, statMeters } from './common.js';
import { feedbackLink } from '../feedback.js';
import { countEvent } from '../analytics.js';
import { personName, nationalityName, codenameOf, roleName, backgroundName, ageLabel, formatOdds, abilityOf, anomalyFacts, realAnomaly, sourceShort, runSummary } from '../format.js';

/** @typedef {import('./common.js').App} App */
/** @typedef {import('../../engine/types.js').RoleId} RoleId */

/**
 * 이어 할 수 있는 저장본(표지 카드와 배정 화면의 덮어쓰기 확인이 같은 판정을 쓴다).
 * 요약 줄을 만들지 못하는 저장본은 열 수 없는 것으로 보고 null(다음 새 판이 묻지 않고 덮어쓴다).
 * @param {App} app
 * @returns {{ id: string, state: import('../../engine/types.js').RunState, savedAt: string, summary: string } | null}
 */
function savedRun(app) {
  const cur = loadCurrent(app.content);
  if (!cur) return null;
  try {
    return { ...cur, summary: runSummary(cur.state, app.content, app.lang) };
  } catch {
    return null;
  }
}

/**
 * 저장된 진행 중인 판이 있으면 "이어 하기" 카드. 단추를 누르는 순간 저장 칸을 다시 읽는다
 * (다른 탭이 그사이 이어 갔으면 그 상태로 열고, 다른 판으로 바뀌었으면 표지를 새로 그린다).
 * @param {App} app
 * @returns {HTMLElement | null}
 */
function resumeCard(app) {
  const { lang, t } = app;
  const cur = savedRun(app);
  if (!cur) return null;
  const d = new Date(cur.savedAt);
  const when = cur.savedAt && !Number.isNaN(d.getTime()) ? new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(d) : '';
  return h(
    'section',
    { class: 'card resume-card', 'data-testid': 'resume-card' },
    h('div', { class: 'label' }, t('resume.heading')),
    h('div', { class: 'resume-who', 'data-testid': 'resume-who' }, cur.summary),
    h('div', { class: 'small muted' }, [when ? t('resume.saved', { when }) : '', t('resume.note')].filter(Boolean).join(' · ')),
    h(
      'div',
      { class: 'btn-row' },
      h(
        'button',
        {
          class: 'btn primary',
          type: 'button',
          'data-testid': 'resume',
          onclick: () => {
            const now = savedRun(app);
            // 이어 할 때마다 새 저장 번호로 칸을 차지한다. 같은 판을 다른 탭에서 돌리고 있었다면 그 탭은 더는 저장하지 않는다.
            if (!now || now.id !== cur.id) app.go({ name: 'title' });
            else app.go({ name: 'play', run: now.state, paused: true, saveId: newSaveId() });
          },
        },
        t('resume.continue'),
      ),
      h(
        'button',
        {
          class: 'btn small ghost',
          type: 'button',
          'data-testid': 'discard',
          onclick: () => {
            if (!app.confirm('resume.discardConfirm')) return;
            clearCurrent(cur.id); // 그사이 다른 탭이 새로 저장한 판이면 지우지 않는다
            app.go({ name: 'title' });
          },
        },
        t('resume.discard'),
      ),
    ),
  );
}

/** @param {App} app */
export function renderTitle(app) {
  const resume = resumeCard(app);
  const found = Object.keys(loadEndings()).length;
  const total = app.content.endings.length;
  const seedInput = /** @type {HTMLInputElement} */ (h('input', { id: 'seed-input', type: 'text', inputmode: 'latin', autocomplete: 'off', spellcheck: 'false', maxlength: 32, placeholder: app.t('title.seedPlaceholder'), 'aria-label': app.t('title.seedLabel') }));
  const seedMsg = h('p', { class: 'small muted', role: 'status' });

  return h(
    'div',
    null,
    topbar(app),
    h(
      'section',
      { class: 'title-screen' },
      h('div', { class: 'stamp-top' }, app.t('title.stampTop')),
      h('h1', null, app.t('game.titleLead'), ' ', h('span', { class: 'title-redact' }, `[${app.t('game.titleTail')}]`)),
      h('p', { class: 'subtitle' }, app.t('title.tagline')),
      resume,
      h(
        'div',
        { class: 'btn-row' },
        h('button', { class: resume ? 'btn' : 'btn primary', type: 'button', 'data-testid': 'new-file', onclick: () => app.go({ name: 'assign', seed: makeSeed(), forceRole: null }) }, app.t('title.new')),
        h('button', { class: 'btn', type: 'button', 'data-testid': 'archive', onclick: () => app.go({ name: 'archive' }) }, app.t('title.archive')),
        h('button', { class: 'btn', type: 'button', 'data-testid': 'collection', onclick: () => app.go({ name: 'collection' }) }, app.t('title.collection', { n: found, total })),
        h('button', { class: 'btn', type: 'button', 'data-testid': 'credits', onclick: () => app.go({ name: 'credits' }) }, app.t('title.credits')),
      ),
      h(
        'form',
        {
          class: 'seed-form',
          onsubmit: (/** @type {Event} */ e) => {
            e.preventDefault();
            const seed = normalizeSeed(seedInput.value);
            if (!seed) {
              seedMsg.textContent = app.t('title.seedBad');
              return;
            }
            app.go({ name: 'assign', seed, forceRole: null });
          },
        },
        h('label', { for: 'seed-input', class: 'label' }, app.t('title.seedLabel')),
        h('div', { class: 'seed-row' }, seedInput, h('button', { class: 'btn small', type: 'submit' }, app.t('title.seedGo'))),
        seedMsg,
      ),
      h('p', { class: 'notice' }, app.t('title.rating')),
      h('p', { class: 'notice', 'data-testid': 'fan-notice' }, app.t('game.fan')),
      feedbackLine(app),
    ),
  );
}

/**
 * 표지 맨 아래 의견 안내. 설문지가 설정되지 않았으면 그리지 않는다.
 * @param {App} app
 */
function feedbackLine(app) {
  const link = feedbackLink(app, app.t('feedback.send'), null, 'title');
  return link ? h('p', { class: 'notice feedback-line' }, app.t('feedback.note'), ' ', link) : null;
}

/**
 * @param {App} app
 * @param {{ seed: string, forceRole: RoleId | null, forceAnomaly?: string | null }} params
 */
export function renderAssign(app, params) {
  const { content, lang, t } = app;
  const run = createRun(params.seed, content, { forceRole: params.forceRole, forceAnomaly: params.forceAnomaly });
  const role = roleOf(content, run.roleId);
  const n = rarityOfRun(content, run);
  const tier = rarityTier(n);
  const isScp = run.roleId === 'scp';
  const real = realAnomaly(run, content);
  const realFacts = anomalyFacts(run, content, lang);
  const redacted = t('redacted.aria');
  const traits = run.char.traits.map((id) => content.traits.find((x) => x.id === id)).filter((x) => !!x);
  const firstTime = !loadRoles().includes(run.roleId);
  const traitLine = traits.map((x) => `${tr(x.name, lang)} — ${tr(x.desc, lang)}`).join(' / ');

  /** @type {[string, Node | string][]} */
  const facts = realFacts
    ? [
        // 실제 SCP: 원작 설정이 정해져 있어 편집 없이 보인다.
        [t('field.designation'), run.char.designation],
        [t('field.alias'), realFacts.alias],
        [t('field.name'), realFacts.name],
        [t('field.nationality'), realFacts.nationality],
        [t('field.age'), realFacts.age],
        [t('field.intake'), realFacts.intake],
        [t('field.traits'), traitLine],
        [t('field.ability'), abilityOf(run, content, lang)],
        [t('field.site'), t('site.name', { n: run.char.site })],
        [t('field.clearance'), t('clearance.value', { n: run.clearance })],
      ]
    : [
        [t('field.designation'), run.char.designation],
        ...(isScp
          ? /** @type {[string, Node | string][]} */ ([
              [t('field.codename'), codenameOf(run, content, lang)],
              [t('field.name'), rich(`{{3|${personName(run, content, lang)}}}`, run.clearance, redacted)],
              [t('field.nationality'), rich(`{{3|${nationalityName(run, content, lang)}}}`, run.clearance, redacted)],
            ])
          : /** @type {[string, Node | string][]} */ ([
              [t('field.name'), personName(run, content, lang)],
              [t('field.nationality'), nationalityName(run, content, lang)],
              [t('field.age'), ageLabel(run, content, lang, 0)],
            ])),
        [t('field.background'), backgroundName(run, content, lang)],
        [t('field.traits'), traitLine],
        ...(isScp ? /** @type {[string, Node | string][]} */ ([[t('field.ability'), abilityOf(run, content, lang)]]) : []),
        [t('field.site'), t('site.name', { n: run.char.site })],
        [t('field.clearance'), t('clearance.value', { n: run.clearance })],
      ];

  return h(
    'div',
    null,
    topbar(app, { home: true }),
    h(
      'section',
      { class: 'card reveal', 'data-testid': 'assign', 'data-role': run.roleId, 'data-anomaly': isScp ? run.char.anomaly ?? 'original' : null },
      h('div', { class: 'label' }, `${t('assign.heading')} · ${t('assign.file', { seed: run.seed })}`),
      h('div', { class: 'role-name', 'data-testid': 'role-name' }, tr(role.name, lang)),
      h(
        'div',
        { class: 'rarity-line' },
        h('span', { class: `rarity-badge rarity-${tier}` }, t(`rarity.${tier}`)),
        ' ',
        h('span', { class: 'odds', 'data-testid': 'odds' }, t('assign.odds', { n: formatOdds(n, lang) })),
        run.forced ? h('span', { class: 'small muted' }, ` · ${t('assign.forced')}`) : null,
        firstTime ? h('span', { class: 'small new-mark' }, ` ${t('assign.new')}`) : null,
      ),
      real
        ? h(
            'div',
            { class: 'real-line' },
            h('span', { class: 'real-badge', 'data-testid': 'real-badge' }, t('assign.real')),
            h('span', { class: 'real-source', 'data-testid': 'real-source' }, sourceShort([real.id], content)),
          )
        : null,
      h('p', { class: 'intro' }, tr(real?.a?.intro ?? role.intro, lang)),
      h('dl', { class: 'facts' }, facts.map(([k, v]) => [h('dt', null, k), h('dd', null, v)])),
      h('div', { class: 'assign-stats' }, statMeters(app, run)),
      h(
        'div',
        { class: 'btn-row', style: { marginTop: '18px' } },
        h(
          'button',
          {
            class: 'btn primary',
            type: 'button',
            'data-testid': 'start',
            onclick: () => {
              // 이어 할 수 있는 다른 판이 저장돼 있으면 덮어쓸지 묻는다(열 수 없는 저장본은 묻지 않고 덮어씀).
              const cur = savedRun(app);
              if (cur && !app.confirm('resume.overwriteConfirm', { file: cur.summary })) return;
              countEvent('start');
              app.go({ name: 'play', run, saveId: newSaveId() });
            },
          },
          t('assign.start'),
        ),
        h('button', { class: 'btn', type: 'button', onclick: () => app.go({ name: 'assign', seed: makeSeed(), forceRole: params.forceRole, forceAnomaly: params.forceAnomaly ?? null }) }, t('assign.reroll')),
      ),
    ),
    h('p', { class: 'small muted center' }, roleName(run.roleId, content, lang), ' · ', t('assign.file', { seed: run.seed })),
  );
}
