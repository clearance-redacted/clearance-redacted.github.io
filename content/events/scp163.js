// 사건: scp — SCP-163 전용 (CC BY-SA 3.0)
// 원작: content/sources.js의 'scp-163'. 설정 요약과 피할 것은 docs/plans/real-scp-2.md.

const W = { anomaly: ['scp-163'] };

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp163.feedstock_delivery', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '원료 통이 제날짜에 도착함. {id:은} 스스로 장치에 붓고 눈금을 한참 확인함.',
      en: 'The feedstock canister arrives on time. {id} pours it into the unit and studies the gauge for a while.',
    },
    outcomes: [{ p: 70, effects: { health: 3 } }, { p: 30, effects: { health: 2, trust: 1 } }],
  },
  {
    id: 'scp163.filter_swap', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '격리복 필터를 교체함. 새 필터에는 "시험 완료" 딱지가 두 장 붙어 있음.',
      en: 'The suit filters are replaced. The new ones carry two "tested" stickers each.',
    },
    outcomes: [{ p: 60, effects: { health: 3 } }, { p: 40, effects: { health: 1, exposure: 1 } }],
  },
  {
    id: 'scp163.yes_no_form', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '설문지의 모든 문항에 팔을 맞부딪혀 답함. 서기는 "예"와 "아니요"의 팔 구분을 표로 정리함.',
      en: 'It answers every survey item with its arms. The clerk files a chart of which pair means yes, which no.',
    },
    outcomes: [{ p: 60, effects: { trust: 2 } }, { p: 40, effects: { mind: 1 } }],
  },
  {
    id: 'scp163.brow_wrinkles', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '눈 위 피부 주름 기록표가 열두 항목으로 늘어남. 마지막 항목은 "기타(관찰자 판단)"임.',
      en: 'The brow-wrinkle chart grows to twelve entries. The last reads "other (observer\'s judgement)."',
    },
    outcomes: [{ p: 50, effects: { exposure: 2 } }, { p: 50, effects: { mind: 2 } }],
  },
  {
    id: 'scp163.low_hum', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '저녁 내내 여러 차례 낮은 소리를 냄. 야간 근무자가 조명을 한 단계 더 올려 달라고 신청함.',
      en: 'It hums low, on and off, all evening. The night guard files a request for one more step of lighting.',
    },
    outcomes: [{ p: 50, effects: { mind: -2 } }, { p: 50, effects: { mind: 1, trust: -1 } }],
  },
  {
    id: 'scp163.all_round_view', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '고리 눈은 카메라 사각을 전부 알아봄. 설치 업체가 배치도를 세 번째로 고쳐 그림.',
      en: 'The ring eye finds every camera blind spot. The installer redraws the layout for the third time.',
    },
    outcomes: [{ p: 60, effects: { exposure: 2 } }, { p: 40, effects: { trust: 2 } }],
  },
  {
    id: 'scp163.board_game_evening', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '허가받은 직원과 보드게임 한 판. 승패는 기록하지 않기로 합의됨.',
      en: 'One board game with a cleared staff member. Both sides agree not to record who won.',
    },
    outcomes: [{ p: 60, effects: { mind: 3 } }, { p: 40, effects: { mind: 1, trust: 2 } }],
  },
  {
    id: 'scp163.repair_bench', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '정비 직원이 고장 난 환풍기를 들고 옴. 섬세한 팔이 먼저 나사를 찾아 줌.',
      en: 'A technician brings in a dead fan. The fine arms find the missing screw first.',
    },
    outcomes: [{ p: 60, effects: { trust: 3 } }, { p: 40, effects: { trust: 1, mind: 2 } }],
  },
  {
    id: 'scp163.lost_gear_list', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '회수 전에 사라진 장비 목록이 갱신됨. 예/아니요 질문 {{2|서른 개}}에 모두 아니요로 답함.',
      en: 'The list of equipment lost before recovery is updated. All {{2|thirty}} questions about it get the "no" arms.',
    },
    outcomes: [{ p: 50, effects: { exposure: 2 } }, { p: 50, effects: { trust: -2 } }],
  },
  {
    id: 'scp163.escort_camera', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '외출 영상 기록용 배터리가 부족해 일정이 하루 밀림. 하급 연구원이 사유서를 씀.',
      en: 'The outing camera battery runs short and the walk slips a day. The junior researcher writes a statement.',
    },
    outcomes: [{ p: 50, effects: { mind: -2 } }, { p: 50, effects: { trust: 1, exposure: 1 } }],
  },
  {
    id: 'scp163.air_alarm', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    text: {
      ko: '복도 공기 경보가 울림. 걸러진 공기가 한 시간쯤 모자랐다는 점검 결과가 나옴.',
      en: 'The corridor air alarm sounds. The check finds the filtered supply came up about an hour short.',
    },
    outcomes: [{ p: 60, effects: { health: -3 } }, { p: 40, effects: { health: -1, trust: 1 } }],
  },
  {
    id: 'scp163.feed_late', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-163'], stats: { health: { max: 40 } } }, weight: 12, once: false, sources: ['scp-163'],
    text: {
      ko: '장치 눈금이 바닥에 가까움. 원료를 앞당겨 받는 신청서가 결재를 기다리는 사이 하루가 감.',
      en: 'The unit gauge reads low. A request for early feedstock waits on a signature while a day passes.',
    },
    outcomes: [{ p: 60, effects: { health: 4 } }, { p: 40, effects: { health: -3, mind: -1 } }],
  },

  // ── 큰 사건 ──
  {
    id: 'scp163.outing_request', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    title: { ko: '외출 신호', en: 'The Outing Signal' },
    text: {
      ko: '격리복과 새 필터가 준비되고 하급 연구원이 영상 장비를 멤. 오늘 동선은 하역장과 자재 창고임. 외출은 신호를 보내야 시작됨.',
      en: 'Suit and fresh filters are ready, and the junior researcher shoulders the camera. The route today: the loading dock and the stores. A walk starts only when it signals.',
    },
    choices: [
      { id: 'signal', label: { ko: '외출 신호를 보낸다', en: 'Send the outing signal' }, outcomes: [
        { p: 55, text: { ko: '한 시간쯤 걸음. 자외선 손전등으로 선반 사이를 훑고 무사히 복귀함. 영상은 "조용함"으로 분류됨.', en: 'About an hour outside, sweeping the sky with the UV torch. Back safely. The footage is filed as "quiet."' }, effects: { mind: 8, trust: 5, exposure: 4, health: -3 } },
        { p: 30, text: { ko: '걸음이 길어져 필터 경고가 울림. 연구원이 복귀를 요청하고 일지에 사유가 남음.', en: 'The walk runs long and the filter warning sounds. The researcher calls it off and the log records why.' }, effects: { health: -8, mind: 3, trust: 2 } },
        { p: 15, text: { ko: '복귀 절차를 정확히 지켜 신뢰 평가가 올라감. 외출 구역이 넓어지고 접근 등급이 한 단계 오름.', en: 'The return procedure is followed to the letter. The trust review rises, the route widens, and access goes up a level.' }, effects: { clearance: 1, trust: 8, mind: 3 } } ] },
      { id: 'decline', label: { ko: '힘센 팔로 거절한다', en: 'Refuse with the strong arms' }, outcomes: [
        { p: 70, text: { ko: '외출이 취소됨. 하급 연구원은 장비를 반납하고 "본인 의사"로 기록함.', en: 'The outing is cancelled. The junior researcher returns the gear and logs "own decision."' }, effects: { mind: -4, exposure: -3, health: 3 } },
        { p: 30, text: { ko: '거절 사유를 묻는 서면 질의가 옴. 예/아니요로는 답하기 어려운 문항임.', en: 'A written query asks why it refused. The items cannot be answered with yes or no.' }, effects: { trust: -4, mind: -3 } } ] },
    ],
  },
  {
    id: 'scp163.suit_leak', kind: 'major', roles: ['scp'], when: W, weight: 9, once: false, sources: ['scp-163'],
    title: { ko: '필터 경고', en: 'Filter Warning' },
    text: {
      ko: '외출 중 격리복 필터에서 짧은 경고음이 남. 하급 연구원은 영상 기록을 멈추지 않고 시계를 봄.',
      en: 'Mid-walk, the suit filter gives a short warning tone. The junior researcher keeps the camera rolling and checks a watch.',
    },
    choices: [
      { id: 'tap', label: { ko: '팔을 맞부딪혀 알린다', en: 'Tap the arms to report' }, outcomes: [
        { p: 70, text: { ko: '연구원이 즉시 복귀를 결정함. 필터는 교체되고 복귀 보고서에 "침착"이 적힘.', en: 'The researcher turns back at once. The filter is replaced and the return report says "composed."' }, effects: { health: 4, trust: 8 } },
        { p: 30, text: { ko: '신호가 늦어 숨이 가빠짐. 의무실에서 걸러진 공기를 받고 하루를 쉼.', en: 'The signal comes late and breathing turns shallow. Medical supplies filtered air and a day of rest.' }, effects: { health: -8, trust: 3 } } ] },
      { id: 'walk', label: { ko: '숨을 아끼며 걷는다', en: 'Walk on, saving breath' }, outcomes: [
        { p: 45, text: { ko: '입구까지 버티고 들어와 필터를 갈아 끼움. 연구원이 사유서 양식을 한 장 더 꺼냄.', en: 'It holds out to the door and has the filter changed. The researcher fetches one more statement form.' }, effects: { health: -5, mind: 4, exposure: 3 } },
        { p: 55, text: { ko: '몸이 휘청이고 연구원이 팔을 붙잡음. 외출 특권이 보류되고 접근 등급이 한 단계 내려감.', en: 'It staggers and the researcher takes hold of an arm. Outing privileges are paused and access drops a level.' }, effects: { clearance: -1, health: -10, trust: -6 } } ] },
      { id: 'torch', label: { ko: '손전등을 켜 위치를 알린다', en: 'Flash the UV torch' }, outcomes: [
        { p: 100, text: { ko: '연구원이 자외선 빛이 새는 쪽을 찾아 필터 덮개를 다시 닫음. 외출은 계속됨.', en: 'The researcher follows the UV glow to the loose filter cap and re-seats it. The walk continues.' }, effects: { health: 2, mind: 3, exposure: 4 } } ] },
    ],
  },
  {
    id: 'scp163.repair_assist', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    title: { ko: '수리를 돕다', en: 'Lending a Hand with Repairs' },
    text: {
      ko: '기지의 검사 장비가 고장 나 정비팀이 쩔쩔맴. 허가받은 직원이 격리복을 입고 들어와 부품을 내려놓음.',
      en: 'The site\'s test rig is down and Maintenance is stuck. A cleared staffer enters in a suit and sets the parts on the bench.',
    },
    choices: [
      { id: 'fine', label: { ko: '섬세한 팔로 조립한다', en: 'Assemble with the fine arms' }, outcomes: [
        { p: 55, text: { ko: '장비가 반나절 만에 돌아옴. 정비팀이 감사 공문을 올리고 접근 등급이 한 단계 오름.', en: 'The rig is back within half a day. Maintenance sends thanks upward and access is raised a level.' }, effects: { clearance: 1, trust: 10, mind: 4 } },
        { p: 30, text: { ko: '고친 장비가 이전보다 정확하게 작동함. 사양서와 달라 "비인가 개선"으로 분류됨.', en: 'The rig now works more precisely than before. It no longer matches the spec and is filed as an "unauthorised improvement."' }, effects: { trust: -3, exposure: 8, mind: 3 } },
        { p: 15, text: { ko: '작업이 길어져 원료 시간을 놓침. 정비팀이 간식으로 비상 원료 통을 가져옴.', en: 'The job overruns and a feeding time is missed. Maintenance brings the emergency feedstock canister.' }, effects: { health: -4, trust: 5 } } ] },
      { id: 'strong', label: { ko: '힘센 팔로 받쳐 준다', en: 'Hold it steady with the strong arms' }, outcomes: [
        { p: 75, text: { ko: '직원이 한 손으로 나사를 조임. 두 시간 만에 끝나고 휴식 시간이 남음.', en: 'The staffer tightens the screws one-handed. Done in two hours with break time to spare.' }, effects: { trust: 5, mind: 3, health: 2 } },
        { p: 25, text: { ko: '받침이 조금 기울어 부품 하나가 휘어짐. 변상 양식이 개체 앞으로 발급됨.', en: 'The brace tilts a little and one part bends. A reimbursement form is issued in its name.' }, effects: { trust: -4, mind: -3 } } ] },
      { id: 'watch', label: { ko: '뒤로 물러나 구경한다', en: 'Step back and watch' }, outcomes: [
        { p: 100, text: { ko: '직원이 설명서를 거꾸로 들고 한 시간을 보냄. 고리 눈은 설명서 쪽을 가리킴.', en: 'The staffer holds the manual upside down for an hour. The ring eye points at the manual.' }, effects: { mind: 4, trust: -3, exposure: 2 } } ] },
    ],
  },
  {
    id: 'scp163.board_game_match', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    title: { ko: '한 판 더', en: 'One More Game' },
    text: {
      ko: '연구원과 보드게임 판이 마지막 수만 남음. 이긴 쪽이 다음 주 방문 시간을 정한다는 암묵적 합의가 있음.',
      en: 'One move remains in the match with a researcher. There is an unwritten understanding that the winner picks next week\'s visit hours.',
    },
    choices: [
      { id: 'win', label: { ko: '결정적인 수를 둔다', en: 'Play the winning move' }, outcomes: [
        { p: 60, text: { ko: '연구원이 판을 한참 말없이 내려다보다 웃음. 방문 시간은 하루 늘어남.', en: 'The researcher stares at the board in silence for a long while, then laughs. Visit hours go up by a day.' }, effects: { trust: 6, mind: 6 } },
        { p: 40, text: { ko: '연구원이 판을 다시 훑고 항의 메모를 남김. 규칙서에 해당 수의 항목이 없음.', en: 'The researcher rescans the board and leaves a protest note. The rulebook has no entry for that move.' }, effects: { trust: -4, mind: 4 } } ] },
      { id: 'lose', label: { ko: '일부러 약한 수를 둔다', en: 'Play a weak move on purpose' }, outcomes: [
        { p: 60, text: { ko: '연구원이 이기고 기뻐함. 주름의 변화로 일부러 졌다는 사실이 눈치채임.', en: 'The researcher wins, delighted. The brow wrinkles give the game away.' }, effects: { trust: 7, mind: -2 } },
        { p: 40, text: { ko: '연구원이 "봐주지 말라"는 메모를 남김. 방문 시간은 그대로임.', en: 'The researcher leaves a note: no going easy. Visit hours stay the same.' }, effects: { trust: 3, mind: -4 } } ] },
      { id: 'pause', label: { ko: '말 하나를 쥐고 가만히 있는다', en: 'Hold a piece and keep still' }, outcomes: [
        { p: 100, text: { ko: '십 분 뒤 연구원이 먼저 호출 벨을 눌러 교대함. 판은 그대로 남음.', en: 'After ten minutes the researcher rings for a relief. The board is left as it stands.' }, effects: { mind: -3, exposure: -3, trust: 2 } } ] },
    ],
  },
  {
    id: 'scp163.feedstock_shortage', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-163'], stats: { health: { max: 50 } } }, weight: 10, once: false, sources: ['scp-163'],
    title: { ko: '원료 지연', en: 'Feedstock Delay' },
    text: {
      ko: '원료 통 납품이 보급 절차 문제로 이틀 밀림. 생명 유지 장치의 눈금이 천천히 내려감.',
      en: 'The feedstock shipment is stuck in a supply-chain mix-up for two days. The life-support unit\'s gauge creeps down.',
    },
    choices: [
      { id: 'ration', label: { ko: '장치 출력을 줄인다', en: 'Turn the unit down' }, outcomes: [
        { p: 65, text: { ko: '남은 원료로 이틀을 버팀. {id:은} 움직임을 줄여 그동안 가만히 앉아서 지냄.', en: 'The remaining feedstock lasts two days. {id} spends them sitting very still.' }, effects: { health: 3, mind: -6 } },
        { p: 35, text: { ko: '출력이 너무 낮아 어지러움. 비상 통이 도착해 가까스로 회복함.', en: 'Output was set too low and it grows dizzy. The emergency canister arrives and it recovers, narrowly.' }, effects: { health: -9, trust: 3 } } ] },
      { id: 'tap', label: { ko: '팔을 두드려 재촉한다', en: 'Rap the arms to press the issue' }, outcomes: [
        { p: 60, text: { ko: '당직 연구원이 직접 전화를 돌림. 원료는 반나절 만에 도착함.', en: 'The duty researcher makes the phone calls personally. The feedstock arrives within half a day.' }, effects: { health: 8, trust: 4, exposure: 2 } },
        { p: 40, text: { ko: '재촉은 "과도한 요구"로 접수되어 신청서 양식이 두 장 늘어남.', en: 'The urging is logged as "excessive demand," and the request form gains two pages.' }, effects: { health: 2, trust: -5 } } ] },
    ],
  },
  {
    id: 'scp163.kin_question', kind: 'major', roles: ['scp'], when: W, weight: 8, once: false, sources: ['scp-163'],
    title: { ko: '같은 종에 관한 질문', en: 'The Question of Its Kind' },
    text: {
      ko: '위원회가 묻는 문항이 하나 남음. 같은 종이 다른 지층에서 잠들어 있을 가능성에 대해 예/아니요로 답하라는 것임.',
      en: 'The committee has one question left: could others of its kind lie sleeping in other strata? Answer by yes or no.',
    },
    choices: [
      { id: 'yes', label: { ko: '섬세한 팔을 맞부딪힌다', en: 'Clap the fine arms' }, outcomes: [
        { p: 50, text: { ko: '위원회가 지질 조사 예산을 신청함. 조용한 밤이 이어지고 낮은 소리가 길어짐.', en: 'The committee requests a geological survey budget. Quiet nights follow, with longer hums.' }, effects: { exposure: 12, mind: -4, trust: 5 } },
        { p: 35, text: { ko: '답이 "추정"으로 분류됨. 위원 한 명이 답변 양식 옆에 "참고"라고만 적음.', en: 'The answer is filed as "speculative." One member writes only "for reference" beside it.' }, effects: { exposure: 6, trust: 3 } },
        { p: 15, text: { ko: '질문이 이어져 기록실이 밤을 새움. 접근 등급이 한 단계 내려감.', en: 'The questioning runs on and Records works all night. Access is lowered a level.' }, effects: { clearance: -1, exposure: 12, mind: -5 } } ] },
      { id: 'no', label: { ko: '힘센 팔을 맞부딪힌다', en: 'Clap the strong arms' }, outcomes: [
        { p: 70, text: { ko: '위원회가 안건을 접음. 회의록 끝에 "답변에 망설임 있음"이 적힘.', en: 'The committee closes the item. The minutes end with: "answer showed hesitation."' }, effects: { exposure: -4, mind: -4, trust: -2 } },
        { p: 30, text: { ko: '정직하지 않다는 판단이 서류 한쪽에 적힘. 후속 면담이 잡힘.', en: 'A note in the margin questions its honesty. A follow-up interview is scheduled.' }, effects: { trust: -8, mind: -2 } } ] },
      { id: 'still', label: { ko: '주름을 늘어뜨리고 가만히 있는다', en: 'Let the brow folds droop and keep still' }, outcomes: [
        { p: 100, text: { ko: '긴 침묵 끝에 위원회가 휴회함. 주름의 기록란에는 아무것도 적히지 않음.', en: 'After a long silence the committee adjourns. The wrinkle log stays blank.' }, effects: { mind: 3, exposure: 2, trust: -2 } } ] },
    ],
  },
  {
    id: 'scp163.hum_night', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-163'],
    title: { ko: '낮은 소리의 밤', en: 'A Night of Humming' },
    text: {
      ko: '이유 없이 낮은 소리가 몇 번이고 되풀이됨. 격리동 복도의 직원들이 한 명씩 자리를 뜨고, 야간 근무자만 조명 스위치 곁에 남음.',
      en: 'The hum comes again and again, for no stated reason. Staff in the corridor leave one by one, and only the night guard stays by the light switch.',
    },
    choices: [
      { id: 'hold', label: { ko: '소리를 끝까지 낸다', en: 'Hum it out' }, outcomes: [
        { p: 55, text: { ko: '새벽 무렵 되풀이가 멎음. 야간 근무자가 "견딜 만했음"이라고 적고 조명 요청서를 보류함.', en: 'By dawn the humming stops coming back. The guard writes "bearable" and withdraws the lighting request.' }, effects: { mind: 6, trust: 3 } },
        { p: 45, text: { ko: '근무자가 불안을 호소해 교대가 앞당겨짐. 의무실이 복도 전체를 점검함.', en: 'The guard reports unease and the shift is moved up. Medical checks the whole corridor.' }, effects: { mind: 3, trust: -6, exposure: 5 } } ] },
      { id: 'lights', label: { ko: '조명 쪽을 가리킨다', en: 'Point at the lights' }, outcomes: [
        { p: 80, text: { ko: '근무자가 조명을 모두 켬. 소리는 한 시간 뒤에 멎고 격리실이 환해짐.', en: 'The guard switches on every light. The hum stops an hour later in a brightly lit cell.' }, effects: { mind: 4, trust: 4 } },
        { p: 20, text: { ko: '밝은 빛에 주름이 오래 굳음. 눈 위 주름 기록이 다음 날까지 그대로임.', en: 'The bright light holds the wrinkles tight. The log shows no change until the next day.' }, effects: { mind: -4, exposure: 3 } } ] },
      { id: 'quiet', label: { ko: '소리를 삼키고 몸을 낮춘다', en: 'Swallow the hum and fold the legs down' }, outcomes: [
        { p: 100, text: { ko: '조용한 밤이 지나감. 아침 기록에는 "이상 없음"이 적히고 개체는 평소보다 피곤해 보임.', en: 'A silent night passes. The morning log says "nothing to report," though it looks more tired than usual.' }, effects: { mind: -6, exposure: -3, health: 2 } } ] },
    ],
  },
  {
    id: 'scp163.uv_find', kind: 'major', roles: ['scp'], when: W, weight: 9, once: false, sources: ['scp-163'],
    title: { ko: '자외선 흔적', en: 'A Trace in Ultraviolet' },
    text: {
      ko: '외출 중 자외선 손전등을 훑다 자재 창고 바닥에서 빛나는 가는 선을 발견함. 하급 연구원이 영상 기록 각도를 바꿈.',
      en: 'On a walk, the UV torch sweeps over a thin glowing line on the storeroom floor. The junior researcher changes the camera angle.',
    },
    choices: [
      { id: 'point', label: { ko: '선을 손전등으로 따라간다', en: 'Follow the line with the torch' }, outcomes: [
        { p: 45, text: { ko: '선은 오래된 배관 표식으로 밝혀짐. 시설과가 도면을 다시 조사하고 접근 등급이 한 단계 오름.', en: 'The line proves to be an old pipe marking. Facilities re-check the plans and access is raised a level.' }, effects: { clearance: 1, trust: 8, exposure: 5 } },
        { p: 40, text: { ko: '선은 낡은 도료 자국이었음. 연구원이 사진을 지우며 "특이사항 없음"이라고 적음.', en: 'The line is an old paint stripe. The researcher deletes the photos and notes "nothing of note."' }, effects: { mind: -4, exposure: -2 } },
        { p: 15, text: { ko: '걸음이 길어져 필터 경고가 울림. 복귀 후 장치 눈금을 점검함.', en: 'The walk runs long and the filter warning sounds. The unit gauge is checked on return.' }, effects: { health: -6, mind: 3 } } ] },
      { id: 'tug', label: { ko: '연구원의 소매를 당긴다', en: 'Tug the researcher\'s sleeve' }, outcomes: [
        { p: 65, text: { ko: '연구원이 영상을 멈추고 직접 확인함. 기록은 "공동 발견"으로 처리됨.', en: 'The researcher stops the camera and checks in person. The record says "joint discovery."' }, effects: { trust: 7, mind: 3 } },
        { p: 35, text: { ko: '소매가 찢어져 장비 파손 보고서가 올라감. 외출은 그대로 이어짐.', en: 'The sleeve rips and an equipment damage report is filed. The walk continues anyway.' }, effects: { trust: -5, exposure: 3 } } ] },
      { id: 'ignore', label: { ko: '못 본 척 걸음을 옮긴다', en: 'Walk on, pretending not to see' }, outcomes: [
        { p: 100, text: { ko: '연구원은 아무것도 못 본 채 복귀함. 선은 다음 날 바닥 청소 때 지워짐.', en: 'The researcher sees nothing and heads back. The floor is mopped the next day and the line is gone.' }, effects: { mind: -4, trust: -2, exposure: -3 } } ] },
    ],
  },
  {
    id: 'scp163.craft_part', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-163'], minTurn: 8 }, weight: 5, once: false, sources: ['scp-163'],
    title: { ko: '회수된 부품', en: 'The Recovered Part' },
    text: {
      ko: '외출 구역 끝에서 오래된 비행체의 부품 하나가 나온 채 옮겨지기를 기다림. 하급 연구원은 영상 기록을 점검 중임.',
      en: 'At the edge of the walk route, a part of the old craft sits waiting to be moved. The junior researcher is busy checking the camera.',
    },
    choices: [
      { id: 'approach', label: { ko: '부품 쪽으로 걸어간다', en: 'Walk to the part' }, outcomes: [
        { p: 20, text: { ko: '부품과 함께 영상 기록 시야 밖으로 사라짐. 이후 고지대 관측소 몇 곳에서 자외선 신호가 잡힘.', en: 'It vanishes from the camera frame together with the part. Several high-altitude observatories later log ultraviolet signals.' }, end: 'ESCAPED' },
        { p: 45, text: { ko: '연구원이 서둘러 따라붙어 부품을 회수 상자에 넣음. 외출은 일찍 끝나고 보고서가 길어짐.', en: 'The researcher hurries over and boxes the part. The walk ends early and the report runs long.' }, effects: { exposure: 6, trust: -3, mind: 3 } },
        { p: 35, text: { ko: '부품 곁에서 한참 서 있다 돌아옴. 필터 눈금이 바닥에 가까워 복귀 후 호출이 걸림.', en: 'It stands beside the part for a long while and returns. The filter gauge is near empty and the medics are called.' }, effects: { health: -8, mind: 5 } } ] },
      { id: 'point', label: { ko: '연구원에게 부품을 가리킨다', en: 'Point the part out to the researcher' }, outcomes: [
        { p: 70, text: { ko: '부품이 회수되어 연구소로 옮겨짐. 개체의 협조가 "모범적"으로 기록되고 접근 등급이 한 단계 오름.', en: 'The part is retrieved and taken to the lab. Its cooperation is logged as "exemplary" and access is raised a level.' }, effects: { clearance: 1, trust: 10, mind: -3 } },
        { p: 30, text: { ko: '부품은 이미 목록에 있었음. 중복 보고 양식이 하나 더 쌓임.', en: 'The part was already on the list. One more duplicate-report form joins the pile.' }, effects: { trust: -2, mind: -2 } } ] },
      { id: 'return', label: { ko: '신호를 보내 곧장 복귀한다', en: 'Signal for an immediate return' }, outcomes: [
        { p: 100, text: { ko: '연구원이 영상 기록을 정리하며 복귀 경로를 바꿈. 부품은 다음 날 다른 팀이 가져감.', en: 'The researcher re-routes the return as the footage is tidied. Another team collects the part next day.' }, effects: { trust: 4, mind: -4, health: 3, exposure: -3 } } ] },
    ],
  },
];
