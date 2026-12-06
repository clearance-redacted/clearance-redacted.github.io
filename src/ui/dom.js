// 작은 DOM 도우미. 텍스트는 항상 textContent로 넣는다(innerHTML 금지).
import { parseRedaction } from '../engine/text.js';

/** @typedef {Node | string | number | null | undefined | false | ChildList} Child */
/** @typedef {Child[]} ChildList */

/**
 * @param {string} tag
 * @param {Record<string, unknown> | null} [props]
 * @param {...Child} children
 * @returns {HTMLElement}
 */
export function h(tag, props = null, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = String(v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), /** @type {EventListener} */ (v));
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'value' && el instanceof HTMLInputElement) el.value = String(v);
    else if (k === 'checked' && el instanceof HTMLInputElement) el.checked = !!v;
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
  append(el, children);
  return el;
}

/**
 * @param {Node} el
 * @param {Child[]} children
 */
export function append(el, children) {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    if (Array.isArray(c)) append(el, c);
    else el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
}

/**
 * 편집 문법이 든 문장을 DOM 조각으로. 가려진 부분은 █와 aria-label.
 * @param {string} s
 * @param {number} clearance
 * @param {string} redactedLabel
 * @returns {DocumentFragment}
 */
export function rich(s, clearance, redactedLabel) {
  const frag = document.createDocumentFragment();
  for (const seg of parseRedaction(s, clearance)) {
    if (seg.t === 'text') frag.appendChild(document.createTextNode(seg.s));
    else if (seg.t === 'redacted') frag.appendChild(h('span', { class: 'redacted', role: 'img', 'aria-label': redactedLabel, title: redactedLabel }, seg.s));
    else frag.appendChild(h('span', { class: 'revealed', 'data-level': seg.level }, seg.s));
  }
  return frag;
}

/** @param {HTMLElement} el */
export function clear(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
}
