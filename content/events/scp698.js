// 사건: scp — SCP-698 전용 (CC BY-SA 3.0)
// 원작: content/sources.js의 'scp-698'. 설정 요약과 피할 것은 docs/plans/real-scp-2.md.

const W = { anomaly: ['scp-698'] };

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp698.box_check', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '보관함 정기 점검. 포장 상자의 완충재가 새것으로 교체됨. 교체 사유란에는 "눅눅함"이라고 적힘.',
      en: 'Routine storage check. The packaging cushions are swapped for new ones. Reason given: "damp."',
    },
    outcomes: [{ p: 60, effects: { health: 3, trust: 3 } }, { p: 40, effects: { mind: 2 } }],
  },
  {
    id: 'scp698.terms_mutter', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '{id:이} 혼자 사용 설명서를 읊음. 청소 직원이 3항까지 받아 적다가 그만둠.',
      en: '{id} recites its own user manual to nobody. The cleaner takes notes through clause three, then stops.',
    },
    outcomes: [{ p: 55, effects: { mind: 3 } }, { p: 45, effects: { trust: -1, exposure: 1 } }],
  },
  {
    id: 'scp698.dust_wipe', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '청소 직원이 마른 천으로 표면을 닦음. 옥 특유의 결이 드러나자 "생각보다 비싸 보임"이라고 중얼거림.',
      en: 'A cleaner wipes it down with a dry cloth. The grain shows, and the cleaner mutters it looks pricey.',
    },
    outcomes: [{ p: 60, effects: { health: 3, mind: 1 } }, { p: 40, effects: { trust: 4 } }],
  },
  {
    id: 'scp698.maker_blank', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '"제조 주체"란이 또 공란으로 돌아옴. {id:은} "제조사 문의 요망"이라 답함. {{2|문의처는 없음.}}',
      en: 'The "manufacturer" field comes back blank again. {id} replies "ask the manufacturer." {{2|No contact given.}}',
    },
    outcomes: [{ p: 50, effects: { exposure: 2, mind: -3 } }, { p: 50, effects: { trust: 1, mind: -2 } }],
  },
  {
    id: 'scp698.hallway_pick', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '보관함 앞 복도에서 직원이 회의실 예약을 두고 고민하다 한 곳을 고름. 몇 분 뒤 직원이 허공을 노려봄.',
      en: 'Outside storage, a staffer picks a meeting room. A few minutes later the staffer glares at empty air.',
    },
    outcomes: [{ p: 50, effects: { exposure: 2 } }, { p: 50, effects: { trust: 4 } }],
  },
  {
    id: 'scp698.clause_revision', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '{id:이} 면책 문구를 개정함. 변경 이력은 공개되지 않고, 시행일은 "이미 지남"으로 적힘.',
      en: '{id} amends its disclaimer. The change log is withheld, and the effective date is listed as "already past."',
    },
    outcomes: [{ p: 55, effects: { mind: -2, trust: 2 } }, { p: 45, effects: { trust: 0, mind: -3 } }],
  },
  {
    id: 'scp698.chip_report', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '조각 앞발 가장자리에서 아주 작은 이 빠짐이 발견됨. 사진 첨부 보고서가 두 부 작성됨.',
      en: 'A very small chip is found on the edge of a front flipper. A photo-attached report is filed in duplicate.',
    },
    outcomes: [{ p: 60, effects: { health: -5, exposure: 1 } }, { p: 40, effects: { health: -4, trust: 3 } }],
  },
  {
    id: 'scp698.quiet_day', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '하루 종일 아무도 무언가를 고르지 않음. {id:은} 판정할 일이 없어 이 상태를 "무사고"로 기록함.',
      en: 'Nobody chooses anything all day. With nothing to rule on, {id} declares the period "incident-free."',
    },
    outcomes: [{ p: 60, effects: { mind: 3, exposure: -2 } }, { p: 40, effects: { mind: 1, trust: 3 } }],
  },
  {
    id: 'scp698.lid_closed', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '상자 뚜껑이 한동안 닫힌 채로 방치됨. 안쪽에서 "환불 불가"라는 말이 한 번 들렸다는 보고가 있음.',
      en: 'The box lid stays shut for a good while. One report claims "no refunds" was heard from inside.',
    },
    outcomes: [{ p: 50, effects: { mind: -2, exposure: -2 } }, { p: 50, effects: { exposure: 2 } }],
  },
  {
    id: 'scp698.polite_answer', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-698'], stats: { trust: { max: 35 } } }, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '특권이 줄어든 뒤 질문하러 오는 직원이 눈에 띄게 줄어듦. {id:은} 남은 질문에 평소보다 길게 답함.',
      en: 'With privileges trimmed, fewer staff come to ask questions. {id} answers the remaining ones at greater length.',
    },
    outcomes: [{ p: 65, effects: { trust: 5 } }, { p: 35, effects: { trust: 3, mind: 2 } }],
  },
  {
    id: 'scp698.crack_patch', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-698'], flags: ['injured'] }, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '손상 기록 뒤 복원 담당이 수지로 틈을 메움. 담당이 "품질 보증과는 별개"라고 덧붙임.',
      en: 'After the damage entry, a conservator fills the gap with resin, "separate from any warranty."',
    },
    outcomes: [{ p: 100, effects: { health: 4, mind: 1 }, clearFlags: ['injured'] }],
  },
  {
    id: 'scp698.reading_room', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-698'], clearance: { min: 2 } }, weight: 10, once: false, sources: ['scp-698'],
    text: {
      ko: '열람실 이용 신청이 늘어 상자 옆에 접이식 의자가 놓임. 의자 한 개는 첫날 접힌 채로 사라짐.',
      en: 'Reading-room requests rise and a folding chair is set by the box. One chair vanishes, still folded.',
    },
    outcomes: [{ p: 55, effects: { trust: 4, exposure: 2 } }, { p: 45, effects: { mind: -2, trust: 3 } }],
  },

  // ── 큰 사건 ──
  {
    id: 'scp698.first_consult', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    title: { ko: '휴가 신청 상담', en: 'A Leave Request' },
    text: {
      ko: '신규 직원이 휴가 신청서를 든 채 보관함에 들름. 두 날짜 가운데 한 곳에 서명했고, 틀렸는지 알려 달라고 함.',
      en: 'A new staffer drops by storage with a leave form. One of two dates is already signed, and the staffer asks whether it was the wrong pick.',
    },
    choices: [
      { id: 'answer', label: { ko: '성실히 답한다', en: 'Answer faithfully' }, outcomes: [
        { p: 65, text: { ko: '직원이 답을 받아 적고 돌아감. 휴가가 이틀 앞당겨졌다는 후일담이 전해짐.', en: 'The staffer notes the answer down and leaves. Word later spreads that the leave moved up two days.' }, effects: { trust: 10, mind: 3 } },
        { p: 35, text: { ko: '답이 직원의 일정과 맞지 않아 신청서가 반려됨. 직원이 "참고만 하겠다"고 적고 나감.', en: 'The answer clashes with the staffer\'s schedule and the form is bounced. The staffer writes "for reference only" and goes.' }, effects: { trust: -2, mind: -2 } } ] },
      { id: 'silent', label: { ko: '침묵한다', en: 'Stay silent' }, outcomes: [
        { p: 80, text: { ko: '직원이 한참 기다리다 "맞게 고른 모양"이라며 돌아감. 판정은 내려지지 않음.', en: 'The staffer waits a while, decides the pick must have been right, and leaves. No ruling is issued.' }, effects: { exposure: -3, mind: 2 } },
        { p: 20, text: { ko: '직원이 침묵을 거부로 읽고 항의서를 접수함. 서식이 두 장임.', en: 'The staffer reads the silence as a refusal and files a complaint. The form runs two pages.' }, effects: { trust: -2, exposure: 4 } } ] },
      { id: 'clause', label: { ko: '면책 문구를 읊는다', en: 'Recite the disclaimer' }, outcomes: [
        { p: 60, text: { ko: '직원이 문구를 끝까지 듣고 "원본이 더 짧았을 것 같다"고 평함. 서류에 특이사항 없음으로 기록됨.', en: 'The staffer hears it to the end and remarks the original must have been shorter. Filed as no remarks.' }, effects: { mind: 4, exposure: 2 } },
        { p: 40, text: { ko: '직원이 답을 포기하고 날짜를 직접 정해 서명함. 판정은 이번에도 보류됨.', en: 'The staffer gives up on an answer and settles the date alone. The ruling is deferred once more.' }, effects: { trust: -1, mind: 1 } } ] },
    ],
  },
  {
    id: 'scp698.rate_review', kind: 'major', roles: ['scp'], when: W, weight: 10, once: true, sources: ['scp-698'],
    title: { ko: '분류 등급 재검토', en: 'Class Review' },
    text: {
      ko: '연구진이 분류 등급을 한 단계 올리자는 안을 올림. {id:은} 기존 등급이 정당하다고 주장해 왔음.',
      en: 'The research staff table a motion to raise its classification a notch. {id} has long insisted the current class is the right one.',
    },
    choices: [
      { id: 'object', label: { ko: '이의를 제기한다', en: 'File an objection' }, outcomes: [
        { p: 45, text: { ko: '이의가 수용되어 분류 등급은 유지됨. 접근 등급은 한 단계 오르고 열람 특권이 늘어남.', en: 'The objection is upheld and the class stands. Access is raised a level and viewing privileges widen.' }, effects: { clearance: 1, trust: 10, mind: 3 } },
        { p: 35, text: { ko: '이의서가 "근거 부족"으로 반려됨. 접수 도장 위에 같은 문장이 한 번 더 찍힘.', en: 'The objection is bounced as "insufficient grounds." The same phrase is stamped again over the receipt.' }, effects: { trust: -2, mind: -3 } },
        { p: 20, text: { ko: '이의가 세 번째로 접수되자 위원회가 "반복 청구"로 분류함. 접근 등급이 한 단계 내려감.', en: 'On the third filing, the committee labels it a "repeat claim." Access is lowered a level.' }, effects: { clearance: -1, trust: -4, exposure: 4 } } ] },
      { id: 'accept', label: { ko: '침묵으로 받아들인다', en: 'Accept it in silence' }, outcomes: [
        { p: 70, text: { ko: '안이 통과되어 등급이 조정됨. 라벨 교체 작업 중 상자 모서리가 살짝 긁힘.', en: 'The motion passes and the class is adjusted. The label swap scuffs a corner of the box.' }, effects: { health: -3, mind: -4, exposure: -3 } },
        { p: 30, text: { ko: '표결이 한 번 연기됨. 연구진이 회의록에 "의견 없음"을 첨부함.', en: 'The vote is postponed once. The staff attach "no comment" to the minutes.' }, effects: { mind: 2, trust: 4 } } ] },
      { id: 'clause', label: { ko: '약관 조항을 인용한다', en: 'Cite the terms of use' }, outcomes: [
        { p: 55, text: { ko: '위원 한 명이 "조항 자체는 정연함"이라 인정함. 안은 재검토로 넘어가고 접근 등급이 한 단계 오름.', en: 'A member concedes the clause itself is orderly. The motion is sent back for review and access is raised a level.' }, effects: { clearance: 1, trust: 8, mind: 2 } },
        { p: 45, text: { ko: '인용문이 회의록에 "해당 없음"으로 정리됨. 정리자의 손이 눈에 띄게 빨랐음.', en: 'The citation goes into the minutes as "not applicable." The clerk was visibly quick about it.' }, effects: { trust: -2, exposure: 3 } } ] },
    ],
  },
  {
    id: 'scp698.wash_day', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    title: { ko: '세척일', en: 'Wash Day' },
    text: {
      ko: '정기 세척일. 복원 담당이 연성 세제와 부드러운 솔을 챙겨 옴. 상자 안쪽에 쌓인 먼지가 문제가 됨.',
      en: 'Scheduled wash day. A conservator brings mild soap and a soft brush. The dust inside the box is the trouble.',
    },
    choices: [
      { id: 'still', label: { ko: '얌전히 닦인다', en: 'Hold still for the brush' }, outcomes: [
        { p: 75, text: { ko: '표면이 맑아지고 결이 선명해짐. 복원 담당이 "신품 같다"고 하자 {id:은} "중고 아님"이라고 확인함.', en: 'The surface clears and the grain sharpens. The conservator says "good as new," and {id} confirms it is "not second-hand."' }, effects: { health: 8, mind: 3 } },
        { p: 25, text: { ko: '솔이 오래된 균열에 걸려 가는 선이 하나 더 보임. 양식에 "기존 손상" 칸이 체크됨.', en: 'The brush catches an old fissure and one more fine line shows. The "pre-existing damage" box is ticked.' }, effects: { health: -6, trust: -1 } } ] },
      { id: 'rule', label: { ko: '세제 성분을 판정한다', en: 'Rule on the soap' }, outcomes: [
        { p: 50, text: { ko: '복원 담당이 다른 세제로 바꿈. 결과가 훨씬 낫다는 메모가 남음.', en: 'The conservator switches soaps. A note records that the result is much better.' }, effects: { health: 6, trust: 8 } },
        { p: 50, text: { ko: '복원 담당이 제 판단이 지적받았다며 불쾌해함. 작업이 서둘러 끝나고 광택이 고르지 않음.', en: 'The conservator bristles at being corrected. The job ends in a hurry, leaving the polish uneven.' }, effects: { health: 2, trust: -3, exposure: 2 } } ] },
      { id: 'quiet', label: { ko: '말없이 지켜본다', en: 'Say nothing during the wash' }, outcomes: [
        { p: 70, text: { ko: '작업이 조용히 끝남. 복원 담당이 "오늘은 참 조용하다"며 장갑을 벗음.', en: 'The job finishes quietly. The conservator peels off the gloves and says it was a quiet day.' }, effects: { health: 5, mind: 2, exposure: -2 } },
        { p: 30, text: { ko: '침묵이 길어지자 복원 담당이 불안해져 서둘러 정리하고 나감. 솔 한 개가 남겨짐.', en: 'As the silence stretches, the conservator grows uneasy, packs up quickly, and leaves a brush behind.' }, effects: { mind: -3, trust: -1 } } ] },
    ],
  },
  {
    id: 'scp698.repacking', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    title: { ko: '재포장', en: 'Repacking' },
    text: {
      ko: '상자 모서리가 닳아 재포장 결정이 남. 직원이 완충재 두께를 두고 "얇은 쪽이 낫지 않을까요?"라고 물음.',
      en: 'The box corners are worn, so repacking is ordered. A staffer holds up two cushion thicknesses and asks whether the thin one would do.',
    },
    choices: [
      { id: 'answer', label: { ko: '두께에 답한다', en: 'Answer on thickness' }, outcomes: [
        { p: 65, text: { ko: '두꺼운 쪽으로 포장함. 이후 이동 중에도 이 빠짐이 보고되지 않음.', en: 'It is packed with the thick one. No chipping is reported afterwards, even during transfers.' }, effects: { health: 8, trust: 6 } },
        { p: 35, text: { ko: '직원이 얇은 쪽을 고집해 "참고하겠음"이라 말하고 그대로 포장함. 모서리에 잔금이 생김.', en: 'The staffer sticks with the thin one, says "noted," and packs it anyway. A hairline crack forms at the edge.' }, effects: { health: -8, trust: -1 }, setFlags: ['injured'] } ] },
      { id: 'terms', label: { ko: '취급 주의 사항을 읊는다', en: 'Read out the handling notes' }, outcomes: [
        { p: 60, text: { ko: '직원이 주의 사항을 포장 상자 뚜껑에 옮겨 적음. 문장이 길어 뚜껑이 가득 참.', en: 'The staffer copies the notes onto the box lid. The sentences are long enough to fill it.' }, effects: { mind: 4, exposure: 2 } },
        { p: 40, text: { ko: '직원이 "분해하지 말 것" 대목에서 작업을 멈추고 상급자에게 보고함. 포장은 이튿날로 미뤄짐.', en: 'At the "do not disassemble" line the staffer stops and reports upward. Packing slips to the next day.' }, effects: { exposure: 3, trust: -1 } } ] },
      { id: 'silent', label: { ko: '침묵한다', en: 'Keep quiet' }, outcomes: [
        { p: 60, text: { ko: '직원이 고심 끝에 중간 두께를 골라 포장함. 판정은 없었고, 상자는 꽤 무난히 닫힘.', en: 'After some thought the staffer picks the middle thickness. No ruling comes, and the box closes without trouble.' }, effects: { health: 3, mind: 2 } },
        { p: 40, text: { ko: '직원이 선택을 못 하고 포장 순서를 거꾸로 함. 뚜껑을 다시 열어야 했음.', en: 'The staffer cannot decide and packs in the wrong order. The lid has to be reopened.' }, effects: { health: -3, mind: -2, exposure: 2 } } ] },
    ],
  },
  {
    id: 'scp698.maker_question', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    title: { ko: '제조사를 묻다', en: 'Who Made It?' },
    text: {
      ko: '연구원이 제조사를 직접 묻기로 함. 질문지에는 "누가, 언제, 무슨 목적으로"와 함께 고를 수 있는 답 세 개가 인쇄되어 있음.',
      en: 'A researcher decides to ask {id} outright about its maker. The sheet reads "who, when, and to what end?" with three printed answers to choose from.',
    },
    choices: [
      { id: 'deflect', label: { ko: '제조사에 문의하라고 답한다', en: 'Refer them to the manufacturer' }, outcomes: [
        { p: 60, text: { ko: '연구원이 연락처를 요구했으나 {id:은} "별도 안내 예정"이라 답함. 질문지에 비고가 한 줄 늘어남.', en: 'The researcher asks for contact details; {id} replies "to be announced separately." One more remark is added to the sheet.' }, effects: { mind: 3, exposure: 3 } },
        { p: 40, text: { ko: '연구원이 "그게 답이냐"며 목소리를 높임. 답변 거부로 기록되어 평가가 낮아짐.', en: 'The researcher raises a voice: "Is that an answer?" Logged as a refusal, and the review score dips.' }, effects: { trust: -3, mind: -2 } } ] },
      { id: 'warn', label: { ko: '분해 금지를 경고한다', en: 'Warn against disassembly' }, outcomes: [
        { p: 55, text: { ko: '연구원이 역설계 제안서를 접어 서랍에 넣음. 제안서 제목은 "보류"로 바뀜.', en: 'The researcher folds the reverse-engineering proposal into a drawer. Its title is changed to "on hold."' }, effects: { trust: 7, exposure: -2, mind: 2 } },
        { p: 45, text: { ko: '경고가 오히려 호기심을 부추겨 정밀 촬영이 신청됨. 조명이 오래 켜져 있었음.', en: 'The warning only fuels curiosity, and a detailed imaging request goes in. The lamps stay on a long time.' }, effects: { exposure: 6, health: -2 } } ] },
      { id: 'silent', label: { ko: '답하지 않는다', en: 'Decline to answer' }, outcomes: [
        { p: 70, text: { ko: '연구원이 한참 기다리다 질문지를 덮음. 마지막 줄에 "아마도 모름"이라고 적힘.', en: 'The researcher waits, then closes the sheet. The last line reads "probably does not know."' }, effects: { mind: 3, exposure: -2 } },
        { p: 30, text: { ko: '침묵이 정보 은닉으로 해석되어 감독관 보고가 올라감. 접근 등급이 한 단계 내려감.', en: 'The silence is read as withholding, and a supervisor report goes up. Access is lowered a level.' }, effects: { clearance: -1, trust: -3, exposure: 4 } } ] },
    ],
  },
  {
    id: 'scp698.wrong_pick', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-698'],
    title: { ko: '항의하러 온 직원', en: 'The Aggrieved Staffer' },
    text: {
      ko: '어제 고른 일정표가 틀렸다는 목소리를 들은 직원이 보관함에 찾아와 항의함. 이미 내려진 판정은 환불되지 않음.',
      en: 'A staffer who was told yesterday that a schedule pick was wrong comes to storage to complain. Rulings already issued are non-refundable.',
    },
    choices: [
      { id: 'hold', label: { ko: '판정을 유지한다', en: 'Stand by the ruling' }, outcomes: [
        { p: 55, text: { ko: '직원이 투덜대다 판정대로 일정을 고침. 다음 날 "결과적으로 맞았다"는 쪽지가 문틈으로 들어옴.', en: 'The staffer grumbles, then reworks the schedule as ruled. The next day a note arrives: "turned out right."' }, effects: { trust: 10, mind: 3 } },
        { p: 45, text: { ko: '직원이 판정을 따랐다가 일정이 더 꼬였다고 주장함. 보고서에 "책임 소재 불명"으로 기록됨.', en: 'The staffer followed the ruling and claims the schedule got worse. The report says "responsibility unclear."' }, effects: { trust: -3, exposure: 4 } } ] },
      { id: 'clause', label: { ko: '면책 조항을 읊는다', en: 'Recite the liability clause' }, outcomes: [
        { p: 60, text: { ko: '직원이 조항을 끝까지 듣고 어이없어 웃음. 항의서가 "확인함" 도장만 받고 철해짐.', en: 'The staffer hears the clause out and laughs in disbelief. The complaint gets a "reviewed" stamp and is filed.' }, effects: { mind: 4, trust: 4 } },
        { p: 40, text: { ko: '직원이 조항이 소비자에게 불리하다며 법무팀에 문의함. 접수 번호가 발급됨.', en: 'The staffer calls the clause unfair to consumers and writes to Legal. A case number is issued.' }, effects: { exposure: 5, trust: -2 } } ] },
      { id: 'silent', label: { ko: '침묵한다', en: 'Say nothing' }, outcomes: [
        { p: 65, text: { ko: '직원이 혼자 한참 떠들다가 후련해져 돌아감. 소란은 기록되지 않음.', en: 'The staffer vents alone for a while, feels better, and leaves. The commotion goes unlogged.' }, effects: { mind: 3, exposure: -3, trust: 3 } },
        { p: 35, text: { ko: '직원이 대답이 없다며 상자를 두드림. 뚜껑이 약간 밀려 포장재 한쪽이 눌림.', en: 'The staffer raps on the box for an answer. The lid shifts and a cushion is pressed flat on one side.' }, effects: { health: -5, trust: -1 } } ] },
    ],
  },
  {
    id: 'scp698.past_verdict', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-698'], minTurn: 2 }, weight: 10, once: true, sources: ['scp-698'],
    title: { ko: '지난 회의의 판정', en: 'Ruling on Last Quarter' },
    text: {
      ko: '이사관실 보좌관이 지난 분기 예산 회의의 결정이 옳았는지 판정해 달라고 함. 이미 끝난 일이고 서명도 끝남.',
      en: 'An aide from the Director\'s office asks for a ruling on whether last quarter\'s budget call was right. It is done, and the paperwork is signed.',
    },
    choices: [
      { id: 'rule', label: { ko: '판정을 내린다', en: 'Deliver the ruling' }, outcomes: [
        { p: 40, text: { ko: '판정이 이후 감사 결과와 일치함. 보좌관이 이를 보고했고 접근 등급이 한 단계 오름.', en: 'The ruling matches the later audit. The aide reports it and access is raised a level.' }, effects: { clearance: 1, trust: 12, exposure: 3 } },
        { p: 60, text: { ko: '판정이 특정 부서의 결정을 정면으로 뒤집음. 부서장이 항의 공문을 보냄. 회신란은 비워 둠.', en: 'The ruling flatly overturns one department\'s call. Its head sends a protest memo. The reply line is left empty.' }, effects: { trust: -4, exposure: 6, mind: -2 } } ] },
      { id: 'refuse', label: { ko: '지난 일은 답하지 않는다', en: 'Decline to rule on the past' }, outcomes: [
        { p: 70, text: { ko: '보좌관이 수긍하고 돌아감. 사유서에는 "시효 지남"으로 적힘.', en: 'The aide accepts this and leaves. The reason slip says "limitation expired."' }, effects: { mind: 3, exposure: -3, trust: 3 } },
        { p: 30, text: { ko: '답변 거부가 두 번 반복되어 "비협조"로 분류됨. 접근 등급이 한 단계 내려감.', en: 'The second refusal in a row is classed as "uncooperative." Access is lowered a level.' }, effects: { clearance: -1, trust: -3 } } ] },
    ],
  },
  {
    id: 'scp698.inventory_audit', kind: 'major', roles: ['scp'], when: W, weight: 10, once: true, sources: ['scp-698'],
    title: { ko: '재고 실사', en: 'Stock Audit' },
    text: {
      ko: '보관함 전체 재고 실사가 시작됨. 실사원이 목록과 상자를 맞춰 보다가 이 상자 앞에서 멈춤. 라벨이 두 장 겹쳐 붙어 있음.',
      en: 'A full stock audit begins in storage. The auditor checks list against shelf and stops at the box of {id}. Two labels are stuck on top of each other.',
    },
    choices: [
      { id: 'answer', label: { ko: '어느 라벨이 맞는지 답한다', en: 'Say which label is correct' }, outcomes: [
        { p: 60, text: { ko: '실사원이 위쪽 라벨을 떼어 냄. 아래 라벨의 날짜가 처음으로 읽힘.', en: 'The auditor peels off the top label. The date underneath is read for the first time.' }, effects: { trust: 9, exposure: 2, mind: 2 } },
        { p: 40, text: { ko: '답이 목록과 어긋나 재실사가 결정됨. 실사원이 장부를 한 권 더 가져옴.', en: 'The answer disagrees with the list, so a recount is ordered. The auditor fetches another ledger.' }, effects: { trust: -2, exposure: 4 } } ] },
      { id: 'silent', label: { ko: '침묵한다', en: 'Stay silent' }, outcomes: [
        { p: 70, text: { ko: '실사원이 두 라벨을 모두 유지한 채 "중복 표기"로 처리함. 상자는 제자리에 놓임.', en: 'The auditor keeps both labels and files them as "duplicate marking." The box goes back on its shelf.' }, effects: { exposure: -2, mind: 2 } },
        { p: 30, text: { ko: '실사원이 상자를 들어 확인하다 모서리를 부딪침. 사진이 한 장 더 필요해짐.', en: 'The auditor lifts the box to check and knocks a corner. One more photo is now needed.' }, effects: { health: -5, trust: -1 } } ] },
      { id: 'terms', label: { ko: '라벨 규정을 인용한다', en: 'Quote the labelling rules' }, outcomes: [
        { p: 55, text: { ko: '실사원이 규정집을 확인해 보고 "인용이 정확함"이라고 적음. 접근 등급이 한 단계 오름.', en: 'The auditor checks the rule book and notes the quotation is exact. Access is raised a level.' }, effects: { clearance: 1, trust: 8, mind: 2 } },
        { p: 45, text: { ko: '규정집에 그런 조항이 없다고 판명됨. {id:은} 그 조항을 "곧 반영될 예정"이라 정정함.', en: 'The rule book turns out to have no such clause. {id} amends this to "pending inclusion."' }, effects: { trust: -2, mind: -2, exposure: 3 } } ] },
    ],
  },
  {
    id: 'scp698.outgoing_box', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-698'], minTurn: 3 }, weight: 4, once: true, sources: ['scp-698'],
    title: { ko: '반출 물품 상자', en: 'The Outgoing Crate' },
    text: {
      ko: '반출 예정 물품이 보관함 앞에 쌓임. 잡무 직원이 서류를 보다가 거북 상자를 같은 모양의 물품 옆에 얹음.',
      en: 'Items marked for removal pile up outside storage. A clerk, eyes on paperwork, sets the box of {id} next to a lookalike crate.',
    },
    choices: [
      { id: 'still', label: { ko: '말없이 상자 안에 머문다', en: 'Stay quiet inside the box' }, outcomes: [
        { p: 12, text: { ko: '상자가 반출 목록에 섞여 지게차에 실림. 이후 목록 대조에서 한 칸이 모자란다는 사실만 확인됨.', en: 'The box is swept into the outgoing list and forklifted away. The later tally shows only that one line is short.' }, end: 'ESCAPED' },
        { p: 48, text: { ko: '검수자가 목록과 대조하다 상자를 되돌림. 제자리에 놓이며 "착오 정정"이 기록됨.', en: 'An inspector checks against the list and sends the box back. It is returned with a note: "error corrected."' }, effects: { trust: -1, exposure: 3 } },
        { p: 40, text: { ko: '아무도 눈치채지 못한 채 상자가 하루 동안 복도에 방치됨. 먼지가 쌓였음.', en: 'Nobody notices, and the box sits in the corridor for a day. Dust gathers.' }, effects: { health: -3, mind: 2 } } ] },
      { id: 'rule', label: { ko: '검수자에게 판정을 던진다', en: 'Rule on the inspector\'s pick' }, outcomes: [
        { p: 55, text: { ko: '검수자가 놀라 상자를 제자리로 돌려놓음. 직원들 사이에서 "말하는 상자"라는 소문이 돎.', en: 'The startled inspector puts the box back. Word spreads that there is a "talking crate."' }, effects: { exposure: 6, trust: -2 } },
        { p: 45, text: { ko: '검수자가 판정을 따라 목록을 고침. 상자는 그대로 보관함에 남고 정정 기록이 칭찬됨.', en: 'The inspector follows the ruling and fixes the list. The box stays in storage and the correction is praised.' }, effects: { trust: 10, mind: 2 }, setFlags: ['commended'] } ] },
    ],
  },
];
