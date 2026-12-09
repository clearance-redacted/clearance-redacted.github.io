// 인사 기록(엔딩) 화면.
import { h, rich } from '../dom.js';
import { tr } from '../../engine/i18n.js';
import { makeSeed } from '../../engine/rng.js';
import { rarityOfRun, rarityTier } from '../../engine/setup.js';
import { topbar } from './common.js';
import { feedbackLink } from '../feedback.js';
import {
  personName, nationalityName, codenameOf, roleName, backgroundName, ageLabel, tenureLabel, causeLabel,
  entryTexts, timeLabel, statLabel, sourceShort, formatOdds, shareText, creditLine,
  abilityOf, anomalyFacts, realAnomaly, endingSummary, otherSources, statsFieldKey,
} from '../format.js';

/** @typedef {import('./common.js').App} App */
/** @typedef {import('../../engine/types.js').RunState} RunState */

/**
 * @param {App} app
 * @param {{ state: RunState, from: 'play' | 'archive' }} params
 */
export function renderDossier(app, params) {
  const { content, lang, t } = app;
  const s = params.state;
  const ending = content.endings.find((e) => e.code === s.ended?.code);
  const sealed = !!ending?.sealed;
  const view = sealed ? 0 : 5; // 기밀 해제: 전부 보임. 말소: 전부 봉인.
  const redacted = t('redacted.aria');
  /** @param {string} x */
  const seal = (x) => (sealed ? rich(`{{1|${x}}}`, 0, redacted) : x);
  const isScp = s.roleId === 'scp';
  const n = rarityOfRun(content, s);
  const real = realAnomaly(s, content);
  const realFacts = anomalyFacts(s, content, lang);
  /** @param {string} href @param {string} text */
  const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, text);
  const traitNames = s.char.traits.map((id) => content.traits.find((x) => x.id === id)).filter((x) => !!x).map((x) => tr(x.name, lang)).join(', ');

  /** @type {[string, Node | string][]} */
  const who = realFacts
    ? [
        [t('field.designation'), seal(s.char.designation)],
        [t('field.alias'), seal(realFacts.alias)],
        [t('field.name'), realFacts.name],
        [t('field.nationality'), realFacts.nationality],
        [t('field.role'), roleName(s.roleId, content, lang)],
        [t('field.age'), realFacts.age],
        [t('field.intake'), realFacts.intake],
        [t('field.traits'), traitNames],
        ...(real?.a ? /** @type {[string, Node | string][]} */ ([[t('field.ability'), abilityOf(s, content, lang)]]) : []),
      ]
    : [
        [t('field.designation'), seal(s.char.designation)],
        ...(isScp ? /** @type {[string, Node | string][]} */ ([[t('field.codename'), seal(codenameOf(s, content, lang))]]) : []),
        [t('field.name'), seal(personName(s, content, lang))],
        [t('field.nationality'), nationalityName(s, content, lang)],
        [t('field.role'), roleName(s.roleId, content, lang)],
        [t('field.age'), s.char.startAge === null ? t('age.none') : t('age.range', { from: s.char.startAge, to: ageLabel(s, content, lang).replace(/\D/g, '') })],
        [t('field.background'), backgroundName(s, content, lang)],
        [t('field.traits'), traitNames],
        ...(isScp && abilityOf(s, content, lang) ? /** @type {[string, Node | string][]} */ ([[t('field.ability'), abilityOf(s, content, lang)]]) : []),
      ];

  /** @type {[string, Node | string][]} */
  const facts = [
    ...who,
    [t('field.site'), t('site.name', { n: s.char.site })],
    [t('field.tenure'), tenureLabel(s, content, lang)],
    [t('field.cause'), causeLabel(s, content, lang, { sealed })],
    [t('field.ending'), h('span', { class: 'mono', 'data-testid': 'ending-code' }, s.ended?.code ?? '')],
    [t('field.rarity'), real?.lost ? t('lost.entry') : `1/${formatOdds(n, lang)} · ${t(`rarity.${rarityTier(n)}`)}`],
    [
      t(statsFieldKey(s)),
      [
        .../** @type {const} */ (['health', 'mind', 'trust', 'exposure']).map((k) => `${statLabel(k, s.roleId, content, lang)} ${s.stats[k]}`),
        `${t('stat.clearance')} ${s.clearance}`,
      ].join(' · '),
    ],
    // 실제 SCP 판은 원작 문서를 인사 기록에도 남긴다.
    ...(real?.source
      ? /** @type {[string, Node | string][]} */ ([
          [
            t('field.source'),
            h('span', { 'data-testid': 'own-source' }, `"${real.source.title}" `, creditLine(real.source, content, lang), ' — ', link(real.source.url, real.source.url), ` — ${real.source.license}`),
          ],
        ])
      : []),
  ];

  // 연표: 시작, 큰 사건, 등급 변화, 출처가 있는 사건, 종료 원인, 종료
  const timeline = s.log.filter((e, i) => {
    if (e.kind === 'start' || e.kind === 'major' || e.kind === 'end') return true;
    if (e.delta?.clearance) return true;
    if (i === s.log.length - 2 && s.ended?.cause.type === 'event') return true;
    const x = entryTexts(s, content, lang, e, { sealed });
    // 개체 자신의 출처는 위에 따로 있으므로 연표 기준에서 뺀다(안 그러면 전용 소사건이 모두 들어감).
    return otherSources(x.sources, s).length > 0;
  });

  const shareBox = /** @type {HTMLTextAreaElement} */ (h('textarea', { class: 'share-box', readonly: true, rows: 4, 'aria-label': t('dossier.share'), hidden: true }));
  const share = shareText(s, content, lang, app.baseUrl);
  shareBox.value = share;

  async function copy() {
    try {
      await navigator.clipboard.writeText(share);
      app.toast(t('dossier.copied'));
    } catch {
      shareBox.hidden = false;
      shareBox.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      app.toast(ok ? t('dossier.copied') : t('dossier.copyFail'));
    }
  }

  const feedback = feedbackLink(app, t('feedback.run'), s, 'dossier');

  return h(
    'div',
    null,
    topbar(app, { home: true }),
    h(
      'article',
      { class: `dossier ${sealed ? 'sealed' : ''}`, 'data-testid': 'dossier', 'data-anomaly': isScp ? s.char.anomaly ?? 'original' : null },
      h('div', { class: 'head' }, h('span', null, t('dossier.head', { seed: s.seed })), h('span', null, roleName(s.roleId, content, lang))),
      h('div', { class: 'stamp', 'data-testid': 'stamp' }, sealed ? t('dossier.stampSealed') : t('dossier.stamp')),
      h('h2', null, seal(isScp ? `${s.char.designation} “${codenameOf(s, content, lang)}”` : `${s.char.designation} — ${personName(s, content, lang)}`)),
      ending?.amnestic ? h('p', { class: 'amnestic-note' }, t('dossier.amnestic')) : null,
      sealed ? h('p', { class: 'amnestic-note' }, t('dossier.sealedNote')) : null,
      h('div', { class: 'ending-title', 'data-testid': 'ending-name' }, ending ? tr(ending.name, lang) : ''),
      h('p', null, endingSummary(s, content, lang)),
      h('dl', { class: 'facts' }, facts.map(([k, v]) => [h('dt', null, k), h('dd', null, v)])),
      h('h3', null, t('dossier.timeline')),
      h(
        'ol',
        { class: 'timeline', 'data-testid': 'timeline' },
        timeline.map((e) => {
          const x = entryTexts(s, content, lang, e, { sealed });
          const body = h('div', null);
          if (x.title) body.append(h('b', null, rich(x.title, view, redacted)), ' ');
          if (e.kind === 'major' && x.body) body.append(h('div', { class: 'small muted' }, rich(x.body, view, redacted)));
          else if (x.body && !x.title) body.append(rich(x.body, view, redacted), ' ');
          if (x.choice) body.append(h('div', { class: 'small' }, t(e.auto ? 'dossier.choseAuto' : 'dossier.chose', { label: x.choice })));
          if (x.outcome) body.append(h('div', null, rich(x.outcome, view, redacted)));
          if (e.delta?.clearance) body.append(h('div', { class: 'clearance-note' }, t(e.delta.clearance > 0 ? 'play.clearanceUp' : 'play.clearanceDown', { n: e.clearance })));
          const src = otherSources(x.sources, s);
          if (src.length && !sealed) body.append(h('div', { class: 'src small muted' }, t('play.source', { list: sourceShort(src, content) })));
          return h('li', { 'data-kind': e.kind }, h('span', { class: 'when' }, timeLabel(s, content, lang, e.turn)), body);
        }),
      ),
    ),
    h(
      'div',
      { class: 'btn-row dossier-actions' },
      h('button', { class: 'btn primary', type: 'button', 'data-testid': 'share', onclick: copy }, t('dossier.share')),
      h('button', { class: 'btn', type: 'button', 'data-testid': 'again', onclick: () => app.go({ name: 'assign', seed: makeSeed(), forceRole: null }) }, t('dossier.new')),
      h('button', { class: 'btn', type: 'button', 'data-testid': 'same', onclick: () => app.go({ name: 'assign', seed: s.seed, forceRole: s.forced ? s.roleId : null, forceAnomaly: s.forced && isScp ? (real ? (real.a ? real.id : null) : 'original') : null }) }, t('dossier.same')),
      h('button', { class: 'btn ghost', type: 'button', onclick: () => app.go({ name: 'archive' }) }, t('dossier.archive')),
    ),
    feedback ? h('p', { class: 'small feedback-line' }, feedback) : null,
    shareBox,
  );
}
