// 진행 화면: 상태 줄, 기록 피드, 큰 사건 카드, 조작.
import { h, rich, clear } from '../dom.js';
import { tr, fill } from '../../engine/i18n.js';
import { step, choose, autoChoice, eventById } from '../../engine/turn.js';
import { roleOf } from '../../engine/conditions.js';
import { recordRun, saveCurrent, clearCurrent, newSaveId } from '../records.js';
import { topbar, statMeters } from './common.js';
import { SPEED_MS, HOLD_MS, autoWaitMs, resultWaitMs } from '../timing.js';
import { countEvent } from '../analytics.js';
import { timeLabel, ageLabel, entryTexts, deltaLabel, varsFor, sourceShort, codenameOf, personName, endingSummary, otherSources } from '../format.js';

/** @typedef {import('./common.js').App} App */
/** @typedef {import('../../engine/types.js').RunState} RunState */
/** @typedef {import('../../engine/types.js').LogEntry} LogEntry */

/**
 * @param {App} app
 * @param {{ run: RunState, paused?: boolean, lastMajor?: LogEntry | null, saveId?: string, claimed?: boolean }} params
 *   run은 진행하면서 바뀐다. 언어를 바꿔 다시 그릴 때 run·일시정지·결과 카드를 그대로 이어 간다.
 * @returns {{ el: HTMLElement, cleanup: () => void }}
 */
export function renderPlay(app, params) {
  const { content, t } = app;
  const redacted = t('redacted.aria');
  let playing = !params.paused;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timer = null;
  let renderedCount = 0;
  let renderedClearance = -1;
  /** 방금 고른 큰 사건의 결과를 카드에 잠시 보여 준다 */
  /** @type {LogEntry | null} */
  let lastMajor = params.lastMajor ?? null;
  /** 자동 선택이 고른 선택지(강조해 보여 주는 동안만) */
  /** @type {string | null} */
  let autoPickId = null;
  /** 카운트다운(자동 선택까지, 또는 결과 카드가 넘어가기까지): 시작 시각과 전체 길이(ms) */
  /** @type {{ from: number, ms: number } | null} */
  let countdown = null;
  /** @type {ReturnType<typeof setInterval> | null} */
  let ticker = null;
  /** 큰 사건 카드·결과 카드 안의 상태 줄(남은 초와 막대) */
  /** @type {HTMLElement | null} */
  let statusBox = null;
  /** 마지막 자동 저장 결과(저장되지 않았으면 나갈 때 묻는다) */
  /** @type {'saved' | 'taken' | 'failed'} */
  let saved = 'failed';
  /** 끝난 판을 보관소에 넣지 못했는가(결말 카드에 알린다. 언어를 바꿔 다시 그리면 다시 시도한다) */
  let archiveFailed = false;
  /** 이 판의 저장 번호. 언어를 바꿔 다시 그려도 같은 번호를 쓴다. */
  const saveId = (params.saveId ??= newSaveId());

  const status = h('div', { class: 'status', 'data-testid': 'status' });
  const log = h('ol', { class: 'log', 'data-testid': 'log', 'aria-label': t('dossier.timeline') });
  const cardBox = h('div', { class: 'card-box', 'aria-live': 'polite' });
  const controls = h('div', { class: 'controls' });

  const el = h(
    'div',
    { class: 'play' },
    topbar(app, {
      home: true,
      onHome: () => {
        // 진행 중인 판은 매 턴 저장되므로 표지의 "이어 하기"로 돌아올 수 있다.
        if (params.run.ended || saved === 'saved' || app.confirm(saved === 'taken' ? 'play.leaveTaken' : 'play.leaveConfirm')) app.go({ name: 'title' });
      },
    }),
    status,
    log,
    cardBox,
    controls,
  );

  function renderStatus() {
    const s = params.run;
    const role = roleOf(content, s.roleId);
    const who = s.roleId === 'scp' ? `${s.char.designation} “${codenameOf(s, content, app.lang)}”` : `${s.char.designation} · ${personName(s, content, app.lang)}`;
    clear(status);
    status.append(
      h(
        'div',
        { class: 'who' },
        h('span', null, h('b', null, who), ' · ', tr(role.name, app.lang)),
        h('span', { class: 'time', 'data-testid': 'time' }, timeLabel(s, content, app.lang, s.turn), s.char.startAge !== null ? ` · ${ageLabel(s, content, app.lang)}` : ''),
      ),
      // 실제 SCP 판은 원작 문서를 늘 보인다(native append는 null을 글자로 넣으므로 배열로 펼침).
      ...(s.char.anomaly ? [h('div', { class: 'own-source', 'data-testid': 'own-source' }, `${t('field.source')}: ${sourceShort([s.char.anomaly], content)}`)] : []),
      h('div', { class: 'clearance', 'data-testid': 'clearance' }, t('field.clearance'), h('b', null, s.clearance)),
      statMeters(app, s),
    );
  }

  /** @param {LogEntry} e */
  function logItem(e) {
    const s = params.run;
    const x = entryTexts(s, content, app.lang, e);
    const body = h('div', null);
    if (e.kind === 'major' || e.kind === 'end') {
      if (x.title) body.append(h('span', { class: 'major' }, rich(x.title, s.clearance, redacted)), ' ');
      if (x.choice) body.append(h('span', { class: 'muted' }, `— ${x.choice}${e.auto ? ` (${t('play.autoTag')})` : ''}. `));
      if (x.outcome) body.append(rich(x.outcome, s.clearance, redacted));
    } else {
      if (x.body) body.append(rich(x.body, s.clearance, redacted));
      if (x.outcome) body.append(' ', rich(x.outcome, s.clearance, redacted));
    }
    const d = deltaLabel(e.delta, s.roleId, content, app.lang);
    if (d) body.append(h('span', { class: 'delta' }, d));
    if (e.delta?.clearance) body.append(h('div', { class: 'clearance-note' }, t(e.delta.clearance > 0 ? 'play.clearanceUp' : 'play.clearanceDown', { n: e.clearance })));
    return h('li', { class: e.kind === 'end' ? 'end' : '', 'data-kind': e.kind }, h('span', { class: 'when' }, timeLabel(s, content, app.lang, e.turn)), body);
  }

  function renderLog() {
    const s = params.run;
    // 등급이 바뀌면 지난 기록도 새 등급으로 다시 그린다.
    if (s.clearance !== renderedClearance) {
      clear(log);
      renderedCount = 0;
      renderedClearance = s.clearance;
    }
    for (let i = renderedCount; i < s.log.length; i++) {
      const li = logItem(s.log[i]);
      if (renderedCount > 0) li.classList.add('fresh');
      log.append(li);
    }
    renderedCount = s.log.length;
  }

  function renderCard() {
    const s = params.run;
    clear(cardBox);
    statusBox = null;
    const vars = varsFor(s, content, app.lang);
    if (s.pending) {
      const ev = eventById(content, s.pending.eventId);
      if (!ev) return;
      const evSrc = otherSources(ev.sources, s);
      const showSrc = evSrc.length > 0 && s.clearance >= 2;
      statusBox = h('div', { class: 'auto-status', 'data-testid': 'auto-status' });
      cardBox.append(
        h(
          'section',
          { class: 'card event-card', 'data-testid': 'event-card' },
          h('div', { class: 'label' }, `${timeLabel(s, content, app.lang, s.turn)} · ${t('play.awaiting')}`),
          h('h2', null, ev.title ? fill(tr(ev.title, app.lang), vars) : ''),
          h('p', null, rich(fill(tr(ev.text, app.lang), vars), s.clearance, redacted)),
          h(
            'div',
            { class: 'choices' },
            (ev.choices ?? []).map((c) =>
              h(
                'button',
                {
                  class: autoPickId === c.id ? 'btn picked' : 'btn',
                  type: 'button',
                  'data-choice': c.id,
                  'aria-pressed': autoPickId === c.id ? 'true' : null,
                  disabled: !!autoPickId,
                  // 직접 고르면 일시정지 중이어도 진행을 다시 켠다(결과 카드가 저절로 넘어가게).
                  onclick: () => {
                    playing = true;
                    pick(c.id);
                  },
                },
                fill(tr(c.label, app.lang), vars),
                autoPickId === c.id ? h('span', { class: 'picked-mark' }, `✓ ${t('play.autoTag')}`) : null,
              ),
            ),
          ),
          statusBox,
          showSrc ? h('div', { class: 'src' }, t('play.source', { list: sourceShort(evSrc, content) })) : null,
        ),
      );
      renderStatusLine();
      return;
    }
    if (s.ended) {
      const ending = content.endings.find((e) => e.code === s.ended?.code);
      cardBox.append(
        h(
          'section',
          { class: 'card end-card', 'data-testid': 'end-card' },
          h('div', { class: 'label' }, t('play.ended')),
          h('h2', null, ending ? tr(ending.name, app.lang) : s.ended.code),
          h('p', null, endingSummary(s, content, app.lang)),
          archiveFailed ? h('p', { class: 'archive-failed', 'data-testid': 'archive-failed' }, t('play.archiveFailed')) : null,
          h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', type: 'button', 'data-testid': 'to-dossier', onclick: () => app.go({ name: 'dossier', state: s, from: 'play' }) }, t('play.toDossier'))),
        ),
      );
      return;
    }
    if (lastMajor) {
      const x = entryTexts(s, content, app.lang, lastMajor);
      statusBox = h('div', { class: 'auto-status', 'data-testid': 'result-status' });
      cardBox.append(
        h(
          'section',
          { class: 'card event-card result', 'data-testid': 'result-card' },
          h('div', { class: 'label' }, timeLabel(s, content, app.lang, lastMajor.turn)),
          h('h2', null, x.title ?? ''),
          lastMajor.auto ? h('div', { class: 'auto-badge', 'data-testid': 'auto-badge' }, t('play.autoBadge')) : null,
          x.choice ? h('p', { class: 'muted' }, t('dossier.chose', { label: x.choice })) : null,
          x.outcome ? h('p', { class: 'outcome' }, rich(x.outcome, s.clearance, redacted)) : null,
          statusBox,
          h(
            'div',
            { class: 'btn-row' },
            h(
              'button',
              {
                class: 'btn small',
                type: 'button',
                'data-testid': 'continue',
                onclick: () => {
                  lastMajor = null;
                  playing = true;
                  advance();
                },
              },
              playing ? t('play.continueNow') : t('play.continue'),
            ),
          ),
        ),
      );
      renderStatusLine();
    }
  }

  /**
   * 카드 아래 상태 줄.
   * 큰 사건: 직접 선택 대기 / 일시정지 / 자동 선택까지 카운트다운 / 자동 선택 완료.
   * 결과 카드: 다음 기록까지 카운트다운 / 일시정지.
   */
  function renderStatusLine() {
    stopTicker();
    if (!statusBox) return;
    const s = params.run;
    clear(statusBox);
    if (!s.pending && !lastMajor) return;
    /** @type {'manual' | 'paused' | 'counting' | 'picked'} */
    let mode = playing && countdown ? 'counting' : 'paused';
    if (s.pending && autoPickId) mode = 'picked';
    else if (s.pending && !app.settings.autoChoose) mode = 'manual';
    statusBox.dataset.state = mode;
    if (mode === 'manual' || mode === 'paused') {
      const key = mode === 'manual' ? 'play.autoOff' : s.pending ? 'play.autoPaused' : 'play.resultPaused';
      statusBox.append(h('span', { class: 'auto-text' }, t(key)));
      return;
    }
    const bar = h('span', null);
    // 0.1초마다 바뀌는 남은 초는 화면 낭독기가 계속 읽지 않게 한다(카드 전체가 aria-live).
    const label = h('span', { class: 'auto-text', 'aria-live': mode === 'counting' ? 'off' : null });
    statusBox.append(label, h('div', { class: 'auto-bar', 'aria-hidden': 'true' }, bar));
    if (mode === 'picked' && s.pending) {
      const ev = eventById(content, s.pending.eventId);
      const c = ev?.choices?.find((x) => x.id === autoPickId);
      label.textContent = t('play.autoPicked', { label: c ? fillLabel(c.label) : '' });
      bar.style.width = '100%';
      return;
    }
    const cd = /** @type {{ from: number, ms: number }} */ (countdown);
    const key = s.pending ? 'play.autoIn' : 'play.resultIn';
    const tick = () => {
      const left = Math.max(0, cd.ms - (Date.now() - cd.from));
      label.textContent = t(key, { s: (left / 1000).toFixed(1) });
      bar.style.width = `${Math.min(100, ((cd.ms - left) / cd.ms) * 100)}%`;
    };
    tick();
    ticker = setInterval(tick, 100);
  }

  /** @param {import('../../engine/i18n.js').LocText} x */
  function fillLabel(x) {
    return fill(tr(x, app.lang), varsFor(params.run, content, app.lang));
  }

  function stopTicker() {
    if (ticker) clearInterval(ticker);
    ticker = null;
  }

  // 조작부는 화면을 열 때 한 번만 만들고, 턴이 넘어갈 때는 글자와 disabled만 바꾼다.
  // 매 턴 새로 만들면 누르는 사이에 단추가 바뀌어 클릭이 무시되고, 키보드 초점과 펼친 속도 목록이 사라진다.
  const toggleBtn = /** @type {HTMLButtonElement} */ (
    h('button', { class: 'btn small', type: 'button', 'data-testid': 'toggle-play', onclick: () => { playing = !playing; renderControls(); renderCard(); reschedule(); } })
  );
  const nextBtn = /** @type {HTMLButtonElement} */ (
    h('button', { class: 'btn small', type: 'button', 'data-testid': 'next', onclick: () => { lastMajor = null; advance(); } }, t('play.next'))
  );
  controls.append(
    h('div', { class: 'btn-row' }, toggleBtn, nextBtn),
    h(
      'div',
      { class: 'btn-row' },
      h(
        'label',
        null,
        t('play.speed'),
        ' ',
        h(
          'select',
          { 'aria-label': t('play.speed'), 'data-testid': 'speed', onchange: (/** @type {Event} */ e) => { app.saveSettings({ speed: /** @type {any} */ (/** @type {HTMLSelectElement} */ (e.target).value) }); reschedule(); } },
          /** @type {const} */ (['slow', 'normal', 'fast']).map((k) => h('option', { value: k, selected: app.settings.speed === k }, t(`speed.${k}`))),
        ),
      ),
      h('label', null, h('input', { type: 'checkbox', 'data-testid': 'auto-choose', checked: app.settings.autoChoose, onchange: (/** @type {Event} */ e) => { app.saveSettings({ autoChoose: /** @type {HTMLInputElement} */ (e.target).checked }); reschedule(); } }), ' ', t('play.autoChoose')),
    ),
  );

  function renderControls() {
    const s = params.run;
    const done = !!s.ended;
    const label = playing ? `❚❚ ${t('play.pause')}` : `▶ ${t('play.play')}`;
    if (toggleBtn.textContent !== label) toggleBtn.textContent = label;
    toggleBtn.disabled = done;
    nextBtn.disabled = done || playing || !!s.pending;
  }

  function renderAll() {
    renderStatus();
    renderLog();
    renderCard();
    renderControls();
  }

  /**
   * 진행 중인 판을 저장한다(표지에서 이어 하기). 화면을 처음 열 때(새로 시작·이어 하기)만 칸을 차지하고,
   * 언어를 바꿔 다시 그릴 때나 매 턴에는 칸이 자기 판일 때만 쓴다.
   */
  function persist() {
    saved = saveCurrent(params.run, saveId, { claim: !params.claimed });
    params.claimed = true;
  }

  function onEnded() {
    stop();
    try {
      // 보관소에 못 넣었으면(저장 공간 부족 등) 진행 저장본을 남기고 결말 카드에 알린다. 잠깐 떴다 사라지는 알림은
      // 두 문장을 읽기에 짧고 카드의 단추를 가린다.
      archiveFailed = !recordRun(params.run);
      if (!archiveFailed) clearCurrent(saveId); // 다른 탭이 새로 저장한 판은 남긴다
    } catch {
      /* 저장 실패는 게임 진행을 막지 않는다 */
    }
    renderAll();
    reveal(); // 결말 카드가 화면 아래(조작 줄 뒤)에 숨지 않게
  }

  /**
   * 방금 바뀐 곳을 화면 안으로 들인다: 카드(큰 사건·결과·결말)가 떠 있으면 카드를, 아니면 마지막 기록 줄을.
   * 조작 줄이 늘 화면 아래에 붙어 있으므로 카드의 단추가 그 뒤에 가리지 않게 한다(여유는 CSS scroll-margin-bottom).
   */
  function reveal() {
    const s = params.run;
    const target = s.pending || s.ended || lastMajor ? cardBox : log.lastElementChild;
    if (target && typeof target.scrollIntoView === 'function') target.scrollIntoView({ block: 'nearest' });
  }

  function advance() {
    const s = params.run;
    if (s.ended) return;
    if (s.pending) {
      if (app.settings.autoChoose) startAutoPick();
      return;
    }
    lastMajor = null;
    params.run = step(s, content);
    afterChange();
  }

  /** 카운트다운이 끝나면 고른 선택지를 잠시 강조한 뒤 적용한다. */
  function startAutoPick() {
    const s = params.run;
    if (!s.pending) return;
    stop();
    autoPickId = autoChoice(s, content);
    renderCard();
    timer = setTimeout(() => {
      timer = null;
      const id = autoPickId;
      autoPickId = null;
      if (id) pick(id, true);
    }, HOLD_MS[app.settings.speed]);
  }

  /**
   * @param {string} choiceId
   * @param {boolean} [auto]
   */
  function pick(choiceId, auto = false) {
    const s = params.run;
    if (!s.pending) return;
    autoPickId = null;
    countdown = null;
    params.run = choose(s, content, choiceId, { auto });
    lastMajor = params.run.log.findLast((e) => e.kind === 'major') ?? null;
    afterChange();
    scheduleResult();
  }

  /** 설정(일시정지·속도·자동 선택)이 바뀌면 다시 예약한다. 결과 카드가 떠 있으면 그 카드를 읽을 시간부터. */
  function reschedule() {
    if (!scheduleResult()) schedule();
  }

  /** 결과 카드를 읽을 시간을 준 뒤 저절로 넘어간다(글자 수에 맞춰). '바로 넘기기'를 누르면 바로 넘어간다. */
  function scheduleResult() {
    if (!playing || params.run.ended || params.run.pending || !lastMajor) return false;
    const x = entryTexts(params.run, content, app.lang, lastMajor);
    schedule(resultWaitMs([x.title, x.choice, x.outcome], app.lang, app.settings.speed));
    return true;
  }

  /** 지금 큰 사건 카드에 보이는 글(제목·본문·선택지) */
  function cardTexts() {
    const s = params.run;
    const ev = s.pending ? eventById(content, s.pending.eventId) : null;
    if (!ev) return [];
    const vars = varsFor(s, content, app.lang);
    const f = (/** @type {import('../../engine/i18n.js').LocText | undefined} */ x) => (x ? fill(tr(x, app.lang), vars) : '');
    return [f(ev.title), f(ev.text), ...(ev.choices ?? []).map((c) => f(c.label))];
  }

  function afterChange() {
    const s = params.run;
    if (s.ended) {
      countEvent('end'); // 판이 막 끝난 순간에만(끝난 화면을 언어 전환으로 다시 그릴 때는 세지 않음)
      onEnded();
      return;
    }
    persist();
    renderAll();
    if (s.pending) {
      lastMajor = null;
      renderCard();
    }
    reveal();
    schedule();
  }

  /**
   * 다음 진행을 예약한다. 큰 사건 대기 중이고 선택도 자동이면 카운트다운을 시작한다.
   * 일시정지·속도·자동 선택 설정이 바뀔 때도 불러서 진행 중이던 자동 선택을 처음부터 다시 센다.
   * @param {number} [ms]
   */
  function schedule(ms) {
    stop();
    const s = params.run;
    if (autoPickId) {
      autoPickId = null;
      renderCard();
    }
    countdown = null;
    if (playing && !s.ended && !(s.pending && !app.settings.autoChoose)) {
      const delay = ms ?? (s.pending ? autoWaitMs(cardTexts(), app.lang, app.settings.speed) : SPEED_MS[app.settings.speed]);
      if (s.pending || lastMajor) countdown = { from: Date.now(), ms: delay };
      timer = setTimeout(() => {
        timer = null;
        countdown = null;
        advance();
      }, delay);
    }
    if (s.pending || lastMajor) renderStatusLine();
  }

  function stop() {
    if (timer) clearTimeout(timer);
    timer = null;
    stopTicker();
  }

  renderAll();
  if (params.run.ended) onEnded();
  else {
    persist(); // 막 시작한 판도 바로 이어 할 수 있게
    reschedule();
  } // 언어를 바꿔 다시 그릴 때 결과 카드도 다시 읽을 시간을 준다
  return {
    el,
    cleanup: () => {
      stop();
      params.paused = !playing;
      params.lastMajor = lastMajor;
    },
  };
}
