// 실제 SCP 문서를 바탕으로 한 협력 개체 (CC BY-SA 3.0).
// 각 개체의 id는 content/sources.js의 출처 id와 같고, 지정 번호는 그 출처의 title이다.
// 설정은 원문을 옮기지 않고 우리 말로 새로 썼다. 전용 사건은 content/events/scpNNN.js.
// id는 바꾸거나 지우지 않는다(보관소의 옛 기록이 참조한다). 텍스트에는 변수·편집 문법을 쓰지 않는다.

/** @typedef {import('../src/engine/types.js').AnomalyDef} AnomalyDef */

/** 사람 몸을 전제한 공용 일상 사건. 젤리나 그림인 개체에게는 나오지 않는다. */
const BODILY = ['common.routine_checkup', 'common.stairs_instead', 'common.sofa_nap', 'common.badge_reader'];

/** @type {AnomalyDef[]} */
export const ANOMALIES = [
  {
    id: 'scp-999',
    weight: 25,
    alias: { ko: '간지럼 괴물', en: 'The Tickle Monster' },
    name: null,
    nationality: null,
    age: { ko: '해당 없음', en: 'N/A' },
    intake: { ko: '확보 경위 비공개. 확보 직후부터 줄곧 협조적임.', en: 'Recovery details withheld. Cooperative from the day of recovery.' },
    intro: {
      ko: '주황색 반투명 젤리 형태의 Safe 등급 개체. 말은 하지 않지만 알아듣는 것으로 보이며, 닿은 사람의 기분을 눈에 띄게 끌어올림. 방문 신청 대기 명단이 김.',
      en: 'A translucent orange gel, Safe class. Does not speak but appears to understand, and noticeably lifts the mood of anyone it touches. The visitation waiting list is long.',
    },
    ability: { ko: '닿은 사람의 기분이 좋아지고, 그 기분이 한동안 이어짐.', en: 'Contact lifts a person’s mood, and the effect lingers.' },
    traits: ['reckless'],
    stats: { health: 75, mind: 70, trust: 50, exposure: 40 },
    // 턴(1년)당 변화. 전용 사건이 오리지널보다 신뢰를 더 올려 주므로 역할 값 대신 이 값을 쓴다(make sim으로 맞춤).
    drift: { health: -1.15, mind: -1.1, trust: -1.8, exposure: 0.6 },
    clearance: 1,
    excludeEvents: BODILY,
    endings: ['NEUTRALIZED', 'ESCALATED', 'DORMANT', 'RECONTAINED', 'ESCAPED', 'ARCHIVED'],
    zeroEndings: { health: 'NEUTRALIZED', exposure: 'ESCALATED', mind: 'DORMANT', trust: 'RECONTAINED' },
    endingText: {
      NEUTRALIZED: {
        ko: '젤리 조직이 형태를 잃고 활동을 멈춤. 마지막 방문 일지에는 직원 열한 명의 서명이 있음.',
        en: 'The gel lost its form and ceased all activity. The final visitor log carries eleven staff signatures.',
      },
      ESCALATED: {
        ko: '기분을 끌어올리는 효과가 통제 범위를 넘어 퍼짐. 접촉 방문이 전면 중단되고 격리 절차가 새로 작성됨.',
        en: 'The mood effect spread beyond controllable range. Contact visits suspended; procedures rewritten from scratch.',
      },
      DORMANT: {
        ko: '낮은 돔 모양으로 굳은 채 자극에 반응하지 않음. 방에서는 여전히 좋은 냄새가 난다는 보고가 있음.',
        en: 'Settled into a still, low dome and stopped responding. Staff report the room still smells pleasant.',
      },
      RECONTAINED: {
        ko: '방문 특권이 회수되고 표준 격리실로 옮겨짐. 문 앞에 놓고 간 사탕은 반입 금지 물품으로 압수됨.',
        en: 'Visitation privileges revoked; moved to standard containment. Sweets left at the door were confiscated as contraband.',
      },
      ESCAPED: {
        ko: '환기구를 지나 격리 구역을 벗어남. 이후 인근 소아 병동에서 원인 미상의 웃음소리가 보고됨.',
        en: 'Left the containment zone through a ventilation duct. A nearby children’s ward later reported laughter of unknown origin.',
      },
      ARCHIVED: {
        ko: '협력 업무 종료. 장기 보관 구역으로 옮겨졌으나 방문 신청은 줄지 않음.',
        en: 'Cooperative duties concluded. Moved to long-term storage; visitation requests have not slowed.',
      },
    },
  },
  {
    id: 'scp-073',
    weight: 25,
    alias: { ko: '카인', en: 'Cain' },
    name: { ko: '미상(스스로 카인이라 부름)', en: 'Unknown (calls himself Cain)' },
    nationality: { ko: '미상', en: 'Unknown' },
    age: { ko: '외견 30대 초반', en: 'Appears early thirties' },
    intake: { ko: '확보 경위 비공개. 확보 당시부터 저항 없이 협조함.', en: 'Recovery details withheld. Has cooperated without resistance since recovery.' },
    intro: {
      ko: '팔다리와 척추 일부가 금속으로 된 인간형 개체. 정중하고 한 번 본 것은 잊지 않음. 닿은 나무와 종이를 썩게 하면서도 재단 기록의 예비 사본을 머릿속에 보관하는 일을 맡음.',
      en: 'A humanoid whose limbs and part of the spine are metal. Courteous, and forgets nothing he has seen. Wood and paper decay at his touch, yet he is the Foundation’s living backup copy of its records.',
    },
    ability: { ko: '해치려 하면 피해가 가한 쪽으로 돌아감. 식물성 물질을 썩게 함.', en: 'Harm aimed at him returns to its source. Plant matter decays at his touch.' },
    traits: ['calm', 'loyal'],
    stats: { health: 95, mind: 55, trust: 55, exposure: 55 },
    // 턴(1년)당 변화. 전용 사건이 오리지널보다 신뢰를 더 올려 주므로 역할 값 대신 이 값을 쓴다(make sim으로 맞춤).
    drift: { mind: -0.6, trust: -1.6, exposure: 0.5 },
    clearance: 2,
    // 식물성 재료(소파·담요·화분)가 닿으면 썩는 설정과 맞지 않는 공용 사건
    excludeEvents: ['common.sofa_nap', 'common.office_plant'],
    endings: ['DORMANT', 'ESCALATED', 'RECONTAINED', 'ARCHIVED'],
    zeroEndings: { health: 'DORMANT', exposure: 'ESCALATED', mind: 'DORMANT', trust: 'RECONTAINED' },
    endingText: {
      DORMANT: {
        ko: '늘 앉던 자리에서 응답을 멈춤. 외워 둔 기록을 꺼낼 방법이 없어 예비 사본 업무가 재편됨.',
        en: 'Stopped responding at his usual post. The records he memorized cannot be retrieved; backup duties reassigned.',
      },
      ESCALATED: {
        ko: '주변 토양이 메마르는 범위가 측정 한계를 넘어 넓어짐. 기지 내 이동 특권이 정지되고 격리 절차가 개정됨.',
        en: 'The radius of dead soil around him grew past measurable limits. Movement privileges suspended; procedures revised.',
      },
      RECONTAINED: {
        ko: '협력 협정이 파기되고 지하 격리실로 옮겨짐. 이송 내내 한마디도 하지 않고 따랐다고 기록됨.',
        en: 'Cooperation agreement voided; transferred to a sublevel cell. Records note he complied without a word.',
      },
      ARCHIVED: {
        ko: '예비 사본 업무 종료. 장기 보관 구역으로 옮겨졌고, 연 1회 면담마다 60년 치 기록을 한 줄도 틀리지 않고 암송함.',
        en: 'Backup duties concluded. Moved to long-term storage; at each annual interview he recites sixty years of records without a single error.',
      },
    },
  },
  {
    id: 'scp-507',
    weight: 25,
    alias: { ko: '마지못한 차원 여행자', en: 'Reluctant Dimension Hopper' },
    name: { ko: '밝히지 않음(별명으로 응답)', en: 'Undisclosed (answers to nicknames)' },
    nationality: { ko: '미상(억양 불명)', en: 'Unknown (accent unplaceable)' },
    age: { ko: '성인 외견', en: 'Appears adult' },
    intake: { ko: '확보 경위 비공개. 호위와 장비 지원을 조건으로 협조함.', en: 'Recovery details withheld. Cooperates in exchange for an escort and equipment support.' },
    intro: {
      ko: '특별할 것 없는 성인 외견의 인간형 개체. 예고 없이 다른 평행 세계로 넘어갔다가 돌아오며, 언제 갈지는 스스로 정하지 못함. 늘 비상용 배낭을 멤.',
      en: 'An unremarkable-looking adult humanoid. Shifts into parallel worlds without warning and comes back, never by choice. Always wears an emergency pack.',
    },
    ability: { ko: '예고 없이 평행 세계로 넘어갔다가 같은 자리로 돌아옴.', en: 'Shifts into parallel worlds without warning, returning to the same spot.' },
    traits: ['curious', 'lucky'],
    stats: { health: 75, mind: 60, trust: 45, exposure: 50 },
    // 턴(1년)당 변화. 전용 사건이 오리지널보다 신뢰를 더 올려 주므로 역할 값 대신 이 값을 쓴다(make sim으로 맞춤).
    drift: { health: -1.5, mind: -1, trust: -1.5, exposure: 1 },
    clearance: 1,
    endings: ['NEUTRALIZED', 'ESCALATED', 'DORMANT', 'RECONTAINED', 'ESCAPED', 'EXPLAINED', 'ARCHIVED'],
    zeroEndings: { health: 'NEUTRALIZED', exposure: 'ESCALATED', mind: 'DORMANT', trust: 'RECONTAINED' },
    endingText: {
      NEUTRALIZED: {
        ko: '마지막 이동에서 돌아온 직후 생명 활동이 정지함. 배낭은 다음 회수조의 장비로 재지급됨.',
        en: 'Vital signs ceased shortly after returning from a final shift. The pack was reissued to the next retrieval team.',
      },
      ESCALATED: {
        ko: '이동이 하루 수십 번으로 늘어 호위가 불가능해짐. 협력 관계는 종료되고 격리 절차가 전면 개정됨.',
        en: 'Shifts rose to dozens a day, making escort impossible. Cooperation ended; procedures fully revised.',
      },
      DORMANT: {
        ko: '돌아온 뒤 말과 반응을 멈춤. 그 뒤로 이동은 관측되지 않았고 정기 점검 대상으로 전환됨.',
        en: 'Stopped speaking and responding after a return. No further shifts observed; moved to periodic inspection.',
      },
      RECONTAINED: {
        ko: '협력 협정이 파기됨. 호위 특권과 인터넷 접근이 회수되고 표준 격리실로 돌아감. 이동은 여전히 막을 수 없음.',
        en: 'Cooperation agreement voided. Escort and internet privileges revoked; returned to standard containment. The shifts, of course, continue.',
      },
      ESCAPED: {
        ko: '이동한 뒤 돌아오지 않음. 머물 만한 세계를 찾은 것으로 추정되며, 회수조 파견은 승인되지 않음.',
        en: 'Did not return from a shift. Presumed to have found a world worth staying in; retrieval not authorized.',
      },
      EXPLAINED: {
        ko: '1년 동안 이동이 한 번도 없어 격리 해제됨. 기억소거 후 사회로 돌아갔고, 처음으로 서류에 이름을 적어야 했음.',
        en: 'No shifts for a full year; decommissioned. Amnesticized and returned to society, which meant writing down a name for the first time.',
      },
      ARCHIVED: {
        ko: '협력 업무 종료. 장기 보관 구역으로 옮겨졌으나, 연 1회 면담 날 그 자리에 있었던 적은 절반뿐임.',
        en: 'Cooperative duties concluded. Moved to long-term storage; present for roughly half of the annual interviews.',
      },
    },
  },
  {
    id: 'scp-085',
    weight: 25,
    alias: { ko: '캐시', en: 'Cassy' },
    name: { ko: '캐시(본인이 원하는 호칭)', en: 'Cassy (preferred name)' },
    nationality: null,
    age: { ko: '해당 없음(그림)', en: 'N/A (drawing)' },
    intake: { ko: '재단 실험 중 그려진 스케치에서 비롯됨.', en: 'Originated from a sketch drawn during a Foundation experiment.' },
    intro: {
      ko: '종이 위에서 흑백 만화처럼 움직이는 키 15cm의 그림 속 인물. 목소리가 없어 수화와 글로 대화하며, 맞닿은 종이와 그림 사이로만 옮겨 다님.',
      en: 'A fifteen-centimetre drawn figure who moves like a black-and-white cartoon. Has no voice, so talks in sign language and writing, and travels only between sheets of paper that touch.',
    },
    ability: { ko: '맞닿은 그림 사이를 옮겨 다니고, 그림 속 물건을 실제처럼 씀.', en: 'Moves between touching drawings and uses drawn objects as if they were real.' },
    traits: ['curious', 'frail'],
    stats: { health: 60, mind: 40, trust: 50, exposure: 35 },
    // 턴(1년)당 변화. 전용 사건이 오리지널보다 신뢰를 더 올려 주므로 역할 값 대신 이 값을 쓴다(make sim으로 맞춤).
    drift: { health: -0.5, mind: -1.15, trust: -1.4, exposure: 0.35 },
    clearance: 1,
    excludeEvents: BODILY,
    endings: ['NEUTRALIZED', 'ESCALATED', 'DORMANT', 'RECONTAINED', 'ESCAPED', 'ARCHIVED'],
    zeroEndings: { health: 'NEUTRALIZED', exposure: 'ESCALATED', mind: 'DORMANT', trust: 'RECONTAINED' },
    endingText: {
      NEUTRALIZED: {
        ko: '용지 손상이 복구 한계를 넘어 움직임이 멈춤. 마지막 장에는 손을 흔드는 그림이 남아 있음.',
        en: 'Damage to the paper passed the point of repair, and movement stopped. The last page shows a figure waving.',
      },
      ESCALATED: {
        ko: '닿은 그림이 움직이는 범위가 드로잉 패드 밖 문서로 번짐. 기지 안의 종이를 모두 점검하고 격리 절차를 개정함.',
        en: 'Animation spread from her pad into nearby documents. Every sheet of paper on site was inspected; procedures revised.',
      },
      DORMANT: {
        ko: '그림 속 의자에 앉은 채 움직임을 멈춤. 담당 직원이 매주 새 그림을 한 장씩 패드에 끼워 넣고 있음.',
        en: 'Stopped moving, seated in a drawn chair. Her handler slips one new drawing into the pad every week.',
      },
      RECONTAINED: {
        ko: '협력 협정이 파기됨. 면회 특권이 회수되고 드로잉 패드는 잠긴 서랍으로 옮겨짐.',
        en: 'Cooperation agreement voided. Visitation revoked; the drawing pad moved to a locked drawer.',
      },
      ESCAPED: {
        ko: '반출 문서 사이에 섞여 격리실을 벗어남. 이후 한 공공 도서관에서 삽화가 움직였다는 제보가 한 건 접수됨.',
        en: 'Left containment tucked between outgoing documents. One report has since come in of an illustration moving in a public library.',
      },
      ARCHIVED: {
        ko: '협력 업무 종료. 장기 보관 구역으로 옮겨졌고, 연 1회 면담은 새 드로잉 패드를 건네는 것으로 시작함.',
        en: 'Cooperative duties concluded. Moved to long-term storage; each annual interview begins with handing over a fresh drawing pad.',
      },
    },
  },
  // ── 2차 묶음(2026-12-06). 설정 요약과 피할 것은 docs/plans/real-scp-2.md ──
  {
    id: 'scp-2006',
    weight: 25,
    alias: { ko: '너무 무서운 녀석', en: 'Too Spooky' },
    name: null,
    nationality: null,
    age: { ko: '미상', en: 'Unknown' },
    intake: { ko: '확보 경위 비공개. 확보 이후 줄곧 격리실 안에서 "공연"을 이어 감.', en: 'Recovery details withheld. Has been "performing" inside its cell ever since.' },
    intro: {
      ko: '평소에는 지름 50cm쯤 되는 공 모양이지만 모양·크기·재질·목소리를 마음대로 바꾸는 변신체. 사람을 놀래키는 것이 삶의 보람이며, 공포는 싸구려 괴물 영화로만 배웠음.',
      en: 'Usually a ball about half a metre across, but it can take any shape, size, material or voice it likes. Scaring people is its calling, and everything it knows about fear comes from cheap monster films.',
    },
    ability: { ko: '무엇으로든 변신함. 무엇이 정말 무서운지는 모름.', en: 'Can become anything. Has no idea what is actually scary.' },
    traits: ['reckless', 'stubborn'],
    stats: { health: 95, mind: 55, trust: 50, exposure: 35 },
    // 다칠 수 없는 개체라 체력 변화가 없고, 체력 0도 휴면으로 처리한다(073과 같음).
    drift: { mind: -1.1, trust: -1.35, exposure: 0.35 },
    clearance: 0,
    excludeEvents: BODILY,
    endings: ['ESCALATED', 'DORMANT', 'RECONTAINED', 'ESCAPED', 'ARCHIVED'],
    zeroEndings: { health: 'DORMANT', exposure: 'ESCALATED', mind: 'DORMANT', trust: 'RECONTAINED' },
    endingText: {
      ESCALATED: {
        ko: '무엇이 정말 무서운지 알아냄. 그날부터 연기 교육을 받은 직원도 겁먹은 척할 필요가 없어졌음. 격리 등급과 절차를 전면 개정함.',
        en: 'It worked out what is actually frightening. From that day on, even trained staff no longer had to pretend. Classification and procedures fully revised.',
      },
      DORMANT: {
        ko: '공 모양으로 돌아간 뒤 반응을 멈춤. 매달 상영하는 영화는 관객이 없어도 계속 틂.',
        en: 'Returned to its ball shape and stopped responding. The monthly film is still screened, audience or not.',
      },
      RECONTAINED: {
        ko: '직원들이 겁먹은 척 연기해 왔다는 사실을 알게 된 뒤 협조를 거부함. 상영 특권을 회수하고 면회를 중단함.',
        en: 'Stopped cooperating after learning the staff had only been pretending to be scared. Screening privileges revoked; visits suspended.',
      },
      ESCAPED: {
        ko: '격리실을 벗어남. 이후 몇몇 동네 극장에서 상영 중 "관객보다 더 신난 괴물"이 목격됨.',
        en: 'Left containment. Several local cinemas have since reported a monster at screenings that seemed more excited than the audience.',
      },
      ARCHIVED: {
        ko: '협력 업무 종료. 장기 보관 구역으로 옮겨졌고, 담당 직원은 지금도 한 달에 한 번 비명 연습을 함.',
        en: 'Cooperative duties concluded. Moved to long-term storage; its handler still rehearses a scream once a month.',
      },
    },
  },
  {
    id: 'scp-698',
    weight: 25,
    alias: { ko: '훈수 두는 거북', en: 'Judgmental Turtle' },
    name: null,
    nationality: null,
    age: { ko: '미상(제조 시기 불명)', en: 'Unknown (date of manufacture unclear)' },
    intake: { ko: '확보 경위 비공개. 처음 들어 있던 포장 상자와 함께 회수됨.', en: 'Recovery details withheld. Recovered together with its original packaging.' },
    intro: {
      ko: '옥으로 깎은 거북 조각. 가까이에서 누가 무언가를 잘못 고르면 몇 분 뒤 그 사람 머릿속에 정답을 알려 줌. 질문도 고를 답과 함께 내밀면 판정해 주며, 혼잣말은 약관과 면책 조항 말투임.',
      en: 'A carved jade turtle. When someone nearby makes the wrong choice, it tells them the right one, inside their head, a few minutes later. Questions get a ruling too, if offered with answers to pick from; its asides read like a terms-of-service page.',
    },
    ability: { ko: '잘못 고른 사람의 머릿속에 정답을 알려 줌.', en: 'Tells anyone who chose wrong what the right choice was.' },
    traits: ['calm', 'stubborn'],
    stats: { health: 65, mind: 55, trust: 45, exposure: 45 },
    drift: { health: -1.3, mind: -1.15, trust: -1.55, exposure: 0.7 },
    clearance: 1,
    excludeEvents: BODILY,
    endings: ['NEUTRALIZED', 'ESCALATED', 'DORMANT', 'RECONTAINED', 'ESCAPED', 'ARCHIVED'],
    zeroEndings: { health: 'NEUTRALIZED', exposure: 'ESCALATED', mind: 'DORMANT', trust: 'RECONTAINED' },
    endingText: {
      NEUTRALIZED: {
        ko: '조각에 금이 간 뒤로 목소리가 들리지 않음. 마지막으로 기록된 말은 "보증 기간 만료"임.',
        en: 'No voice has been heard since the carving cracked. Its last recorded words: "Warranty expired."',
      },
      ESCALATED: {
        ko: '판정 범위가 넓어져 기지 전체가 "틀렸다"는 목소리를 듣기 시작함. 모든 의사 결정 회의를 중단하고 격리 절차를 개정함.',
        en: 'Its range widened until the whole site began hearing that they had chosen wrong. All decision-making meetings suspended; procedures revised.',
      },
      DORMANT: {
        ko: '아무리 틀린 선택을 해도 더는 말하지 않음. 연구진은 이것이 침묵인지 승인인지 아직 판정하지 못함.',
        en: 'Says nothing now, however wrong the choice. Researchers have yet to decide whether this is silence or approval.',
      },
      RECONTAINED: {
        ko: '연구진의 질문에 답하기를 거부함. 포장 상자째 봉인되어 보관함 맨 아래 칸으로 옮겨짐.',
        en: "Refused to answer researchers' questions. Sealed in its original box and moved to the bottom shelf of storage.",
      },
      ESCAPED: {
        ko: '반출 물품 사이에 섞여 기지를 떠남. 이후 어느 사무용품 창고에서 "재고 정리 순서가 틀렸다"는 목소리를 들었다는 신고가 잇따름.',
        en: 'Left the site mixed in with outgoing items. An office-supply warehouse has since logged repeated reports of a voice saying the stock was shelved in the wrong order.',
      },
      ARCHIVED: {
        ko: '협력 업무 종료. 장기 보관 구역으로 옮겨졌고, 연 1회 점검 때마다 점검 방식이 틀렸다는 의견을 냄.',
        en: 'Cooperative duties concluded. Moved to long-term storage, where every annual inspection is told it was done wrong.',
      },
    },
  },
  {
    id: 'scp-163',
    weight: 25,
    alias: { ko: '오래된 조난자', en: 'An Old Castaway' },
    name: null,
    nationality: { ko: '지구 밖(미상)', en: 'Off-world (unknown)' },
    age: { ko: '미상(아주 오래된 지층에서 발견)', en: 'Unknown (found in extremely old rock)' },
    intake: { ko: '아주 오래된 지층 속 비행체에서 발견됨. 세부 경위 비공개.', en: 'Found aboard a craft buried in very old rock. Further details withheld.' },
    intro: {
      ko: '원통형 몸에 다리 여덟 개와 팔 네 개, 몸을 두르는 고리 모양 눈을 가진 높이 2m의 외계 생명체. 말 대신 팔을 맞부딪혀 예와 아니요를 표시하며, 지구 공기에서는 오래 버티지 못함.',
      en: "A two-metre extraterrestrial with a cylindrical body, eight legs, four arms and a single ring-shaped eye. Answers yes or no by tapping its arms together, and cannot last long in Earth's air.",
    },
    ability: { ko: '고리 모양 눈 하나로 사방을, 자외선으로만 봄.', en: 'Sees all around with one ring-shaped eye, in ultraviolet only.' },
    traits: ['cautious', 'curious'],
    stats: { health: 55, mind: 52, trust: 55, exposure: 40 },
    drift: { health: -0.95, mind: -0.95, trust: -1.4, exposure: 0.6 },
    clearance: 1,
    // 몸 구조가 사람과 달라 혈압 검진·소파 낮잠은 맞지 않는다.
    excludeEvents: ['common.routine_checkup', 'common.sofa_nap'],
    endings: ['NEUTRALIZED', 'ESCALATED', 'DORMANT', 'RECONTAINED', 'ESCAPED', 'ARCHIVED'],
    zeroEndings: { health: 'NEUTRALIZED', exposure: 'ESCALATED', mind: 'DORMANT', trust: 'RECONTAINED' },
    endingText: {
      NEUTRALIZED: {
        ko: '생명 유지 장치 정지, 사망 확인. 격리실의 보드게임 말은 마지막 판이 끝난 자리에 그대로 둠.',
        en: 'Life-support unit stopped; death confirmed. The board-game pieces in its cell were left where the last game ended.',
      },
      ESCALATED: {
        ko: '같은 종이 잠든 다른 지층의 위치를 알아냈다는 정황이 확인됨. 관련 지질 조사를 모두 동결하고 격리 등급을 올림.',
        en: 'Evidence surfaced that it had located another stratum where its kind lie sleeping. All related surveys frozen; classification raised.',
      },
      DORMANT: {
        ko: '낮은 소리를 여러 차례 낸 뒤 다리를 접고 몸을 낮춘 채 움직임을 멈춤. 생명 유지 장치는 계속 돌아가고, 원료 통도 며칠마다 넣어 줌.',
        en: 'After humming low several times, it folded its legs, lowered itself and stopped moving. The life-support unit still runs; feedstock is still delivered every few days.',
      },
      RECONTAINED: {
        ko: '협력 관계가 정지됨. 외출 특권과 보드게임 시간을 회수하고, 모든 접촉을 원격 관찰로 바꿈.',
        en: 'Cooperation suspended. Outing privileges and board-game time revoked; all contact moved to remote observation.',
      },
      ESCAPED: {
        ko: '기지를 떠남. 이후 고지대 관측소 몇 곳에 자외선 대역의 짧은 신호가 기록됨.',
        en: 'Left the site. Several high-altitude observatories have since logged brief signals in the ultraviolet band.',
      },
      ARCHIVED: {
        ko: '협력 업무 종료. 장기 보관 구역으로 옮겨졌고, 보드게임 상대는 3년마다 새 연구원으로 바뀜.',
        en: 'Cooperative duties concluded. Moved to long-term storage; its board-game opponent is a new researcher every three years.',
      },
    },
  },
  {
    id: 'scp-600',
    weight: 25,
    alias: { ko: '그 사람', en: 'That Guy' },
    name: { ko: '본인이 고른 이름으로 불러 달라고 함(불허)', en: 'Asks to be called by a name of its choosing (denied)' },
    nationality: { ko: '보는 사람과 같아 보임', en: 'Looks like whoever is looking' },
    age: { ko: '보는 사람과 같아 보임', en: 'Looks like whoever is looking' },
    intake: { ko: '확보 경위 비공개. 확보 당시에도 먼저 인사를 건넸다고 기록됨.', en: 'Recovery details withheld. Records note that it said hello first.' },
    intro: {
      ko: '얼굴도 몸속 구조도 없는 평균 체격의 사람형 개체. 사람 눈에는 보는 사람 자신과 닮아 보이고, 보는 사람은 그걸 이상하게 여기지 않음. 누구에게나 먼저 말을 걸지만 할 줄 아는 말은 날씨와 업계 용어뿐임.',
      en: 'A humanoid of average build with no face and nothing inside. To human eyes it resembles whoever is looking, and nobody finds this odd. Strikes up a conversation with anyone, though it only ever talks about the weather and industry jargon.',
    },
    ability: { ko: '보는 사람의 눈에 그 사람과 닮아 보임.', en: 'Looks, to anyone watching, like the person watching.' },
    traits: ['loyal', 'curious'],
    stats: { health: 75, mind: 55, trust: 45, exposure: 50 },
    drift: { health: -1.3, mind: -0.95, trust: -1.7, exposure: 0.7 },
    clearance: 1,
    // 몸속 구조가 없고 숨도 쉬지 않아 혈압 검진·소파 낮잠·계단 운동은 맞지 않는다.
    excludeEvents: ['common.routine_checkup', 'common.sofa_nap', 'common.stairs_instead'],
    endings: ['NEUTRALIZED', 'ESCALATED', 'DORMANT', 'RECONTAINED', 'ESCAPED', 'ARCHIVED'],
    zeroEndings: { health: 'NEUTRALIZED', exposure: 'ESCALATED', mind: 'DORMANT', trust: 'RECONTAINED' },
    endingText: {
      NEUTRALIZED: {
        ko: '몸을 이루던 물질이 굳어 반응이 멈춤. 마지막 녹화에는 빈 방을 향해 "오늘 날씨 좋네요"라고 말하는 모습이 남아 있음.',
        en: 'The material it was made of set solid, and it stopped responding. The last recording shows it telling an empty room that the weather is lovely.',
      },
      ESCALATED: {
        ko: '카메라에도 영상을 보는 사람과 닮은 모습으로 찍히기 시작함. 격리실 출입 절차를 전면 개정하고 등급을 올림.',
        en: 'Cameras began showing it as resembling whoever reviewed the footage. Access procedures rewritten; classification raised.',
      },
      DORMANT: {
        ko: '사람이 들어와도 말을 걸지 않고 한 자세로 서 있음. 담당 직원은 그래도 매일 아침 먼저 날씨 이야기를 꺼냄.',
        en: 'Stands in one pose and no longer speaks, even when someone comes in. Its handler still opens with the weather every morning.',
      },
      RECONTAINED: {
        ko: '격리실 밖으로 따라 나가려는 일이 잦아져 협력 관계가 정지됨. 대화 시간을 줄이고 출입을 2인 1조로 바꿈.',
        en: 'Repeated attempts to follow staff out of its room ended the cooperation arrangement. Conversation time cut; entry now in pairs.',
      },
      ESCAPED: {
        ko: '기지를 떠남. 이후 여러 사무실에서 "누구와도 닮은 신입이 날씨 이야기만 하다 사라졌다"는 제보가 접수됨.',
        en: 'Left the site. Several offices have since reported a new hire who looked like everyone, talked only about the weather, and then was gone.',
      },
      ARCHIVED: {
        ko: '협력 업무 종료. 장기 보관 구역으로 옮겨졌고, 연 1회 면담은 늘 날씨 이야기로 끝남.',
        en: 'Cooperative duties concluded. Moved to long-term storage; the annual interview always ends on the weather.',
      },
    },
  },
];
