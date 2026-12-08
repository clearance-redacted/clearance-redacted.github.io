// 진입점: 설정·언어·URL 파라미터를 읽고 화면을 전환한다.
import { CONTENT } from '../content/index.js';
import { detectLang, isLang } from './engine/i18n.js';
import { makeSeed, normalizeSeed } from './engine/rng.js';
import { load, save } from './ui/storage.js';
import { h, clear } from './ui/dom.js';
import { makeT } from './ui/format.js';
import { renderTitle, renderAssign } from './ui/screens/title.js';
import { renderPlay } from './ui/screens/play.js';
import { renderDossier } from './ui/screens/dossier.js';
import { renderArchive, renderCollection, renderCredits } from './ui/screens/lists.js';
import { applyCountParam, countVisit } from './ui/analytics.js';

/** @typedef {import('./ui/screens/common.js').App} App */
/** @typedef {import('./ui/screens/common.js').Screen} Screen */
/** @typedef {import('./ui/screens/common.js').Settings} Settings */
/** @typedef {import('./engine/types.js').RoleId} RoleId */

const root = /** @type {HTMLElement} */ (document.getElementById('app'));
const params = new URLSearchParams(location.search);

/** @type {Settings} */
const settings = { lang: null, speed: 'normal', autoChoose: false, ...load('settings', {}) };
if (!['slow', 'normal', 'fast'].includes(settings.speed)) settings.speed = 'normal';
const urlLang = params.get('lang');
const lang = isLang(urlLang) ? urlLang : isLang(settings.lang) ? settings.lang : detectLang(navigator.languages);

/** @type {Screen} */
let current = { name: 'title' };
/** @type {(() => void) | null} */
let cleanup = null;

/** @type {App} */
const app = {
  content: CONTENT,
  lang,
  t: makeT(CONTENT, lang),
  settings,
  baseUrl: `${location.origin}${location.pathname}`,
  go(screen) {
    current = screen;
    // 판을 시작하면 주소의 ?seed·role·scp를 지운다. 진행 중에 새로고침하면 배정 화면이 아니라 표지의 "이어 하기"로 온다.
    if (screen.name === 'play') clearRunParams();
    render();
    window.scrollTo(0, 0);
  },
  saveSettings(patch) {
    Object.assign(settings, patch);
    save('settings', settings);
  },
  setLang(next) {
    app.lang = next;
    app.t = makeT(CONTENT, next);
    app.saveSettings({ lang: next });
    render();
  },
  toast(msg) {
    const el = h('div', { class: 'toast', role: 'status' }, msg);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  },
  confirm(key, vars) {
    return window.confirm(app.t(key, vars));
  },
};

function clearRunParams() {
  dropParams(['seed', 'role', 'scp']);
}

/** @param {string[]} keys 주소에서 지울 매개변수(나머지, 예: lang은 남긴다) */
function dropParams(keys) {
  const q = new URLSearchParams(location.search);
  if (!keys.some((k) => q.has(k))) return;
  for (const k of keys) q.delete(k);
  const rest = q.toString();
  history.replaceState(null, '', `${location.pathname}${rest ? `?${rest}` : ''}${location.hash}`);
}

function render() {
  if (cleanup) cleanup();
  cleanup = null;
  document.documentElement.lang = app.lang;
  document.title = app.t('game.title');
  clear(root);
  let el;
  try {
    el = renderScreen();
  } catch (err) {
    // 손상된 보관소 기록 등으로 화면을 못 그리면 표지로 돌아간다(빈 화면 방지).
    if (current.name === 'title') throw err;
    current = { name: 'title' };
    el = renderScreen();
    app.toast(app.t('error.render'));
  }
  root.appendChild(el);
}

/** @returns {HTMLElement} */
function renderScreen() {
  /** @type {HTMLElement} */
  let el;
  switch (current.name) {
    case 'assign':
      el = renderAssign(app, current);
      break;
    case 'play': {
      const r = renderPlay(app, current);
      el = r.el;
      cleanup = r.cleanup;
      break;
    }
    case 'dossier':
      el = renderDossier(app, current);
      break;
    case 'archive':
      el = renderArchive(app);
      break;
    case 'collection':
      el = renderCollection(app);
      break;
    case 'credits':
      el = renderCredits(app);
      break;
    default:
      el = renderTitle(app);
  }
  return el;
}

// ?seed=… 또는 ?role=… 이면 바로 배정 화면으로 간다.
const urlSeed = normalizeSeed(params.get('seed'));
const urlRole = params.get('role');
let forceRole = /** @type {RoleId | null} */ (CONTENT.roles.some((r) => r.id === urlRole) ? urlRole : null);
// ?scp=999 · ?scp=scp-999 · ?scp=original: 협력 SCP의 개체 지정. 역할을 안 줬거나 scp일 때만 쓰고, 모르는 값은 무시한다.
const urlScp = (params.get('scp') ?? '').trim().toLowerCase();
const scpId = /^\d{3,4}$/.test(urlScp) ? `scp-${urlScp}` : urlScp;
const forceAnomaly = (!forceRole || forceRole === 'scp') && (scpId === 'original' || CONTENT.anomalies.some((a) => a.id === scpId)) ? scpId : null;
if (forceAnomaly) forceRole = 'scp';
if (urlSeed || forceRole) current = { name: 'assign', seed: urlSeed ?? makeSeed(), forceRole, forceAnomaly };
// ?count=off|on: 이 브라우저를 방문 집계에서 빼거나 되돌린다. 처리한 뒤 주소에서 지운다.
const countChange = applyCountParam(params.get('count'));
dropParams(['count']);
render();
if (countChange) app.toast(app.t(countChange === 'off' ? 'count.off' : 'count.on'));
// 방문 1번(공유 링크로 들어왔는지만 구분). 설정이 없거나 공개 주소가 아니면 아무것도 보내지 않는다.
countVisit(!!urlSeed, app.lang);
