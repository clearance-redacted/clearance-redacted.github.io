// 자동 플레이(시뮬레이션·결말까지 건너뛰기).
import { step, choose, autoChoice } from './turn.js';

/** @typedef {import('./types.js').Content} Content */
/** @typedef {import('./types.js').RunState} RunState */

/**
 * 끝날 때까지 진행한다. 큰 사건은 autoChoice로 고른다.
 * @param {RunState} state
 * @param {Content} content
 * @param {{ maxSteps?: number }} [opts]
 * @returns {RunState}
 */
export function runToEnd(state, content, opts = {}) {
  const maxSteps = opts.maxSteps ?? 10000;
  let s = state;
  for (let i = 0; i < maxSteps && !s.ended; i++) {
    s = s.pending ? choose(s, content, autoChoice(s, content), { auto: true }) : step(s, content);
  }
  if (!s.ended) throw new Error(`판이 ${maxSteps}걸음 안에 끝나지 않음`);
  return s;
}
