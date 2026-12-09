// 사건: 공용(직원 5종과 *) (CC BY-SA 3.0)

/** @type {import('../../src/engine/types.js').RoleId[]} */
const STAFF = ['security', 'researcher', 'field', 'mtf', 'director'];

/**
 * 격리 위반 경보의 선택지(세 경보 사건이 같이 쓴다). mark가 있으면 모든 결과에 그 표시를 남겨,
 * 다음 경보가 지난번과 다른 문장으로 나오게 한다. 첫 경보(common.breach_alarm)의 결과 순서는 바꾸지 않는다(보관소가 위치로 참조).
 * @param {string | null} mark
 * @returns {import('../../src/engine/types.js').Choice[]}
 */
function breachChoices(mark) {
  /** @type {import('../../src/engine/types.js').Choice[]} */
  const choices = [
    { id: 'respond', label: { ko: `현장으로 간다`, en: `Head for the scene` }, outcomes: [
      { p: 60, text: { ko: `이미 재확립 완료 상태였음. 보고서에는 "신속 대응"이라 적힘.`, en: `Already re-established on arrival. The report says "prompt response."` }, effects: { trust: 8, mind: -3 } },
      { p: 30, text: { ko: `진입 중 손목을 다침. 재확립은 완료되었고 의무실이 붐빔.`, en: `Wrist injured on entry. Containment restored. The clinic is crowded.` }, effects: { health: -12, trust: 6 }, setFlags: ['injured'] },
      { p: 10, text: { ko: `잔류 변칙 효과에 노출됨. 기억소거제 투여 후 정상 복귀.`, en: `Exposed to a residual anomalous effect. Amnestics administered. Returned to normal.` }, effects: { exposure: 15, mind: -10 } } ] },
    { id: 'muster', label: { ko: `지정 위치로 대피한다`, en: `Go to the muster point` }, outcomes: [
      { p: 90, text: { ko: `지정 위치에서 점호 완료. 경보는 22분 뒤 해제됨.`, en: `Roll call completed at the muster point. Alarm cleared after 22 minutes.` }, effects: { mind: -2 } },
      { p: 10, text: { ko: `점호에서 이름이 누락되어 사유서 제출 요청이 옴.`, en: `Name missing from roll call. A written explanation is requested.` }, effects: { trust: -6 }, setFlags: ['reprimanded'] } ] },
    { id: 'ask_control', label: { ko: `통제실에 상황을 확인한다`, en: `Ask the control room` }, outcomes: [
      { p: 70, text: { ko: `통제실이 "확인 중"이라 답함. 확인은 경보 해제 후 완료됨.`, en: `Control replies "checking." The check finishes after the alarm clears.` }, effects: { mind: -3 } },
      { p: 30, text: { ko: `확인 요청이 올바른 절차로 평가됨. 구두 칭찬이 전달됨.`, en: `The query is rated correct procedure. A verbal commendation is relayed.` }, effects: { trust: 5 } } ] },
  ];
  if (mark) for (const c of choices) for (const o of c.outcomes) o.setFlags = [...(o.setFlags ?? []), mark];
  return choices;
}

/**
 * 휴가 신청의 선택지(첫 신청과 다시 낸 신청이 같이 쓴다). 휴가를 쓰면 표시가 남는다.
 * 첫 신청(common.leave_request)의 결과 순서는 바꾸지 않는다(보관소가 위치로 참조).
 * @returns {import('../../src/engine/types.js').Choice[]}
 */
function leaveChoices() {
  const took = ['common.leave_taken'];
  return [
    { id: 'take', label: { ko: `휴가를 간다`, en: `Take the leave` }, outcomes: [
      { p: 80, text: { ko: `닷새 동안 기지 밖 공기를 마심. 복귀하니 책상에 서류가 열 장 늘었음.`, en: `Five days of outside air. Ten new documents on the desk on return.` }, effects: { health: 12, mind: 15 }, setFlags: took },
      { p: 20, text: { ko: `휴가 중 호출이 두 번 옴. 휴가는 "부분 사용"으로 기록됨.`, en: `Called back twice mid-leave. Recorded as "partially used."` }, effects: { health: 5, mind: 5 }, setFlags: took } ] },
    { id: 'cancel', label: { ko: `취소하고 근무한다`, en: `Cancel and stay on shift` }, outcomes: [
      { p: 100, text: { ko: `신청서는 반려 처리됨. 결재자가 어쩐지 안도한 표정임.`, en: `Request withdrawn. The approver looks oddly relieved.` }, effects: { trust: 5, mind: -5 } } ] },
    { id: 'two_days', label: { ko: `이틀만 쓴다`, en: `Take two days only` }, outcomes: [
      { p: 100, text: { ko: `이틀간 늦잠과 산책. 신청서는 "축소 승인"이라는 새 양식으로 처리됨.`, en: `Two days of sleeping in and walking. Processed on a new form: "approved, reduced."` }, effects: { health: 6, mind: 8 }, setFlags: took } ] },
  ];
}

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 모든 역할의 필러 소사건 ──
  { id: 'common.cafeteria_menu', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `구내식당 게시판의 오늘 메뉴: "어제와 동일". 어제 메뉴는 게시된 적 없음.`, en: `Cafeteria board lists today's menu as "same as yesterday." Yesterday's menu was never posted.` },
    outcomes: [{ p: 100, effects: { health: 1, mind: -1 } }] },
  { id: 'common.coffee_machine', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `휴게실 커피머신에 고장 안내문이 붙음. 날짜는 3주 전임.`, en: `An "Out of Order" notice is taped to the break-room coffee machine. It is three weeks old.` },
    outcomes: [
      { p: 70, text: { ko: `커피는 나옴. 맛은 안내문 쪽에 가까움.`, en: `Coffee dispensed. Flavour consistent with the notice.` }, effects: { mind: -1 } },
      { p: 30, text: { ko: `오늘따라 맛이 좋음. 원인은 조사하지 않기로 함.`, en: `Unusually good today. Cause not investigated.` }, effects: { mind: 3 } },
    ] },
  { id: 'common.elevator_stop', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `엘리베이터가 누르지 않은 층에 서서 문을 열고 닫음. 탑승자 전원이 천장을 봄.`, en: `The elevator stops at a floor nobody pressed, opens, and closes. Everyone aboard studies the ceiling.` },
    outcomes: [{ p: 100, effects: { mind: -1 } }] },
  { id: 'common.routine_checkup', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `정기 검진 결과 수령. 혈압은 정상이고 수면 시간 항목은 "해당 없음"으로 기재됨.`, en: `Routine checkup results arrive. Blood pressure normal. Sleep hours listed as "not applicable."` },
    outcomes: [{ p: 100, effects: { health: 3 } }] },
  { id: 'common.pa_blue_line', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `기지 방송: "파란 선 안쪽으로 통행 바람." 바닥 표시선은 지난주에 철거됨.`, en: `Site PA: "Please keep to the blue line." The floor markings were removed last week.` },
    outcomes: [{ p: 100, effects: { mind: -1 } }] },
  { id: 'common.no_weather', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `창 없는 지하에서 날씨를 모른 채 한 주가 감. 휴게실 모니터는 봄부터 "맑음"임.`, en: `Another week underground with no weather. The break-room monitor has said "clear" since spring.` },
    outcomes: [
      { p: 60, effects: { mind: -2 } },
      { p: 40, text: { ko: `누군가 우산을 가져다 걸어 둠. 이유는 아무도 묻지 않음.`, en: `Someone hangs an umbrella by the door. Nobody asks why.` }, effects: { mind: 2 } },
    ] },
  { id: 'common.form_copies', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `양식 사본 요구 부수가 3부에서 4부로 바뀜. 네 번째 사본의 수신처는 공란임.`, en: `Required form copies: three, now four. The fourth copy has no recipient listed.` },
    outcomes: [{ p: 100, effects: { mind: -2 } }] },
  { id: 'common.sofa_nap', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `휴게실 소파에서 15분 눈을 붙임. 깨어 보니 담요가 덮여 있었고 주인은 불명임.`, en: `Fifteen minutes on the break-room sofa. Woke under a blanket. Owner unknown.` },
    outcomes: [{ p: 100, effects: { health: 1, mind: 3 } }] },
  { id: 'common.badge_reader', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `출입증이 세 번 거부되다가 네 번째에 열림. 시스템은 이유를 알려 주지 않음.`, en: `Badge rejected three times, accepted on the fourth. The system declines to say why.` },
    outcomes: [{ p: 100, effects: { mind: -1 } }] },
  { id: 'common.fridge_lunch', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `휴게실 냉장고의 이름 없는 도시락이 사흘째 방치됨. 처분 결재가 올라감.`, en: `An unlabelled lunch has sat in the break-room fridge for three days. A disposal request awaits approval.` },
    outcomes: [
      { p: 50, text: { ko: `결재 반려. 도시락은 보존 대상이 됨.`, en: `Request denied. The lunch is now a preserved item.` }, effects: { mind: 1 } },
      { p: 50, text: { ko: `결재 승인. 도시락은 폐기되고 냉장고가 한결 가벼워 보임.`, en: `Request approved. Lunch disposed of. The fridge seems lighter.` }, effects: { health: 1, mind: 1 } },
    ] },
  { id: 'common.evac_drill', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `대피 훈련 실시. 소요 4분 2초로 목표 4분에 2초 초과. 개선 보고서는 11쪽임.`, en: `Evacuation drill: 4:02 against a four-minute target. The improvement report runs eleven pages.` },
    outcomes: [{ p: 100, effects: { health: 1, mind: -2 } }] },
  { id: 'common.stairs_instead', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `엘리베이터 점검으로 계단을 이용함. 아홉 층을 걸어 올라 숨은 찼으나 개운함.`, en: `Elevator under inspection, so: stairs. Nine flights up. Winded, and somehow better for it.` },
    outcomes: [{ p: 100, effects: { health: 2, mind: 1 } }] },
  { id: 'common.office_plant', kind: 'minor', roles: '*', weight: 10, once: false, sources: [],
    text: { ko: `사무 구역 화분은 담당자가 없는데도 시들지 않음. 담당자 지정 요청은 반려됨.`, en: `The office plant has no assigned caretaker and has not wilted. A request to assign one was denied.` },
    outcomes: [{ p: 100, effects: { mind: 2 } }] },

  // ── 직원 5종 공용 소사건 ──
  { id: 'common.shift_handover', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `교대 인계서에 "특이사항 없음" 기재. 서명란은 세 곳이고 필기구는 한 자루임.`, en: `Shift handover: "nothing to report." Three signature lines, one pen.` },
    outcomes: [{ p: 100, effects: { mind: -1 } }] },
  { id: 'common.quarterly_survey', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `분기 설문의 "최근 불안을 느끼십니까?" 문항이 공란으로 제출됨. 공란은 "아니오"로 처리됨.`, en: `Quarterly survey: "Have you felt anxious lately?" Left blank. Blank is processed as "no."` },
    outcomes: [{ p: 100, effects: { mind: -1, trust: 1 } }] },
  { id: 'common.duty_cot', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `숙직실 간이침대에서 6시간 숙면. 베개 밑 쪽지: "다음 사람은 시트를 갈 것."`, en: `Six hours on a duty-room cot. Note under the pillow: "Next person, change the sheets."` },
    outcomes: [{ p: 100, effects: { health: 2, mind: 3 } }] },
  { id: 'common.gym_hour', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `체력 단련실에서 한 시간 운동. 러닝머신 속도계는 늘 실제보다 낙관적임.`, en: `An hour in the gym. The treadmill display remains optimistic about speed.` },
    outcomes: [{ p: 100, effects: { health: 3, mind: 1 } }] },
  { id: 'common.clinic_queue', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `의무실 대기 번호 17번. 호출 번호는 아침부터 9번임. 간호사는 곧 된다고 함.`, en: `Clinic queue number 17. The display has read 9 since morning. The nurse says "soon."` },
    outcomes: [{ p: 100, effects: { health: 2, mind: -1 } }] },
  { id: 'common.counsellor_notes', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `상담사가 "요즘 어떠세요" 하고 묻더니 답을 듣기 전에 메모를 시작함.`, en: `The counsellor asks "How have you been?" and starts writing before the answer.` },
    outcomes: [
      { p: 70, text: { ko: `40분 상담. 기분은 나아졌으나 메모는 열람 불가임.`, en: `Forty minutes. Mood improved. The notes are not available for viewing.` }, effects: { mind: 4 } },
      { p: 30, text: { ko: `상담은 짧았고 메모만 늘었음.`, en: `A short session. Mostly it produced notes.` }, effects: { mind: 1 } },
    ] },
  { id: 'common.approval_chain', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `결재선에 한 단계가 추가됨. 새 결재자의 결재는 기존 결재자가 해야 함.`, en: `An approval step has been added. The new approver requires approval from the old approver.` },
    outcomes: [{ p: 100, effects: { mind: -2 } }] },
  { id: 'common.old_safety_video', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `화재 안전 보수 교육 영상은 11년 전 제작물임. 출연자 중 두 명은 현재 근무 중이 아님.`, en: `The fire-safety refresher video is eleven years old. Two of the presenters no longer work here.` },
    outcomes: [{ p: 100, effects: { mind: -1, trust: 1 } }] },
  { id: 'common.protein_box', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `직원 식당 건의함에 "단백질 출처 공개" 요청이 쌓임. 답변은 "영양가 있음"임.`, en: `The canteen suggestion box fills with requests to name the protein. Official reply: "Nutritious."` },
    outcomes: [{ p: 100, effects: { health: 1, mind: 1 } }] },
  { id: 'common.leave_balance', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `연차 잔여 41일로 확인됨. 소멸 기한은 없고, 잔여 연차를 전부 소진한 선례는 없음.`, en: `41 days of leave remaining. No expiry date. No precedent for anyone using all of it.` },
    outcomes: [{ p: 100, effects: { mind: -1, health: 1 } }] },
  { id: 'common.comms_check', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `정기 통신 점검의 "이상 없음" 응답 시각이 요청 시각보다 빠름. 이상 없음으로 처리됨.`, en: `Routine comms check: the "all clear" reply is timestamped before the request. Logged as all clear.` },
    outcomes: [{ p: 100, effects: { mind: -1, exposure: 1 } }] },
  { id: 'common.late_night_meal', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `마감 전날 야근. 야식 신청은 자정에 승인되고 음식은 새벽 세 시에 도착함.`, en: `Late night before a deadline. The meal request is approved at midnight. The meal arrives at three.` },
    outcomes: [{ p: 100, effects: { health: -2, mind: -1 } }] },
  { id: 'common.kind_word', kind: 'minor', roles: STAFF, weight: 10, once: false, sources: [],
    text: { ko: `동료가 복도에서 "그 보고서 괜찮더라"라고 함. 이 기지에서 가장 긴 칭찬임.`, en: `A colleague says "that report was fine." The longest compliment this Site has on record.` },
    outcomes: [{ p: 100, effects: { mind: 3, trust: 1 } }] },
  { id: 'common.follow_up_visit', kind: 'minor', roles: STAFF, when: { flags: ['injured'] }, weight: 20, once: false, sources: [],
    text: { ko: `의무실 재진 일정이 잡힘. 처치는 간단했고 처방전에는 "휴식"이라고만 적힘.`, en: `Follow-up visit at the clinic. Treatment was simple. The prescription reads "rest."` },
    outcomes: [{ p: 100, effects: { health: 5 }, clearFlags: ['injured'] }] },
  { id: 'common.silent_coffee', kind: 'minor', roles: STAFF, when: { stats: { mind: { max: 40 } } }, weight: 15, once: false, sources: [],
    text: { ko: `동료가 말없이 커피를 건네고 사라짐. 컵에는 "힘내세요"라고 적혀 있음.`, en: `A colleague hands over a coffee without a word and leaves. The cup says "Hang in there."` },
    outcomes: [{ p: 100, effects: { mind: 5 } }] },
  // 정신이 한계에 가까우면 작은 위안으로는 버티기 어렵다는 기록을 남긴다(수치는 그대로).
  { id: 'common.no_rest', kind: 'minor', roles: ['dclass', ...STAFF, 'o5'], when: { stats: { mind: { max: 15 } } }, weight: 30, once: false, sources: [],
    text: { ko: `잠을 자도 피로가 풀리지 않음. 같은 줄을 세 번 읽고서야 다음 줄로 넘어감.`, en: `Sleep no longer clears the fatigue. The same line takes three readings before the next one.` },
    outcomes: [{ p: 100 }] },
  // 심리 평가에서 의도를 되물어 연기된 뒤의 후속. 시점은 못 박지 않는다.
  { id: 'common.psych_rescheduled', kind: 'minor', roles: STAFF, when: { flags: ['common.psych_postponed'] }, weight: 40, once: false, sources: [],
    text: { ko: `연기됐던 심리 평가가 열림. 평가관이 지난번에 설명한 의도를 한 장으로 요약해 옴.`, en: `The postponed psych evaluation takes place. The assessor brings a one-page summary of last time's explanation.` },
    outcomes: [
      { p: 70, text: { ko: `이번에는 질문 없이 답함. 전 문항 정상 판정.`, en: `No questions this time. All items normal.` }, effects: { mind: 3 }, clearFlags: ['common.psych_postponed'] },
      { p: 30, text: { ko: `"이번에는 묻지 않음"이라는 소견이 붙음.`, en: `A note is added: "did not ask this time."` }, effects: { mind: -2 }, clearFlags: ['common.psych_postponed'] } ] },

  // ── 직원 5종 공용 큰 사건 ──
  { id: 'common.psych_eval', kind: 'major', roles: STAFF, when: { notFlags: ['common.psych_postponed'] }, weight: 10, once: false, sources: [],
    title: { ko: `정기 심리 평가`, en: `Routine Psych Evaluation` },
    text: { ko: `분기 정기 심리 평가. 평가관은 "솔직히 답해도 불이익은 없음"이라 하나, 같은 문장이 양식 하단에 작은 글씨로도 인쇄되어 있음.`, en: `Quarterly psychological evaluation. The assessor promises no consequences for honest answers. The same promise is printed at the bottom of the form, in very small type.` },
    choices: [
      { id: 'honest', label: { ko: `솔직하게 답한다`, en: `Answer honestly` }, outcomes: [
        { p: 70, text: { ko: `평가관이 고개를 끄덕이며 휴식을 권고함. 권고서는 받아 둠.`, en: `The assessor nods and recommends rest. A recommendation slip is issued.` }, effects: { mind: 12 } },
        { p: 30, text: { ko: `"요주의 관찰" 칸에 표시됨. 사유는 기재되지 않음.`, en: `Marked in the "watch closely" box. No reason is given.` }, effects: { mind: 4, trust: -5 }, setFlags: ['watched'] } ] },
      { id: 'textbook', label: { ko: `모범 답안으로 답한다`, en: `Give the textbook answers` }, outcomes: [
        { p: 80, text: { ko: `전 문항 정상 판정. 평가관은 답이 교본과 일치한다는 점을 언급하지 않음.`, en: `All items normal. The assessor does not mention the answers match the manual word for word.` }, effects: { trust: 5, mind: -3 } },
        { p: 20, text: { ko: `"지나치게 정상"이라는 소견이 붙음. 재평가가 예정됨.`, en: `Note added: "excessively normal." Re-evaluation scheduled.` }, effects: { mind: -5 }, setFlags: ['watched'] } ] },
      { id: 'ask_why', label: { ko: `질문의 의도를 되묻는다`, en: `Ask what the questions are for` }, outcomes: [
        { p: 100, text: { ko: `평가관이 의도를 설명하는 데 20분을 씀. 평가는 연기되고 새 일정은 추후 통보하기로 함.`, en: `The assessor spends twenty minutes explaining. The evaluation is postponed; a new date will follow.` }, effects: { mind: 6, trust: -3 }, setFlags: ['common.psych_postponed'] } ] },
    ] },
  { id: 'common.breach_alarm', kind: 'major', roles: STAFF, when: { notFlags: ['common.alarm_seen'] }, weight: 10, once: false, sources: [],
    title: { ko: `격리 위반 경보`, en: `Containment Breach Alarm` },
    text: { ko: `{site:은} 전역에 격리 위반 경보가 울림. 구역은 예비 격리실로 표시됨. 방송은 "훈련이 아님"을 두 번 반복함.`, en: `Containment breach alarm across {site}. The zone is marked as a spare containment cell. The PA states twice that this is not a drill.` },
    choices: breachChoices('common.alarm_seen') },
  // 두 번째 경보부터는 지난번과 다른 점을 한 줄 보여 준다(같은 선택지).
  { id: 'common.breach_alarm_again', kind: 'major', roles: STAFF, when: { flags: ['common.alarm_seen'], notFlags: ['common.alarm_twice'] }, weight: 10, once: false, sources: [],
    title: { ko: `다시 울린 경보`, en: `The Alarm, Again` },
    text: { ko: `{site} 전역에 다시 격리 위반 경보가 울림. 이번에 표시된 구역은 지난번 예비 격리실이 아니라 {{2|직원 식당 옆 복도}}임. 방송은 이번에도 "훈련이 아님"을 두 번 반복함.`, en: `The breach alarm sounds across {site} again. This time the marked zone is not the spare cell from last time but {{2|the corridor by the staff canteen}}. The PA again states twice that this is not a drill.` },
    choices: breachChoices('common.alarm_twice') },
  { id: 'common.breach_alarm_more', kind: 'major', roles: STAFF, when: { flags: ['common.alarm_twice'] }, weight: 8, once: false, sources: [],
    title: { ko: `또 울린 경보`, en: `Another Alarm` },
    text: { ko: `{site} 전역에 또 격리 위반 경보가 울림. 이번 방송은 "훈련이 아님"을 지난번보다 한 번 더 반복함. 복도에서 누군가 소리 내어 횟수를 세고 있음.`, en: `Another breach alarm across {site}. This time the PA says "not a drill" once more than last time. Someone in the corridor is counting out loud.` },
    choices: breachChoices(null) },
  { id: 'common.amnestic_mixup', kind: 'major', roles: STAFF, weight: 10, once: false, sources: [],
    title: { ko: `기억소거제 보관 사고`, en: `Amnestic Mix-Up` },
    text: { ko: `기억소거제 보관함의 라벨이 서로 바뀐 것이 확인됨. 지난주 투여분이 어느 쪽이었는지 기록이 불확실함.`, en: `Labels on two amnestic vials were swapped. Records can no longer show which was used in last week's batch.` },
    choices: [
      { id: 'report', label: { ko: `즉시 보고한다`, en: `Report it at once` }, outcomes: [
        { p: 80, text: { ko: `재고 전수 조사에 사흘이 걸림. 사고는 "경미"로 분류됨.`, en: `A full stock check takes three days. Incident classed "minor."` }, effects: { trust: 8, mind: -4 } },
        { p: 20, text: { ko: `경위서에 대한 경위서가 요구됨. 마감은 일주일임.`, en: `A report on the report is required. Deadline: one week.` }, effects: { mind: -8, trust: 3 } } ] },
      { id: 'fix_quietly', label: { ko: `조용히 라벨을 바로잡는다`, en: `Quietly fix the labels` }, outcomes: [
        { p: 60, text: { ko: `라벨을 맞추고 아무에게도 알리지 않음. 오후 내내 말수가 줄었음.`, en: `Labels corrected, nobody told. Unusually quiet for the rest of the afternoon.` }, effects: { mind: -5 } },
        { p: 40, text: { ko: `다음 점검에서 정정 흔적이 발견됨. 경위서 제출이 요구됨.`, en: `The next inspection spots the correction. A written account is required.` }, effects: { trust: -10 }, setFlags: ['reprimanded'] } ] },
      { id: 'hand_off', label: { ko: `재고 담당에게 넘긴다`, en: `Hand it to the stock officer` }, outcomes: [
        { p: 100, text: { ko: `담당자가 맡아 처리함. 보고서에서 이름이 빠지고 부담도 빠짐.`, en: `The stock officer takes over. {name} drops off the report, and so does the burden.` }, effects: { mind: 5 } } ] },
    ] },
  { id: 'common.leave_request', kind: 'major', roles: STAFF, when: { notFlags: ['common.leave_taken'] }, weight: 10, once: false, sources: [],
    title: { ko: `휴가 신청`, en: `Leave Request` },
    text: { ko: `닷새짜리 휴가 신청서가 몇 년 만에 결재 단계에 올라옴. 결재자가 "정말 쓰실 건가요?"라고 되물음.`, en: `A five-day leave request, the first in years, reaches the approver. The approver asks, "Do you actually intend to take it?"` },
    choices: leaveChoices() },
  // 한 번 휴가를 다녀오면 "몇 년 만에"가 맞지 않으므로 다음 신청서는 이 글로 나온다(같은 선택지).
  { id: 'common.leave_request_again', kind: 'major', roles: STAFF, when: { flags: ['common.leave_taken'] }, weight: 10, once: false, sources: [],
    title: { ko: `다시 낸 휴가 신청`, en: `Leave Request, Again` },
    text: { ko: `닷새짜리 휴가 신청서가 다시 결재 단계에 올라옴. 결재자가 지난번 휴가 기록부터 찾아본 뒤 "이번에도 쓰실 건가요?"라고 되물음.`, en: `Another five-day leave request reaches the approver, who looks up the last one before asking, "Do you intend to take this one too?"` },
    choices: leaveChoices() },
  { id: 'common.cover_story', kind: 'major', roles: STAFF, when: { notFlags: ['common.family_called'] }, weight: 10, once: false, sources: [],
    title: { ko: `가족에게 둘러대기`, en: `The Cover Story` },
    text: { ko: `가족이 전화로 "무슨 일을 하는지 한 번만이라도 말해 달라"고 함. 위장 신분 안내서에 이 상황의 예시 문장이 있음.`, en: `A relative asks on the phone what the job actually is, just once. The cover-story manual has a sample sentence for exactly this.` },
    choices: [
      { id: 'script', label: { ko: `안내서 문장대로 답한다`, en: `Use the manual's sentence` }, outcomes: [
        { p: 80, text: { ko: `통화는 무난히 끝남. 가족은 "회사가 바쁜가 보다"라고 함.`, en: `The call ends smoothly. The relative concludes that the company must be busy.` }, effects: { mind: -5, trust: 3 }, setFlags: ['common.family_called'] },
        { p: 20, text: { ko: `문장이 어색하다는 지적을 받음. 통화는 짧게 끝남.`, en: `"That sounded rehearsed." The call ends early.` }, effects: { mind: -8 }, setFlags: ['common.family_called'] } ] },
      { id: 'vague', label: { ko: `모호하게 답한다`, en: `Keep it vague` }, outcomes: [
        { p: 60, text: { ko: `"연구 관련 행정직"이라 둘러댐. 가족이 더 묻지 않아 조금 아쉬움.`, en: `"Research administration," says {name}. The family doesn't ask more, which stings a little.` }, effects: { mind: -2 }, setFlags: ['common.family_called'] },
        { p: 40, text: { ko: `대화가 길어져 명절 약속까지 잡힘. 기분이 나아짐.`, en: `The talk runs long and ends with holiday plans. Spirits lifted.` }, effects: { mind: 10 }, setFlags: ['common.family_called', 'common.holiday_plans'] } ] },
      { id: 'near_truth', label: { ko: `진실에 가깝게 말한다`, en: `Say something near the truth` }, outcomes: [
        { p: 70, text: { ko: `"세상에서 안 보이는 쪽 일"이라 말함. 가족은 농담으로 받아 줌.`, en: `"Work on the side of the world nobody sees." The relative takes it as a joke.` }, effects: { mind: 8, exposure: 3 }, setFlags: ['common.family_called'] },
        { p: 30, text: { ko: `통화 기록이 감사팀에 표시됨. "경미한 위반"으로 분류됨.`, en: `The call log is flagged by Audit. Classified as a "minor violation."` }, effects: { trust: -8 }, setFlags: ['watched', 'common.family_called'] } ] },
    ] },
  // 첫 통화 뒤의 전화. 같은 질문을 되풀이하지 않고, 명절 약속은 다음 통화가 이어받는다.
  { id: 'common.cover_story_again', kind: 'major', roles: STAFF, when: { flags: ['common.family_called'], notFlags: ['common.holiday_plans'] }, weight: 8, once: false, sources: [],
    title: { ko: `또 걸려 온 전화`, en: `Another Call Home` },
    text: { ko: `가족에게서 또 전화가 옴. 이번에는 묻지 않고 "아직 그 회사 다니지?"라고만 함. 안내서의 예시 문장은 지난번과 같음.`, en: `Family calls again. This time there is no question, just: "Still at that company?" The manual's sample sentence has not changed.` },
    choices: [
      { id: 'script', label: { ko: `안내서 문장대로 답한다`, en: `Use the manual's sentence` }, outcomes: [
        { p: 70, text: { ko: `"응, 그 회사"로 통화가 끝남. 지난번 통화보다 짧았음.`, en: `"Yes, same company." The call is shorter than the last one.` }, effects: { mind: -4, trust: 2 } },
        { p: 30, text: { ko: `가족이 "그 말, 지난번에도 똑같이 했어"라고 함.`, en: `"You said exactly that last time," the relative notes.` }, effects: { mind: -7 } } ] },
      { id: 'listen', label: { ko: `가족의 근황을 묻는다`, en: `Ask how they are` }, outcomes: [
        { p: 70, text: { ko: `조카가 입학했고 집 앞 길이 넓어졌다고 함. 메모해 둠.`, en: `A nephew has started school, and the road outside the house has been widened. Noted down.` }, effects: { mind: 7 } },
        { p: 30, text: { ko: `근황을 듣다 대화가 길어져 명절 약속까지 잡힘.`, en: `Catching up runs long and ends with holiday plans.` }, effects: { mind: 8 }, setFlags: ['common.holiday_plans'] } ] },
      { id: 'near_truth', label: { ko: `진실에 가깝게 말한다`, en: `Say something near the truth` }, outcomes: [
        { p: 70, text: { ko: `"요즘은 서류가 많은 쪽"이라 말함. 거짓말은 아님.`, en: `"Lots of paperwork lately," says {name}. Not a lie.` }, effects: { mind: 5, exposure: 2 } },
        { p: 30, text: { ko: `통화 기록이 감사팀에 표시됨. 지난 통화 기록도 함께 첨부됨.`, en: `Audit flags the call. The previous call log is attached as well.` }, effects: { trust: -8 }, setFlags: ['watched'] } ] },
    ] },
  { id: 'common.cover_story_holiday', kind: 'major', roles: STAFF, when: { flags: ['common.holiday_plans'] }, weight: 14, once: false, sources: [],
    title: { ko: `명절 약속`, en: `The Holiday Plans` },
    text: { ko: `가족이 전화로 "지난 명절엔 결국 못 왔잖아"라며 말을 꺼냄. 이번 명절 근무표는 아직 나오지 않음.`, en: `"You never made it last holiday," the relative begins. This year's holiday roster is not out yet.` },
    choices: [
      { id: 'promise', label: { ko: `이번엔 꼭 가겠다고 한다`, en: `Promise to come this time` }, outcomes: [
        { p: 55, text: { ko: `근무표가 나옴. 그날은 비번임. 명절을 가족과 보내고 돌아옴.`, en: `The roster comes out: a day off. The holiday is spent with family.` }, effects: { mind: 14, health: 4 }, clearFlags: ['common.holiday_plans'] },
        { p: 45, text: { ko: `근무표가 나옴. 그날은 당직임. 사과 전화는 안내서 문장으로 함.`, en: `The roster comes out: on duty that day. The apology call uses the manual's sentence.` }, effects: { mind: -8 }, clearFlags: ['common.holiday_plans'] } ] },
      { id: 'swap', label: { ko: `동료에게 근무 교대를 부탁한다`, en: `Ask a colleague to swap shifts` }, outcomes: [
        { p: 70, text: { ko: `동료가 근무를 바꿔 줌. 대가는 다음 명절 당직임.`, en: `A colleague swaps. The price is next holiday's shift.` }, effects: { mind: 10, trust: -2 }, clearFlags: ['common.holiday_plans'] },
        { p: 30, text: { ko: `교대 신청서가 반려됨. 사유는 "명절 인력 부족"임.`, en: `The swap request is denied: "holiday staffing shortage."` }, effects: { mind: -6 }, clearFlags: ['common.holiday_plans'] } ] },
      { id: 'gift', label: { ko: `선물만 보낸다`, en: `Send a gift instead` }, outcomes: [
        { p: 100, text: { ko: `택배를 보냄. 보낸 사람 칸에는 위장 회사 이름이 찍힘.`, en: `A parcel goes out. The sender line shows the cover company's name.` }, effects: { mind: 3 }, clearFlags: ['common.holiday_plans'] } ] },
    ] },
  { id: 'common.empty_desk', kind: 'major', roles: STAFF, when: { minTurn: 4 }, weight: 8, once: false, sources: [],
    title: { ko: `비어 있는 책상`, en: `The Empty Desk` },
    text: { ko: `매일 같은 시각에 커피를 가져가던 동료의 책상이 비어 있음. 명패는 그대로이고 인사 시스템은 "현재 상태: 해당 없음"을 표시함.`, en: `A colleague who took coffee at the same hour every day has an empty desk. The nameplate remains. HR shows "status: not applicable."` },
    choices: [
      { id: 'ask_hr', label: { ko: `인사팀에 문의한다`, en: `Ask HR` }, outcomes: [
        { p: 45, text: { ko: `"문의하신 인물은 존재 확인 불가"라는 회신이 옴. 문체는 정중했음.`, en: `Reply: "The person you mention cannot be confirmed." Courteously worded.` }, effects: { mind: -8, exposure: 3 } },
        { p: 35, text: { ko: `"전출"이라는 한 줄 회신이 옴. 전출지는 비공개임.`, en: `A one-line reply: "transferred." Destination withheld.` }, effects: { mind: -2, trust: 2 } },
        { p: 20, text: { ko: `문의가 기록으로 남음. 상급자가 면담을 요청함.`, en: `The query is logged. A supervisor requests a talk.` }, effects: { trust: -4 }, setFlags: ['watched'] } ] },
      { id: 'tidy', label: { ko: `책상을 정리해 둔다`, en: `Tidy the desk` }, outcomes: [
        { p: 100, text: { ko: `서랍에서 커피 정산표가 나옴. 마지막 줄은 본인이 낼 차례였음.`, en: `A coffee tab sheet turns up in a drawer. The last line says it was {name}'s turn to pay.` }, effects: { mind: -3, trust: 3 } } ] },
      { id: 'leave_it', label: { ko: `그대로 둔다`, en: `Leave it as is` }, outcomes: [
        { p: 100, text: { ko: `명패는 그대로 둠. 한 달 뒤 누군가 먼지를 닦아 둠.`, en: `The nameplate stays. A month later someone dusts it.` }, effects: { mind: 3 } } ] },
    ] },
  { id: 'common.job_offer', kind: 'major', roles: STAFF, when: { minTurn: 8 }, weight: 6, once: true, sources: [],
    title: { ko: `이직 제안`, en: `A Job Offer` },
    text: { ko: `행사장에서 외부 회사 담당자가 명함을 건넴. 연봉은 두 배이고, 근무지에 지하층이 없다는 점을 특히 강조함.`, en: `At a conference, a recruiter from an outside company offers double the salary and makes a point of mentioning there is no basement.` },
    choices: [
      { id: 'return_card', label: { ko: `명함을 돌려준다`, en: `Hand the card back` }, outcomes: [
        { p: 100, text: { ko: `담당자는 아쉬운 듯 웃음. 대화는 "지인과 잡담"으로 보고됨.`, en: `The recruiter smiles ruefully. The talk is reported as "chat with an acquaintance."` }, effects: { trust: 5, mind: -2 } } ] },
      { id: 'report', label: { ko: `제안을 보고한다`, en: `Report the offer` }, outcomes: [
        { p: 70, text: { ko: `보안팀이 명함을 수거함. 회사의 정체는 알려 주지 않음.`, en: `Security collects the card. The company's identity is not shared.` }, effects: { trust: 8 } },
        { p: 30, text: { ko: `보고서가 "과잉 대응"으로 반송됨. 이유는 조금 불분명함.`, en: `Report returned as "overreaction." The reasoning is a little unclear.` }, effects: { trust: -2, mind: -4 } } ] },
      { id: 'accept', label: { ko: `제안을 수락한다`, en: `Accept the offer` }, outcomes: [
        { p: 60, adj: [{ if: { traits: ['loyal'] }, add: -25 }], text: { ko: `퇴사 서류 없이 출입증만 책상에 놓임. 이후 재단 관리망 이탈이 확인됨.`, en: `The badge is left on the desk, no resignation papers. Subject later confirmed outside Foundation oversight.` }, end: 'DESERTED' },
        { p: 40, adj: [{ if: { traits: ['loyal'] }, add: 25 }], text: { ko: `면담은 감사팀의 시험이었음. 수락 의사만으로 징계 대상이 됨.`, en: `The interview was an Audit test. Willingness alone is grounds for discipline.` }, effects: { trust: -15 }, setFlags: ['reprimanded', 'watched', 'common.offer_test'] } ] },
    ] },
  { id: 'common.internal_audit', kind: 'major', roles: STAFF, when: { flags: ['reprimanded'], notFlags: ['common.offer_test'] }, weight: 20, once: false, sources: [],
    title: { ko: `내부 감사`, en: `Internal Audit` },
    text: { ko: `내부 감사팀이 징계 이력을 이유로 업무 기록 열람을 요청함. 요청서의 첨부 목록은 요청서 본문보다 두 배 김.`, en: `Internal Audit requests {name}'s work records, citing past disciplinary action. The attachment list is twice as long as the request.` },
    choices: [
      { id: 'all', label: { ko: `자료를 전부 제출한다`, en: `Submit everything` }, outcomes: [
        { p: 80, text: { ko: `사흘간 검토 후 "특이사항 없음" 확인. 징계 이력은 말소됨.`, en: `Three days of review, then "no findings." The disciplinary entry is struck.` }, effects: { trust: 10, mind: -5 }, clearFlags: ['reprimanded'] },
        { p: 20, text: { ko: `사소한 오류 두 건이 지적됨. 정정 후 감사는 종결됨.`, en: `Two minor errors noted. Corrected, and the audit is closed.` }, effects: { trust: 2, mind: -6 } } ] },
      { id: 'selected', label: { ko: `필요한 것만 제출한다`, en: `Submit only what is required` }, outcomes: [
        { p: 50, text: { ko: `요청 범위 내라 수용됨. 감사는 보류로 이월됨.`, en: `Accepted as within scope. The audit rolls over, pending.` }, effects: { mind: -3 } },
        { p: 50, text: { ko: `누락 항목에 대해 추가 소명이 요청됨.`, en: `Further explanation is requested for the omitted items.` }, effects: { trust: -8, mind: -4 } } ] },
      { id: 'extension', label: { ko: `정리 시간을 요청한다`, en: `Request time to organise` }, outcomes: [
        { p: 100, text: { ko: `열흘 연장이 승인됨. 열흘간 서류함이 눈에 띄게 반듯해짐.`, en: `Ten days granted. The filing cabinet has never looked better.` }, effects: { mind: -2, trust: 3 } } ] },
    ] },
  // 이직 제안(감사팀 시험)으로 받은 징계를 감사가 다시 꺼낼 때. 어떤 건인지 제목을 보여 준다.
  { id: 'common.internal_audit_offer', kind: 'major', roles: STAFF, when: { flags: ['reprimanded', 'common.offer_test'] }, weight: 20, once: false, sources: [],
    title: { ko: `내부 감사: 채용 제안 건`, en: `Internal Audit: The Offer` },
    text: { ko: `내부 감사팀이 징계 이력 "외부 채용 제안 수락 의사 표명 건"을 이유로 업무 기록 열람을 요청함. 첨부 목록 첫 줄은 그때 받은 명함의 사본임.`, en: `Internal Audit requests {name}'s work records, citing the disciplinary entry "expressed intent to accept an outside offer." The first attachment is a copy of that business card.` },
    choices: [
      { id: 'all', label: { ko: `자료를 전부 제출한다`, en: `Submit everything` }, outcomes: [
        { p: 80, text: { ko: `사흘간 검토 후 "특이사항 없음" 확인. 채용 제안 건의 징계 이력은 말소됨.`, en: `Three days of review, then "no findings." The entry on the offer is struck.` }, effects: { trust: 10, mind: -5 }, clearFlags: ['reprimanded', 'common.offer_test'] },
        { p: 20, text: { ko: `제안 이후의 외부 통화 기록까지 검토됨. 사소한 오류 두 건을 정정하고 종결됨.`, en: `Outside calls since the offer are reviewed too. Two minor errors are corrected, and the audit closes.` }, effects: { trust: 2, mind: -6 }, clearFlags: ['common.offer_test'] } ] },
      { id: 'selected', label: { ko: `필요한 것만 제출한다`, en: `Submit only what is required` }, outcomes: [
        { p: 50, text: { ko: `요청 범위 내라 수용됨. 명함 사본은 감사 기록에 남음.`, en: `Accepted as within scope. The card copy stays in the audit file.` }, effects: { mind: -3 }, clearFlags: ['common.offer_test'] },
        { p: 50, text: { ko: `"그 회사와의 이후 접촉 여부"에 대한 추가 소명이 요청됨.`, en: `Further explanation is requested: "any later contact with that company."` }, effects: { trust: -8, mind: -4 }, clearFlags: ['common.offer_test'] } ] },
      { id: 'extension', label: { ko: `정리 시간을 요청한다`, en: `Request time to organise` }, outcomes: [
        { p: 100, text: { ko: `열흘 연장이 승인됨. 그동안 그 명함을 어디에 두었는지 떠올리려 애씀.`, en: `Ten days granted, spent trying to remember where that card ended up.` }, effects: { mind: -2, trust: 3 }, clearFlags: ['common.offer_test'] } ] },
    ] },
  { id: 'common.commendation', kind: 'major', roles: STAFF, weight: 8, once: false, sources: [],
    title: { ko: `분기 표창 후보`, en: `Commendation Candidate` },
    text: { ko: `지난 분기에 동료와 둘이 나눠 맡은 부서 문서 보존 기한 정리 건이 우수 사례로 추천됨. 추천서에는 {name} 이름만 올라 있음. 표창장 서식은 있으나 인쇄용 잉크는 없다고 함.`, en: `Last quarter's records-retention cleanup, split between {name} and a colleague, is recommended as an example of good work. Only {name} is named on the nomination. The certificate template exists. The printer ink does not.` },
    choices: [
      { id: 'accept', label: { ko: `표창을 받는다`, en: `Accept the award` }, outcomes: [
        { p: 100, text: { ko: `약식 시상식이 열림. 표창장은 복사지에 출력되었고 서명은 직접 해야 했음.`, en: `A short ceremony. The certificate is printed on copy paper. The recipient is asked to sign it as well.` }, effects: { trust: 10, mind: 6 }, setFlags: ['commended'] } ] },
      { id: 'decline', label: { ko: `사양한다`, en: `Decline` }, outcomes: [
        { p: 100, text: { ko: `사양서가 접수됨. 사양서에도 결재가 필요하다는 점이 확인됨.`, en: `Declination filed. It, too, requires approval.` }, effects: { mind: -2, trust: 3 } } ] },
      { id: 'share', label: { ko: `동료에게 공을 돌린다`, en: `Credit a colleague` }, outcomes: [
        { p: 70, text: { ko: `동료 이름으로 표창이 수여됨. 감사 쪽지에 커피 쿠폰이 끼워져 있었음.`, en: `The award goes to the colleague. The thank-you note has a coffee voucher in it.` }, effects: { mind: 6, trust: 4 } },
        { p: 30, text: { ko: `두 사람 이름이 한 장에 인쇄됨. 글자 크기는 서로 달랐음.`, en: `Both names are printed on one certificate, in different font sizes.` }, effects: { mind: 4, trust: 6 }, setFlags: ['commended'] } ] },
    ] },
  { id: 'common.violation_notice', kind: 'major', roles: STAFF, weight: 8, once: false, sources: [],
    title: { ko: `절차 위반 통지`, en: `Procedural Violation Notice` },
    text: { ko: `출입 기록에서 서명 누락이 한 건 발견됨. 위반 통지서는 이미 작성되어 있었고 이름란만 비어 있었음.`, en: `One missing signature found in the access log. The violation notice was already drafted. Only the name line was blank.` },
    choices: [
      { id: 'appeal', label: { ko: `이의를 제기한다`, en: `File an appeal` }, outcomes: [
        { p: 50, text: { ko: `이의가 받아들여져 통지서가 철회됨. 철회 통지서가 별도로 발행됨.`, en: `Appeal upheld; the notice is withdrawn. A notice of withdrawal is issued separately.` }, effects: { trust: 3, mind: -4 } },
        { p: 50, text: { ko: `이의가 기각됨. 기각 사유는 "서식 오류"였음.`, en: `Appeal rejected. Reason given: "form error."` }, effects: { trust: -8, mind: -4 }, setFlags: ['reprimanded'] } ] },
      { id: 'accept', label: { ko: `그대로 수용한다`, en: `Accept it` }, outcomes: [
        { p: 100, text: { ko: `구두 경고로 마무리됨. 경고는 서면으로도 남음.`, en: `Closed with a verbal warning. The warning is also in writing.` }, effects: { trust: -4, mind: -1 }, setFlags: ['reprimanded'] } ] },
      { id: 'explain', label: { ko: `경위서를 쓴다`, en: `Write an account` }, outcomes: [
        { p: 100, text: { ko: `경위서 두 쪽으로 종결됨. 분량이 적절하다는 평가를 받음.`, en: `Closed after a two-page account. The length is judged appropriate.` }, effects: { mind: -4, trust: 2 } } ] },
    ] },
  { id: 'common.transit_lost', kind: 'major', roles: STAFF, when: { minTurn: 6 }, weight: 4, once: false, sources: [],
    title: { ko: `출장 중 신호 두절`, en: `Transit Signal Lost` },
    text: { ko: `타 기지 출장길에 수송 차량의 위치 신호가 끊김. 마지막 위치는 관제에 전송되었음. 무전기에서는 아직 보내지 않은 도착 보고가 먼저 들려옴. 기사는 우회로가 더 빠르다고 함. 지도에 없는 도로임.`, en: `On a transfer to another Site, the vehicle tracker goes dark. The last position did reach control. Over the radio comes an arrival report nobody has sent yet. The driver says a detour is faster. The road is not on the map.` },
    choices: [
      { id: 'planned_route', label: { ko: `지정 경로로 간다`, en: `Keep to the planned route` }, outcomes: [
        { p: 94, text: { ko: `신호가 복구됨. 도착이 한 시간 늦어 사유서가 필요함.`, en: `Signal restored. One hour late; an explanation is needed.` }, effects: { mind: -3 } },
        { p: 6, text: { ko: `지정 경로 위에서 신호가 다시 끊김. 마지막 교신은 그 도착 보고였음. 이후 수송 기록이 없음.`, en: `Signal lost again on the planned route. The last transmission was that same arrival report. No transit record after that point.` }, end: 'MIA' } ] },
      { id: 'detour', label: { ko: `우회로로 간다`, en: `Take the detour` }, outcomes: [
        { p: 60, text: { ko: `우회로는 실제로 빨랐음. 도착 시각이 출발 시각과 같았음.`, en: `The detour really was faster. Arrival time matched departure time.` }, effects: { exposure: 5, mind: -4 } },
        { p: 25, text: { ko: `우회로 끝에서 주유소를 만나 급유 후 복귀함.`, en: `A fuel station at the end of the detour. Refuelled and returned.` }, effects: { mind: 2 } },
        { p: 15, text: { ko: `수송 차량이 목적지에 도착하지 않음. 수색은 규정 기간 뒤 중단됨.`, en: `The vehicle never reaches its destination. Search suspended after the mandated period.` }, end: 'MIA' } ] },
      { id: 'wait', label: { ko: `제자리에서 대기한다`, en: `Wait where you are` }, outcomes: [
        { p: 100, text: { ko: `두 시간 뒤 전송된 위치로 수색 차량이 도착함. 기사는 우회로 얘기를 다시 꺼내지 않음.`, en: `Two hours later a search vehicle arrives at the transmitted position. The driver does not mention the detour again.` }, effects: { mind: -3, trust: 2 } } ] },
    ] },
  { id: 'common.observation_notice', kind: 'major', roles: STAFF, when: { flags: ['watched'] }, weight: 20, once: false, sources: [],
    title: { ko: `관찰 대상 통보`, en: `Notice of Observation` },
    text: { ko: `인사팀이 "행동 패턴 확인"을 이유로 관찰 기간을 통보함. 기간은 "충분할 때까지"이고 종료 조건은 비공개임.`, en: `HR gives notice of an observation period for "behavioural pattern review." Duration: "until sufficient." End conditions undisclosed.` },
    choices: [
      { id: 'carry_on', label: { ko: `평소처럼 지낸다`, en: `Carry on as usual` }, outcomes: [
        { p: 70, text: { ko: `관찰 기간이 조용히 끝남. 종료 통보는 오지 않았음.`, en: `The observation ends quietly. No notice of ending is sent.` }, effects: { mind: -2 }, clearFlags: ['watched'] },
        { p: 30, text: { ko: `관찰은 계속됨. 복도 감시 카메라가 한 대 늘어난 것 같음.`, en: `Observation continues. There seems to be one more corridor camera.` }, effects: { mind: -5 } } ] },
      { id: 'interview', label: { ko: `면담에 응한다`, en: `Agree to an interview` }, outcomes: [
        { p: 100, text: { ko: `면담 후 "문제없음" 확인서를 받음. 확인서에는 "현재까지"가 붙어 있음.`, en: `After the interview, a "no concerns" letter arrives. The letter adds "as of now."` }, effects: { trust: 6, mind: -3 }, clearFlags: ['watched'] } ] },
      { id: 'demand_reason', label: { ko: `관찰 사유를 따진다`, en: `Demand the reason` }, outcomes: [
        { p: 100, text: { ko: `사유 공개 요청서가 접수됨. 접수 확인서가 관찰 기록에 첨부됨.`, en: `The disclosure request is filed. The filing receipt is attached to the observation record.` }, effects: { trust: -4, mind: -2 } } ] },
    ] },
];
