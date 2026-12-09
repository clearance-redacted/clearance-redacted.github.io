// 사건: security (CC BY-SA 3.0)

/**
 * 응답 없는 초소의 선택지. 수색조와 무사히 내려가면 표시가 남고, 다음 초소 사건(again)에서는
 * 수색조가 지난번 일을 기억하는 문장이 나온다. 첫 사건(security.silent_post)의 결과 순서는 바꾸지 않는다(보관소가 위치로 참조).
 * @param {boolean} again
 * @returns {import('../../src/engine/types.js').Choice[]}
 */
function silentPostChoices(again) {
  return [
    { id: 'check', label: { ko: '혼자 초소로 내려간다', en: 'Go down alone' }, outcomes: [
      { p: 50, text: { ko: '무전기 배터리가 방전된 것으로 확인됨. 근무자는 졸다가 서류에 이마를 찍음.', en: 'Dead radio battery. The guard had dozed onto a clipboard.' }, effects: { trust: 4, mind: 2 } },
      { p: 30, text: { ko: '근무자는 무사하나 초소 내부 시계가 모두 다른 시각을 가리킴. 본인은 이유를 모름.', en: 'Guard unharmed, but every clock in the post shows a different time. Nobody knows why.' }, effects: { mind: -8, exposure: 8 } },
      { p: 20, text: { ko: '초소 안으로 들어간 뒤 응답이 없음. 수색에도 위치를 확인하지 못해 실종 처리됨.', en: 'No response after entering the post. Search fails to locate the officer. Filed as missing.' }, end: 'MIA' }] },
    { id: 'team', label: { ko: '수색조를 요청한다', en: 'Request a search team' }, outcomes: [
      { p: 80, text: again
        ? { ko: '지난번 그 수색조가 옴. "지난번처럼 같이 내려가죠." 이상 없음.', en: 'The same search team turns up. "Down together, like last time." Nothing wrong.' }
        : { ko: '두 명이 합류해 함께 내려감. 이상 없음. 수색조는 "다음에도 불러 달라"고 함.', en: 'Two more join; team goes down together. Nothing wrong. They say to call anytime.' },
        effects: { trust: 3 }, setFlags: ['security.search_team'] },
      { p: 20, text: again
        ? { ko: '지난번 수색조는 다른 현장에 나가 있음. 새 조를 꾸리는 사이 근무자가 복귀했고 {name:은} 사유서를 씀.', en: 'Last time’s team is out on another call. A new one takes an hour; the guard is back by then. {name} writes a justification.' }
        : { ko: '수색조 준비에 한 시간이 걸림. 근무자는 그동안 정상 복귀했고 {name:은} 사유서를 씀.', en: 'The search team takes an hour to assemble. The guard returns on their own. {name} writes a justification.' },
        effects: { trust: -4, mind: -2 } }] },
  ];
}

/**
 * 격리실 경보의 선택지(세 경보 사건이 같이 쓴다). mark가 있으면 모든 결과에 그 표시를 남겨 다음 경보가 지난번을 짚게 한다.
 * steady는 세 번째부터: 개방 신호가 깜박이지 않고 유지되는 경보라 실제로 문이 열려 있을 가능성이 크다(단서와 결과를 맞춤).
 * 첫 경보(security.containment_alarm)의 결과 순서는 바꾸지 않는다(보관소가 위치로 참조).
 * @param {string | null} mark
 * @param {boolean} steady
 * @returns {import('../../src/engine/types.js').Choice[]}
 */
function cellAlarmChoices(mark, steady) {
  /** @type {import('../../src/engine/types.js').Choice[]} */
  const choices = steady ? [
    { id: 'enter', label: { ko: '직접 진입해 확인한다', en: 'Enter and check' }, outcomes: [
      { p: 35, text: { ko: '문은 닫혀 있었음. 센서 접점이 녹아 붙어 신호가 꺼지지 않았던 것으로 판명됨. 접점 교체 요청서를 씀.', en: 'The door is shut. A fused sensor contact had kept the signal on. {name} files a replacement request.' }, effects: { trust: 6, mind: 2 } },
      { p: 40, adj: [{ if: { traits: ['reckless'] }, add: 10 }], text: { ko: '문은 실제로 열려 있었음. 재격리 중 충격을 받아 의무실로 이송됨.', en: 'The door really is open. Impact during re-containment; transferred to the infirmary.' }, effects: { health: -15, trust: 10, exposure: 5 }, setFlags: ['injured', 'commended'] },
      { p: 25, text: { ko: '진입 직후 통신이 끊김. 이후 생체 신호 소실이 확인됨. 문은 처음부터 열려 있었던 것으로 기록됨.', en: 'Comms drop on entry. Loss of vital signs confirmed afterward. The log notes the door had been open from the start.' }, end: 'DECEASED' }] },
    { id: 'wait', label: { ko: '증원이 올 때까지 대기한다', en: 'Wait for backup' }, outcomes: [
      { p: 65, text: { ko: '증원과 함께 진입함. 문은 실제로 열려 있었고 개체는 문턱 안쪽에 있었음. 4인 재격리로 기록됨.', en: 'Backup arrives; the team goes in together. The door really is open, the occupant just inside it. Logged as a four-person re-containment.' }, effects: { trust: 8, exposure: 3 } },
      { p: 35, text: { ko: '대기 중 격리실 소음이 점점 커짐. 재격리는 증원이 마쳤고, 상부는 "초동 지연"으로 평가함.', en: 'The noise from the cell grows during the wait. Backup completes re-containment; command rates it "delayed initial response."' }, effects: { trust: -6, mind: -5, exposure: 4 } }] },
    { id: 'lock', label: { ko: '구역을 봉쇄하고 지시를 기다린다', en: 'Seal the zone, await orders' }, outcomes: [
      { p: 100, text: { ko: '봉쇄 후 조사한 결과 문이 실제로 열려 있었음. 개체는 봉쇄선 안쪽에서 재격리됨. 이번 해제에는 서명 여섯 개가 필요했음.', en: 'The door really was open. The occupant is re-contained inside the cordon. Lifting the seal takes six signatures this time.' }, effects: { trust: 8, mind: -2 } }] },
  ] : [
    { id: 'enter', label: { ko: '직접 진입해 확인한다', en: 'Enter and check' }, outcomes: [
      { p: 55, text: { ko: '문은 닫혀 있었고 센서 배선 불량으로 판명됨. 보고서에 "이상 없음"이라 적음.', en: 'Door is shut; wiring fault. Report reads "no anomaly."' }, effects: { trust: 6, mind: 2 } },
      { p: 30, adj: [{ if: { traits: ['reckless'] }, add: 10 }], text: { ko: '실내 개체가 이동한 흔적 있음. 재격리 중 충격을 받아 의무실로 이송됨.', en: 'Signs the occupant moved. Impact during re-containment; transferred to the infirmary.' }, effects: { health: -15, trust: 10, exposure: 5 }, setFlags: ['injured', 'commended'] },
      { p: 15, text: { ko: '진입 직후 통신이 끊김. 이후 생체 신호 소실이 확인됨.', en: 'Comms drop on entry. Loss of vital signs confirmed afterward.' }, end: 'DECEASED' }] },
    { id: 'wait', label: { ko: '증원이 올 때까지 대기한다', en: 'Wait for backup' }, outcomes: [
      { p: 70, text: { ko: '증원 도착 후 팀이 함께 진입함. 이상은 없었고 절차 준수가 기록됨.', en: 'Backup arrives; the team enters together. Nothing found. Procedure compliance noted.' }, effects: { trust: 5 } },
      { p: 30, text: { ko: '대기 중 격리실에서 소음이 발생함. 상부는 "초동 지연"으로 평가함.', en: 'Noise from the cell during the wait. Command rates it "delayed initial response."' }, effects: { trust: -8, mind: -5, exposure: 3 } }] },
    { id: 'lock', label: { ko: '구역을 봉쇄하고 지시를 기다린다', en: 'Seal the zone, await orders' }, outcomes: [
      { p: 100, text: { ko: '봉쇄 후 조사한 결과 센서 오류로 확인됨. 봉쇄 해제에는 서명 네 개가 필요했음.', en: 'Sealed; investigation finds a sensor error. Lifting the seal takes four signatures.' }, effects: { trust: 4, mind: -2 } }] },
  ];
  if (mark) for (const c of choices) for (const o of c.outcomes) if (!o.end) o.setFlags = [...(o.setFlags ?? []), mark];
  return choices;
}

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ───────────── 소사건 ─────────────
  { id: 'security.gate_log', kind: 'minor', roles: ['security'], weight: 10, once: false, sources: [],
    text: { ko: '교대 시 출입 기록부 대조. 불일치 0건. 서명란 한 곳은 커피 얼룩으로 재작성함.', en: 'Gate log reconciled at shift change. No discrepancies. One signature smudged by coffee; re-entered.' },
    outcomes: [{ p: 100 }] },
  { id: 'security.night_monitors', kind: 'minor', roles: ['security'], weight: 10, once: false, sources: [],
    text: { ko: '야간 감시실 모니터 열두 대를 여섯 시간째 주시함. 움직임은 청소 카트 한 대뿐임.', en: 'Six hours on the night monitor wall, twelve screens. Only movement: one cleaning cart.' },
    outcomes: [{ p: 100, effects: { mind: -2 } }] },
  { id: 'security.range_day', kind: 'minor', roles: ['security'], weight: 10, once: false, sources: [],
    text: { ko: '분기 사격 평가에서 {name:이} 상위 10%에 듦. 교관 서명란에 "양호"가 기재됨.', en: 'Quarterly range qualification: {name} scores in the top tenth. Instructor writes "satisfactory."' },
    outcomes: [{ p: 70, effects: { trust: 2 } }, { p: 30, effects: { mind: 2 } }] },
  { id: 'security.leave_granted', kind: 'minor', roles: ['security'], weight: 8, once: false, sources: [],
    text: { ko: '미사용 연차 소진 지시로 닷새 휴가를 받음. 휴가 중 연락 가능 여부란에는 "불가"라고 씀.', en: 'Unused leave must be burned off. Five days approved. Contactable while away: "No."' },
    outcomes: [{ p: 100, effects: { mind: 4, health: 2 }, clearFlags: ['security.overtime'] }] },
  { id: 'security.counselor_visit', kind: 'minor', roles: ['security'], weight: 8, once: false, sources: [],
    text: { ko: '정기 면담에서 상담사가 "요즘 잠은 잘 자는지" 물음. 답변은 "대체로"로 기록됨.', en: 'Routine counseling. Asked about sleep, {name} answers "mostly." Counselor notes "mostly."' },
    outcomes: [{ p: 80, effects: { mind: 3 } }, { p: 20, effects: { mind: 1, trust: -1 } }] },
  { id: 'security.canteen_form', kind: 'minor', roles: ['security'], weight: 10, once: false, sources: [],
    text: { ko: '식당 배식 순서 변경 건으로 양식 세 부를 작성함. 오늘 메뉴는 변경 전과 같음.', en: 'Cafeteria queue order changed. Three forms filed. Today’s menu is the same as before the change.' },
    outcomes: [{ p: 100, effects: { trust: 1 } }] },
  { id: 'security.false_alarm', kind: 'minor', roles: ['security'], weight: 10, once: false, sources: [],
    text: { ko: '{{1|3구역 복도}} 경보 작동. 출동 결과 센서 오작동으로 확인됨. 센서는 지난주에도 교체됨.', en: 'Alarm in {{1|Corridor C}}. Responding unit finds a faulty sensor. The sensor was replaced last week.' },
    outcomes: [{ p: 70, effects: { mind: -1 } }, { p: 30 }] },
  { id: 'security.overtime_rota', kind: 'minor', roles: ['security'], when: { notFlags: ['security.overtime'] }, weight: 8, once: false, sources: [],
    text: { ko: '결원 보충으로 연속 근무 편성됨. 근무표 비고란에 "일시적"이라 적혀 있음. 지난 분기에도 같았음.', en: 'Staff shortage: back-to-back shifts assigned. Rota note reads "temporary." It read the same last quarter.' },
    outcomes: [{ p: 100, effects: { health: -2, mind: -2 }, setFlags: ['security.overtime'] }] },
  { id: 'security.new_partner', kind: 'minor', roles: ['security'], when: { notFlags: ['security.partner'] }, weight: 8, once: false, sources: [],
    text: { ko: '신규 배치 요원과 2인 1조로 편성됨. 첫 순찰에서 상대가 커피를 두 잔 가져옴.', en: 'Paired with a newly assigned officer. On the first patrol, the partner brings two coffees.' },
    outcomes: [{ p: 100, effects: { trust: 2, mind: 1 }, setFlags: ['security.partner'] }] },
  { id: 'security.infirmary_recheck', kind: 'minor', roles: ['security'], when: { flags: ['injured'] }, weight: 30, once: false, sources: [],
    text: { ko: '의무실 재검 결과 업무 복귀 가능 판정을 받음. 진단서 사본 세 부가 각 부서로 발송됨.', en: 'Infirmary recheck: fit for duty. Three copies of the report go to three departments.' },
    outcomes: [{ p: 100, effects: { health: 4 }, clearFlags: ['injured'] }] },
  { id: 'security.reprimand_lapse', kind: 'minor', roles: ['security'], when: { flags: ['reprimanded'] }, weight: 20, once: false, sources: [],
    text: { ko: '징계 기록 보존 기간이 만료됨. 말소 확인서에 서명하는 데 승인 도장 두 개가 필요했음.', en: 'The reprimand’s retention period lapses. Expunging it requires two approval stamps.' },
    outcomes: [{ p: 100, effects: { trust: 3 }, clearFlags: ['reprimanded'] }] },
  { id: 'security.locker_echo', kind: 'minor', roles: ['security'], weight: 8, once: false, sources: [],
    text: { ko: '{{2|B동 보관실}}에서 순찰 중 구령 소리가 들림. 확인 결과 방은 비어 있었음.', en: 'On patrol, a drill count is heard from {{2|Storage B}}. The room is empty when checked.' },
    outcomes: [{ p: 60, effects: { mind: -2, exposure: 1 } }, { p: 40, effects: { mind: -1 } }] },
  { id: 'security.partner_dinner', kind: 'minor', roles: ['security'], when: { flags: ['security.partner'] }, weight: 10, once: false, sources: [],
    text: { ko: '교대 후 동료와 식당에서 늦은 식사를 함. 식권이 한 장 모자라 한 장을 나눠 씀.', en: 'Late meal with the partner after shift. One meal voucher short; they split it.' },
    outcomes: [{ p: 100, effects: { mind: 3, trust: 1 } }] },

  // ───────────── 큰 사건 ─────────────
  { id: 'security.unlisted_visitor', kind: 'major', roles: ['security'], weight: 10, once: false, sources: [],
    title: { ko: '명단에 없는 방문자', en: 'Unlisted Visitor' },
    text: { ko: '정문에 출입증은 정상이나 방문 명단에 없는 인물이 도착함. 본인은 "{{1|제3연구동}} 부서장 호출"이라 주장하며 서두름.', en: 'A visitor with a valid badge arrives at the gate. Not on the list. Claims a summons from the {{1|Research Wing 3}} department head and is in a hurry.' },
    choices: [
      { id: 'hold', label: { ko: '명단 확인 전까지 막는다', en: 'Hold until confirmed' }, outcomes: [
        { p: 70, text: { ko: '확인 결과 명단 누락으로 판명됨. 방문자는 항의서 양식을 요청하고 돌아감.', en: 'List error confirmed. Visitor requests a complaint form and leaves.' }, effects: { trust: 8, mind: -2 } },
        { p: 30, text: { ko: '방문자는 가짜 신분으로 판명됨. 외부 조직 연루 여부는 조사 중이며, 보고서는 {name:이} 작성함.', en: 'Visitor’s identity is forged. Possible outside-organization link under review. {name} writes the report.' }, effects: { trust: 15, exposure: 4 }, setFlags: ['commended'] }] },
      { id: 'pass', label: { ko: '서둘러 통과시킨다', en: 'Wave through' }, outcomes: [
        { p: 55, text: { ko: '방문자는 정상 인가자였음. 승인 없이 통과시킨 사실이 기록에 남음.', en: 'Visitor was legitimate. Passing them without approval is logged anyway.' }, effects: { trust: -8 }, setFlags: ['reprimanded'] },
        { p: 45, text: { ko: '방문자가 {{2|연구동 B-2 층}}에서 발견됨. 경위서 작성 지시가 내려옴.', en: 'Visitor is found on {{2|Level B-2}} of the research wing. An incident statement is ordered.' }, effects: { trust: -15, mind: -5 }, setFlags: ['reprimanded'] }] },
      { id: 'escalate', label: { ko: '당직 사령에게 보고한다', en: 'Escalate to the duty officer' }, outcomes: [
        { p: 100, text: { ko: '당직 사령이 사십 분 뒤 도착해 같은 질문을 반복함. 방문자는 그사이 커피를 마심.', en: 'The duty officer arrives forty minutes later and asks the same questions. The visitor finishes a coffee meanwhile.' }, effects: { trust: 3, mind: -3 } }] }] },
  { id: 'security.containment_alarm', kind: 'major', roles: ['security'], when: { notFlags: ['security.cell_alarm_seen'] }, weight: 10, once: false, sources: [],
    title: { ko: '격리실 경보', en: 'Cell Alarm' },
    text: { ko: '{{2|C-14 격리실}} 도어 센서가 개방 상태를 표시함. 원격 확인은 불가함. {name:이} 가장 가까운 근무자임.', en: 'The door sensor on {{2|Cell C-14}} reads "open." Remote check unavailable. {name} is the nearest officer on duty.' },
    choices: cellAlarmChoices('security.cell_alarm_seen', false) },
  // 두 번째 경보는 지난번처럼 신호가 깜박이고, 세 번째부터는 신호가 유지된다(실제 개방일 가능성이 큼).
  { id: 'security.containment_alarm_again', kind: 'major', roles: ['security'], when: { flags: ['security.cell_alarm_seen'], notFlags: ['security.cell_alarm_twice'] }, weight: 10, once: false, sources: [],
    title: { ko: '다시 울린 격리실 경보', en: 'Cell Alarm, Again' },
    text: { ko: '{{2|C-14 격리실}} 도어 센서가 다시 개방 상태를 표시함. 신호는 지난번처럼 몇 초 간격으로 깜박임. 원격 확인은 이번에도 불가하고, 가장 가까운 근무자 역시 {name}임.', en: 'The door sensor on {{2|Cell C-14}} reads "open" again. The signal flickers every few seconds, as it did last time. Remote check is still unavailable, and {name} is, again, the nearest officer on duty.' },
    choices: cellAlarmChoices('security.cell_alarm_twice', false) },
  { id: 'security.containment_alarm_more', kind: 'major', roles: ['security'], when: { flags: ['security.cell_alarm_twice'] }, weight: 8, once: false, sources: [],
    title: { ko: '세 번째 격리실 경보', en: 'Cell Alarm, Third Time' },
    text: { ko: '{{2|C-14 격리실}} 도어 센서가 세 번째로 개방 상태를 표시함. 앞의 두 번과 달리 이번엔 신호가 깜박이지 않고 계속 유지됨. 원격 확인은 불가함. {name:이} 가장 가까운 근무자임.', en: 'The door sensor on {{2|Cell C-14}} reads "open" for the third time. Unlike the last two, the signal does not flicker; it holds steady. Remote check unavailable. {name} is the nearest officer on duty.' },
    choices: cellAlarmChoices(null, true) },
  { id: 'security.canteen_standoff', kind: 'major', roles: ['security'], weight: 10, once: false, sources: [],
    title: { ko: '식당 배식구 점거', en: 'Serving Line Standoff' },
    text: { ko: '{{1|제2식당}} 배식구에서 직원 두 팀이 줄 순서를 놓고 대치함. 한 명이 식판을 든 채 물러서지 않음. 중재는 {name:이} 맡음.', en: 'Two staff teams face off over place in line at {{1|Canteen 2}}. One holds a tray and will not step back. {name} is assigned to mediate.' },
    choices: [
      { id: 'mediate', label: { ko: '양측 대표를 불러 중재한다', en: 'Call both leads to mediate' }, outcomes: [
        { p: 65, text: { ko: '합의서에 "번갈아 선다"는 문구가 들어감. 양측이 서명한 뒤 식은 국을 먹음.', en: 'The agreement says "take turns." Both sides sign and eat cold soup.' }, effects: { trust: 8, mind: 3 } },
        { p: 35, text: { ko: '중재가 길어져 점심이 저녁이 됨. 둘 다 {name:을} 비공식 민원 대상으로 올림.', en: 'Mediation runs long; lunch becomes dinner. Both teams file informal complaints about {name}.' }, effects: { trust: -6, mind: -4 } }] },
      { id: 'order', label: { ko: '규정을 들어 해산시킨다', en: 'Disperse them by regulation' }, outcomes: [
        { p: 60, text: { ko: '규정 조항을 낭독하자 모두 흩어짐. 해당 조항이 존재하는지는 확인되지 않음.', en: 'Reading out a clause disperses the crowd. Nobody checks whether the clause exists.' }, effects: { trust: 4 } },
        { p: 40, text: { ko: '낭독한 조항이 폐지된 것으로 밝혀짐. 시정 권고를 받음.', en: 'The clause was repealed years ago. A corrective notice is issued.' }, effects: { trust: -10, mind: -3 }, setFlags: ['reprimanded'] }] },
      { id: 'ignore', label: { ko: '못 본 척 순찰을 이어간다', en: 'Keep patrolling' }, outcomes: [
        { p: 100, text: { ko: '대치는 배식 종료로 자연 해소됨. 식당 직원이 "감사"라며 디저트를 하나 건넴.', en: 'The standoff ends when serving does. A kitchen worker hands over a dessert, "for patience."' }, effects: { mind: 2, trust: -4 } }] }] },
  { id: 'security.promotion_review', kind: 'major', roles: ['security'], when: { minTurn: 12, clearance: { max: 2 }, notFlags: ['reprimanded'] }, weight: 10, once: true, sources: [],
    title: { ko: '승급 심사 위원회', en: 'Grade Review Board' },
    text: { ko: '근속 평가에 따라 {name:이} 보안 등급 상향 심사 대상이 됨. 면접관 세 명 중 한 명은 {{3|지난 격리 위반 때 현장에 있던 인물}}임.', en: 'Based on service record, {name} comes up for a clearance upgrade. One of three panelists was {{3|present at the last containment breach}}.' },
    choices: [
      { id: 'apply', label: { ko: '심사에 응한다', en: 'Sit the review' }, outcomes: [
        { p: 55, adj: [{ if: { flags: ['commended'] }, add: 25 }, { if: { flags: ['security.overtime'] }, add: -10 }], text: { ko: '심사 통과. 열람 가능 문서 범위가 한 단계 넓어짐. 신분증 재발급은 6주 뒤임.', en: 'Passed. Document access widens one grade. The new badge arrives in six weeks.' }, effects: { clearance: 1, trust: 10 } },
        { p: 45, text: { ko: '이번 심사는 보류됨. 사유란에는 "시기상조"라고만 적혀 있음.', en: 'Deferred. Reason listed: "premature." No further detail.' }, effects: { trust: -3, mind: -4 } }] },
      { id: 'defer', label: { ko: '다음 분기로 미룬다', en: 'Defer to next quarter' }, outcomes: [
        { p: 100, text: { ko: '연기 신청서가 즉시 승인됨. 담당자가 "다음엔 더 빨리 처리하겠다"고 함.', en: 'The deferral is approved at once. Clerk promises faster processing next time.' }, effects: { mind: 3 } }] }] },
  { id: 'security.field_commendation', kind: 'major', roles: ['security'], when: { flags: ['commended'], clearance: { max: 2 } }, weight: 20, once: true, sources: [],
    title: { ko: '표창과 보직 제안', en: 'Commendation and Offer' },
    text: { ko: '표창 기록을 본 보안 부서장이 {{2|내부 감시 팀}}으로의 보직 이동과 등급 상향을 제안함. 근무 시간은 비공개임.', en: 'The security chief, citing the commendation, offers a transfer to the {{2|internal monitoring team}} with a grade upgrade. Hours are classified.' },
    choices: [
      { id: 'accept', label: { ko: '제안을 수락한다', en: 'Accept the offer' }, outcomes: [
        { p: 75, text: { ko: '이동과 함께 등급이 올라감. 새 사무실에는 창이 없고 의자는 있음.', en: 'Transfer and grade increase approved. The new office has a chair and no window.' }, effects: { clearance: 1, trust: 8, mind: -3 }, clearFlags: ['commended'] },
        { p: 25, text: { ko: '이동 절차 중 서류가 누락되어 등급만 먼저 오름. 보직은 아직 정해지지 않음.', en: 'Paperwork lost in transfer; the grade rises first. Post still to be decided.' }, effects: { clearance: 1, trust: 4 }, clearFlags: ['commended'] }] },
      { id: 'decline', label: { ko: '현 보직을 유지한다', en: 'Stay on post' }, outcomes: [
        { p: 100, text: { ko: '부서장이 "현장 근성"이라며 만족함. 포상 휴가 사흘이 추가됨.', en: 'The chief approves of "field spirit." Three days of bonus leave added.' }, effects: { mind: 6, health: 3 } }] }] },
  { id: 'security.silent_post', kind: 'major', roles: ['security'], when: { notFlags: ['security.search_team'] }, weight: 8, once: false, sources: [],
    title: { ko: '응답 없는 초소', en: 'Silent Post' },
    text: { ko: '{{2|지하 3층 보조 초소}}에서 정시 무전이 끊김. 마지막 교신은 "교대 시간 확인"이었음. 근처에 있는 인원은 {name} 한 명뿐임.', en: 'Hourly radio check from the {{2|Level 3 auxiliary post}} goes silent. The last transmission: "confirming shift time." {name} is the only one nearby.' },
    choices: silentPostChoices(false) },
  // 지난번에 수색조와 함께 내려갔으면, 수색조가 그 일을 기억한다(같은 선택지, 수색조 결과 문장만 다름).
  { id: 'security.silent_post_again', kind: 'major', roles: ['security'], when: { flags: ['security.search_team'] }, weight: 8, once: false, sources: [],
    title: { ko: '다시 응답 없는 초소', en: 'Silent Post, Again' },
    text: { ko: '{{2|지하 3층 보조 초소}}에서 정시 무전이 또 끊김. 마지막 교신은 이번에도 "교대 시간 확인"이었음. 지난번 수색조의 내선 번호가 아직 메모에 남아 있음.', en: 'The hourly radio check from the {{2|Level 3 auxiliary post}} goes silent again. The last transmission, again: "confirming shift time." The search team’s extension from last time is still on a note by the desk.' },
    choices: silentPostChoices(true) },
  { id: 'security.outside_offer', kind: 'major', roles: ['security'], weight: 6, once: true, sources: [],
    title: { ko: '식당에서 온 제안', en: 'An Offer Over Lunch' },
    text: { ko: '낯선 사람이 점심 자리에서 {{1|출입 교대표}}를 구해 주면 일 년 치 연봉을 주겠다고 제안함. 외부 조직 소속으로 추정됨.', en: 'A stranger at lunch offers a year’s salary for a copy of the {{1|gate rotation chart}}. Presumed to represent an outside organization.' },
    choices: [
      { id: 'report', label: { ko: '즉시 보고한다', en: 'Report at once' }, outcomes: [
        { p: 80, text: { ko: '정보부가 접촉자를 추적함. 결과는 비공개이며, 보고자에게는 감사장만 전달됨.', en: 'Intelligence traces the contact. Results classified; the reporter receives a letter of thanks.' }, effects: { trust: 12, exposure: 3 }, setFlags: ['commended'] },
        { p: 20, text: { ko: '정보부는 "이미 알고 있었다"고 답함. 보고서는 접수 도장만 받음.', en: 'Intelligence replies, "already known." The report receives a receipt stamp and nothing else.' }, effects: { trust: 3, mind: -3 }, setFlags: ['watched'] }] },
      { id: 'refuse', label: { ko: '말없이 자리를 뜬다', en: 'Leave without a word' }, outcomes: [
        { p: 100, text: { ko: '신고하지 않은 점이 이후 점검에서 확인됨. 경고 서면이 철해짐.', en: 'The failure to report surfaces in a later audit. A written warning is filed.' }, effects: { trust: -10, mind: -2 }, setFlags: ['watched'] }] },
      { id: 'accept', label: { ko: '제안에 응한다', en: 'Take the money' }, outcomes: [
        { p: 50, text: { ko: '교대표를 넘긴 뒤 며칠 안 되어 {name:은} 근무지를 이탈했고 소재가 확인되지 않음.', en: 'The chart changes hands. Days later {name} leaves post and is not located again.' }, end: 'DESERTED' },
        { p: 50, text: { ko: '접촉은 재단 내부 점검이었음. 징계와 함께 신뢰 평가가 하향됨.', en: 'The contact was an internal audit. Disciplinary action; trust rating cut.' }, effects: { trust: -25, mind: -8 }, setFlags: ['reprimanded', 'watched'] }] }] },
  { id: 'security.partner_down', kind: 'major', roles: ['security'], when: { flags: ['security.partner'] }, weight: 15, once: true, sources: [],
    title: { ko: '동료 부상', en: 'Partner Down' },
    text: { ko: '야간 순찰 중 동료가 {{2|통로 바닥 틈}}에 발이 끼어 쓰러짐. 무전은 되나 응답 지연이 긺. 이송을 해야 함.', en: 'On night patrol the partner’s foot catches in a {{2|crack in the corridor floor}}. Radio works; replies are slow. Transport needed.' },
    choices: [
      { id: 'carry', label: { ko: '직접 업고 의무실로 간다', en: 'Carry them to the infirmary' }, outcomes: [
        { p: 70, text: { ko: '동료는 경상으로 판정됨. 의무실에서 "무리하지 말 것" 소견서를 받음.', en: 'Partner has minor injuries. Infirmary issues a "don’t overexert" note.' }, effects: { health: -8, trust: 10, mind: 3 }, setFlags: ['injured', 'commended'] },
        { p: 30, text: { ko: '이송은 성공했으나 동료가 며칠간 결근함. 근무표에 공백이 생겨 연속 근무가 늘어남.', en: 'Transport succeeds, but the partner is out for days. The rota gap means extra shifts.' }, effects: { health: -10, mind: -3 }, setFlags: ['injured', 'security.overtime'] }] },
      { id: 'call', label: { ko: '의무팀을 부르고 곁을 지킨다', en: 'Call medics and stay put' }, outcomes: [
        { p: 100, text: { ko: '의무팀이 도착할 때까지 대화를 이어감. 동료는 회복 후 식권 한 장을 {name}에게 건넴.', en: 'Keeps the partner talking until medics arrive. After recovery, the partner hands {name} a meal voucher.' }, effects: { mind: 5, trust: 4 } }] }] },
  { id: 'security.breach_response', kind: 'major', roles: ['security'], when: { minTurn: 8 }, weight: 8, once: false, sources: [],
    title: { ko: '격리 위반 초동 대응', en: 'Breach First Response' },
    text: { ko: '{{2|하층 구역}}에서 격리 위반이 발생함. 전 요원에게 집결 지시가 내려옴. {name:이} 배치된 통로가 개체 이동 경로와 겹침.', en: 'A containment breach in the {{2|lower sector}}. All officers ordered to muster. The corridor assigned to {name} overlaps the occupant’s route.' },
    choices: [
      { id: 'hold_line', label: { ko: '통로를 지키며 봉쇄한다', en: 'Hold the corridor' }, outcomes: [
        { p: 45, text: { ko: '통로 봉쇄가 유지되어 개체가 재격리됨. 현장 지휘관이 이름을 보고서에 기재함.', en: 'The corridor holds; the occupant is recontained. The field commander names {name} in the report.' }, effects: { trust: 15, mind: -4 }, setFlags: ['commended'] },
        { p: 40, adj: [{ if: { flags: ['injured'] }, add: 10 }], text: { ko: '봉쇄가 뚫려 후퇴함. 파편에 맞아 부상을 입었으나 생존함.', en: 'The line is overrun; fall back. Struck by debris, injured, alive.' }, effects: { health: -18, mind: -6, exposure: 4 }, setFlags: ['injured'] },
        { p: 15, adj: [{ if: { stats: { health: { max: 40 } } }, add: 10 }], text: { ko: '현장 지휘관이 생체 신호 소실을 확인함. 사망 통지서는 이튿날 발송됨.', en: 'Field commander confirms loss of vital signs. Notification sent the next day.' }, end: 'DECEASED' }] },
      { id: 'evacuate', label: { ko: '인근 직원 대피를 우선한다', en: 'Evacuate nearby staff first' }, outcomes: [
        { p: 85, text: { ko: '직원 스물네 명이 대피함. 현장 지휘관은 순서를 지적했으나 인명 피해는 없었음.', en: 'Twenty-four staff evacuated. Commander criticizes the order of events; no casualties.' }, effects: { trust: 8, mind: 3 } },
        { p: 15, text: { ko: '대피 중 방호 구역 이탈로 평가됨. 공식 경고가 내려옴.', en: 'Abandoning the assigned zone is cited. Formal warning issued.' }, effects: { trust: -10, mind: -3 }, setFlags: ['reprimanded'] }] },
      { id: 'report_back', label: { ko: '상황을 먼저 보고하고 대기한다', en: 'Report in and wait' }, outcomes: [
        { p: 100, text: { ko: '보고는 정확했으나 지휘부가 다른 경로로 이미 파악함. 후속 지시는 {name}에게 내려오지 않음.', en: 'The report is accurate but command already has it. Nobody sends follow-up orders to {name}.' }, effects: { trust: -2, mind: -4 } }] }] },
  { id: 'security.resignation_letter', kind: 'major', roles: ['security'], when: { flags: ['security.overtime'], minTurn: 10 }, weight: 8, once: false, sources: [],
    title: { ko: '사직서 양식', en: 'Resignation Form' },
    text: { ko: '석 달째 연속 근무가 이어짐. 행정실 서랍에서 사직서 양식이 나옴. 반려 사유란은 미리 인쇄되어 있음.', en: 'Months of extended shifts. A resignation form turns up in the admin drawer. The rejection reason is pre-printed.' },
    choices: [
      { id: 'request_leave', label: { ko: '대신 휴직을 신청한다', en: 'Request leave instead' }, outcomes: [
        { p: 70, text: { ko: '휴직이 승인됨. 대체 인력 배치 후 한 달간 쉼. 휴직 중 급여는 정상 지급됨.', en: 'Leave approved. A month off once cover is posted. Pay continues as normal.' }, effects: { mind: 12, health: 6 }, clearFlags: ['security.overtime'] },
        { p: 30, text: { ko: '결원 사유로 휴직이 반려됨. 대신 근무표 비고란이 "일시적"에서 "단기"로 바뀜.', en: 'Leave rejected on staffing grounds. The rota note changes from "temporary" to "short-term."' }, effects: { mind: -4, trust: -2 } }] },
      { id: 'stay', label: { ko: '참고 근무를 이어간다', en: 'Push through' }, outcomes: [
        { p: 100, text: { ko: '근무를 계속함. 사직서 양식은 서랍에 다시 들어감. 분기 말 평가는 "성실"임.', en: 'Keeps working. The form goes back in the drawer. End-of-quarter rating: "diligent."' }, effects: { trust: 4, mind: -6, health: -3 } }] },
      { id: 'walk', label: { ko: '서명하고 기지를 떠난다', en: 'Sign and walk out' }, outcomes: [
        { p: 100, text: { ko: '사직서 접수 전에 {name:은} 근무지를 이탈함. 소재 확인이 되지 않아 이탈로 분류됨.', en: 'Before the form is processed, {name} leaves post. Whereabouts unconfirmed; classed as desertion.' }, end: 'DESERTED' }] }] },
];
