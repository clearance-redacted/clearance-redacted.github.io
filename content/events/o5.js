// 사건: o5 (CC BY-SA 3.0)

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'o5.nameplates', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '평의회 회의실. 명패에는 숫자만 있음. 누군가 O5-3의 명패만 닦아 놓음.',
      en: 'Council chamber. The nameplates carry numbers only. Someone has polished O5-3\'s and no other.',
    },
    outcomes: [
      { p: 50 },
      { p: 50, effects: { mind: -2 } },
    ],
  },
  {
    id: 'o5.line_check', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '보안 회선 점검 결과 이상 없음. 점검 담당자는 지난주부터 명단에 없음.',
      en: 'Secure line inspection: no faults. The inspector has not appeared on any roster since last week.',
    },
    outcomes: [
      { p: 60, effects: { mind: -2 } },
      { p: 40, effects: { trust: 2 } },
    ],
  },
  {
    id: 'o5.annual_report', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '연간 보고서 4,000쪽 수령. 요약본은 한 쪽이며 "대체로 같음"이라고 적혀 있음.',
      en: 'Annual report received: 4,000 pages. The one-page summary reads "Largely unchanged."',
    },
    outcomes: [
      { p: 60, effects: { mind: 3 } },
      { p: 40, effects: { trust: 2 } },
    ],
  },
  {
    id: 'o5.abstention', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '표결은 7대 5로 가결됨. 기권한 위원은 사유란에 "날씨"라고 적음.',
      en: 'Vote carried, 7 to 5. The one abstention lists "weather" as grounds.',
    },
    outcomes: [
      { p: 55, effects: { mind: 4 } },
      { p: 45 },
    ],
  },
  {
    id: 'o5.spare_plates', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '평의회 오찬. 식기는 13인분, 참석자는 11명임. 남은 두 접시는 치워지지 않음.',
      en: 'Council luncheon: thirteen settings, eleven attendees. The two spare plates are not cleared.',
    },
    outcomes: [
      { p: 50, effects: { mind: -2 } },
      { p: 50 },
    ],
  },
  {
    id: 'o5.driver', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '공관 운전기사가 올해도 행선지를 묻지 않음. 급여가 인상됨.',
      en: 'The driver again asks no destination. His pay is raised.',
    },
    outcomes: [
      { p: 70, effects: { mind: 4 } },
      { p: 30 },
    ],
  },
  {
    id: 'o5.garden', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '관저 정원사가 장미를 새로 심음. 이름표에는 번호만 적혀 있음.',
      en: 'The gardener has planted new roses. The labels bear numbers only.',
    },
    outcomes: [
      { p: 75, effects: { mind: 4, health: 1 } },
      { p: 25 },
    ],
  },
  {
    id: 'o5.approach_blocked', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '경호팀이 접근 시도 한 건을 차단함. 보고서는 두 줄이고 후속 조치는 이미 끝남.',
      en: 'Security stops one approach attempt. The report is two lines long; follow-up is already complete.',
    },
    outcomes: [
      { p: 50, effects: { mind: -3 } },
      { p: 50, effects: { trust: 1 } },
    ],
  },
  {
    id: 'o5.access_denied', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '다른 위원 기록 열람 신청이 반려됨. 사유: 상대 위원이 같은 신청을 먼저 냄.',
      en: '{id}\'s file request on another member is denied. Reason: that member filed the same request on {id} first.',
    },
    outcomes: [
      { p: 55, effects: { trust: -2 } },
      { p: 45, effects: { mind: 2 } },
    ],
  },
  {
    id: 'o5.physician', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '주치의가 수면 부족을 보고함. 처방 대신 다음 분기 일정표를 수정함.',
      en: 'The physician reports chronic sleep loss. He prescribes nothing and revises next quarter\'s schedule.',
    },
    outcomes: [
      { p: 65, effects: { health: 3, mind: 4 } },
      { p: 35 },
    ],
  },
  {
    id: 'o5.drawer_note', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '서랍에서 서명 없는 메모 발견. "읽지 말 것"이라고 적혀 있음. 이미 읽음.',
      en: 'Unsigned note in the desk drawer: "Do not read this." Already read.',
    },
    outcomes: [
      { p: 50, effects: { mind: -3 } },
      { p: 50 },
    ],
  },
  {
    id: 'o5.exposure_screening', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '변칙 노출 검진. 수치는 "허용 범위 내"이며, 허용 범위는 지난달에 개정됨.',
      en: 'Anomalous exposure screening: "within tolerance." The tolerance was revised last month.',
    },
    outcomes: [
      { p: 50, effects: { exposure: -3 } },
      { p: 50, effects: { mind: 2 } },
    ],
  },
  {
    id: 'o5.recess', kind: 'minor', roles: ['o5'], weight: 10, once: false, sources: [],
    text: {
      ko: '평의회가 정회함. 사유: 정수기 고장. 복회 시각은 "정수기 수리 후"로 기재됨.',
      en: 'The Council adjourns because the water cooler failed. Resumption: "upon repair of the cooler."',
    },
    outcomes: [
      { p: 70, effects: { mind: 5 } },
      { p: 30 },
    ],
  },

  // ── 큰 사건 ──
  {
    id: 'o5.world_vote', kind: 'major', roles: ['o5'], weight: 10, once: false, sources: [],
    title: { ko: '표결의 마지막 한 표', en: 'The Deciding Vote' },
    text: {
      ko: '전 대륙 은폐 체계 확대안 표결에서 위원 13명 중 6명이 찬성, 6명이 반대함. 마지막 한 표는 {id}의 몫임.',
      en: 'The motion to expand the global concealment network stands at six for, six against. The last vote is {id}\'s.',
    },
    choices: [
      { id: 'for', label: { ko: '찬성한다', en: 'Vote in favour' }, outcomes: [
        { p: 60, text: { ko: '가결됨. 확대에 따른 신규 인력은 여섯 대륙에 분산 배치됨.', en: 'Carried. New personnel are distributed across six continents.' }, effects: { trust: 6, mind: -5 } },
        { p: 40, text: { ko: '가결됨. 반대 측 위원이 일주일간 회의에 불참함.', en: 'Carried. The opposing bloc boycotts council sessions for a week.' }, effects: { trust: 2, mind: -8 }, setFlags: ['o5.rift'] },
      ] },
      { id: 'against', label: { ko: '반대한다', en: 'Vote against' }, outcomes: [
        { p: 55, text: { ko: '부결됨. 기존 체계는 유지되고, 예산 항목 하나가 삭제됨.', en: 'Defeated. The existing network stays, minus one budget line.' }, effects: { trust: 3, mind: 4 } },
        { p: 45, text: { ko: '부결됨. 찬성 측이 공개 항의 서한을 회람시킴.', en: 'Defeated. The supporters circulate a formal letter of protest.' }, effects: { trust: -6, mind: -5 }, setFlags: ['o5.rift'] },
      ] },
      { id: 'abstain', label: { ko: '기권한다', en: 'Abstain' }, outcomes: [
        { p: 100, text: { ko: '동수로 안건이 보류됨. 양측 모두 기권 사유서를 요구함.', en: 'Deadlocked; the motion is tabled. Both sides demand a written reason for the abstention.' }, effects: { trust: -5, mind: -3 } },
      ] },
    ],
  },
  {
    id: 'o5.rival_letter', kind: 'major', roles: ['o5'], weight: 10, once: false, sources: [],
    title: { ko: '동료 위원의 서한', en: 'A Letter from a Colleague' },
    text: {
      ko: '다른 위원 한 명이 예산 항목 하나를 두고 공개 서한으로 반대 의사를 밝힘. 서한은 전 위원에게 회람되었고 {id}의 답신 기한은 이틀임.',
      en: 'Another member objects to a budget item in an open letter circulated to every member. {id} has two days to reply.',
    },
    choices: [
      { id: 'respond', label: { ko: '공개 답신을 보낸다', en: 'Reply in the open' }, outcomes: [
        { p: 45, text: { ko: '답신은 논리적이라는 평을 받음. 이후 상대 위원은 서한을 철회함.', en: 'The reply is judged sound. The other member withdraws the letter.' }, effects: { trust: 7, mind: 3 } },
        { p: 55, text: { ko: '답신이 다시 반박 서한을 부름. 서한 왕복은 아홉 번째 회차까지 이어짐.', en: 'The reply draws a rebuttal. The correspondence runs to nine rounds.' }, effects: { trust: -4, mind: -8 }, setFlags: ['o5.rift'] },
      ] },
      { id: 'private', label: { ko: '비공개로 직접 만난다', en: 'Meet in private' }, outcomes: [
        { p: 60, text: { ko: '만남은 20분 만에 끝남. 합의문에는 두 사람의 번호만 서명됨.', en: 'The meeting lasts twenty minutes. The agreement is signed by two numbers.' }, effects: { trust: 4, mind: 6 } },
        { p: 40, text: { ko: '만남이 다른 위원들에게 알려짐. "밀담"이라는 단어가 회의록에 오름.', en: 'The meeting becomes known. The minutes record the word "conspiracy."' }, effects: { trust: -8, mind: -5 }, setFlags: ['o5.rift', 'watched'] },
      ] },
      { id: 'ignore', label: { ko: '답신하지 않는다', en: 'Do not reply' }, outcomes: [
        { p: 50, text: { ko: '서한은 기한이 지나 효력을 잃음. 침묵이 회의록에 "동의"로 기재됨.', en: 'The letter lapses at the deadline. Silence is minuted as "assent."' }, effects: { trust: -2, mind: 4 } },
        { p: 50, text: { ko: '답신 없음이 도발로 받아들여짐. 이튿날 두 번째 서한이 도착함.', en: 'No reply is read as provocation. A second letter arrives the next day.' }, effects: { trust: -7, mind: -4 }, setFlags: ['o5.rift'] },
      ] },
    ],
  },
  {
    id: 'o5.keter_facility', kind: 'major', roles: ['o5'], weight: 10, once: false, sources: [],
    title: { ko: '한 곳만의 예산', en: 'Funds for One' },
    text: {
      ko: 'Keter 격리 시설 신설과 노후 시설 세 곳의 보수 중 한쪽만 예산 편성이 가능함. 전문가 자문단은 의견이 갈림.',
      en: 'Budget allows either a new Keter containment facility or repairs to three ageing ones. The advisory panel is split.',
    },
    choices: [
      { id: 'build', label: { ko: '신규 시설을 짓는다', en: 'Build the new facility' }, outcomes: [
        { p: 60, text: { ko: '착공이 승인됨. 완공 예정은 9년 뒤이고, 그때의 위원 명단은 미정임.', en: 'Construction is approved. Completion is nine years away; the council roster by then is undecided.' }, effects: { trust: 7, mind: -4 } },
        { p: 40, text: { ko: '노후 시설 한 곳에서 경미한 이상이 보고됨. 보수 요청서가 재접수됨.', en: 'One ageing facility reports a minor irregularity. The repair request is refiled.' }, effects: { trust: -3, mind: -7, exposure: 4 } },
      ] },
      { id: 'repair', label: { ko: '노후 시설을 보수한다', en: 'Repair the old facilities' }, outcomes: [
        { p: 75, text: { ko: '세 시설 모두 보수됨. 준공 보고서에는 감사 인사가 없음.', en: 'All three are repaired. The completion report contains no thanks.' }, effects: { trust: 3, mind: 5 } },
        { p: 25, text: { ko: '보수 중 일정이 밀려 한 시설의 격리 기한이 연장됨.', en: 'Repairs overrun. One facility\'s containment window is extended.' }, effects: { trust: -4, mind: -4 } },
      ] },
      { id: 'delegate', label: { ko: '소위원회에 위임한다', en: 'Refer to a subcommittee' }, outcomes: [
        { p: 100, text: { ko: '소위원회가 구성됨. 첫 회의 안건은 소위원회의 정원 문제임.', en: 'A subcommittee is formed. Its first agenda item is the size of the subcommittee.' }, effects: { trust: -3, mind: 3 } },
      ] },
    ],
  },
  {
    id: 'o5.attempt', kind: 'major', roles: ['o5'], weight: 9, once: false, sources: [],
    title: { ko: '관저 밖의 일', en: 'Outside the Residence' },
    text: {
      ko: '관저 외부에서 암살 시도가 있었음. 경호팀의 대응으로 종결되었고, 보고서는 "불발"로 분류됨. 배후 조사 수위를 정해야 함.',
      en: 'An assassination attempt occurred outside the residence and was closed by security. The report is classed "failed." The scope of any inquiry is for {id} to set.',
    },
    choices: [
      { id: 'inquiry', label: { ko: '전면 조사를 지시한다', en: 'Order a full inquiry' }, outcomes: [
        { p: 55, text: { ko: '배후는 내부 인물로 판명됨. 해당 번호의 열람 권한이 정지됨.', en: 'The source proves internal. That number\'s access is suspended.' }, effects: { trust: 5, mind: -8 }, setFlags: ['o5.rift'] },
        { p: 45, text: { ko: '조사는 결론 없이 종결됨. 보고서 열람 권한자는 세 명으로 제한됨.', en: 'The inquiry ends without a conclusion. Access to the report is limited to three.' }, effects: { trust: -2, mind: -5 } },
      ] },
      { id: 'quiet', label: { ko: '조용히 덮는다', en: 'Close it quietly' }, outcomes: [
        { p: 70, text: { ko: '일정은 변경 없이 진행됨. 경호 인력만 두 배로 늘어남.', en: 'The schedule is unchanged. Only the security detail is doubled.' }, effects: { mind: 4, trust: -2 } },
        { p: 20, text: { ko: '두 번째 시도에서 생체 신호 소실 확인. 후임 지명 절차가 시작됨.', en: 'Loss of vital signs confirmed after a second attempt. Succession procedure begins.' }, end: 'DECEASED' },
        { p: 10, text: { ko: '시도 사실이 위원회에 알려짐. 은폐 여부를 두고 질의가 이어짐.', en: 'The attempt becomes known to the Council. Questions follow regarding concealment.' }, effects: { trust: -8, mind: -4 } },
      ] },
      { id: 'withdraw', label: { ko: '공식 일정을 줄인다', en: 'Reduce public schedule' }, outcomes: [
        { p: 100, text: { ko: '대면 회의가 화상 회의로 대체됨. 화면 속 위원 일곱 명의 얼굴이 비어 있음.', en: 'In-person meetings become video calls. Seven of the screens show an empty frame.' }, effects: { health: 2, mind: -3, trust: -3 } },
      ] },
    ],
  },
  {
    id: 'o5.global_crisis', kind: 'major', roles: ['o5'], weight: 10, once: false, sources: [],
    title: { ko: '전 대륙 징후', en: 'Signs on Every Continent' },
    text: {
      ko: '전 대륙에서 동일한 인지 오염 징후가 보고됨. 대응안은 전면 기억소거, 선택적 정보 통제, 관측 유지의 셋이며 시간은 12시간임.',
      en: 'The same cognitive contamination signs are reported on every continent. Options: full amnestic sweep, selective information control, or watchful waiting. Twelve hours remain.',
    },
    choices: [
      { id: 'sweep', label: { ko: '전면 기억소거를 승인한다', en: 'Authorize a full sweep' }, outcomes: [
        { p: 70, text: { ko: '징후 소멸. 기억소거제 비축량이 한 해분 줄어듦.', en: 'The signs subside. A year\'s stock of amnestics is gone.' }, effects: { trust: 7, mind: -7 } },
        { p: 30, text: { ko: '일부 지역에서 소거 범위가 어긋남. 정정 기억소거 요청이 접수됨.', en: 'Coverage slips in some regions. Corrective amnestics are requested.' }, effects: { trust: -3, mind: -10 } },
      ] },
      { id: 'selective', label: { ko: '선택적 통제를 지시한다', en: 'Order selective control' }, outcomes: [
        { p: 55, text: { ko: '징후는 두 주 내에 잦아듦. 손실은 최소화되었다고 기록됨.', en: 'The signs fade within two weeks. Losses are recorded as minimal.' }, effects: { trust: 6, mind: 2, exposure: 3 } },
        { p: 45, text: { ko: '통제 대상 밖에서 징후가 재발함. 평의회는 재검토를 요구함.', en: 'Signs recur outside the control area. The Council requests a review.' }, effects: { trust: -7, mind: -8, exposure: 6 } },
      ] },
      { id: 'watch', label: { ko: '관측만 유지한다', en: 'Keep observing' }, outcomes: [
        { p: 40, text: { ko: '징후는 저절로 사라짐. 관측 자료는 학술적으로 가치가 높다고 평가됨.', en: 'The signs vanish on their own. The data is rated academically valuable.' }, effects: { trust: 5, mind: 7, exposure: 5 } },
        { p: 60, text: { ko: '징후가 확대됨. 12시간 뒤 대응안이 다시 상정됨.', en: 'The signs spread. Twelve hours later the options are tabled again.' }, effects: { trust: -9, mind: -10, exposure: 8 } },
      ] },
    ],
  },
  {
    id: 'o5.seat_vacant', kind: 'major', roles: ['o5'], weight: 9, once: false, sources: [],
    title: { ko: '비어 있는 번호', en: 'A Vacant Number' },
    text: {
      ko: '위원 한 명의 생체 신호 소실이 확인됨. 후임 지명은 찬반 동수일 때 {id}의 권한이며, 후보는 셋임.',
      en: 'The death of a council member is confirmed. In a tie, nomination of the successor falls to {id}. Three candidates are listed.',
    },
    choices: [
      { id: 'ally', label: { ko: '신뢰하는 인물을 지명한다', en: 'Nominate a trusted associate' }, outcomes: [
        { p: 65, text: { ko: '임명됨. 그 번호는 이후 거의 모든 표결에서 같은 쪽에 섬.', en: 'Appointed. That number votes with {id} on nearly every motion.' }, effects: { trust: 5, mind: 4 } },
        { p: 35, text: { ko: '편파 지명이라는 이의가 접수됨. 이의서의 서명자는 다섯 명임.', en: 'A formal objection of partiality is filed. It bears five signatures.' }, effects: { trust: -7, mind: -4 }, setFlags: ['o5.rift'] },
      ] },
      { id: 'outsider', label: { ko: '외부 인물을 지명한다', en: 'Nominate an outsider' }, outcomes: [
        { p: 55, text: { ko: '새 위원은 회의록 읽는 데 두 달을 씀. 이후 첫 발언으로 정수기를 수리함.', en: 'The newcomer spends two months reading minutes, then fixes the water cooler.' }, effects: { trust: 3, mind: 6 } },
        { p: 45, text: { ko: '새 위원이 첫 표결에서 반대표를 던짐. 이유서는 세 줄임.', en: 'The new member votes against {id} at the first motion. The reasoning runs three lines.' }, effects: { trust: -6, mind: -5 } },
      ] },
      { id: 'leave', label: { ko: '공석으로 둔다', en: 'Leave the seat empty' }, outcomes: [
        { p: 100, text: { ko: '표결은 12인 체제로 이어짐. 회의록에는 빈 번호의 투표란이 남음.', en: 'Votes proceed with twelve. The minutes keep a blank line for the missing number.' }, effects: { trust: -4, mind: -3 } },
      ] },
    ],
  },
  {
    id: 'o5.no_confidence', kind: 'major', roles: ['o5'], weight: 14, once: false, sources: [],
    when: { flags: ['o5.rift'] },
    title: { ko: '교체 안건', en: 'The Motion to Replace' },
    text: {
      ko: '다른 위원이 {id}의 교체 안건을 상정함. 안건 사유는 "견해 차이의 누적"이며 표결은 오늘 오후임.',
      en: 'Another member tables a motion to replace {id}, citing "accumulated differences of opinion." The vote is this afternoon.',
    },
    choices: [
      { id: 'lobby', label: { ko: '위원들을 개별 설득한다', en: 'Lobby the members' }, outcomes: [
        { p: 50, text: { ko: '안건이 부결됨. 표 차이는 한 표이고 개표는 두 번 이뤄짐.', en: 'The motion fails by a single vote, counted twice.' }, effects: { trust: 8, mind: -4 }, clearFlags: ['o5.rift'] },
        { p: 30, text: { ko: '설득이 길어져 표결이 연기됨. 갈등은 해소되지 않음.', en: 'Lobbying runs long and the vote is postponed. The rift remains.' }, effects: { trust: -3, mind: -8 } },
        { p: 20, text: { ko: '가결됨. 번호는 회수되고 열람 권한은 당일 정지됨.', en: 'The motion carries. The number is withdrawn; access is suspended the same day.' }, end: 'REMOVED' },
      ] },
      { id: 'concede', label: { ko: '일부 양보안을 제시한다', en: 'Offer a partial concession' }, outcomes: [
        { p: 65, text: { ko: '예산 항목 하나를 양보하고 안건이 철회됨. 양보한 항목은 정수기 예산이었음.', en: 'One budget item is conceded and the motion withdrawn. The item was the cooler fund.' }, effects: { trust: 3, mind: 3 }, clearFlags: ['o5.rift'] },
        { p: 35, text: { ko: '양보는 약점으로 해석됨. 새 안건이 즉시 상정됨.', en: 'The concession is read as weakness. A new motion is tabled immediately.' }, effects: { trust: -9, mind: -6 } },
      ] },
      { id: 'face', label: { ko: '표결에 그대로 임한다', en: 'Face the vote' }, outcomes: [
        { p: 40, text: { ko: '안건이 부결됨. 의장은 "다음 안건"이라고만 말함.', en: 'The motion fails. The chair says only: "Next item."' }, effects: { trust: 6, mind: 5 }, clearFlags: ['o5.rift'] },
        { p: 60, text: { ko: '가결됨. 인수인계는 15분이며, 서류는 한 장임.', en: 'The motion carries. Handover takes fifteen minutes and one sheet of paper.' }, end: 'REMOVED' },
      ] },
    ],
  },
  {
    id: 'o5.disposal_flag', kind: 'major', roles: ['o5'], weight: 2, once: true, sources: [],
    title: { ko: '정리 대상 분류', en: 'Marked for Disposal' },
    text: {
      ko: '문서고 정리 중 {id}에 관한 기록 일체가 "정리 대상"으로 분류된 것이 확인됨. 분류자의 서명은 {id} 본인의 것으로 되어 있음.',
      en: 'During an archive review, every record on {id} is found classed "for disposal." The classifier\'s signature is {id}\'s own.',
    },
    choices: [
      { id: 'cancel', label: { ko: '분류를 취소한다', en: 'Cancel the classification' }, outcomes: [
        { p: 65, text: { ko: '취소됨. 분류 이력이 같은 날 사라졌음이 뒤늦게 확인됨.', en: 'Cancelled. It is later noted that the classification history vanished the same day.' }, effects: { mind: -8, trust: -2 } },
        { p: 35, text: { ko: '취소 서류가 접수되지 않음. 접수 담당 번호는 존재하지 않음.', en: 'The cancellation is not accepted. The receiving number does not exist.' }, effects: { mind: -14 } },
      ] },
      { id: 'allow', label: { ko: '그대로 진행시킨다', en: 'Let it proceed' }, outcomes: [
        { p: 40, text: { ko: '기록 일체가 평의회 문서고에서 삭제됨. 위원 번호 하나가 이후 회의록에서 비어 있음.', en: 'All records leave the Council archive. One number stays blank in every later minute.' }, end: 'ERASED' },
        { p: 60, text: { ko: '아무 일도 일어나지 않음. 분류는 "처리 보류"로 바뀜.', en: 'Nothing happens. The classification changes to "pending."' }, effects: { mind: -6 } },
      ] },
    ],
  },
];
