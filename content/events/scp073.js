// 사건: scp — SCP-073 전용 (CC BY-SA 3.0)
// 원작: content/sources.js의 'scp-073'. 설정 요약과 피할 것은 docs/plans/real-scp.md.

const W = { anomaly: ['scp-073'] };

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp073.meat_only', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '식당 배식대에서 {codename:이} 고기 요리만 받아 감. 영양사가 채소 반찬 항목에 "수령인 없음"이라 적음.',
      en: 'At the canteen {codename} takes only the meat. The dietitian writes "no recipient" next to the vegetables.',
    },
    outcomes: [{ p: 60, effects: { mind: 1 } }, { p: 40, effects: { trust: 1 } }],
  },
  {
    id: 'scp073.wilted_plant', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '복도 화분이 또 시듦. 시설과는 화분을 옮기는 대신 "조화 구매 품의서"를 올림.',
      en: 'The corridor planter wilts again. Facilities files a request for artificial plants rather than move it.',
    },
    outcomes: [{ p: 50, effects: { exposure: 2 } }, { p: 50, effects: { trust: -1 } }],
  },
  {
    id: 'scp073.cardboard_box', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '{codename:이} 짐 나르기를 돕겠다고 나섬. 골판지 상자 세 개가 목적지에 닿기 전에 바닥에 내려앉음.',
      en: '{codename} offers to carry supplies. Three cardboard boxes do not survive the trip to their destination.',
    },
    outcomes: [{ p: 60, effects: { trust: 2 } }, { p: 40, effects: { exposure: 2, trust: 1 } }],
  },
  {
    id: 'scp073.verbatim', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '분실된 회의록 문구를 묻자 {codename:이} 날짜와 쉼표 위치까지 그대로 답함. 담당자는 원본 재작성을 중단함.',
      en: 'Asked about a lost memo, {codename} supplies the wording, commas included. The clerk stops rewriting it.',
    },
    outcomes: [{ p: 70, effects: { trust: 3 } }, { p: 30, effects: { trust: 2, mind: -1 } }],
  },
  {
    id: 'scp073.tracker_battery', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '추적 장치 배터리 교체일. {codename:은} 교체 요원이 오기 전에 잔량 6%임을 먼저 보고함.',
      en: 'Tracker battery swap day. {codename} reports six percent remaining before the technician arrives.',
    },
    outcomes: [{ p: 65, effects: { trust: 2 } }, { p: 35, effects: { mind: -1 } }],
  },
  {
    id: 'scp073.courtesy', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '{codename:이} 마주친 직원 전원에게 "안녕하십니까, 오늘도 도울 일이 있습니까"라고 같은 억양으로 인사함.',
      en: '{codename} greets every passing employee with "Good day. May I be of assistance?" in the same flat cadence.',
    },
    outcomes: [
      { p: 50, text: { ko: '인사를 받은 직원 몇이 짧게 답함. 근무 일지에 "협조적"이 한 줄 추가됨.', en: 'A few employees answer briefly. "Cooperative" is added to the duty log.' }, effects: { trust: 2 } },
      { p: 50, text: { ko: '직원 하나가 인사를 피해 복도를 돌아감. 보고서에는 "불필요한 접촉"으로 적힘.', en: 'One employee takes the long way round to avoid it. The report logs "unnecessary contact."' }, effects: { trust: -1, mind: 1 } },
    ],
  },
  {
    id: 'scp073.dry_floor', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '{codename:이} 지나간 복도 바닥 틈새에서 말라붙은 곰팡이와 먼지가 수거됨. 청소 일지 비고란이 길어짐.',
      en: 'Dried mould is swept from floor seams along {codename}\'s route. The cleaning log\'s remarks column grows.',
    },
    outcomes: [{ p: 60, effects: { exposure: 3 } }, { p: 40, effects: { exposure: 1, trust: 1 } }],
  },
  {
    id: 'scp073.dead_language', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '언어팀이 판독 못 한 석판 사진을 {codename:이} 한 번 보고 읽어 줌. 팀은 사례비 규정부터 찾아봄.',
      en: 'Linguistics cannot read a tablet photo; {codename} reads it at a glance. The team checks the honorarium policy.',
    },
    outcomes: [{ p: 60, effects: { trust: 3, exposure: 1 } }, { p: 40, effects: { mind: 2 } }],
  },
  {
    id: 'scp073.no_surface', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '출구 안내판 앞에서 {codename:이} 멈춤. 지표면 방향 화살표는 그에게만 "해당 없음" 스티커가 붙어 있음.',
      en: 'At the exit signs {codename} halts. For him alone the surface arrow carries a "not applicable" sticker.',
    },
    outcomes: [{ p: 60, effects: { mind: -2 } }, { p: 40, effects: { mind: -1, trust: 1 } }],
  },
  {
    id: 'scp073.sample_form', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    text: {
      ko: '신임 연구원이 채취 양식을 제출함. 반려 사유란에 "채취 담당자 경상, 의무실 이송"이 미리 적혀 있음.',
      en: 'A new hire files a sampling form. Rejection reason, pre-filled: "collector lightly injured, to infirmary."',
    },
    outcomes: [
      { p: 60, text: { ko: '양식은 미리 적힌 사유대로 철회됨. {codename:이} 채취 금지 조항을 먼저 알려 준 것으로 기록됨.', en: 'The form is withdrawn on the pre-filled grounds. The log credits {codename} with pointing out the no-sampling rule first.' }, effects: { trust: 1 } },
      { p: 40, text: { ko: '같은 양식이 두 번 더 제출됨. 담당관은 대기열을 줄이려고 면담 시간을 줄임.', en: 'The same form is filed twice more. To clear the queue, the handler shortens interview hours.' }, effects: { trust: -2, mind: -1 } },
    ],
  },
  {
    id: 'scp073.night_shift', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-073'], stats: { mind: { max: 35 } } }, weight: 12, once: false, sources: ['scp-073'],
    text: {
      ko: '야간 근무자가 {codename}에게 불면을 상담함. 답변은 정확하고 위로가 되지 않았으며, 근무자는 그래도 고마워함.',
      en: 'A night guard confides insomnia to {codename}. The answer is accurate, not comforting; the guard is grateful.',
    },
    outcomes: [{ p: 70, effects: { mind: 4, trust: 1 } }, { p: 30, effects: { mind: 2 } }],
  },
  {
    id: 'scp073.old_desk', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-073'], notFlags: ['scp073.metal_desk'] }, weight: 8, once: true, sources: ['scp-073'],
    text: {
      ko: '배정된 목재 책상의 서랍이 한 달 만에 주저앉음. 시설과가 같은 규격의 철제 책상 한 대를 승인함.',
      en: 'The assigned wooden desk collapses within a month. Facilities approves a steel replacement of the same size.',
    },
    outcomes: [{ p: 100, effects: { trust: 2 }, setFlags: ['scp073.metal_desk'] }],
  },

  // ── 큰 사건 ──
  {
    id: 'scp073.backup_audit', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    title: { ko: '예비 사본 대조', en: 'Backup Reconciliation' },
    text: {
      ko: '연례 감사. 기록부 서고의 종이 사본은 {{2|습기로 열화}}되어 대조 기준이 {codename} 하나뿐임. 감사관은 사본 한 권 분량의 암송을 요청함.',
      en: 'Annual audit. The archive\'s paper copies have {{2|decayed}}, leaving {codename} as the only reference. The auditor requests one volume recited in full.',
    },
    choices: [
      { id: 'recite', label: { ko: '전부 암송한다', en: 'Recite it in full' }, outcomes: [
        { p: 70, text: { ko: '한 글자도 틀리지 않음. 감사관이 "서고 예산 삭감 근거로 활용"이라 적음.', en: 'Not one error. The auditor notes it will "support the archive budget cut."' }, effects: { trust: 12, mind: -6, clearance: 1 } },
        { p: 30, text: { ko: '두 시간 뒤 암송 종료. 감사관은 졸았고, 기록은 녹음으로 대체됨.', en: 'Recital ends after two hours. The auditor dozed; a recording is filed instead.' }, effects: { trust: 5, mind: -8, exposure: 3 } } ] },
      { id: 'summary', label: { ko: '요약으로 대신한다', en: 'Offer a summary' }, outcomes: [
        { p: 100, text: { ko: '요약본은 원문과 일치하나 "형식 불충족"으로 보류됨. 재제출 기한이 잡힘.', en: 'The summary matches the original but is held as "non-conforming." A resubmission date is set.' }, effects: { trust: -3, mind: 4 } } ] },
      { id: 'sign', label: { ko: '확인 서명만 한다', en: 'Sign off on the audit' }, outcomes: [
        { p: 60, text: { ko: '신뢰도 평가가 소폭 오르고 열람 권한이 확대됨.', en: 'The reliability rating ticks up and read access is widened.' }, effects: { trust: 8 } },
        { p: 40, text: { ko: '서명란 위치가 틀렸다는 지적이 나옴. 서류 한 장이 서명 중 삭음.', en: 'The signature box was in the wrong place. A page decays mid-signing.' }, effects: { trust: 2, exposure: 4 } } ] },
    ],
  },
  {
    id: 'scp073.mark_question', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    title: { ko: '이마에 관한 질문', en: 'A Question About the Forehead' },
    text: {
      ko: '교육 파견 직원이 면담 중 이마의 표식을 묻자 {codename:은} 답하지 않음. 말투는 같고 목소리 높이는 전혀 변하지 않으나 대화가 멈춤.',
      en: 'A visiting trainee asks about the mark on the forehead during an interview. {codename} does not answer. Tone unchanged; the conversation simply stops.',
    },
    choices: [
      { id: 'drop', label: { ko: '화제를 돌린다', en: 'Change the subject' }, outcomes: [
        { p: 80, text: { ko: '{codename:이} 다음 안건으로 넘어감. 이후 면담은 평소처럼 진행되고 후속 질문은 없음.', en: '{codename} moves to the next agenda item. The interview resumes as usual; no follow-ups.' }, effects: { trust: 8, mind: 3 } },
        { p: 20, text: { ko: '파견 직원이 사과문을 제출함. 사과문은 면담록보다 길어짐.', en: 'The trainee files an apology longer than the interview transcript.' }, effects: { trust: 4 } } ] },
      { id: 'wait', label: { ko: '침묵한다', en: 'Stay silent' }, outcomes: [
        { p: 65, text: { ko: '40분 침묵 끝에 면담이 종료됨. 면담록에는 "응답 없음" 한 줄뿐임.', en: 'Forty minutes of silence. The transcript reads "no response," once.' }, effects: { mind: -10, trust: -3 } },
        { p: 35, text: { ko: '{codename:이} 정중하게 다음 안건을 요청함. 안건지는 이미 외워 둔 상태임.', en: '{codename} politely requests the next agenda item, having memorized the agenda.' }, effects: { mind: -6, trust: 3 } } ] },
      { id: 'refer', label: { ko: '"답변 불가"로 남겨 달라고 한다', en: 'Ask to log it as "unable to answer"' }, outcomes: [
        { p: 100, text: { ko: '"답변 불가"로 기록됨. 담당 부서가 정해지지 않아 사건 번호만 발급됨.', en: 'Logged as "unable to answer." No department owns it; only a case number is issued.' }, effects: { exposure: 6, trust: -2, mind: -3 } } ] },
    ],
  },
  {
    id: 'scp073.sample_attempt', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    title: { ko: '채취 승인 요청', en: 'Sampling Request' },
    text: {
      ko: '타 부서가 조직 검체 채취 승인을 요청함. 현행 지침은 폭력과 채취를 모두 금지하나 신청서는 "무통 시술"이라고 적혀 있음.',
      en: 'Another department requests tissue sampling. Current policy bans force and sampling alike, but the form calls it "painless."',
    },
    choices: [
      { id: 'deny', label: { ko: '지침을 들어 사양한다', en: 'Decline, citing policy' }, outcomes: [
        { p: 100, text: { ko: '지침 조항을 인용해 사양함. 신청 부서가 이의 신청서를 두 부 제출했고 두 부 모두 접수됨.', en: 'Declined, with the clause cited. The department files an appeal in duplicate; both copies are accepted.' }, effects: { trust: 6, exposure: -3 } } ] },
      { id: 'consent', label: { ko: '동의서에 서명한다', en: 'Sign the consent form' }, outcomes: [
        { p: 55, text: { ko: '채취 담당자 경상, 의무실 이송. 검체는 확보되지 않음. 본인은 고통만 느낀다고 보고함.', en: 'Collector lightly injured, sent to infirmary. No sample obtained. Subject reports only pain.' }, effects: { mind: -5, trust: -8, exposure: 5 } },
        { p: 45, text: { ko: '시도 직전 중단됨. 진행 책임자가 사직서 양식을 문의함.', en: 'Halted before the attempt. The lead asks where to find a resignation form.' }, effects: { trust: -3, exposure: 3 } } ] },
      { id: 'escalate', label: { ko: '이사관 판단에 맡긴다고 한다', en: 'Defer to the Director' }, outcomes: [
        { p: 60, text: { ko: '결재 도중 서류가 만료됨. 만료 사실은 결재 대상이 아님.', en: 'The request expires mid-approval. Expiry is not itself subject to approval.' }, effects: { trust: 3, mind: -2 } },
        { p: 40, adj: [{ if: { clearance: { min: 2 } }, add: 10 }], text: { ko: '이사관이 "개체의 자발적 협조에 대한 선례 부족"으로 협력 등급을 한 단계 조정함.', en: 'The Director cites "insufficient precedent for voluntary cooperation" and adjusts the cooperation tier down one.' }, effects: { trust: -4, clearance: -1 } } ] },
    ],
  },
  {
    id: 'scp073.surface_petition', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    title: { ko: '지표 접근 청원', en: 'Surface Access Petition' },
    text: {
      ko: '{codename:이} 지표면 출입 허가 청원서를 제출함. 사유란: "햇빛 아래의 토양 상태를 직접 확인하고자 함." 청원서 가장자리가 이미 갈색으로 변색됨.',
      en: '{codename} files a petition for surface access. Reason: "to observe soil conditions in daylight." The edges of the form have already browned.',
    },
    choices: [
      { id: 'forward', label: { ko: '청원서를 제출한다', en: 'File the petition' }, outcomes: [
        { p: 70, text: { ko: '기각. 기각 통지서는 청원서보다 훨씬 정중한 문체로 쓰임.', en: 'Denied. The denial notice is far more courteous than the petition.' }, effects: { mind: -6, trust: 5 } },
        { p: 30, text: { ko: '지표 전망 구역 방문이 하루 허용됨. 유리 너머로만 확인하고 돌아옴.', en: 'One visit to the viewing gallery is allowed. He looks through glass and returns.' }, effects: { mind: 10, exposure: 5 } } ] },
      { id: 'decline', label: { ko: '청원을 접는다', en: 'Drop the petition' }, outcomes: [
        { p: 100, text: { ko: '{codename:은} 즉시 청원을 철회하고 정중히 감사 인사를 함. 방을 나서는 속도는 평소와 같음.', en: '{codename} withdraws at once and thanks the room. He leaves at his usual pace.' }, effects: { trust: 7, mind: -8 } } ] },
      { id: 'proxy', label: { ko: '흙 샘플로 대신해 달라고 한다', en: 'Ask for a soil sample instead' }, outcomes: [
        { p: 60, text: { ko: '밀봉한 흙이 전달됨. 방 안에서 사흘 뒤 검은 가루가 됨. 보고서에 "예상대로"라고만 적힘.', en: 'Sealed soil is delivered. Three days later it is black powder. The report says "as expected."' }, effects: { mind: 5, exposure: 4 } },
        { p: 40, text: { ko: '반입 절차 위반으로 경위서가 작성됨.', en: 'The delivery breaches intake procedure; an incident statement is written.' }, effects: { trust: -6, mind: 4 } } ] },
    ],
  },
  {
    id: 'scp073.records_leak', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    title: { ko: '비밀 열람 요청', en: 'Request for a Sealed Record' },
    text: {
      ko: '외부 감사팀 소속이라는 직원이 {codename}에게 봉인 기록의 한 문단을 구두로 알려 달라고 함. 열람 권한은 확인되지 않음.',
      en: 'A staffer from an audit team asks {codename} to recite one paragraph of a sealed record. The staffer\'s clearance cannot be confirmed.',
    },
    choices: [
      { id: 'refuse', label: { ko: '권한 확인 전까지 거절한다', en: 'Refuse until verified' }, outcomes: [
        { p: 85, text: { ko: '{codename:은} 한 글자도 말하지 않음. 요청자는 확인 절차 후 사과함.', en: '{codename} says nothing. The requester apologizes after verification.' }, effects: { trust: 10 }, setFlags: ['scp073.kept_secret'] },
        { p: 15, text: { ko: '요청자가 보안 담당에게 불만을 접수함. 접수번호는 이미 있음.', en: 'The requester complains to Security. The complaint number already exists.' }, effects: { trust: 4, mind: -3 } } ] },
      { id: 'comply', label: { ko: '요청에 응한다', en: 'Comply' }, outcomes: [
        { p: 55, text: { ko: '요청자는 정식 권한자로 판명됨. 보안과가 "결과적으로 문제없음"으로 종결함.', en: 'The requester proves authorized. Security closes it as "no issue in hindsight."' }, effects: { trust: 3, mind: -2 } },
        { p: 45, text: { ko: '권한 없음으로 확인됨. 유출 경위서 작성, 이동 권한이 일부 회수됨.', en: 'Requester unauthorized. Leak report filed; part of the movement clearance is revoked.' }, effects: { trust: -12, exposure: 4, clearance: -1 } } ] },
    ],
  },
  {
    id: 'scp073.wood_corridor', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-073'],
    title: { ko: '복도 개보수', en: 'Corridor Renovation' },
    text: {
      ko: '개체 이동로의 목재 문틀과 게시판이 반복해서 삭는 바람에 정비 예산이 초과됨. 시설과가 이동로 변경안과 소재 교체안을 제출함.',
      en: 'Wooden door frames and notice boards along the route keep rotting, and maintenance is over budget. Facilities submits a re-route plan and a materials plan.',
    },
    choices: [
      { id: 'reroute', label: { ko: '스스로 이동로를 줄인다', en: 'Cut back your own route' }, outcomes: [
        { p: 100, text: { ko: '이동 가능 구역이 줄어 식당까지 직행하게 됨. 불평은 접수되지 않음.', en: 'The route now runs straight to the canteen. No complaint is filed.' }, effects: { exposure: -8, mind: -5 } } ] },
      { id: 'metal', label: { ko: '금속 마감을 제안한다', en: 'Propose metal fittings' }, outcomes: [
        { p: 70, text: { ko: '교체 완료. 복도에서 발소리가 더 크게 울린다는 의견이 나옴.', en: 'Replacement done. Staff note that footsteps now echo more in the corridor.' }, effects: { exposure: -4, trust: 5 } },
        { p: 30, text: { ko: '일부 구간 시공이 지연됨. {codename:은} 임시 판자를 가져와 도왔으나 판자는 이틀 뒤 주저앉음.', en: 'Part of the works is delayed. {codename} helps with temporary boards, which give way two days later.' }, effects: { trust: 3, exposure: 4 } } ] },
      { id: 'ignore', label: { ko: '평소대로 다닌다', en: 'Walk the route as usual' }, outcomes: [
        { p: 60, text: { ko: '삭은 문틀이 늘고 {codename:이} 사과 쪽지를 문마다 붙임. 쪽지도 삭음.', en: 'More frames rot; {codename} pins apologies on each door. The notes rot too.' }, effects: { exposure: 8, trust: 2 } },
        { p: 40, text: { ko: '반경이 눈에 띄게 넓어졌다는 현장 보고가 접수됨.', en: 'Field staff report the affected radius has visibly widened.' }, effects: { exposure: 12, trust: -3 } } ] },
    ],
  },
  {
    id: 'scp073.duty_assignment', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-073'], clearance: { max: 1 } }, weight: 14, once: false, sources: ['scp-073'],
    title: { ko: '열람 등급 재심사', en: 'Access Tier Review' },
    text: {
      ko: '예비 사본 업무의 정확도가 연속으로 만점이라 기록부가 등급 재심사를 발의함. 심사위원 하나는 "한 번도 틀린 적이 없는 게 오히려 걸린다"는 의견을 냄.',
      en: 'Backup accuracy has been perfect for years, so the Records Office proposes a tier review. One panelist objects: "Never being wrong is what bothers me."',
    },
    choices: [
      { id: 'accept', label: { ko: '심사를 받는다', en: 'Undergo the review' }, outcomes: [
        { p: 70, text: { ko: '통과. 등급이 한 단계 오르고 열람 구역이 넓어짐. 증명서는 합성지로 발급됨.', en: 'Passed. The tier rises one step and access widens. The certificate is printed on synthetic paper.' }, effects: { trust: 8, exposure: 3, clearance: 1 } },
        { p: 30, text: { ko: '심사가 다음 분기로 연기됨. 연기 사유는 위원회 일정임.', en: 'The review is postponed to next quarter, owing to the committee\'s calendar.' }, effects: { trust: 2, mind: -2 } } ] },
      { id: 'decline', label: { ko: '지금 업무에 만족한다고 답한다', en: 'Reply that you are content' }, outcomes: [
        { p: 100, text: { ko: '"만족"이라는 응답이 기록됨. 심사위원은 이 답변을 가장 경계해야 할 것으로 분류함.', en: 'The answer "content" is logged. A panelist flags it as the most concerning reply on file.' }, effects: { trust: 4, mind: 5 } } ] },
    ],
  },
  {
    id: 'scp073.long_service', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-073'], minTurn: 8 }, weight: 10, once: false, sources: ['scp-073'],
    title: { ko: '근속 기념 행사', en: 'Service Anniversary' },
    text: {
      ko: '재단이 근속 기념행사를 열기로 함. 선물 후보는 종이 감사장, 나무 명패, 생화 화환인데 {codename:은} 모두 정중히 "감사하지만 사양합니다"라고 함.',
      en: 'The Foundation plans a service anniversary. Gift options: a paper certificate, a wooden plaque, a flower wreath. {codename} thanks everyone and declines all three.',
    },
    choices: [
      { id: 'metal', label: { ko: '금속 명패를 부탁한다', en: 'Ask for a metal plaque' }, outcomes: [
        { p: 75, text: { ko: '명패가 전달됨. 문구 교정에 6주가 걸렸으나 오탈자는 {codename:이} 처음 지적함.', en: 'The plaque arrives after six weeks of proofing; {codename} spots the first typo.' }, effects: { trust: 9, mind: 6, clearance: 1 } },
        { p: 25, text: { ko: '명패는 완성됐으나 이름란에 번호가 잘못 새겨짐. 재제작 결재가 올라감.', en: 'The plaque is done, but the wrong number is engraved. A remake is sent for approval.' }, effects: { trust: 2, mind: 3 } } ] },
      { id: 'skip', label: { ko: '행사를 사양한다', en: 'Decline the event' }, outcomes: [
        { p: 100, text: { ko: '행사는 서면 보고로 대체됨. 불참자가 한 명도 없다는 점이 특이사항으로 기재됨.', en: 'The event is replaced by a written report. "No absentees" is noted as unusual.' }, effects: { trust: -4, mind: -4 } } ] },
      { id: 'dinner', label: { ko: '조촐한 식사에 응한다', en: 'Accept a small meal' }, outcomes: [
        { p: 80, text: { ko: '고기 요리 중심의 식사가 진행됨. 건배사는 {codename:이} 직접 한 문장으로 마침.', en: 'A meat-heavy meal. {codename} gives the toast, in one sentence.' }, effects: { mind: 8, trust: 5, exposure: 3 } },
        { p: 20, text: { ko: '식탁보와 의자 두 개가 식사 중 내려앉음. 식당 측이 청구서를 보냄.', en: 'The tablecloth and two chairs fail during the meal. The canteen sends an invoice.' }, effects: { mind: 5, exposure: 6, trust: -2 } } ] },
    ],
  },
  {
    id: 'scp073.range_review', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-073'], minTurn: 6 }, weight: 6, once: false, sources: ['scp-073'],
    title: { ko: '영향 범위 재평가', en: 'Radius Re-evaluation' },
    text: {
      ko: '위원회가 영향 범위 재평가 회의를 소집함. 올해 측정치가 계측기 오차를 넘어섰고, 의제에는 "이동 권한 유지 여부"와 "협력 협정 재검토"가 함께 올라 있음.',
      en: 'The committee convenes a re-evaluation. This year\'s reading exceeds instrument error, and the agenda lists "movement privileges" and "cooperation agreement" together.',
    },
    choices: [
      { id: 'cooperate', label: { ko: '재측정에 전면 협조한다', en: 'Cooperate with the re-measurement' }, outcomes: [
        { p: 84, text: { ko: '재측정 결과 변동 없음으로 결론. 보고서는 "안정적 협조"로 종결됨.', en: 'Re-measurement shows no change. The report closes as "stable cooperation."' }, effects: { trust: 10, exposure: -6 } },
        { p: 16, text: { ko: '반경이 측정 한계를 넘어 확인됨. 이동 권한이 정지되고 격리 절차가 개정됨.', en: 'The radius is confirmed beyond the measurable limit. Movement privileges are suspended and procedures revised.' }, effects: { exposure: 20 }, end: 'ESCALATED' } ] },
      { id: 'argue', label: { ko: '이동 권한 유지를 주장한다', en: 'Argue to keep privileges' }, outcomes: [
        { p: 70, text: { ko: '권한은 유지되나 구역이 줄고 동행 요원이 늘어남.', en: 'Privileges stay, but the zones shrink and escorts are added.' }, effects: { exposure: -4, trust: -5 } },
        { p: 20, text: { ko: '주장이 위원회 규정상 개체의 발언권 밖이라 기각됨. 불필요한 긴장이 쌓임.', en: 'The plea falls outside the entity\'s standing before the committee and is dismissed. Tension builds.' }, effects: { trust: -10, mind: -4 } },
        { p: 10, text: { ko: '협력 협정 파기가 의결되어 지하 격리실로 이송됨. 이송 내내 개체는 이의를 제기하지 않음.', en: 'The cooperation agreement is voided and he is moved to a sublevel cell. He raises no objection en route.' }, effects: { trust: -20 }, end: 'RECONTAINED' } ] },
      { id: 'step_back', label: { ko: '스스로 활동을 줄인다', en: 'Reduce your own activity' }, outcomes: [
        { p: 100, text: { ko: '{codename:이} 자발적으로 방에 머무는 시간을 늘림. 위원회는 "자발적"이라는 단어를 두고 한참 논의함.', en: '{codename} voluntarily spends more time in his room. The committee debates the word "voluntary" at length.' }, effects: { exposure: -10, mind: -8, trust: 4 } } ] },
    ],
  },
];
