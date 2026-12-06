// 화면 공통 부품과 App 타입.
import { h } from '../dom.js';
import { statLabel } from '../format.js';

/** @typedef {import('../../engine/types.js').Content} Content */
/** @typedef {import('../../engine/types.js').RunState} RunState */
/** @typedef {import('../../engine/types.js').LogEntry} LogEntry */
/** @typedef {import('../../engine/types.js').RoleId} RoleId */
/** @typedef {import('../../engine/i18n.js').Lang} Lang */

/**
 * @typedef {{ name: 'title' }
 *   | { name: 'assign', seed: string, forceRole: RoleId | null, forceAnomaly?: string | null }
 *   | { name: 'play', run: RunState, paused?: boolean, lastMajor?: LogEntry | null, saveId?: string, claimed?: boolean }
 *   | { name: 'dossier', state: RunState, from: 'play' | 'archive' }
 *   | { name: 'archive' } | { name: 'collection' } | { name: 'credits' }} Screen
 */

/**
 * @typedef {object} Settings
 * @property {Lang | null} lang
 * @property {'slow' | 'normal' | 'fast'} speed
 * @property {boolean} autoChoose
 */

/**
 * @typedef {object} App
 * @property {Content} content
 * @property {Lang} lang
 * @property {(key: string, vars?: Record<string, string | number>) => string} t
 * @property {(screen: Screen) => void} go
 * @property {Settings} settings
 * @property {(patch: Partial<Settings>) => void} saveSettings
 * @property {(lang: Lang) => void} setLang
 * @property {(msg: string) => void} toast
 * @property {(confirmKey: string, vars?: Record<string, string | number>) => boolean} confirm
 * @property {string} baseUrl
 */

export { SPEED_MS } from '../timing.js';

/**
 * 머리글: 왼쪽 제목, 오른쪽 언어 전환과 추가 버튼.
 * @param {App} app
 * @param {{ home?: boolean, onHome?: () => void }} [opts]
 */
export function topbar(app, opts = {}) {
  const other = app.lang === 'ko' ? 'en' : 'ko';
  return h(
    'header',
    { class: 'topbar' },
    opts.home
      ? h('button', { class: 'btn small ghost', type: 'button', 'data-testid': 'home', onclick: opts.onHome ?? (() => app.go({ name: 'title' })) }, `← ${app.t('nav.home')}`)
      : h('span', { class: 'brand' }, app.t('game.title')),
    h(
      'span',
      { class: 'actions' },
      h('button', { class: 'btn small ghost', type: 'button', lang: other, 'aria-label': app.t('lang.switchLabel'), 'data-testid': 'lang', onclick: () => app.setLang(other) }, app.t('lang.switch')),
    ),
  );
}

/**
 * 능력치 막대 4개.
 * @param {App} app
 * @param {RunState} state
 */
export function statMeters(app, state) {
  return h(
    'div',
    { class: 'stats' },
    /** @type {const} */ (['health', 'mind', 'trust', 'exposure']).map((k) => {
      const v = state.stats[k];
      const danger = k === 'exposure' ? v >= 80 : v <= 20;
      return h(
        'div',
        { class: `stat ${k === 'exposure' ? 'exposure' : ''} ${danger ? 'danger' : ''}`, 'data-stat': k },
        h('div', { class: 'name' }, h('span', null, statLabel(k, state.roleId, app.content, app.lang)), h('span', { class: 'val' }, v)),
        h('div', { class: 'meter', role: 'meter', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': v, 'aria-label': statLabel(k, state.roleId, app.content, app.lang) }, h('i', { style: { width: `${v}%` } })),
      );
    }),
  );
}
