// 사건: scp — SCP-085 전용 (CC BY-SA 3.0)
// 원작: content/sources.js의 'scp-085'. 설정 요약과 피할 것은 docs/plans/real-scp.md.

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp085.page_count', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '패드 쪽수 점검. 장수는 맞으나 세 쪽의 모서리가 접혀 있어 직원이 펴서 눌러 둠.',
      en: 'Pad page count checked. All sheets present; three corners were folded and have been flattened.',
    },
    outcomes: [{ p: 100, effects: { health: 2 } }],
  },
  {
    id: 'scp085.sign_lesson', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '신임 직원이 수화 교본을 들고 옴. {codename:이} 틀린 손동작을 정중하게 바로잡아 줌.',
      en: 'A new staffer arrives with a sign-language primer. {codename} politely corrects the hand shapes.',
    },
    outcomes: [
      { p: 70, effects: { trust: 3, mind: 2 } },
      { p: 30, effects: { trust: 1 } },
    ],
  },
  {
    id: 'scp085.frame_puzzle', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '착시 그림 반입. 액자 속에 같은 그림이 작아지며 반복되는 그림이며, {codename:은} 세 번째 액자에서 돌아옴.',
      en: 'An illusion sheet arrives: a framed picture of itself, smaller each time. {codename} turns back at the third frame.',
    },
    outcomes: [
      { p: 80, effects: { mind: 4 } },
      { p: 20, effects: { mind: 2, exposure: 2 } },
    ],
  },
  {
    id: 'scp085.eraser_count', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '지우개 반입 목록 재확인. 입실 때 한 개, 퇴실 때 한 개. 점검표에는 서명란이 세 개 있음.',
      en: 'Eraser inventory rechecked: one in, one out. The checklist has three signature lines.',
    },
    outcomes: [
      { p: 60, effects: { trust: 2 } },
      { p: 40, effects: { trust: 1, mind: -1 } },
    ],
  },
  {
    id: 'scp085.night_moon', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '소등 뒤 {codename:이} 쪽 가장자리에 그려진 달을 오래 바라봄. 야간 일지: 특이 사항 없음.',
      en: 'After lights-out, {codename} gazes a long while at a moon drawn on the page margin. Night log: nothing to report.',
    },
    outcomes: [
      { p: 60, effects: { mind: -2 } },
      { p: 40, effects: { mind: 1 } },
    ],
  },
  {
    id: 'scp085.drawn_umbrella', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '비 오는 풍경 쪽에서 {codename:이} 그려진 우산을 펴 듦. 우산은 실제로 빗방울을 막음.',
      en: '{codename} opens a drawn umbrella in a rainy scene. It does keep the drawn rain off.',
    },
    outcomes: [
      { p: 70, effects: { mind: 2, exposure: 2 } },
      { p: 30, effects: { exposure: 3 } },
    ],
  },
  {
    id: 'scp085.style_shift', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '옮겨 간 쪽의 화풍에 맞춰 {codename}의 선이 굵어짐. 기록 담당이 분류를 "연필"에서 "목탄"으로 고침.',
      en: 'Her lines thicken to suit the page she moved onto. The archivist amends the entry from "pencil" to "charcoal."',
    },
    outcomes: [
      { p: 60, effects: { exposure: 2 } },
      { p: 40, effects: { exposure: 1, trust: 1 } },
    ],
  },
  {
    id: 'scp085.humidity_alarm', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '습도 경보. 제습기를 가동했으나 패드 하단 세 쪽에 물결 모양 주름이 남음.',
      en: 'Humidity alarm. The dehumidifier is run, but the bottom three sheets keep a ripple.',
    },
    outcomes: [
      { p: 55, effects: { health: -3 } },
      { p: 45, effects: { health: 1 } },
    ],
  },
  {
    id: 'scp085.waste_burn', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '버릴 종이를 검사한 뒤 소각함. {codename:은} 소각 담당에게 손을 흔들고, 담당은 목례로 답함.',
      en: 'Discarded paper is inspected, then burned. {codename} waves at the incinerator technician, who nods back.',
    },
    outcomes: [
      { p: 70, effects: { trust: 2 } },
      { p: 30, effects: { trust: 1, mind: 1 } },
    ],
  },
  {
    id: 'scp085.note_exchange', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '{codename:이} 패드에 "오늘 커피는 무슨 맛?"이라 적음. 직원은 "구내식당 맛"이라 답함.',
      en: '{codename} writes on the pad: "What flavour is today\'s coffee?" The staffer answers: "Cafeteria."',
    },
    outcomes: [
      { p: 70, effects: { trust: 2, mind: 1 } },
      { p: 30, effects: { mind: 2 } },
    ],
  },
  {
    id: 'scp085.coffee_ring', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    text: {
      ko: '직원의 컵이 패드 위에 놓여 둥근 얼룩이 남음. 용지 손상 보고서가 접수됨. 컵 주인은 사과문을 작성함.',
      en: 'A staffer\'s mug leaves a round stain on the pad. Damage report filed; the owner writes an apology.',
    },
    outcomes: [
      { p: 60, text: { ko: '얼룩이 그림 한 칸을 가로지름. 마르는 데 하루가 걸려 그날 면담이 취소됨.', en: 'The stain runs across one panel. It takes a day to dry, and that day’s session is cancelled.' }, effects: { health: -3, trust: -1 } },
      { p: 40, text: { ko: '얼룩은 여백에만 남음. 보고서는 "경미"로 종결되고 사과문은 수리됨.', en: 'The stain stays in the margin. The report closes as "minor" and the apology is accepted.' }, effects: { health: -1, trust: 1 } },
    ],
  },
  {
    id: 'scp085.maze_sheet', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-085'], stats: { mind: { max: 30 } } }, weight: 14, once: false, sources: ['scp-085'],
    text: {
      ko: '직원이 미로 한 장을 슬쩍 밀어 넣고 감. 출구는 두 곳이며, 둘 다 입구로 이어짐.',
      en: 'A staffer slides a maze under the pad and leaves. It has two exits, and both lead back to the entrance.',
    },
    outcomes: [
      { p: 80, effects: { mind: 5 } },
      { p: 20, effects: { mind: 3, trust: 2 } },
    ],
  },

  // ── 큰 사건 ──
  {
    id: 'scp085.redrawn_maze', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    title: { ko: '다시 그려지는 미로', en: 'The Redrawn Maze' },
    text: {
      ko: '직원이 미로 그림을 한 장 가져옴. 한 시간마다 벽 몇 개를 지우고 새로 그리며, 과제는 "출구 표시 세 곳 찾기"임. 색연필 한 자루가 함께 옴.',
      en: 'A staffer brings a drawn maze and will erase and redraw a few walls every hour. Task: "mark three exits." One coloured pencil is supplied.',
    },
    choices: [
      { id: 'walk', label: { ko: '미로 안으로 걸어 들어간다', en: 'Walk into the maze' }, outcomes: [
        { p: 65, text: { ko: '여섯 시간 뒤 출구 두 곳을 표시함. 직원은 "충분히 양호"라고 기록함.', en: 'Six hours later two exits are marked. The staffer logs it as "adequate."' }, effects: { mind: 12, trust: 4 } },
        { p: 35, text: { ko: '벽이 바뀔 때마다 길을 잃어 하루를 넘김. 귀환 뒤 {codename:은} 선이 연해져 있음.', en: 'Every redraw undoes her route, and a day passes. She returns with fainter lines.' }, effects: { mind: 6, health: -6, exposure: 5 } },
      ] },
      { id: 'draw', label: { ko: '밖에서 연필로 짚는다', en: 'Trace it from outside' }, outcomes: [
        { p: 100, text: { ko: '연필로 짚어 출구 하나를 찾음. 과제는 부분 완료로 처리됨.', en: 'One exit is found by tracing. The task is filed as partially complete.' }, effects: { mind: 5, trust: 2 } },
      ] },
    ],
  },
  {
    id: 'scp085.pad_swap', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    title: { ko: '패드 교체', en: 'Pad Replacement' },
    text: {
      ko: '쓰던 드로잉 패드의 쪽수가 얼마 남지 않음. 새 패드를 맞닿게 놓아야 {codename:이} 옮겨 갈 수 있음. 판지 표지는 건너지 못함.',
      en: 'The old drawing pad is nearly full. The new one must be placed touching for {codename} to cross. Card covers do not carry her over.',
    },
    choices: [
      { id: 'move', label: { ko: '맞닿은 쪽으로 옮겨 간다', en: 'Cross at the touching page' }, outcomes: [
        { p: 70, text: { ko: '새 패드의 첫 장에 무사히 안착함. 흰 종이가 마음에 든다는 메모를 남김.', en: 'She settles on the first sheet of the new pad and leaves a note praising the white paper.' }, effects: { health: 12, mind: 4, exposure: 3 } },
        { p: 30, text: { ko: '맞닿은 틈에 판지가 끼어 이동이 한 차례 실패함. 재배치에 하루가 걸림.', en: 'A strip of card sat in the gap and the first crossing failed. Realignment takes a day.' }, effects: { health: -5, mind: -4 } },
      ] },
      { id: 'wait', label: { ko: '낡은 패드를 더 쓴다', en: 'Keep using the old pad' }, outcomes: [
        { p: 100, text: { ko: '교체는 미뤄짐. 구매 부서가 신규 패드의 "승인 번호"를 요청함.', en: 'Replacement is postponed. Procurement requests an "approval number" for the new pad.' }, effects: { health: -8, trust: 3 } },
      ] },
    ],
  },
  {
    id: 'scp085.fire_drill', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    title: { ko: '화재 대비 점검', en: 'Fire Safety Inspection' },
    text: {
      ko: '연 1회 화재 설비 점검일. 담당자가 "오늘 천장 분사 장치를 시험함"이라고 안내함. 방 안에는 종이뿐임.',
      en: 'Annual fire-suppression inspection. The technician announces a ceiling sprinkler test. The room contains only paper.',
    },
    choices: [
      { id: 'cooperate', label: { ko: '시험에 협조한다', en: 'Cooperate with the test' }, outcomes: [
        { p: 60, text: { ko: '패드를 방수 상자에 넣고 시험함. 설비는 정상이며, 담당자는 사과 쪽지를 남김.', en: 'The pad goes in a waterproof case during the test. Equipment passes; the technician leaves an apology note.' }, effects: { trust: 10, health: -3 } },
        { p: 40, text: { ko: '상자 이음새로 물이 스며 용지 일부가 젖음. 건조 처리 후 움직임이 느려짐.', en: 'Water seeps through the case seam and wets part of the paper. After drying her movement is slower.' }, effects: { trust: 6, health: -12 } },
      ] },
      { id: 'refuse', label: { ko: '시험을 미루자고 적는다', en: 'Write that it should be postponed' }, outcomes: [
        { p: 100, text: { ko: '점검이 다음 분기로 밀림. 안전팀이 사유서 세 부를 요구함.', en: 'Inspection slips to next quarter. Safety asks for three copies of the reason.' }, effects: { trust: -8, mind: 3 } },
      ] },
    ],
  },
  {
    id: 'scp085.low_season', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    title: { ko: '의욕이 없는 계절', en: 'A Quiet Season' },
    text: {
      ko: '{codename:이} 몇 주째 그림을 그리지 않고 쪽 한가운데 앉아 있음. 수화 답은 짧고, 매일 끼워 주는 새 종이는 쌓여 감.',
      en: '{codename} has not drawn for weeks and sits mid-page. Her signed replies are short, and the fresh sheets pile up.',
    },
    choices: [
      { id: 'illusion', label: { ko: '착시 그림을 달라고 적는다', en: 'Ask for an illusion sheet' }, outcomes: [
        { p: 65, text: { ko: '요청한 그림이 도착함. {codename:이} 한참 뒤 그림 속에서 손짓으로 길을 묻기 시작하고, 직원이 길을 안내함.', en: 'The sheet she asked for arrives. After a while {codename} begins signing questions about the way, and the staffer gives directions.' }, effects: { mind: 14, trust: 3 } },
        { p: 35, text: { ko: '그림이 도착했으나 반응은 없음. 그림은 패드 곁에 남겨 둠. 다음 날 위치가 바뀌어 있음.', en: 'The sheet arrives and she does not react. It is left beside the pad; next day it has moved.' }, effects: { mind: 5 } },
      ] },
      { id: 'sit', label: { ko: '직원에게 작게 손을 흔든다', en: 'Give the staffer a small wave' }, outcomes: [
        { p: 100, text: { ko: '{codename:이} 작게 손을 흔들자 직원이 곁에 앉아 두 시간 동안 아무것도 하지 않고 함께 있음.', en: '{codename} gives a small wave. The staffer sits beside the pad for two hours, doing nothing.' }, effects: { mind: 8, trust: 5 } },
      ] },
      { id: 'leave', label: { ko: '쪽 한가운데 그대로 있는다', en: 'Stay where you are' }, outcomes: [
        { p: 100, text: { ko: '{codename:은} 움직이지 않음. 일정은 차질 없이 끝나고 일지에는 "활동 저조"라는 문구만 남음.', en: '{codename} does not move. The schedule runs smoothly and the log reads only "low activity."' }, effects: { mind: -8, trust: -4 } },
      ] },
    ],
  },
  {
    id: 'scp085.borrowed_style', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 10, once: false, sources: ['scp-085'],
    title: { ko: '낯선 화풍', en: 'A Strange Style' },
    text: {
      ko: '직원이 풍경화 도판집을 펴 둠. 맞닿은 쪽으로 들어가면 {codename:은} 그 쪽 화풍으로 그려지게 됨. 사진판은 건너지 못함.',
      en: 'A staffer opens a landscape portfolio. If {codename} steps onto the touching page, she is redrawn in its style. Photo plates cannot be crossed.',
    },
    choices: [
      { id: 'enter', label: { ko: '풍경 속으로 들어간다', en: 'Step into the landscape' }, outcomes: [
        { p: 60, text: { ko: '수채화 속 호수 둘레를 걸음. 돌아온 뒤 선 끝에 물빛이 조금 남음.', en: 'She walks round a watercolour lake and returns with a faint blue at the line ends.' }, effects: { mind: 10, exposure: 8 } },
        { p: 40, text: { ko: '화풍이 달라 돌아오는 쪽을 찾지 못함. 직원이 쪽을 넘겨 가며 두 시간 만에 찾음.', en: 'The unfamiliar style hides the way back; the staffer turns pages for two hours to find it.' }, effects: { mind: -4, exposure: 12, health: -4 } },
      ] },
      { id: 'decline', label: { ko: '정중히 사양한다', en: 'Politely decline' }, outcomes: [
        { p: 100, text: { ko: '도판집이 회수됨. 직원은 "다음엔 인물화가 없는 것으로" 하고 메모함.', en: 'The portfolio is collected. The staffer notes: "next time, one without portraits."' }, effects: { trust: 4, mind: -2 } },
      ] },
    ],
  },
  {
    id: 'scp085.supervised_visit', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'], minTurn: 6, clearance: { max: 1 } }, weight: 9, once: false, sources: ['scp-085'],
    title: { ko: '감독 면담 승인', en: 'Supervised Contact Approved' },
    text: {
      ko: '2등급 직원 면담 자격 심사. 담당자가 패드 앞에서 "수화로 자기소개를 해 달라"고 요청함. 심사표는 서명란만 열 칸임.',
      en: 'Review for Level 2 supervised contact. The assessor asks her to introduce herself in sign. The form is ten signature boxes long.',
    },
    choices: [
      { id: 'sign', label: { ko: '수화로 차분히 소개한다', en: 'Introduce yourself in sign' }, outcomes: [
        { p: 55, text: { ko: '소개가 끝나자 담당자가 마지막 칸에 서명함. 면담 자격이 한 단계 올라감.', en: 'The assessor signs the last box. Her contact level is raised one step.' }, effects: { trust: 12, mind: 4, clearance: 1 } },
        { p: 45, text: { ko: '긴장으로 손동작이 흐려져 재심사로 결정됨. 심사표는 새로 발급됨.', en: 'Nerves blur her signing, and a re-review is ordered. A fresh form is issued.' }, effects: { trust: 3, mind: -4 } },
      ] },
      { id: 'write', label: { ko: '글로 소개를 적는다', en: 'Write the introduction' }, outcomes: [
        { p: 70, text: { ko: '정자체 글씨가 호평받음. 자격은 유지되고 신뢰도 기록이 오름.', en: 'The neat lettering is praised. Level unchanged; trust rating rises.' }, effects: { trust: 8 } },
        { p: 30, text: { ko: '글씨가 지나치게 작다는 지적을 받음. 재작성 요청이 접수됨.', en: 'Lettering judged too small. A rewrite is requested.' }, effects: { trust: -3, mind: -2 } },
      ] },
    ],
  },
  {
    id: 'scp085.practice_page', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'], minTurn: 8, stats: { trust: { min: 55 } } }, weight: 8, once: false, sources: ['scp-085'],
    title: { ko: '연습 쪽 사건', en: 'The Practice Page' },
    text: {
      ko: '{codename:은} 연습용 쪽에 점검 구역 밖 방 구조를 그려 놓음. 직원이 발견한 시점에는 이미 방 안의 의자가 움직이고 있음.',
      en: '{codename} has sketched a room outside her zone on a practice sheet. By the time staff notice, the drawn chair is already moving.',
    },
    choices: [
      { id: 'report', label: { ko: '직접 신고하러 간다', en: 'Report it yourself' }, outcomes: [
        { p: 70, text: { ko: '스스로 쪽지를 들고 와 상황이 설명됨. 규정 위반 아님으로 판정되어 쪽만 압수됨.', en: 'She brings the page herself and explains. Ruled no violation; the sheet is simply impounded.' }, effects: { trust: 8, mind: -3 } },
        { p: 30, text: { ko: '신고 전에 담당자가 먼저 발견함. 경위서 작성 후 경고가 기록됨.', en: 'The officer finds it first. After a statement, a warning is entered.' }, effects: { trust: -10, clearance: -1 } },
      ] },
      { id: 'hide', label: { ko: '쪽을 뒤쪽 장에 끼운다', en: 'Tuck it into the back pages' }, outcomes: [
        { p: 45, text: { ko: '소각 점검에서 걸리지 않고 지나감. 다만 쪽은 이후 한 번 더 움직임.', en: 'It slips past the incineration check, though the sheet moves once more later.' }, effects: { exposure: 10, mind: 3 } },
        { p: 55, text: { ko: '검사에서 즉시 발견됨. 허가 없는 그림 은닉으로 협력 등급이 조정됨.', en: 'Found at once on inspection. Cooperation grade is cut for unauthorised concealment.' }, effects: { trust: -15, clearance: -1, exposure: 6 } },
      ] },
    ],
  },
  {
    id: 'scp085.water_leak', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'] }, weight: 8, once: false, sources: ['scp-085'],
    title: { ko: '천장 누수', en: 'Ceiling Leak' },
    text: {
      ko: '위층 배관이 새어 천장에서 물이 떨어짐. 패드의 가장자리 네 쪽이 젖고 인근 서류함도 습기를 먹음. 당직 직원이 도착하기까지 몇 분 남음.',
      en: 'A pipe upstairs leaks and water drips from the ceiling. Four edge sheets of the pad are wet, and a nearby cabinet is damp. The on-duty staffer is minutes away.',
    },
    choices: [
      { id: 'dry', label: { ko: '마른 쪽으로 이동해 기다린다', en: 'Move to a dry sheet and wait' }, outcomes: [
        { p: 75, text: { ko: '젖지 않은 쪽에서 버팀. 당직 직원이 젖은 쪽을 말린 뒤 보고서를 남김.', en: 'She waits on a dry sheet. The staffer dries the wet pages and files a report.' }, effects: { health: -6, trust: 4 } },
        { p: 25, text: { ko: '이동 중 쪽 일부가 번져 선이 흐려짐. 복구에는 두 달이 걸릴 것으로 추정됨.', en: 'Part of a sheet runs mid-move and lines blur. Estimated repair time: two months.' }, effects: { health: -16, mind: -4 } },
      ] },
      { id: 'folder', label: { ko: '서류함 속 서류 쪽으로 건너간다', en: 'Cross to the cabinet papers' }, outcomes: [
        { p: 45, text: { ko: '건조한 서류 위로 피신하여 용지는 지킴. 서류가 움직인다는 보고가 올라감.', en: 'She shelters on dry paperwork and the pad is saved. A report states the files are moving.' }, effects: { health: 6, exposure: 14, trust: -4 } },
        { p: 55, text: { ko: '서류는 안전했으나 가장자리가 접혀 바깥으로 나갈 뻔함. 담당자가 즉시 제지함.', en: 'The files are safe, but a folded edge nearly takes her out of the room. The officer stops it.' }, effects: { exposure: 8, trust: -8, mind: 3 } },
      ] },
    ],
  },
  {
    id: 'scp085.transfer_folder', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-085'], minTurn: 14, stats: { trust: { min: 40 } } }, weight: 4, once: true, sources: ['scp-085'],
    title: { ko: '이관 서류철', en: 'The Transfer Folder' },
    text: {
      ko: '부지 이전용 서류철 이송일. 방 앞에 놓인 서류철 끝이 {codename}의 패드와 맞닿아 있음. 검사원은 서명 한 칸이 남았다며 자리를 비움.',
      en: 'Records are being moved to another site. A folder rests against {codename}\'s pad, edge to edge. The inspector steps out, one signature box remaining.',
    },
    choices: [
      { id: 'cross', label: { ko: '서류철 속으로 건너간다', en: 'Cross into the folder' }, outcomes: [
        { p: 30, text: { ko: '서류철이 이송 차량에 실려 기지를 떠남. 검사 표에는 "이상 없음"으로 적혀 있음.', en: 'The folder rides a transfer van out of the site. The inspection sheet reads "no irregularities."' }, effects: { exposure: 10 }, end: 'ESCAPED' },
        { p: 45, text: { ko: '건너가기 직전 검사원이 돌아옴. 서류철은 봉인되고 신뢰 평가서가 새로 작성됨.', en: 'The inspector returns just before she crosses. The folder is sealed and a new trust assessment is written.' }, effects: { trust: -14, exposure: 6, clearance: -1 } },
        { p: 25, text: { ko: '건넜다가 마음을 바꿈. 서류철에서 되돌아와 자진 신고함. 방에는 사과문 한 장이 남음.', en: 'She crosses, changes her mind and returns, then reports it herself. An apology sheet is left in the room.' }, effects: { trust: 4, mind: 5, exposure: 6 } },
      ] },
      { id: 'sign', label: { ko: '서명란 대신 인사를 적는다', en: 'Write a greeting in the box' }, outcomes: [
        { p: 100, text: { ko: '서명란에 "수고하셨습니다"가 적힘. 검사원은 웃으며 서류철을 반려 처리함.', en: 'The box reads "thank you for your work." The inspector smiles and returns the folder unsigned.' }, effects: { trust: 10, mind: 6, clearance: 1 } },
      ] },
    ],
  },
];
