// 사건: scp (CC BY-SA 3.0)
// 실제 SCP 개체 판(content/anomalies.js)에는 when.anomaly가 없는 시설·서류 소사건 7개만 함께 나오고,
// 나머지는 anomaly: ['original']로 오리지널 개체에게만 나온다.

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp.inside_handle', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    text: {
      ko: '점검 중 격리실 문 안쪽에도 손잡이가 있음이 뒤늦게 발견됨. 작업 지시서가 발부됨.',
      en: 'Maintenance finds the cell door has a handle on the inside too. A work order is opened.',
    },
    outcomes: [
      { p: 50, effects: { trust: 2 } },
      { p: 50 },
    ],
  },
  {
    id: 'scp.badge_photo', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    text: {
      ko: '{codename:은} 출입증 사진을 다시 찍음. 증에는 격리 번호와 "협력 중" 도장이 함께 찍힘.',
      en: '{codename} has the badge photo retaken. The badge carries a containment number and a "cooperating" stamp.',
    },
    outcomes: [
      { p: 70, effects: { mind: 3 } },
      { p: 30 },
    ],
  },
  {
    id: 'scp.effect_reading', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    text: {
      ko: '정기 측정. {codename}의 효과 수치가 어제와 같음. 장비 교체 요청서가 접수됨.',
      en: 'Routine measurement. {codename}\'s effect reads the same as yesterday. A request to replace the instrument is filed.',
    },
    outcomes: [
      { p: 40, effects: { exposure: 2 } },
      { p: 60, effects: { trust: 1 } },
    ],
  },
  {
    id: 'scp.weather_greeting', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    text: {
      ko: '{codename:이} 경비 직원에게 날씨 인사를 건넴. 직원은 일지에 "대화 1회"로 기록함.',
      en: '{codename} greets a guard about the weather. The guard logs it as "one conversation."',
    },
    outcomes: [
      { p: 65, effects: { trust: 2, mind: 1 } },
      { p: 35 },
    ],
  },
  {
    id: 'scp.privilege_renewal', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    text: {
      ko: '특권 목록 갱신 기간. 신청서가 "개체 본인 서명"과 "보호자 서명"을 함께 요구함.',
      en: 'Privilege list renewal. The form requires both the entity\'s signature and a guardian\'s.',
    },
    outcomes: [
      { p: 50, effects: { trust: 2 } },
      { p: 50, effects: { mind: -2 } },
    ],
  },
  {
    id: 'scp.camera_cleaning', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    text: {
      ko: '감시 카메라 렌즈를 청소함. 영상 속 {codename:은} 어제와 같은 자세로 앉아 있음.',
      en: 'The surveillance lens is cleaned. On the new footage {codename} sits exactly as yesterday.',
    },
    outcomes: [
      { p: 60 },
      { p: 40, effects: { mind: 2 } },
    ],
  },
  {
    id: 'scp.breathing_sheet', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    text: {
      ko: '억제 훈련 안내서 배부. 열두 쪽 중 마지막 쪽은 "잘 안 되면 처음부터"임.',
      en: 'Suppression training handout issued. Page twelve reads: "If unsuccessful, return to page one."',
    },
    outcomes: [
      { p: 60, effects: { exposure: -3 } },
      { p: 40, effects: { exposure: -1, mind: -2 } },
    ],
  },
  {
    id: 'scp.season_menu', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    text: {
      ko: '계절이 바뀜. 격리실에 달력은 없으나 급식 메뉴가 알려 줌.',
      en: 'The season turns. The cell has no calendar, but the meal menu keeps count.',
    },
    outcomes: [
      { p: 60, effects: { mind: 3 } },
      { p: 40 },
    ],
  },
  {
    id: 'scp.resignation_note', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    text: {
      ko: '담당 연구원이 사직서를 제출함. 사유란에 "{codename:이} 좋은 대화 상대였음"이라고 적힘.',
      en: 'The assigned researcher resigns. The reason field reads: "{codename} was good company."',
    },
    outcomes: [
      { p: 50, effects: { mind: 3 } },
      { p: 50, effects: { trust: -2 } },
    ],
  },
  {
    id: 'scp.physical', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    text: {
      ko: '건강검진. 의사는 "정상"이라 쓰고 "정상의 기준은 별첨"이라고 덧붙임.',
      en: 'Medical check. The doctor writes "normal," and adds "criteria for normal: see appendix."',
    },
    outcomes: [
      { p: 60, effects: { health: 3 } },
      { p: 40 },
    ],
  },
  {
    id: 'scp.false_alarm', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    text: {
      ko: '오경보 발생. 방송은 "개체 이탈"을 알렸으나 {codename:은} 제 방에 있었음.',
      en: 'False alarm. The announcement reports an entity breach; {codename} is in the cell, reading.',
    },
    outcomes: [
      { p: 45, effects: { trust: 3 } },
      { p: 55, effects: { mind: -2 } },
    ],
  },
  {
    id: 'scp.notes_form', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    text: {
      ko: '면회 일지의 "비고"란은 늘 "특이 사항 없음"임. 이번에는 {{2|{codename}의 효과가 나타난 날}}이 누락됨.',
      en: 'The visit log always says "nothing to report." This time it omits {{2|the day {codename}\'s effect manifested}}.',
    },
    outcomes: [
      { p: 50, effects: { trust: 2 } },
      { p: 50, effects: { exposure: -1 } },
    ],
  },
  {
    id: 'scp.quiet_hour', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    text: {
      ko: '하루 중 감시 없는 시간 한 시간이 승인됨. 명목은 "환경 적응 평가"임.',
      en: 'One unmonitored hour per day is approved, filed as an "environmental adaptation assessment."',
    },
    outcomes: [
      { p: 70, effects: { mind: 3 } },
      { p: 30, effects: { exposure: 2 } },
    ],
  },
  {
    id: 'scp.transfer_form', kind: 'minor', roles: ['scp'], weight: 10, once: false, sources: [],
    text: {
      ko: '{codename}의 격리실 이전 계획이 상신됨. 이전 대상 건물은 {{3|이미 두 번 폐쇄된 곳}}임.',
      en: 'A plan to relocate {codename}\'s cell is submitted. The target building is {{3|one already closed twice}}.',
    },
    outcomes: [
      { p: 50, effects: { trust: 1 } },
      { p: 50, effects: { mind: -2 } },
    ],
  },
  {
    id: 'scp.window_view', kind: 'minor', roles: ['scp'], weight: 8, once: false, sources: [],
    when: { anomaly: ['original'], flags: ['scp.window'] },
    text: {
      ko: '창밖 정원에 봄꽃이 핌. 경비 직원이 꽃 이름을 사전에서 찾아 줌.',
      en: 'Spring flowers bloom in the garden outside the window. A guard looks up their names in a dictionary.',
    },
    outcomes: [
      { p: 80, effects: { mind: 3 } },
      { p: 20, effects: { trust: 2 } },
    ],
  },
  {
    id: 'scp.book_return', kind: 'minor', roles: ['scp'], weight: 8, once: false, sources: [],
    when: { anomaly: ['original'], flags: ['scp.books'] },
    text: {
      ko: '반입 도서 한 권이 연체됨. 도서 담당자가 "연체료는 면제하되 기록은 남긴다"고 함.',
      en: 'A borrowed book is overdue. The librarian waives the fine but keeps the record.',
    },
    outcomes: [
      { p: 60, effects: { mind: 3 } },
      { p: 40, effects: { trust: -1 } },
    ],
  },
  {
    id: 'scp.music_volume', kind: 'minor', roles: ['scp'], weight: 8, once: false, sources: [],
    when: { anomaly: ['original'], flags: ['scp.music'] },
    text: {
      ko: '음악 재생 허용 음량이 "대화 소리 이하"로 정해짐. 옆 구역에서 곡명을 문의해 옴.',
      en: 'Playback is capped at "below conversation level." The next zone over asks for the title.',
    },
    outcomes: [
      { p: 65, effects: { mind: 3 } },
      { p: 35, effects: { trust: 2 } },
    ],
  },

  // ── 큰 사건 ──
  {
    id: 'scp.privilege_list', kind: 'major', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    title: { ko: '특권 목록 신청', en: 'The Privilege List' },
    text: {
      ko: '이번 분기 특권 한 항목을 신청할 수 있음. 재단은 "신청 사유에 변칙성을 쓰지 말 것"이라고 요구함. 신청서는 한 장임.',
      en: 'One privilege may be requested this quarter. The Foundation asks that the application not mention anomalous effects. The form is one page.',
    },
    choices: [
      { id: 'window', label: { ko: '창문을 신청한다', en: 'Request a window' }, outcomes: [
        { p: 70, text: { ko: '창문이 승인됨. 창은 정원을 향하고 유리 두께는 11센티미터임.', en: 'Approved. The window faces a garden. The glass is eleven centimetres thick.' }, effects: { mind: 8, trust: 3 }, setFlags: ['scp.window'] },
        { p: 30, text: { ko: '창문은 보류됨. 대신 사진 한 장이 허용됨. 사진은 {{2|다른 기지의 풍경}}임.', en: 'The window is deferred. A photograph is permitted instead: {{2|a view of another Site}}.' }, effects: { mind: 3 } },
      ] },
      { id: 'books', label: { ko: '책을 신청한다', en: 'Request books' }, outcomes: [
        { p: 80, text: { ko: '도서 목록이 승인됨. 열두 권 중 세 권이 사전 검열됨.', en: 'The reading list is approved. Three of the twelve titles are pre-censored.' }, effects: { mind: 6, trust: 3 }, setFlags: ['scp.books'] },
        { p: 20, text: { ko: '책 한 권의 내용이 {{3|{codename}의 효과와 닮았다는 이유}}로 반려됨.', en: 'One book is rejected as {{3|too close to {codename}\'s effect}}.' }, effects: { mind: 2, trust: 1 }, setFlags: ['scp.books'] },
      ] },
      { id: 'music', label: { ko: '음악을 신청한다', en: 'Request music' }, outcomes: [
        { p: 65, text: { ko: '재생기가 지급됨. 곡 선택은 승인 목록 안에서만 가능함.', en: 'A player is issued. Tracks are limited to the approved list.' }, effects: { mind: 7, exposure: -3 }, setFlags: ['scp.music'] },
        { p: 35, text: { ko: '재생 중 {codename}의 효과가 약하게 반응함. 측정팀이 재생기를 회수함.', en: 'During playback, {codename}\'s effect stirs faintly. Measurement staff retrieve the player.' }, effects: { mind: 2, exposure: 5, trust: -2 } },
      ] },
    ],
  },
  {
    id: 'scp.assist_investigation', kind: 'major', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    title: { ko: '조사 협조 요청', en: 'Request for Assistance' },
    text: {
      ko: '연구팀이 {{2|다른 격리 개체의 반응 원인}}을 찾는 데 {codename}의 협조를 요청함. {{3|요청서에는 위험 평가 항목이 비어 있음}}.',
      en: 'A research team asks {codename} to assist in finding {{2|why another contained entity reacts as it does}}. {{3|The risk assessment field is blank}}.',
    },
    choices: [
      { id: 'full', label: { ko: '능력을 쓰며 적극 협조한다', en: 'Use the effect and assist fully' }, outcomes: [
        { p: 60, text: { ko: '원인이 규명됨. 연구팀이 "예상 외의 도움"이라는 감사 메모를 남김.', en: 'The cause is identified. The team leaves a note: "Unexpectedly helpful."' }, effects: { trust: 12, exposure: 8, mind: -3 } },
        { p: 40, text: { ko: '조사 중 효과가 예상보다 강하게 나옴. 측정 장비 세 대가 교체됨.', en: 'The effect runs stronger than expected. Three instruments are replaced.' }, effects: { trust: 6, exposure: 15, mind: -8 } },
      ] },
      { id: 'limited', label: { ko: '효과 없이 정보만 제공한다', en: 'Share information only' }, outcomes: [
        { p: 70, text: { ko: '정보는 유용했으나 결정적이지는 않음. 요청서가 "부분 이행"으로 종결됨.', en: 'The information is useful but not decisive. The request closes as "partially met."' }, effects: { trust: 5, mind: 2 } },
        { p: 30, text: { ko: '연구팀이 협조를 소극적이라 평가함. 평가서의 사본이 {codename}에게 전달됨.', en: 'The team rates the cooperation as "reserved." A copy of the rating is delivered to {codename}.' }, effects: { trust: -4, mind: -3 } },
      ] },
      { id: 'decline', label: { ko: '위험 평가가 먼저라고 거절한다', en: 'Decline until a risk review exists' }, outcomes: [
        { p: 50, text: { ko: '위험 평가가 새로 작성됨. 작성 비용은 협조 비용보다 높게 책정됨.', en: 'A risk assessment is drawn up. Its cost exceeds the cost of the cooperation.' }, effects: { trust: 3, mind: 5 } },
        { p: 50, text: { ko: '거절 사유가 "비협조"로 분류됨. 이의 신청 양식은 별도 요청이 필요함.', en: 'The refusal is filed as "uncooperative." The appeal form must be requested separately.' }, effects: { trust: -8, mind: -2 } },
      ] },
    ],
  },
  {
    id: 'scp.interview', kind: 'major', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    title: { ko: '정기 면담', en: 'Scheduled Interview' },
    text: {
      ko: '면담 4회차. 면담관이 "오늘은 질문 없이 차만 마시자"고 함. 녹음기는 켜져 있으며, 그 사실은 알려져 있음.',
      en: 'Fourth interview. The interviewer says, "No questions today, just tea." The recorder is on, and both sides know it.',
    },
    choices: [
      { id: 'talk', label: { ko: '마음을 열고 이야기한다', en: 'Speak openly' }, outcomes: [
        { p: 65, text: { ko: '두 시간이 지남. 면담 기록은 "관계 형성 양호"로 요약됨.', en: 'Two hours pass. The record summarises: "rapport developing well."' }, effects: { trust: 8, mind: 6 } },
        { p: 35, text: { ko: '이야기 중 {{3|{codename}의 효과에 관한 한 가지 사실}}이 새로 알려짐. 기록은 별도 봉인됨.', en: 'During the talk, {{3|one new fact about {codename}\'s effect}} comes out. The record is sealed separately.' }, effects: { trust: 4, mind: 3, exposure: 5 } },
      ] },
      { id: 'tea_only', label: { ko: '차만 마시며 말을 아낀다', en: 'Drink the tea and say little' }, outcomes: [
        { p: 100, text: { ko: '차는 식음. 면담관은 "침묵도 자료"라며 기록지를 덮음.', en: 'The tea goes cold. The interviewer closes the file: "silence is data too."' }, effects: { mind: 4, trust: -1 } },
      ] },
      { id: 'ask_outside', label: { ko: '바깥 소식을 묻는다', en: 'Ask about the outside' }, outcomes: [
        { p: 55, text: { ko: '면담관이 규정을 어기지 않는 선에서 도시의 날씨를 알려 줌.', en: 'The interviewer describes the weather in the city, as far as regulations allow.' }, effects: { mind: 8, trust: 3 } },
        { p: 45, text: { ko: '질문이 "탈출 의사 징후"로 기록됨. 면담이 일찍 종료됨.', en: 'The question is noted as a "possible escape indicator." The interview ends early.' }, effects: { mind: -4, trust: -6 }, setFlags: ['watched'] },
      ] },
    ],
  },
  {
    id: 'scp.suppression', kind: 'major', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    title: { ko: '억제 훈련', en: 'Suppression Training' },
    text: {
      ko: '훈련팀이 {codename}의 효과를 낮추는 신규 프로그램을 제안함. 성공하면 감시 인원이 줄지만 {{2|이전 참가 개체 중 한 명은 도중에 중단함}}.',
      en: 'The training team proposes a programme to reduce {codename}\'s effect. If it works, monitoring is eased; {{2|one earlier participant dropped out}}.',
    },
    choices: [
      { id: 'intensive', label: { ko: '집중 과정에 참여한다', en: 'Join the intensive course' }, outcomes: [
        { p: 55, text: { ko: '석 달 만에 효과 수치가 눈에 띄게 낮아짐. 감시 인원이 한 명 줄어듦.', en: 'Within three months the effect reading drops visibly. One monitor is reassigned.' }, effects: { exposure: -18, trust: 5, mind: -6 } },
        { p: 45, text: { ko: '과정 중 효과가 불안정해짐. 훈련은 중단되고 재개 일정이 잡힘.', en: 'The effect destabilises mid-course. Training is paused and rescheduled.' }, effects: { exposure: -4, mind: -10, health: -5 } },
      ] },
      { id: 'light', label: { ko: '기본 과정만 받는다', en: 'Take the basic course only' }, outcomes: [
        { p: 100, text: { ko: '기본 과정이 끝남. 수료증에는 "참가함"이라고만 적힘.', en: 'The basic course ends. The certificate says only: "attended."' }, effects: { exposure: -8, mind: 2 } },
      ] },
      { id: 'skip', label: { ko: '참여하지 않는다', en: 'Decline to participate' }, outcomes: [
        { p: 60, text: { ko: '제안은 철회됨. 효과는 그대로이며, 재단은 변동 없음을 확인함.', en: 'The proposal is withdrawn. The effect is unchanged and the Foundation confirms as much.' }, effects: { mind: 4, trust: -2 } },
        { p: 40, text: { ko: '거부 사유서가 "불성실"로 분류됨. 심사 시 불리한 자료가 될 수 있음.', en: 'The refusal is filed as "insufficient effort." It may count against future reviews.' }, effects: { trust: -7, mind: 1 } },
      ] },
    ],
  },
  {
    id: 'scp.guard_cookie', kind: 'major', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'] },
    title: { ko: '교대 시간의 쿠키', en: 'Cookies at Shift Change' },
    text: {
      ko: '야간 경비 직원이 교대 시간마다 쿠키를 말없이 두고 감. 규정상 외부 음식은 반입 금지 품목임.',
      en: 'A night guard leaves cookies at each shift change without a word. Outside food is against regulations.',
    },
    choices: [
      { id: 'accept', label: { ko: '조용히 받는다', en: 'Accept quietly' }, outcomes: [
        { p: 65, text: { ko: '쿠키는 계속 도착함. 직원의 이름은 모르는 채 안부만 오감.', en: 'The cookies keep arriving. Greetings are exchanged; the guard\'s name is not.' }, effects: { mind: 7, trust: 3 }, setFlags: ['scp.friend'] },
        { p: 35, text: { ko: '반입 사실이 발각됨. 직원은 전출되고 {codename:은} 이유를 모른 채 면담을 받음.', en: 'The smuggling is discovered. The guard is reassigned and {codename} is questioned without being told why.' }, effects: { mind: -6, trust: -4 } },
      ] },
      { id: 'report', label: { ko: '규정대로 보고한다', en: 'Report it by the book' }, outcomes: [
        { p: 100, text: { ko: '직원은 구두 경고를 받음. 이후 교대 시간은 조용해짐.', en: 'The guard gets a verbal warning. Shift changes are quiet afterwards.' }, effects: { trust: 8, mind: -6 } },
      ] },
      { id: 'return', label: { ko: '쿠키를 돌려준다', en: 'Hand them back' }, outcomes: [
        { p: 60, text: { ko: '직원은 고개를 한 번 끄덕이고 돌아감. 다음 날 쪽지 한 장만 놓여 있음.', en: 'The guard nods once and leaves. The next day there is only a note.' }, effects: { mind: 2, trust: 4 } },
        { p: 40, text: { ko: '직원은 쿠키를 가져가지 않고 사라짐. 배식 일지에 쿠키가 한 건 올라 있음.', en: 'The guard does not take them back. The meal log lists one extra item.' }, effects: { mind: -4, trust: 1 } },
      ] },
    ],
  },
  {
    id: 'scp.review_board', kind: 'major', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'], clearance: { max: 1 } },
    title: { ko: '협력 이력 심사', en: 'Cooperation Review' },
    text: {
      ko: '위원회가 {codename}의 협력 이력을 심사함. 등급 상향 안건의 찬반은 3대 3이며, 마지막 의견서는 {codename}의 진술에 달려 있음.',
      en: 'A committee reviews {codename}\'s record of cooperation. The motion to raise clearance is tied 3 to 3; the last opinion depends on {codename}\'s statement.',
    },
    choices: [
      { id: 'record', label: { ko: '협력 기록을 근거로 든다', en: 'Rest on the record' }, outcomes: [
        { p: 50, text: { ko: '상향이 가결됨. 열람 가능한 문서가 한 단계 늘어남.', en: 'The upgrade is approved. One more tier of documents becomes readable.' }, effects: { clearance: 1, trust: 10, mind: 5 } },
        { p: 50, text: { ko: '부결됨. 기록은 충분하나 "관찰 기간이 짧음"이라는 의견이 붙음.', en: 'Rejected. The record is sufficient, but "observation period too short."' }, effects: { trust: 2, mind: -4 } },
      ] },
      { id: 'honest', label: { ko: '약점도 솔직히 진술한다', en: 'State weaknesses frankly' }, outcomes: [
        { p: 55, text: { ko: '진술이 호평을 받아 상향이 가결됨. 서류의 "신뢰"란이 빈칸에서 한 줄로 바뀜.', en: 'The candour wins the vote and the upgrade passes. The "trust" field goes from blank to one line.' }, effects: { clearance: 1, trust: 8, mind: 3, exposure: 3 } },
        { p: 45, text: { ko: '솔직한 진술이 오히려 격리 강화 근거로 인용됨.', en: 'The frank statement is cited as grounds for tighter containment.' }, effects: { clearance: -1, trust: -6, mind: -8 } },
      ] },
      { id: 'skip', label: { ko: '진술을 거부한다', en: 'Decline to testify' }, outcomes: [
        { p: 100, text: { ko: '진술 없이 심사가 종결됨. 현 등급이 유지됨.', en: 'The review closes without a statement. Current clearance stands.' }, effects: { trust: -4, mind: 3 } },
      ] },
    ],
  },
  {
    id: 'scp.open_yard', kind: 'major', roles: ['scp'], weight: 10, once: false, sources: [],
    when: { anomaly: ['original'], clearance: { max: 1 }, stats: { trust: { min: 30 } } },
    title: { ko: '구속 없는 한 시간', en: 'One Hour Unrestrained' },
    text: {
      ko: '재단이 구속 장치 없는 야외 시간을 시험적으로 허가함. 입회 인원은 여섯 명이며, 그중 두 명은 {{3|예비 대응 조}}임.',
      en: 'The Foundation trials an hour outdoors without restraints. Six staff attend; two of them are {{3|the standby response team}}.',
    },
    choices: [
      { id: 'walk', label: { ko: '정해진 구역만 걷는다', en: 'Stay within the marked area' }, outcomes: [
        { p: 70, text: { ko: '한 시간이 아무 일 없이 지남. 평가서에는 "과도하게 모범적"이라고 적힘.', en: 'The hour passes uneventfully. The evaluation reads: "excessively well behaved."' }, effects: { clearance: 1, trust: 12, mind: 8 } },
        { p: 30, text: { ko: '구역 가장자리의 풀에 효과가 미세하게 번짐. 시험은 조기에 종료됨.', en: 'The effect brushes the grass at the edge of the area. The trial ends early.' }, effects: { trust: -3, mind: 3, exposure: 8 } },
      ] },
      { id: 'edge', label: { ko: '경계선 끝까지 가 본다', en: 'Walk to the very edge' }, outcomes: [
        { p: 45, text: { ko: '선 앞에서 멈추고 하늘을 올려다봄. 입회자가 이 장면을 기록에서 뺄지 고민함.', en: 'Stops at the line and looks up at the sky. An attendee wonders whether to log it.' }, effects: { trust: 5, mind: 10 } },
        { p: 55, text: { ko: '경계선을 넘은 것으로 판정됨. 예비 조가 대기 태세로 전환함.', en: 'Judged to have crossed the line. The standby team goes to readiness.' }, effects: { clearance: -1, trust: -10, mind: -5 } },
      ] },
      { id: 'refuse', label: { ko: '실내에 남는다', en: 'Stay indoors' }, outcomes: [
        { p: 100, text: { ko: '시험은 보류됨. 신청서의 "참가 거부" 칸에 체크가 표시됨.', en: 'The trial is postponed. The "participant declined" box is ticked.' }, effects: { mind: 2, trust: -2 } },
      ] },
    ],
  },
  {
    id: 'scp.note_offer', kind: 'major', roles: ['scp'], weight: 8, once: false, sources: [],
    when: { anomaly: ['original'], notFlags: ['scp.tempted'] },
    title: { ko: '식판 아래의 쪽지', en: 'Note Under the Tray' },
    text: {
      ko: '식판 밑에 쪽지가 끼워져 있음. "문은 목요일에 열려 있음. 이유는 묻지 말 것." 필체와 서명은 {{2|재단 내부 서식}}과 같음.',
      en: 'A note is tucked under the meal tray: "The door will be open on Thursday. Do not ask why." The handwriting matches {{2|an internal Foundation form}}.',
    },
    choices: [
      { id: 'report', label: { ko: '즉시 보고한다', en: 'Report it at once' }, outcomes: [
        { p: 80, text: { ko: '보안팀이 조사에 착수함. 쪽지의 필체는 퇴직 직원의 것으로 판명됨.', en: 'Security opens an inquiry. The handwriting belongs to a retired employee.' }, effects: { trust: 12, mind: -4 }, setFlags: ['commended'] },
        { p: 20, text: { ko: '보고는 접수되었으나 쪽지는 분실됨. 보고서에는 "미확인"이라고 기재됨.', en: 'The report is received, but the note is lost. The file says "unverified."' }, effects: { trust: 2, mind: -4 } },
      ] },
      { id: 'keep', label: { ko: '쪽지를 보관한다', en: 'Keep the note' }, outcomes: [
        { p: 100, text: { ko: '쪽지를 베개 밑에 넣음. 목요일까지는 이틀이 남음.', en: 'The note goes under the pillow. Two days remain until Thursday.' }, effects: { mind: -3, trust: -2 }, setFlags: ['scp.tempted'] },
      ] },
      { id: 'destroy', label: { ko: '조용히 폐기한다', en: 'Quietly destroy it' }, outcomes: [
        { p: 70, text: { ko: '쪽지는 사라짐. 목요일에도 문은 평소대로 닫혀 있음.', en: 'The note is gone. On Thursday the door is closed as usual.' }, effects: { mind: 3 } },
        { p: 30, text: { ko: '폐기 장면이 카메라에 찍힘. 해명 요청은 "쪽지가 무엇이었는지"로 시작됨.', en: 'The camera catches the disposal. The request for explanation begins: "What was the note?"' }, effects: { trust: -6, mind: -4 }, setFlags: ['watched'] },
      ] },
    ],
  },
  {
    id: 'scp.open_door', kind: 'major', roles: ['scp'], weight: 14, once: true, sources: [],
    when: { anomaly: ['original'], flags: ['scp.tempted'] },
    title: { ko: '목요일의 문', en: 'Thursday\'s Door' },
    text: {
      ko: '목요일 새벽, 격리실 문의 전자 잠금이 풀려 있음. 복도 카메라는 꺼져 있고 경보는 울리지 않음. 쪽지의 약속은 사실이었음.',
      en: 'Thursday before dawn, the cell door\'s lock stands open. The corridor cameras are off and no alarm sounds. The note kept its word.',
    },
    choices: [
      { id: 'leave', label: { ko: '문을 열고 나간다', en: 'Walk out' }, outcomes: [
        { p: 55, text: { ko: '복도 끝에서 출구가 열려 있음. 기지 바깥은 새벽 공기이고 재단의 감시는 이미 사라짐.', en: 'The exit stands open at the end of the corridor. Outside it is dawn air, and the Foundation\'s watch is already gone.' }, end: 'ESCAPED' },
        { p: 45, text: { ko: '두 번째 문 앞에서 경보가 울림. 협력 기록은 "탈출 시도"로 정정됨.', en: 'The alarm sounds at the second door. The cooperation record is amended to "escape attempt."' }, effects: { trust: -20, mind: -8 }, clearFlags: ['scp.tempted'] },
      ] },
      { id: 'stay', label: { ko: '남아서 직접 알린다', en: 'Stay and raise the alarm' }, outcomes: [
        { p: 100, text: { ko: '잠금이 풀린 사실이 접수됨. 보안팀은 감사의 뜻으로 특권 한 항목을 임시 승인함.', en: 'The unlocked door is logged. Security grants one privilege on a trial basis as thanks.' }, effects: { trust: 18, mind: -4 }, setFlags: ['commended'], clearFlags: ['scp.tempted'] },
      ] },
      { id: 'close', label: { ko: '문을 닫고 아무 말도 하지 않는다', en: 'Close the door and say nothing' }, outcomes: [
        { p: 100, text: { ko: '아침에 잠금은 다시 걸려 있음. 문이 열렸던 사실은 아무 기록에도 없음.', en: 'By morning the lock is engaged again. No record shows the door was ever open.' }, effects: { mind: -6 }, clearFlags: ['scp.tempted'] },
      ] },
    ],
  },
  {
    id: 'scp.live_test', kind: 'major', roles: ['scp'], weight: 9, once: false, sources: [],
    when: { anomaly: ['original'] },
    title: { ko: '한계 시험', en: 'Limit Test' },
    text: {
      ko: '실험팀이 통제된 환경에서 {codename}의 효과 한계를 시험하려 함. 참가 동의서의 마지막 줄은 {{3|"예상 외의 결과에 대한 책임은 개체에 있음"}}임.',
      en: 'A test team wants to find the limit of {codename}\'s effect under controlled conditions. The consent form ends: {{3|"responsibility for unexpected results rests with the entity."}}',
    },
    choices: [
      { id: 'full', label: { ko: '전력으로 참여한다', en: 'Participate at full strength' }, outcomes: [
        { p: 55, text: { ko: '한계치가 측정됨. 팀은 수치를 기록하고 "더 높을 수 있음"이라고 덧붙임.', en: 'The limit is measured. The team logs it and adds, "may be higher."' }, effects: { trust: 10, exposure: 12, mind: -5 } },
        { p: 32, text: { ko: '시험 중 효과가 통제를 벗어남. 의료팀이 대기하다가 즉시 투입됨.', en: 'The effect slips control during the test. The medical team, on standby, is deployed at once.' }, effects: { trust: 3, exposure: 20, health: -15, mind: -10 }, setFlags: ['injured'] },
        { p: 13, text: { ko: '시험 도중 생체 신호가 소실됨. 기록은 "개체 기능 정지"로 종결됨.', en: 'Vital signs are lost during the test. The record closes as "entity function ceased."' }, end: 'NEUTRALIZED' },
      ] },
      { id: 'standard', label: { ko: '표준 강도로 참여한다', en: 'Participate at standard strength' }, outcomes: [
        { p: 75, text: { ko: '표준 수치 확인. 팀은 "더 필요한 자료 없음"으로 종결함.', en: 'Standard readings confirmed. The team closes the file: "no further data required."' }, effects: { trust: 5, exposure: 4, mind: 2 } },
        { p: 25, text: { ko: '결과가 모호하다는 이유로 시험이 재일정됨. 동의서도 재작성됨.', en: 'The results are inconclusive, so the test is rescheduled. The consent form is redrafted.' }, effects: { trust: 1, mind: -4 } },
      ] },
      { id: 'refuse', label: { ko: '동의서 수정을 요구한다', en: 'Demand the form be changed' }, outcomes: [
        { p: 50, text: { ko: '마지막 줄이 삭제됨. 실험 일정은 한 분기 늦춰짐.', en: 'The last line is struck. The test slips by a quarter.' }, effects: { trust: 3, mind: 6 } },
        { p: 50, text: { ko: '요구는 기각되고 시험은 취소됨. 취소 사유는 "개체 사정"으로 기재됨.', en: 'The demand is denied and the test cancelled. Reason given: "entity circumstances."' }, effects: { trust: -7, mind: 1 } },
      ] },
    ],
  },
  {
    id: 'scp.fading', kind: 'major', roles: ['scp'], weight: 2, once: true, sources: [],
    when: { anomaly: ['original'] },
    title: { ko: '측정값 없음', en: 'No Reading' },
    text: {
      ko: '정기 측정에서 장비가 {codename}의 효과를 감지하지 못함. 재측정 세 번 모두 같은 결과이며, {{2|측정팀은 장비 고장을 먼저 의심함}}.',
      en: 'At the routine measurement, instruments detect none of {codename}\'s effect. Three re-checks agree. {{2|The measurement team suspects the equipment first}}.',
    },
    choices: [
      { id: 'report', label: { ko: '사실대로 보고한다', en: 'Report it honestly' }, outcomes: [
        { p: 50, text: { ko: '정밀 검사 끝에 변칙성 소실이 확인됨. 격리 번호는 "해제" 도장과 함께 보관됨.', en: 'Extended tests confirm the anomaly is gone. The containment number is filed with a "decommissioned" stamp.' }, end: 'EXPLAINED' },
        { p: 50, text: { ko: '정밀 검사에서 효과가 미약하게 재확인됨. 결과는 "측정 오차 가능성"으로 처리됨.', en: 'Further tests find a faint trace. The result is filed as "possible measurement error."' }, effects: { trust: 8, mind: 5, exposure: -15 } },
      ] },
      { id: 'hide', label: { ko: '당분간 알리지 않는다', en: 'Say nothing for now' }, outcomes: [
        { p: 100, text: { ko: '다음 측정에서 효과가 돌아옴. 장비는 고장으로 처리됨.', en: 'The effect returns at the next measurement. The instrument is declared faulty.' }, effects: { mind: -4, trust: -3 } },
      ] },
      { id: 'more_tests', label: { ko: '추가 측정을 요청한다', en: 'Request more tests' }, outcomes: [
        { p: 100, text: { ko: '측정이 3주간 이어짐. 결과는 매번 달랐고 결론 문단은 "추가 관찰"임.', en: 'Testing runs for three weeks. The results differ each time. The conclusion: "further observation."' }, effects: { trust: 4, mind: -4 } },
      ] },
    ],
  },
];
