// 사건: mtf (CC BY-SA 3.0)

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ───────────── 소사건 ─────────────
  { id: 'mtf.gear_check', kind: 'minor', roles: ['mtf'], weight: 10, once: false, sources: [],
    text: { ko: '출동 전 장비 점검 완료. 이상 없음. 점검표 서명란은 항목 수보다 한 칸 많음.', en: 'Pre-deployment gear check complete. No faults. The checklist has one more signature line than items.' },
    outcomes: [{ p: 100 }] },
  { id: 'mtf.briefing_slides', kind: 'minor', roles: ['mtf'], weight: 10, once: false, sources: [],
    text: { ko: '작전 브리핑 자료 마흔 쪽 중 서른여덟 쪽이 {{3|검은 줄}} 처리됨. 질의응답은 두 건이었음.', en: 'Mission briefing runs forty slides. Thirty-eight are {{3|blacked out}}. Two questions are taken.' },
    outcomes: [{ p: 100, effects: { mind: -1 } }] },
  { id: 'mtf.transport_heater', kind: 'minor', roles: ['mtf'], weight: 10, once: false, sources: [],
    text: { ko: '이송 차량 난방이 고장 난 채 네 시간 이동함. 차량 점검 요청서는 이미 접수되어 있었음.', en: 'Four hours in a transport with a dead heater. The repair request was already on file.' },
    outcomes: [{ p: 100, effects: { health: -2 } }] },
  { id: 'mtf.debrief_meal', kind: 'minor', roles: ['mtf'], weight: 10, once: false, sources: [],
    text: { ko: '결과 보고 후 부대 전원이 식당에서 늦은 식사를 함. 국은 식었으나 아무도 불평하지 않음.', en: 'After debrief the unit eats late in the canteen. The soup is cold; nobody complains.' },
    outcomes: [{ p: 100, effects: { mind: 3 } }] },
  { id: 'mtf.joint_drill', kind: 'minor', roles: ['mtf'], weight: 10, once: false, sources: [],
    text: { ko: '타 부대와의 합동 훈련에서 {name:이} 속한 팀이 진입 시간 최단을 기록함.', en: 'Joint exercise with another unit. {name}’s team posts the fastest entry time.' },
    outcomes: [{ p: 60, effects: { trust: 3 } }, { p: 40, effects: { trust: 2, health: -1 } }] },
  { id: 'mtf.stand_down', kind: 'minor', roles: ['mtf'], weight: 8, once: false, sources: [],
    text: { ko: '정비 주간에 휴무가 주어짐. 외출 허가 장소는 세 곳이며, 그중 둘은 휴게실임.', en: 'Maintenance week brings time off. Approved destinations: three. Two are lounges.' },
    outcomes: [{ p: 100, effects: { mind: 4, health: 2 }, clearFlags: ['mtf.shaken'] }] },
  { id: 'mtf.decon_cycle', kind: 'minor', roles: ['mtf'], weight: 10, once: false, sources: [],
    text: { ko: '임무 후 정화 절차를 두 차례 받음. 측정 장치는 두 번째에 "허용 범위"를 표시함.', en: 'Post-mission decontamination, two cycles. The meter reads "within tolerance" on the second.' },
    outcomes: [{ p: 70, effects: { exposure: -3 } }, { p: 30, effects: { exposure: -1, health: -1 } }] },
  { id: 'mtf.false_scramble', kind: 'minor', roles: ['mtf'], weight: 10, once: false, sources: [],
    text: { ko: '새벽 비상 소집. 십이 분 만에 장비 착용 완료 후 취소 통보를 받음. 사유는 "연습".', en: 'Pre-dawn scramble. Geared up in twelve minutes, then stood down. Reason listed: "exercise."' },
    outcomes: [{ p: 70, effects: { mind: -2 } }, { p: 30, effects: { health: -1 } }] },
  { id: 'mtf.expense_form', kind: 'minor', roles: ['mtf'], weight: 10, once: false, sources: [],
    text: { ko: '작전 중 소모한 방한 장갑 한 켤레의 경비 정산서가 반려됨. 사유는 "작전 내용 미기재".', en: 'Expense claim for one pair of field gloves rejected. Reason: "operation not specified."' },
    outcomes: [{ p: 100, effects: { trust: -1 } }] },
  { id: 'mtf.squadmate', kind: 'minor', roles: ['mtf'], when: { notFlags: ['mtf.squadmate'] }, weight: 8, once: false, sources: [],
    text: { ko: '같은 팀 동료와 야간 경계를 교대하며 가까워짐. 상대는 매번 같은 농담을 하고, 매번 웃음이 나옴.', en: 'Night watch rotations with a teammate build a bond. Same joke every time. It works every time.' },
    outcomes: [{ p: 100, effects: { trust: 3, mind: 2 }, setFlags: ['mtf.squadmate'] }] },
  { id: 'mtf.medical_recheck', kind: 'minor', roles: ['mtf'], when: { flags: ['injured'] }, weight: 30, once: false, sources: [],
    text: { ko: '부상 재검 후 임무 복귀 승인을 받음. 의무관이 "다음 부상은 분기 이후에"라고 권고함.', en: 'Follow-up exam clears {name} for duty. The medic advises scheduling the next injury after the quarter.' },
    outcomes: [{ p: 100, effects: { health: 4 }, clearFlags: ['injured'] }] },
  { id: 'mtf.after_action_note', kind: 'minor', roles: ['mtf'], weight: 8, once: false, sources: [],
    text: { ko: '사후 보고서의 {{4|표적 시설 소재지}}가 [데이터 말소]로 수정되어 돌아옴. 수정자는 불명임.', en: 'The after-action report returns with the {{4|target facility location}} replaced by [DATA EXPUNGED]. Editor unknown.' },
    outcomes: [{ p: 60, effects: { exposure: 1 } }, { p: 40 }] },
  { id: 'mtf.psych_eval', kind: 'minor', roles: ['mtf'], weight: 8, once: false, sources: [],
    text: { ko: '정기 심리 평가에서 "특이 소견 없음" 판정을 받음. 평가자는 평가서를 두 번 다시 읽음.', en: 'Routine psychological evaluation: "no remarkable findings." The evaluator rereads the form twice.' },
    outcomes: [{ p: 70, effects: { mind: 3 } }, { p: 30, effects: { mind: 1 } }] },
  { id: 'mtf.shaken_recovery', kind: 'minor', roles: ['mtf'], when: { flags: ['mtf.shaken'] }, weight: 25, once: false, sources: [],
    text: { ko: '부대 상담 시간에 동료들과 함께 고인을 언급함. 한 명이 "그 친구 자리는 비워 두자"고 말함.', en: 'At unit counseling, the team speaks about the one who is gone. Someone suggests keeping the empty seat.' },
    outcomes: [{ p: 100, effects: { mind: 4, trust: 2 }, clearFlags: ['mtf.shaken'] }] },

  // ───────────── 큰 사건 ─────────────
  { id: 'mtf.breach_dispatch', kind: 'major', roles: ['mtf'], weight: 10, once: false, sources: [],
    title: { ko: '격리 위반 현장 투입', en: 'Breach Deployment' },
    text: { ko: '{site}에서 격리 위반 발생. 소속 부대가 {{3|개체 이동 경로의 반대편}}에 배치됨. 현장 보고는 "상황 진행 중"에서 멈춤.', en: 'Containment breach at {site}. The unit is posted to the {{3|far side of the occupant’s route}}. Field reports stall at "in progress."' },
    choices: [
      { id: 'press', label: { ko: '정면으로 압박해 봉쇄한다', en: 'Press forward and seal' }, outcomes: [
        { p: 50, text: { ko: '봉쇄선이 유지되어 개체가 재격리됨. 부대장이 현장에서 이름을 호명함.', en: 'The line holds; the occupant is recontained. The unit leader names {name} on the spot.' }, effects: { trust: 12, mind: -4, exposure: 6 }, setFlags: ['commended'] },
        { p: 35, text: { ko: '진입 중 파편에 맞아 경상을 입고 후송됨. 임무는 다른 팀이 마무리함.', en: 'Hit by debris during entry; evacuated with minor injuries. Another team completes the task.' }, effects: { health: -18, mind: -4 }, setFlags: ['injured'] },
        { p: 15, text: { ko: '진입 팀 통신이 두절됨. 이후 생체 신호 소실이 확인됨.', en: 'Entry team loses comms. Loss of vital signs confirmed afterward.' }, end: 'DECEASED' }] },
      { id: 'flank', label: { ko: '우회로로 접근한다', en: 'Flank via the side route' }, outcomes: [
        { p: 65, text: { ko: '우회 접근이 성공해 개체를 막다른 구역으로 유도함. 계획서에 없던 방식이어서 사후 검토가 길어짐.', en: 'The flank works; the occupant is steered into a dead end. It was not in the plan, so the review is long.' }, effects: { trust: 8, mind: -3, exposure: 4 } },
        { p: 35, text: { ko: '우회로가 이미 폐쇄된 상태였음. 시간 지연으로 본대와 합류가 늦어짐.', en: 'The side route is already sealed. The delay costs the team its link-up with the main force.' }, effects: { trust: -8, mind: -5 } }] },
      { id: 'hold', label: { ko: '위치를 지키며 지원을 기다린다', en: 'Hold position for support' }, outcomes: [
        { p: 100, text: { ko: '지원 도착 후 상황이 종료됨. 보고서에는 "예방적 방어"로 기재됨. 영웅담은 없음.', en: 'Support arrives; the incident ends. The report calls it "preventive defense." No heroics.' }, effects: { trust: 2, mind: -2, exposure: 2 } }] }] },
  { id: 'mtf.retrieval', kind: 'major', roles: ['mtf'], weight: 10, once: false, sources: [],
    title: { ko: '물품 회수 작전', en: 'Retrieval Detail' },
    text: { ko: '폐쇄된 창고에서 변칙 물품 한 점을 회수하는 임무. 물품은 {{3|만지면 방 안 시계가 멈추는}} 것으로 알려져 있으며 용기는 비어 있음.', en: 'Retrieve an anomalous object from a shuttered warehouse. Reportedly the {{3|room’s clocks stop when it is touched}}. Its container is empty.' },
    choices: [
      { id: 'tongs', label: { ko: '장비로 회수한다', en: 'Retrieve with tools' }, outcomes: [
        { p: 65, text: { ko: '물품이 무사히 격납됨. 인수증은 회수자 서명란이 비어 있어 {name:이} 서명함.', en: 'Object secured. The receipt’s collector line was blank, so {name} signs it.' }, effects: { trust: 8, exposure: 4 } },
        { p: 35, text: { ko: '회수 중 장비가 파손됨. 물품은 다음 조가 회수하기로 하고, 장비 손실 보고서 열여섯 쪽을 작성함.', en: 'Gear breaks during retrieval. The next team will collect the object; the loss report runs sixteen pages.' }, effects: { trust: -3, mind: -4, exposure: 6 } }] },
      { id: 'scout', label: { ko: '먼저 구역을 조사한다', en: 'Survey the area first' }, outcomes: [
        { p: 70, text: { ko: '추가 위험 요소를 찾아 처리한 뒤 물품을 안전하게 격납함. 추가 근무 수당 청구서가 수리됨.', en: 'The survey turns up extra hazards. Once they are cleared, the object is secured. An overtime claim is approved.' }, effects: { trust: 6, mind: 2 } },
        { p: 30, text: { ko: '조사 중 방 안에서 시간이 어긋나 {name:이} 사십 분을 잃음. 시계는 정상으로 돌아왔고 회수는 보류됨.', en: 'Time slips during the survey; {name} loses forty minutes. The clocks recover. The retrieval is put on hold.' }, effects: { mind: -8, exposure: 8 } }] }] },
  { id: 'mtf.civilian_cover', kind: 'major', roles: ['mtf'], weight: 10, once: false, sources: [],
    title: { ko: '위장 작전 중 목격자', en: 'Witness Under Cover' },
    text: { ko: '민간 시설을 가장한 작전 중 주민 한 명이 소속 부대의 장비를 목격함. 현장 책임자는 {{3|기억소거제 투여}} 허가를 기다리고 있음.', en: 'During a civilian-cover operation a local sees the unit’s equipment. The on-site lead awaits authorization for {{3|amnestic administration}}.' },
    choices: [
      { id: 'story', label: { ko: '위장 설명으로 넘긴다', en: 'Use the cover story' }, outcomes: [
        { p: 75, text: { ko: '주민은 "공사 인력"이라는 설명을 받아들임. 작전은 계속됨.', en: 'The local accepts the “road crew” explanation. The operation continues.' }, effects: { trust: 5, exposure: 2 } },
        { p: 25, text: { ko: '설명이 먹히지 않아 결국 기억소거 절차가 진행됨. 서류 처리에 삼 일이 걸림.', en: 'The story fails; amnestic procedure follows anyway. Paperwork takes three days.' }, effects: { trust: -4, mind: -3 } }] },
      { id: 'approval', label: { ko: '허가를 요청하고 대기한다', en: 'Request approval and wait' }, outcomes: [
        { p: 100, text: { ko: '허가가 내려오는 동안 주민은 귀가함. 기록에는 "접촉 최소화 성공"이라 적힘.', en: 'The local goes home before approval arrives. The record says “exposure minimized.”' }, effects: { trust: 3, mind: -2, exposure: 3 } }] },
      { id: 'detain', label: { ko: '주민을 임시로 보호한다', en: 'Hold the local temporarily' }, outcomes: [
        { p: 100, text: { ko: '주민을 차량에 앉히고 차를 대접함. 상급자는 대접한 차 종류를 문의함.', en: 'The local is seated in the van with tea. Command asks which brand of tea.' }, effects: { trust: -5, mind: -2 } }] }] },
  { id: 'mtf.squad_leader_offer', kind: 'major', roles: ['mtf'], when: { minTurn: 12, clearance: { max: 3 }, notFlags: ['reprimanded'] }, weight: 10, once: true, sources: [],
    title: { ko: '분대장 임명 제안', en: 'Team Lead Offer' },
    text: { ko: '선임 분대장의 전출로 {name}에게 후임 제안이 옴. 임명 시 {{4|기지 방어 계획}} 열람 권한이 붙으며 서명란은 열두 칸임.', en: 'The senior team lead is transferring. {name} is offered the post, which carries {{4|site defense plan}} access. The paperwork has twelve signature lines.' },
    choices: [
      { id: 'accept', label: { ko: '임명을 수락한다', en: 'Accept the post' }, outcomes: [
        { p: 70, adj: [{ if: { flags: ['commended'] }, add: 20 }], text: { ko: '임명과 함께 등급이 오름. 첫 업무 지시는 "인수인계서 작성"임.', en: 'Appointed; clearance upgraded. First assignment: write the handover document.' }, effects: { clearance: 1, trust: 10, mind: -3 } },
        { p: 30, text: { ko: '승인 단계에서 보류됨. 사유는 "서명자 한 명이 휴가 중"임.', en: 'Held at approval. Reason: “one signatory on leave.”' }, effects: { trust: -2, mind: -3 } }] },
      { id: 'pass', label: { ko: '현 직무를 유지한다', en: 'Stay with the team' }, outcomes: [
        { p: 100, text: { ko: '제안이 철회되고 대신 동료가 임명됨. 이후 동료가 식당에서 커피를 사줌.', en: 'The offer is withdrawn; a teammate is appointed. They buy {name} a coffee in the canteen later.' }, effects: { mind: 4, trust: 2 } }] }] },
  { id: 'mtf.field_citation', kind: 'major', roles: ['mtf'], when: { flags: ['commended'], clearance: { max: 3 } }, weight: 20, once: true, sources: [],
    title: { ko: '작전 표창과 등급 조정', en: 'Citation and Regrading' },
    text: { ko: '표창 심의에서 소속 부대의 작전 기록이 {{4|비공개 사안}}과 연관된 것으로 분류됨. 위원회는 열람 등급 조정과 추가 서약서 서명을 제시함.', en: 'At the citation review, the unit’s record is tied to a {{4|classified matter}}. The board proposes a clearance adjustment and an additional oath.' },
    choices: [
      { id: 'sign', label: { ko: '서약에 서명한다', en: 'Sign the oath' }, outcomes: [
        { p: 80, text: { ko: '등급이 올라 접근 가능 문서가 늘어남. 첫 열람 문서는 서약서 사본임.', en: 'Clearance rises, opening more files. The first file {name} reads is a copy of the oath.' }, effects: { clearance: 1, trust: 8, exposure: 3 }, clearFlags: ['commended'] },
        { p: 20, text: { ko: '서약은 수리되었으나 등급 반영은 다음 회계 연도로 미뤄짐.', en: 'Oath accepted. The grade change is pushed to the next fiscal year.' }, effects: { trust: 5 }, clearFlags: ['commended'] }] },
      { id: 'delay', label: { ko: '검토 시간을 요청한다', en: 'Ask for time to review' }, outcomes: [
        { p: 100, text: { ko: '위원회가 검토 기간을 승인함. 서류는 그동안 세 번 이름이 바뀜.', en: 'The board grants time. The file is renamed three times meanwhile.' }, effects: { mind: 3, trust: -2 } }] }] },
  { id: 'mtf.lost_comms', kind: 'major', roles: ['mtf'], when: { minTurn: 6 }, weight: 8, once: false, sources: [],
    title: { ko: '통신 두절 구역', en: 'Dead Zone' },
    text: { ko: '{{3|지하 구조물}} 내부 수색 중 통신이 두절됨. 부대원 셋이 서로 시야 밖에 있음. 지도에는 없는 통로 하나가 열려 있음.', en: 'Comms drop during a search of a {{3|subterranean structure}}. Three operatives are out of sight of one another. A passage not on the map stands open.' },
    choices: [
      { id: 'regroup', label: { ko: '출입구로 돌아가 재집결한다', en: 'Fall back and regroup' }, outcomes: [
        { p: 75, text: { ko: '출입구에서 전원이 집결함. 수색은 중단되고 다음 날 재개됨.', en: 'The team regroups at the entrance. Search suspended and resumed the next day.' }, effects: { trust: 3, mind: -2 } },
        { p: 25, text: { ko: '나머지 두 대원은 제시간에 출입구로 돌아옴. {name} 한 명만 집결하지 않음. 조사가 이어졌으나 위치를 확인하지 못해 실종 처리됨.', en: 'The other two operatives reach the entrance on time. {name} alone fails to regroup. Search continues, location unconfirmed; filed as missing.' }, end: 'MIA' }] },
      { id: 'explore', label: { ko: '새 통로를 탐색한다', en: 'Explore the new passage' }, outcomes: [
        { p: 45, text: { ko: '통로 끝에서 물품 보관소가 발견됨. 분류 번호는 지워져 있음.', en: 'The passage ends in a storage room. Its classification number has been scraped off.' }, effects: { trust: 10, exposure: 8 }, setFlags: ['commended'] },
        { p: 35, text: { ko: '통로가 닫히며 상당 시간 고립됨. 복귀한 대원은 정신 상태 확인을 받음.', en: 'The passage seals and the operative is cut off for hours. Back, they get a mental-state check.' }, effects: { mind: -10, exposure: 6 } },
        { p: 20, text: { ko: '통로 진입 후 신호가 회복되지 않음. 나머지 두 대원은 출입구로 복귀함. 돌아오지 않은 신호는 {name} 하나뿐임. 실종으로 분류됨.', en: 'No signal after entering the passage. The other two operatives make it back to the entrance. Only {name} never does. Classified missing.' }, end: 'MIA' }] },
      { id: 'beacon', label: { ko: '신호탄을 올리고 대기한다', en: 'Fire a flare and wait' }, outcomes: [
        { p: 100, text: { ko: '신호탄을 본 팀이 한 시간 안에 합류함. 소모품 청구서가 별도로 작성됨.', en: 'Another team spots the flare and links up within the hour. A separate consumables claim is filed.' }, effects: { trust: 2, mind: -2 } }] }] },
  { id: 'mtf.friend_lost', kind: 'major', roles: ['mtf'], when: { flags: ['mtf.squadmate'], minTurn: 8 }, weight: 15, once: true, sources: [],
    title: { ko: '동료를 잃은 작전', en: 'The Empty Seat' },
    text: { ko: '진입 작전 중 동료가 후위에서 이탈함. 후방 통로는 빠르게 닫히고 있음. 지휘부는 철수 지시를 반복함.', en: 'During an entry operation the teammate falls out of the rear. The back passage is closing. Command repeats the withdrawal order.' },
    choices: [
      { id: 'return', label: { ko: '지시를 어기고 동료를 찾으러 간다', en: 'Disobey and go back for them' }, outcomes: [
        { p: 55, text: { ko: '동료를 찾아 함께 철수함. 징계 위원회에서 "상황 판단 우수·지시 불이행"이란 판정이 나옴.', en: 'Found and extracted together. The disciplinary board rules: "sound judgment, disobeyed order."' }, effects: { health: -10, trust: -6, mind: 5 }, setFlags: ['reprimanded', 'injured'], clearFlags: ['mtf.squadmate'] },
        { p: 45, text: { ko: '통로가 닫혀 동료는 복귀하지 못함. 이후 생체 신호 소실이 확인됨.', en: 'The passage closes; the teammate does not return. Loss of vital signs confirmed afterward.' }, effects: { mind: -15, trust: -4 }, setFlags: ['mtf.shaken'], clearFlags: ['mtf.squadmate'] }] },
      { id: 'withdraw', label: { ko: '지시에 따라 철수한다', en: 'Withdraw as ordered' }, outcomes: [
        { p: 60, text: { ko: '철수 후 동료는 다른 경로로 복귀함. 서로 한 마디도 하지 않았으나 이후 커피를 번갈아 삼.', en: 'Teammate returns by another route. Neither says a word; they trade coffee runs afterward.' }, effects: { mind: 3, trust: 4 } },
        { p: 40, text: { ko: '동료는 복귀하지 못함. 철수는 "계획대로"로 기록됨.', en: 'The teammate does not return. The withdrawal is logged "as planned."' }, effects: { mind: -14, trust: 2 }, setFlags: ['mtf.shaken'], clearFlags: ['mtf.squadmate'] }] }] },
  { id: 'mtf.order_conflict', kind: 'major', roles: ['mtf'], weight: 8, once: false, sources: [],
    title: { ko: '충돌하는 두 지시', en: 'Two Conflicting Orders' },
    text: { ko: '작전 중 지휘부가 "{{3|목표 구역 내 인원 철수}}" 명령을 내림. 현장 지휘관은 반대로 "계속 확보하라"고 함. 두 명령의 서명은 모두 유효함.', en: 'Mid-operation, command orders "{{3|evacuate all personnel in target zone}}." The field leader says "keep securing." Both signatures are valid.' },
    choices: [
      { id: 'command', label: { ko: '지휘부 명령을 따른다', en: 'Follow command' }, outcomes: [
        { p: 70, text: { ko: '철수가 끝나자 구역이 폐쇄됨. 지휘부의 판단이 옳았음이 사후 확인됨.', en: 'The zone seals right after withdrawal. Command’s call proves correct afterward.' }, effects: { trust: 8, mind: -2 } },
        { p: 30, text: { ko: '현장 지휘관이 이를 보고서에 "불복종"으로 기재함. 양측이 서로를 탓함.', en: 'The field leader writes it up as insubordination. Each side blames the other.' }, effects: { trust: -8, mind: -4 }, setFlags: ['reprimanded'] }] },
      { id: 'field', label: { ko: '현장 지휘관을 따른다', en: 'Follow the field leader' }, outcomes: [
        { p: 55, text: { ko: '구역 확보에 성공함. 지휘부는 사후에 "현장 재량"으로 인정함.', en: 'The zone is held. Command later approves it as "field discretion."' }, effects: { trust: 8, mind: -3, exposure: 5 } },
        { p: 45, text: { ko: '확보 중 사고가 발생해 부상을 입음. 명령 체계 검토가 시작됨.', en: 'An accident while holding the zone leaves {name} injured. A review of the chain of command begins.' }, effects: { health: -16, trust: -6, exposure: 4 }, setFlags: ['injured'] }] },
      { id: 'seek', label: { ko: '양쪽에 재확인을 요청한다', en: 'Ask both for confirmation' }, outcomes: [
        { p: 100, text: { ko: '재확인 중 상황이 자연 종료됨. 두 명령은 서로를 취소하는 문서로 합쳐짐.', en: 'The situation ends before either replies. The two orders are merged into one that cancels both.' }, effects: { mind: -2, trust: -1 } }] }] },
  { id: 'mtf.leave_unit', kind: 'major', roles: ['mtf'], when: { flags: ['mtf.shaken'], minTurn: 10 }, weight: 20, once: false, sources: [],
    title: { ko: '복귀하지 않은 휴가', en: 'Leave Not Taken' },
    text: { ko: '동료를 잃은 뒤 {name:은} 잠을 자지 못하고 있음. 의무관이 장기 휴직을 권고했으나 부대는 인원이 모자람.', en: 'Since losing a teammate {name} has not been sleeping. The medic recommends extended leave; the unit is short-handed.' },
    choices: [
      { id: 'rest', label: { ko: '권고대로 휴직한다', en: 'Take the leave' }, outcomes: [
        { p: 85, text: { ko: '한 달 휴직 후 복귀함. 책상에는 업무 인계서와 작은 화분이 놓여 있음.', en: 'A month off, then back. On the desk: a handover file and a small plant.' }, effects: { mind: 14, health: 4 }, clearFlags: ['mtf.shaken'] },
        { p: 15, text: { ko: '휴직 중 대체 인원이 배치되어 복귀 보직이 바뀜. 보직 변경서는 이미 서명되어 있음.', en: 'A replacement fills the slot during leave; the return post changes. The transfer order is already signed.' }, effects: { mind: 8, trust: -4 }, clearFlags: ['mtf.shaken'] }] },
      { id: 'duty', label: { ko: '근무를 이어간다', en: 'Stay on duty' }, outcomes: [
        { p: 100, text: { ko: '근무를 계속함. 평가서는 "헌신적"이라 기재함. 의무관은 서명란을 비워 둠.', en: 'Keeps working. The review says "dedicated." The medic leaves the signature line blank.' }, effects: { trust: 3, mind: -8, health: -3 } }] }] },
];
