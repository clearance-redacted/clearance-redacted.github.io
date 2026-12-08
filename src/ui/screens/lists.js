// 보관소, 수집, 크레딧 화면.
import { h } from '../dom.js';
import { tr } from '../../engine/i18n.js';
import { ARCHIVE_LIMIT } from '../storage.js';
import { loadArchive, loadEndings, loadRoles, loadAnomalies, clearRecords } from '../records.js';
import { topbar } from './common.js';
import { feedbackLink } from '../feedback.js';
import { countingOn } from '../analytics.js';
import { roleName, tenureLabel, creditLine, personName, blackout } from '../format.js';

/** @typedef {import('./common.js').App} App */

/** @param {App} app */
export function renderArchive(app) {
  const { content, lang, t } = app;
  const list = loadArchive();
  const fmt = new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' });
  return h(
    'div',
    null,
    topbar(app, { home: true }),
    h('h2', { class: 'page-title' }, t('archive.title')),
    h('p', { class: 'small muted' }, t('archive.note', { n: ARCHIVE_LIMIT })),
    list.length === 0
      ? h('p', { class: 'muted', 'data-testid': 'archive-empty' }, t('archive.empty'))
      : h(
          'ul',
          { class: 'list', 'data-testid': 'archive-list' },
          list.map((r) => {
            // 옛 형식이거나 손상된 기록은 한 줄만 '손상됨'으로 보이고 나머지는 그대로 연다.
            try {
              const s = r.state;
              const ending = content.endings.find((e) => e.code === s.ended?.code);
              const sealed = !!ending?.sealed;
              personName(s, content, lang);
              return h(
                'li',
                null,
                h(
                  'button',
                  { class: 'row-btn', type: 'button', onclick: () => app.go({ name: 'dossier', state: s, from: 'archive' }) },
                  h('span', { class: 'mono' }, sealed ? blackout(s.char.designation) : s.char.designation),
                  h('span', null, ` ${roleName(s.roleId, content, lang)} · ${ending ? tr(ending.name, lang) : s.ended?.code} · ${tenureLabel(s, content, lang)}`),
                  h('span', { class: 'small muted row-date' }, `${fmt.format(new Date(r.finishedAt))}${s.forced ? ` · ${t('assign.forced')}` : ''}`),
                ),
              );
            } catch {
              return h('li', { class: 'muted small', 'data-damaged': '' }, t('archive.damaged'));
            }
          }),
        ),
    list.length > 0
      ? h('div', { class: 'btn-row', style: { marginTop: '20px' } }, h('button', { class: 'btn small ghost', type: 'button', onclick: () => { if (app.confirm('archive.clearConfirm')) { clearRecords(); app.go({ name: 'archive' }); } } }, t('archive.clear')))
      : null,
  );
}

/** @param {App} app */
export function renderCollection(app) {
  const { content, lang, t } = app;
  const endings = loadEndings();
  const roles = loadRoles();
  const anomalies = loadAnomalies();
  const foundEndings = content.endings.filter((e) => endings[e.code]).length;
  return h(
    'div',
    null,
    topbar(app, { home: true }),
    h('h2', { class: 'page-title' }, t('collection.title')),
    h('h3', { class: 'section-title' }, t('collection.endings', { n: foundEndings, total: content.endings.length })),
    h(
      'div',
      { class: 'grid-endings', 'data-testid': 'collection-endings' },
      content.endings.map((e) => {
        const got = endings[e.code];
        return got
          ? h('div', { class: 'item' }, h('div', null, tr(e.name, lang)), h('div', { class: 'small muted mono' }, `${e.code} · ${t('collection.times', { n: got.count })}`))
          : h('div', { class: 'item locked' }, h('div', null, h('span', { class: 'redacted' }, '█████')), h('div', { class: 'small' }, t('collection.locked')));
      }),
    ),
    h('h3', { class: 'section-title' }, t('collection.roles', { n: content.roles.filter((r) => roles.includes(r.id)).length, total: content.roles.length })),
    h(
      'div',
      { class: 'grid-endings' },
      content.roles.map((r) =>
        roles.includes(r.id)
          ? h('div', { class: 'item' }, h('div', null, tr(r.name, lang)), h('div', { class: 'small muted' }, `${r.permille / 10}%`))
          : h('div', { class: 'item locked' }, h('div', null, h('span', { class: 'redacted' }, '█████')), h('div', { class: 'small' }, t('collection.locked'))),
      ),
    ),
    h('h3', { class: 'section-title' }, t('collection.anomalies', { n: content.anomalies.filter((a) => anomalies[a.id]).length, total: content.anomalies.length })),
    h(
      'div',
      { class: 'grid-endings', 'data-testid': 'collection-anomalies' },
      content.anomalies.map((a) => {
        const got = anomalies[a.id];
        const src = content.sources.SOURCES[a.id];
        return got && src
          ? h('div', { class: 'item' }, h('div', null, `${src.title} “${tr(a.alias, lang)}”`), h('div', { class: 'small muted' }, `${creditLine(src, content, lang)} · ${t('collection.times', { n: got.count })}`))
          : h('div', { class: 'item locked' }, h('div', null, h('span', { class: 'redacted' }, '█████')), h('div', { class: 'small' }, t('collection.locked')));
      }),
    ),
  );
}

/** @param {App} app */
export function renderCredits(app) {
  const { content, lang, t } = app;
  // 사건에 달린 출처와 실제 SCP 개체의 출처(개체 판에서 늘 보이는 원작)
  const used = new Set([...content.events.flatMap((e) => e.sources), ...content.anomalies.map((a) => a.id)]);
  const sources = Object.values(content.sources.SOURCES).filter((s) => used.has(s.id));
  const wiki = content.sources.WIKI_SOURCE;
  /** @param {string} href @param {string} text */
  const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, text);
  const feedback = feedbackLink(app, t('feedback.send'), null, 'credits');
  return h(
    'div',
    null,
    topbar(app, { home: true }),
    h('h2', { class: 'page-title' }, t('credits.title')),
    h('section', { class: 'card', 'data-testid': 'credits-page' },
      h('p', null, t('credits.basedOn')),
      h('h3', { class: 'section-title' }, t('credits.wiki')),
      h('p', null, `"${wiki.title}" — `, link(wiki.url, wiki.url), ` — ${wiki.license}`),
      h('h3', { class: 'section-title' }, t('credits.articles')),
      h('p', { class: 'small muted' }, t('credits.articleNote')),
      h(
        'ul',
        { class: 'list', 'data-testid': 'credits-sources' },
        sources.map((s) =>
          h('li', null, h('b', null, `"${s.title}"`), ' ', creditLine(s, content, lang), ' — ', link(s.url, s.url), ` — ${s.license}`),
        ),
      ),
      h('h3', { class: 'section-title' }, t('credits.license')),
      h('p', null, t('credits.contentLicense'), ' ', link('https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA 3.0')),
      h('p', null, t('credits.codeLicense')),
      h('p', null, t('credits.unofficial')),
      h('p', null, t('credits.images')),
      h('p', { class: 'small muted', 'data-testid': 'privacy' }, t(countingOn() ? 'credits.privacyCount' : 'credits.privacy')),
      ...(feedback
        ? [
            h('h3', { class: 'section-title' }, t('credits.feedback')),
            h('p', null, t('feedback.note'), ' ', feedback),
            h('p', { class: 'small muted' }, t('credits.feedbackPrivacy')),
          ]
        : []),
    ),
  );
}

