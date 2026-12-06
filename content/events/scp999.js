// 사건: scp — SCP-999 전용 (CC BY-SA 3.0)
// 원작: content/sources.js의 'scp-999'. 설정 요약과 피할 것은 docs/plans/real-scp.md.

const W = { anomaly: ['scp-999'] };

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp999.vent_peek', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '{id:은} 문틈 높이만큼 납작해져 복도를 내다봄. 틈새 점검이 상시 항목으로 추가됨.',
      en: '{id} flattens to the height of the door gap to watch the corridor. Gap inspection becomes a daily item.',
    },
    outcomes: [{ p: 60, effects: { exposure: 2 } }, { p: 40, effects: { mind: 2 } }],
  },
  {
    id: 'scp999.smell_survey', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '방문객 설문 결과. 냄새 항목의 응답이 전부 다름. 집계 담당이 "분류 불능"으로 처리함.',
      en: 'Visitor survey results: every answer in the smell field differs. Tabulation files it as "unclassifiable."',
    },
    outcomes: [{ p: 70, effects: { trust: 2 } }, { p: 30, effects: { mind: 1 } }],
  },
  {
    id: 'scp999.candy_inventory', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '간식 재고 점검. 사탕 한 봉지가 장부보다 많음. 누가 넣었는지는 기록되지 않음.',
      en: 'Snack inventory check: one more bag of sweets than the ledger shows. Nobody logs who added it.',
    },
    outcomes: [{ p: 60, effects: { mind: 3 } }, { p: 40, effects: { trust: 1 } }],
  },
  {
    id: 'scp999.waiting_list', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '방문 신청 대기 명단이 두 쪽으로 늘어남. 접수처가 번호표를 새로 인쇄함.',
      en: 'The visit waiting list now runs two pages. Reception prints a fresh roll of queue tickets.',
    },
    outcomes: [{ p: 50, effects: { trust: 2 } }, { p: 50, effects: { mind: -1 } }],
  },
  {
    id: 'scp999.gurgle_log', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '꾸르륵 소리 기록 담당이 일지를 정리함. 항목명은 "의사 표시(추정)"로 통일됨.',
      en: 'The sound logger tidies the gurgle record. Every entry is refiled under "communication (presumed)."',
    },
    outcomes: [{ p: 60, effects: { trust: 2 } }, { p: 40, effects: { mind: 1 } }],
  },
  {
    id: 'scp999.slime_trail', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '복도에 젤리 자국이 남아 청소 요청이 접수됨. 사유란에는 "반짝임"이라고 적힘.',
      en: 'A gel trail in the corridor triggers a cleaning request. The reason field reads: "glossy."',
    },
    outcomes: [{ p: 50, effects: { exposure: 2 } }, { p: 50, effects: { trust: -1 } }],
  },
  {
    id: 'scp999.coffee_sticker', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '휴게실 커피 머신에 "방문 시 반입 금지" 스티커가 붙음. 세 번째 개정판임.',
      en: 'The break-room coffee machine gets a "no carry-in during visits" sticker. It is the third revision.',
    },
    outcomes: [{ p: 60, effects: { trust: 2 } }, { p: 40, effects: { mind: -1 } }],
  },
  {
    id: 'scp999.slumped_shoulders', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '복도에서 어깨가 처진 직원을 본 {id:이} 문 쪽으로 다가감. 직원은 방문 신청서를 작성함.',
      en: '{id} spots a slumped staffer in the corridor and oozes toward the door. The staffer files a visit request.',
    },
    outcomes: [{ p: 60, effects: { mind: 3, trust: 1 } }, { p: 40, effects: { trust: 2 } }],
  },
  {
    id: 'scp999.afterglow', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '방문 뒤 두 시간 동안 회의실 분위기가 좋았다고 보고됨. 안건은 모두 "원안 가결"임.',
      en: 'The meeting room stays cheerful for two hours after a visit. Every agenda item passes "as proposed."',
    },
    outcomes: [{ p: 50, effects: { trust: 3 } }, { p: 50, effects: { exposure: 3 } }],
  },
  {
    id: 'scp999.ball_game', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '직원이 굴린 공을 {id:이} 받아 돌려줌. 공은 소독 뒤 반납 처리됨.',
      en: 'A staffer rolls a ball; {id} rolls it back. The ball is disinfected and logged as returned.',
    },
    outcomes: [{ p: 60, effects: { mind: 3, health: 2 } }, { p: 40, effects: { mind: 1 } }],
  },
  {
    id: 'scp999.bedside_rounds', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-999'], flags: ['injured'] }, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '부상 기록 이후 의무 직원의 방문이 잦아짐. 경과란에는 "기분 호전"만 반복됨.',
      en: 'Since the injury entry, medical staff visit more often. The progress column keeps repeating "mood improved."',
    },
    outcomes: [{ p: 100, effects: { health: 3, mind: 2 } }],
  },
  {
    id: 'scp999.door_sweets', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-999'], stats: { trust: { max: 35 } } }, weight: 10, once: false, sources: ['scp-999'],
    text: {
      ko: '특권이 줄어든 뒤 문 앞에 사탕이 하나씩 놓임. 보안팀이 수거 양식을 만듦.',
      en: 'Since the privileges were cut, one sweet appears at the door each morning. Security drafts a collection form.',
    },
    outcomes: [{ p: 60, effects: { trust: 3 } }, { p: 40, effects: { trust: 1, mind: 2 } }],
  },

  // ── 큰 사건 ──
  {
    id: 'scp999.first_visit', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    title: { ko: '첫 방문자', en: 'The First-Timer' },
    text: {
      ko: '신규 배치 직원이 방문 규정서를 든 채 문 앞에서 멈춤. 3항: "개체가 먼저 접근해도 놀라지 말 것."',
      en: 'A newly posted staffer halts at the door, rulebook in hand. Clause 3: "Do not be alarmed if the entity approaches first."',
    },
    choices: [
      { id: 'approach', label: { ko: '천천히 다가간다', en: 'Ooze closer, slowly' }, outcomes: [
        { p: 70, text: { ko: '직원이 긴장을 풀고 두 시간을 머묾. 일지에는 "무서워서 왔다가 늦게 나감"이라고 적힘.', en: 'The staffer relaxes and stays two hours. The log reads: "Came in scared. Left late."' }, effects: { trust: 10, mind: 5 } },
        { p: 30, text: { ko: '직원이 놀라 뒷걸음질하다 문턱에 걸림. 경미한 타박상으로 기록됨.', en: 'The staffer backs away and catches a heel on the threshold. Logged as a minor bruise.' }, effects: { trust: -6, mind: -3 }, setFlags: ['reprimanded'] } ] },
      { id: 'wait', label: { ko: '납작하게 엎드려 기다린다', en: 'Wait, flattened' }, outcomes: [
        { p: 80, text: { ko: '직원이 스스로 다가와 앉음. 규정서는 바닥에 펼쳐진 채 한 장도 넘어가지 않음.', en: 'The staffer walks over and sits down. The rulebook lies open on the floor, unturned.' }, effects: { trust: 8, exposure: -3, mind: 2 } },
        { p: 20, text: { ko: '직원이 한참 서 있다 "응답 없음"으로 적고 돌아감.', en: 'The staffer stands a while, writes "no response," and leaves.' }, effects: { trust: -2 } } ] },
    ],
  },
  {
    id: 'scp999.banned_beverage', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    title: { ko: '금지 음료', en: 'Banned Beverage' },
    text: {
      ko: '직원이 커피잔을 든 채 입실함. 카페인 음료는 반입 금지임. 잔에서는 아직 김이 오름.',
      en: 'A staffer enters carrying a coffee cup. Caffeinated drinks are barred from the room. The cup is still steaming.',
    },
    choices: [
      { id: 'nudge', label: { ko: '문 쪽으로 슬쩍 민다', en: 'Nudge the staffer to the door' }, outcomes: [
        { p: 70, text: { ko: '직원이 잔을 복도에 두고 돌아옴. 보안팀이 "규정 준수"로 기록함.', en: 'The staffer leaves the cup in the corridor and returns. Security logs "compliance."' }, effects: { trust: 8, exposure: 2 } },
        { p: 30, text: { ko: '잔이 쏟아져 일부가 젤리에 닿음. 조직 일부가 탁해져 의무실 관찰을 받음.', en: 'The cup tips and some lands on the gel. A patch turns cloudy and goes under medical observation.' }, effects: { health: -10, trust: 2 }, setFlags: ['injured'] } ] },
      { id: 'alarm', label: { ko: '경보 패널에 몸을 붙인다', en: 'Press against the alarm panel' }, outcomes: [
        { p: 80, text: { ko: '경보가 울려 직원이 잔을 내려놓음. 보안팀이 대응 시간을 칭찬함.', en: 'The alarm sounds and the staffer sets the cup down. Security praises the response time.' }, effects: { trust: 10, exposure: 3 }, setFlags: ['commended'] },
        { p: 20, text: { ko: '오경보로 처리되어 시말서 양식이 내려옴. 담당자 서명란은 비어 있음.', en: 'Logged as a false alarm; an incident form is issued. The responsible-party line stays blank.' }, effects: { trust: -5, mind: -2 } } ] },
      { id: 'wait', label: { ko: '모른 척 기다린다', en: 'Stay put and wait' }, outcomes: [
        { p: 40, text: { ko: '직원이 한 모금 마신 뒤 규정이 떠올라 잔을 치움.', en: 'The staffer takes one sip, recalls the rule, and puts the cup away.' }, effects: { trust: 2 } },
        { p: 60, text: { ko: '잔이 가까워지자 조직이 심하게 떨림. 의무실이 이틀간 경과를 관찰함.', en: 'The gel shudders as the cup comes near. Medical observes progress for two days.' }, effects: { health: -12, mind: -3 }, setFlags: ['injured'] } ] },
    ],
  },
  {
    id: 'scp999.late_shift', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    title: { ko: '밤샘 직원', en: 'The Late Shift' },
    text: {
      ko: '야간 연구원이 방문 시간 밖에 혼자 들어와 앉음. 검토 반려를 이틀 연속 받았다고 중얼거림.',
      en: 'A night researcher slips in alone outside visiting hours and sits down, muttering about two review rejections in a row.',
    },
    choices: [
      { id: 'closer', label: { ko: '곁으로 다가간다', en: 'Ooze closer' }, outcomes: [
        { p: 65, text: { ko: '연구원이 한참 앉았다 돌아감. 남기고 간 사탕 한 알은 조직에 흡수됨. 다음 날 반려 건은 승인됨.', en: 'The researcher sits a long while, then leaves a sweet behind. It is absorbed. The next day the rejected file is approved.' }, effects: { mind: 8, trust: 6, exposure: 5, health: 5 } },
        { p: 35, text: { ko: '시간 외 접촉이 자진 신고됨. 담당자는 면담 뒤 "표정이 좋아 보임"이라고 적음.', en: 'The after-hours contact is self-reported. The interviewer notes: "looked well."' }, effects: { mind: 5, exposure: 8, trust: -4 }, setFlags: ['watched'] } ] },
      { id: 'wait', label: { ko: '몸을 낮추고 기다린다', en: 'Wait, flattened' }, outcomes: [
        { p: 75, text: { ko: '연구원이 먼저 손을 내밀어 한 시간을 머묾. 방문 일지는 공란임.', en: 'The researcher reaches out first and stays an hour. The visitor log stays blank.' }, effects: { mind: 5, trust: 5 } },
        { p: 25, text: { ko: '연구원이 말없이 앉았다 돌아감. 서로 소득 없는 한 시간이었음.', en: 'The researcher sits in silence and leaves. An unproductive hour for both parties.' }, effects: { mind: -4 } } ] },
      { id: 'still', label: { ko: '돔 모양으로 가만히 있는다', en: 'Hold the dome shape' }, outcomes: [
        { p: 100, text: { ko: '연구원이 십 분 뒤 일어남. 개체의 반응은 "특이사항 없음"으로 기록됨.', en: 'The researcher rises after ten minutes. The entity\'s response is logged as "nothing notable."' }, effects: { exposure: -5, trust: -3, mind: -3 } } ] },
    ],
  },
  {
    id: 'scp999.contact_hours_review', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    title: { ko: '접촉 시간 심사', en: 'Contact Hours Review' },
    text: {
      ko: '방문 위원회가 연간 접촉 시간 상한을 재심의함. 위원 셋은 벽 쪽 의자에서 서류만 넘김.',
      en: 'The visitation committee reviews the annual contact-hour cap. Three members sit by the wall and turn pages.',
    },
    choices: [
      { id: 'ball', label: { ko: '공 굴리기를 보여 준다', en: 'Show the ball game' }, outcomes: [
        { p: 45, text: { ko: '위원 한 명이 공을 굴려 돌려받음. 상한이 완화되고 접근 등급이 한 단계 오름.', en: 'One member rolls the ball and gets it back. The cap is eased and access is raised a level.' }, effects: { clearance: 1, trust: 8, mind: 3 } },
        { p: 40, text: { ko: '심사는 보류됨. 위원들은 다음 회의에서 공을 가져오겠다고 함.', en: 'The ruling is deferred. The members say they will bring the ball to the next meeting.' }, effects: { trust: 3, exposure: 5 } },
        { p: 15, text: { ko: '공이 서류 위로 굴러 회의가 중단됨. 품위 유지 규정에 따라 접근 등급이 한 단계 내려감.', en: 'The ball rolls over the papers and the meeting halts. Under the decorum rule, access is lowered a level.' }, effects: { clearance: -1, trust: -8 } } ] },
      { id: 'still', label: { ko: '돔 모양으로 가만히 있는다', en: 'Sit still, low dome' }, outcomes: [
        { p: 60, text: { ko: '상한은 현행대로 유지됨. 회의록에는 "차분함"이라고만 적힘.', en: 'The cap stays as is. The minutes record only: "calm."' }, effects: { trust: 4, exposure: -2 } },
        { p: 40, text: { ko: '위원이 "활동성 부족"을 지적함. 개선 계획서 제출이 요구됨.', en: 'A member cites "insufficient activity." An improvement plan is requested.' }, effects: { mind: -4, trust: -2 } } ] },
    ],
  },
  {
    id: 'scp999.group_visit', kind: 'major', roles: ['scp'], when: W, weight: 8, once: false, sources: ['scp-999'],
    title: { ko: '연장 방문 요청', en: 'Extended Visit Request' },
    text: {
      ko: '한 부서가 전원 단체 방문을 신청함. 접촉이 길어질수록 아무도 자리를 뜨려 하지 않음. 교대 종이 세 번 울림.',
      en: 'A whole department books a group visit. The longer the contact, the less anyone wants to leave. The shift bell rings three times.',
    },
    choices: [
      { id: 'stay', label: { ko: '끝까지 곁에 머문다', en: 'Stay the full session' }, outcomes: [
        { p: 50, text: { ko: '부서 실적이 분기 최고를 기록함. 효과 잔류 측정치도 함께 오름.', en: 'The department posts its best quarter. The residual-effect reading rises with it.' }, effects: { trust: 12, mind: 6, exposure: 14 } },
        { p: 30, text: { ko: '퇴실 지시가 세 번 필요했음. 남은 직원은 경비에게 인계됨.', en: 'Three exit orders were needed. Remaining staff were handed over to the guards.' }, effects: { exposure: 20, trust: 5 }, setFlags: ['watched'] },
        { p: 20, text: { ko: '긴 접촉으로 조직이 지침. 의무실이 휴식 일정을 잡음.', en: 'The long contact wears the gel down. Medical schedules rest time.' }, effects: { exposure: 10, mind: -6, health: -5 } } ] },
      { id: 'leave', label: { ko: '종이 울리면 빠져나간다', en: 'Slip away at the bell' }, outcomes: [
        { p: 80, text: { ko: '직원들이 아쉬워하며 퇴근함. 효과 잔류 측정치가 내려감.', en: 'The staff leave reluctantly. The residual-effect reading drops.' }, effects: { exposure: -8, trust: 3, mind: -3 } },
        { p: 20, text: { ko: '몇 명이 서운함을 일지에 적음. 항목은 "건의 사항"으로 분류됨.', en: 'A few staff note their disappointment. It is filed as a "suggestion."' }, effects: { trust: -6, mind: -4 } } ] },
      { id: 'split', label: { ko: '두 조로 나누어 만난다', en: 'Meet them in two groups' }, outcomes: [
        { p: 70, text: { ko: '조별 방문이 순조롭게 끝남. 접수처가 이 방식을 표준 절차로 제안함.', en: 'Both group visits run smoothly. Reception proposes the format as standard procedure.' }, effects: { exposure: 3, trust: 8, mind: 2 } },
        { p: 30, text: { ko: '두 번째 조가 첫 조의 후기를 듣고 몰려와 대기열이 엉킴.', en: 'The second group hears the first group\'s reviews and crowds in. The queue tangles.' }, effects: { trust: -3, exposure: 8 } } ] },
    ],
  },
  {
    id: 'scp999.open_duct', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-999'], minTurn: 8 }, weight: 5, once: false, sources: ['scp-999'],
    title: { ko: '열린 환기구', en: 'The Open Duct' },
    text: {
      ko: '보수 공사 뒤 환기구 덮개가 비뚤게 닫힘. 틈은 돔 높이보다 낮지만 납작해지면 지날 수 있음.',
      en: 'After repairs, the duct cover sits crooked. The gap is lower than the dome, but flattened, it would fit.',
    },
    choices: [
      { id: 'duct', label: { ko: '환기구로 스며든다', en: 'Ooze into the duct' }, outcomes: [
        { p: 15, text: { ko: '환기구를 따라 구역 밖으로 이동함. 이후 인근 병동에서 원인 미상의 웃음소리가 보고됨.', en: 'Moved along the duct and out of the zone. A nearby ward later reports laughter of unknown origin.' }, end: 'ESCAPED' },
        { p: 50, text: { ko: '중간에서 발견되어 경비 둘이 입구에서 대기함. 보고서에는 "자진 귀환"으로 적힘.', en: 'Found partway; two guards wait at the opening. The report says "returned voluntarily."' }, effects: { trust: -8, exposure: 6, mind: 3 } },
        { p: 35, text: { ko: '몸이 틈에 끼어 공구로 풀어야 했음. 정비팀이 사유서를 요구함.', en: 'Wedged in the gap and freed with tools. Maintenance requests a statement.' }, effects: { health: -6, trust: -10 } } ] },
      { id: 'watch', label: { ko: '납작하게 엎드려 지켜본다', en: 'Wait, flattened' }, outcomes: [
        { p: 70, text: { ko: '정비 직원이 와서 덮개를 고정함. 공구함에 사탕 한 알이 들어 있었음.', en: 'A technician arrives and secures the cover. A sweet is found in the tool case.' }, effects: { trust: 6, mind: -4 } },
        { p: 30, text: { ko: '정비 직원이 덮개를 고치며 한참 말동무를 해 줌. 공구 정리는 늦어짐.', en: 'The technician keeps company while fixing the cover. Tool inventory runs late.' }, effects: { trust: 8, mind: 4 } } ] },
      { id: 'knock', label: { ko: '문을 두드려 알린다', en: 'Rap on the door to report it' }, outcomes: [
        { p: 70, text: { ko: '정비 직원이 덮개 불량을 보고함. 신뢰도 평가가 반영되어 방문 특권이 넓어짐.', en: 'Maintenance reports the faulty cover. The trust review is updated and visit privileges widen.' }, effects: { clearance: 1, trust: 12, exposure: -3 } },
        { p: 30, text: { ko: '두드림이 "소음"으로 접수되어 주의 공문이 내려옴.', en: 'The knocking is logged as "noise" and a notice is circulated.' }, effects: { trust: 2, mind: -2 } } ] },
    ],
  },
  {
    id: 'scp999.skeptical_auditor', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    title: { ko: '회의적인 감사관', en: 'The Skeptical Auditor' },
    text: {
      ko: '외부 감사관이 "기분 효과는 암시일 뿐"이라는 가설로 방문함. 서류 가방에서 마스크와 타이머가 나옴.',
      en: 'An auditor arrives sure the mood effect is mere suggestion. The briefcase holds a face mask and a stopwatch.',
    },
    choices: [
      { id: 'settle', label: { ko: '발치에 다가가 앉는다', en: 'Settle by the auditor\'s feet' }, outcomes: [
        { p: 55, text: { ko: '타이머가 십 분에서 멈춤. 보고서 제목이 "추가 조사 필요"에서 "방문 권고"로 바뀜.', en: 'The stopwatch stalls at ten minutes. The report title changes from "further study" to "visit recommended."' }, effects: { trust: 10, mind: 4, exposure: 6 } },
        { p: 30, text: { ko: '감사관이 "암시 효과로 판단됨"이라고 결론 내림. 마스크는 쓰지 않은 채임.', en: 'The auditor concludes "attributed to suggestion." The mask stays in the case.' }, effects: { trust: 2, exposure: 8 } },
        { p: 15, text: { ko: '감사관이 효과를 "통제 곤란"으로 평가함. 접근 등급이 한 단계 내려감.', en: 'The auditor rates the effect "difficult to control." Access is lowered a level.' }, effects: { clearance: -1, trust: -10, exposure: 10 } } ] },
      { id: 'wall', label: { ko: '벽 쪽에서 지켜본다', en: 'Watch from the wall' }, outcomes: [
        { p: 70, text: { ko: '감사관이 거리를 둔 채 메모만 함. 결론은 "해당 없음"임.', en: 'The auditor keeps a distance and only takes notes. Conclusion: "not applicable."' }, effects: { trust: 4, exposure: -3 } },
        { p: 30, text: { ko: '감사관이 "비협조적"이라고 적음. 근거 항목은 비어 있음.', en: 'The auditor writes "uncooperative." The grounds field is blank.' }, effects: { trust: -5, mind: -3 } } ] },
      { id: 'ball', label: { ko: '공을 굴려 보낸다', en: 'Roll the ball over' }, outcomes: [
        { p: 50, text: { ko: '감사관이 얼떨결에 공을 되굴림. 메모에 "공 굴림"이 세 번 적힘.', en: 'The auditor rolls it back on reflex. The notes record "ball" three times.' }, effects: { mind: 5, trust: 6 } },
        { p: 50, text: { ko: '공이 가방을 쳐서 마스크가 떨어짐. 감사관이 장비 점검 시간을 요청함.', en: 'The ball hits the briefcase and the mask falls out. The auditor requests time to check equipment.' }, effects: { trust: -6, exposure: 6 } } ] },
    ],
  },
  {
    id: 'scp999.reassignment_review', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-999'], stats: { trust: { max: 35 } } }, weight: 10, once: false, sources: ['scp-999'],
    title: { ko: '재배치 검토', en: 'Reassignment Review' },
    text: {
      ko: '보안팀이 개체를 표준 격리실로 옮기자는 안을 올림. 근거란에는 "방문 중 업무 지연"이 적힘.',
      en: 'Security proposes moving the entity to a standard cell. The grounds field reads: "work delays during visits."',
    },
    choices: [
      { id: 'greet', label: { ko: '위원마다 차례로 다가간다', en: 'Greet each reviewer in turn' }, outcomes: [
        { p: 50, text: { ko: '위원 셋이 모두 웃으며 서명을 미룸. 안건은 "차기 회의로 이월"됨.', en: 'All three reviewers smile and defer their signatures. The item is carried over to the next meeting.' }, effects: { trust: 14, mind: 3 } },
        { p: 30, text: { ko: '표결은 보류됨. 위원 한 명이 방문 신청서를 따로 제출함.', en: 'The vote is held. One reviewer files a separate visit request.' }, effects: { trust: 6, exposure: 6 } },
        { p: 20, text: { ko: '위원들이 "의도적 영향력 행사"라고 판단함. 접근 등급이 한 단계 내려감.', en: 'The reviewers judge it "deliberate influence." Access is lowered a level.' }, effects: { clearance: -1, trust: -4, mind: -4 } } ] },
      { id: 'corner', label: { ko: '구석에서 얌전히 기다린다', en: 'Wait quietly in the corner' }, outcomes: [
        { p: 60, text: { ko: '안건은 "당분간 현행 유지"로 정리됨. 서명은 한 칸 비어 있음.', en: 'The item is settled as "status quo for now." One signature line stays empty.' }, effects: { trust: 5, mind: -4 } },
        { p: 40, text: { ko: '위원들이 소란 없이 투표함. 결과는 비공개로 처리됨.', en: 'The reviewers vote without fuss. The result is sealed.' }, effects: { trust: -5, mind: -2 } } ] },
    ],
  },
  {
    id: 'scp999.overexcited_day', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-999'],
    title: { ko: '너무 신난 날', en: 'An Overexcited Day' },
    text: {
      ko: '문이 열리자 {id:이} 반가워 튀어 오르다 정비 직원의 공구함에 부딪힘. 직원은 어깨를 짚고 앉음.',
      en: 'The door opens and {id} bounces in gladness, knocking into a technician\'s tool case. The technician sits down holding a shoulder.',
    },
    choices: [
      { id: 'settle', label: { ko: '곁에 내려앉아 사과한다', en: 'Settle beside, apologetic' }, outcomes: [
        { p: 70, text: { ko: '직원이 괜찮다며 의무실 확인서만 받음. 확인서에는 "과도한 환영"이라고 적힘.', en: 'The technician says it is fine and takes only a medical slip. The slip reads: "excessive welcome."' }, effects: { trust: 8, mind: -3 } },
        { p: 30, text: { ko: '사고 보고서가 올라가 주의 처분이 내려옴. 직원은 보고서 작성 중에도 곁에 앉아 있음.', en: 'An incident report is filed and a warning issued. The technician sits close through the paperwork.' }, effects: { trust: -4, mind: -5, exposure: 3 }, setFlags: ['reprimanded'] } ] },
      { id: 'retreat', label: { ko: '구석으로 물러난다', en: 'Retreat to the corner' }, outcomes: [
        { p: 60, text: { ko: '직원이 자리를 떠난 뒤 일지에 "개체 의기소침"이 기록됨.', en: 'After the technician leaves, the log notes "entity subdued."' }, effects: { trust: -6, mind: -6 } },
        { p: 40, text: { ko: '직원이 다음 날 사탕을 들고 돌아옴. 규정서에는 이런 경우의 항목이 없음.', en: 'The technician returns next day with a sweet. The rulebook has no entry for this.' }, effects: { trust: 2, mind: -3 } } ] },
    ],
  },
];
