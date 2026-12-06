// 사건: scp — SCP-507 전용 (CC BY-SA 3.0)
// 원작: content/sources.js의 'scp-507'. 설정 요약과 피할 것은 docs/plans/real-scp.md.

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp507.pack_check', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '호위가 배낭을 점검함. 비상식량 유통기한이 지나 교체됨. {id:은} 새 포장의 맛을 물어봄.',
      en: 'The escort inspects the pack. Expired emergency rations are swapped out. {id} asks how the new ones taste.',
    },
    outcomes: [
      { p: 60, effects: { trust: 2 } },
      { p: 40, effects: { mind: 1 } },
    ],
  },
  {
    id: 'scp507.tracker_battery', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '추적 장치 배터리 교체일. 교체 중 장치가 꺼진 4분은 "관측 공백"으로 일지에 남음.',
      en: 'Tracker battery swap. The four minutes the unit is dark are logged as an "observation gap."',
    },
    outcomes: [
      { p: 50, effects: { exposure: 2 } },
      { p: 50, effects: { trust: 1 } },
    ],
  },
  {
    id: 'scp507.nickname_vote', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '호위 교대조가 {id:을} 부를 새 별명을 투표로 정함. 당사자는 기권했고 결과는 "마일리지"임.',
      en: 'The escort shift votes on a new nickname for {id}. The subject abstains. Result: "Mileage."',
    },
    outcomes: [
      { p: 70, effects: { trust: 2, mind: 2 } },
      { p: 30, effects: { mind: 1 } },
    ],
  },
  {
    id: 'scp507.restroom_shift', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '{id:이} 화장실 칸에서 넘어감. 호위는 문 앞에서 기다리다 11분 뒤 일지에 "자리 비움"이라 적음.',
      en: '{id} shifts from inside a restroom stall. Escort waits eleven minutes, then logs "stepped out."',
    },
    outcomes: [
      { p: 60, effects: { exposure: 3 } },
      { p: 40, effects: { exposure: 2, mind: -2 } },
    ],
  },
  {
    id: 'scp507.accent_report', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '언어 분석팀의 네 번째 보고서도 {id} 억양의 출신을 "특정 불가"로 결론 냄. 요약문은 두 줄임.',
      en: 'The linguistics team\'s fourth report again calls the accent of {id} "unplaceable." The summary runs two lines.',
    },
    outcomes: [
      { p: 50, effects: { mind: 2 } },
      { p: 50, effects: { trust: 1 } },
    ],
  },
  {
    id: 'scp507.myth_book', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '{id:은} 신화 도서 세 권을 신청함. 도서실은 한 권만 승인하고 "나머지는 분기 예산 이후"라고 회신함.',
      en: '{id} requests three mythology books. The library approves one: "the rest after the quarterly budget."',
    },
    outcomes: [
      { p: 60, effects: { mind: 3, trust: 1 } },
      { p: 40, effects: { mind: -1 } },
    ],
  },
  {
    id: 'scp507.hands_off_sign', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '복귀 후 첫 식당 이용. 식판 옆에 "접촉 금지, 14일" 팻말이 놓임. 배식 직원은 국자를 길게 잡음.',
      en: 'First meal after a return. A "No contact, 14 days" card sits by the tray. The ladle is held at full length.',
    },
    outcomes: [
      { p: 50, effects: { trust: 2 } },
      { p: 50, effects: { mind: -2 } },
    ],
  },
  {
    id: 'scp507.sleep_shift', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '새벽에 침대가 빈 채로 발견됨. 이불은 정돈되어 있고 야간 호위는 "방금까지 코를 골았음"이라 보고함.',
      en: 'The bed is found empty before dawn, blanket neatly made. The night escort reports: "was snoring a moment ago."',
    },
    outcomes: [
      { p: 60, effects: { exposure: 3, mind: -1 } },
      { p: 40, effects: { exposure: 2 } },
    ],
  },
  {
    id: 'scp507.psych_normal', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '정기 심리 평가 결과는 이번에도 "정상 범위"임. 평가관은 "이쪽이 오히려 이상함"이라고 적었다가 지움.',
      en: 'Psych evaluation: "within normal range," again. The evaluator writes "which is itself odd," then erases it.',
    },
    outcomes: [
      { p: 60, effects: { mind: 3 } },
      { p: 40, effects: { trust: 2 } },
    ],
  },
  {
    id: 'scp507.souvenir_form', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'], minTurn: 4 }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '돌아온 {id:이} 장비 신청서 사본을 요청함. 신청서에는 "사유: 다음에 필요할 듯"이라고만 적혀 있음.',
      en: '{id} returns and asks for a copy of the equipment request form. Reason given: "might need it next time."',
    },
    outcomes: [
      { p: 50, effects: { trust: 2 } },
      { p: 50, effects: { exposure: -2 } },
    ],
  },
  {
    id: 'scp507.filter_notice', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    text: {
      ko: '걸러진 인터넷에서 "고대 신화" 검색어가 차단됨. {id:은} 차단 사유서의 결재 번호를 외움.',
      en: 'The filter blocks the search "ancient myths." {id} memorizes the approval number on the block notice.',
    },
    outcomes: [
      { p: 50, effects: { mind: -2 } },
      { p: 50, effects: { trust: 2 } },
    ],
  },
  {
    id: 'scp507.long_absence', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-507'], minTurn: 8, stats: { exposure: { min: 60 } } }, weight: 8, once: false, sources: ['scp-507'],
    text: {
      ko: '한 번 넘어가면 돌아오기까지 점점 오래 걸림. 호위 교대표에 "대기 중"이 한 칸 더 늘어남.',
      en: 'Absences keep getting longer. The escort rota gains one more "standing by" slot.',
    },
    outcomes: [
      { p: 60, effects: { exposure: -3 } },
      { p: 40, effects: { mind: -2, exposure: 2 } },
    ],
  },

  // ── 큰 사건 ──
  {
    id: 'scp507.two_moons', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 12, once: false, sources: ['scp-507'],
    title: { ko: '달이 둘인 세계', en: 'The World With Two Moons' },
    text: {
      ko: '{id:은} 3일 만에 복귀해 달이 둘이고 하루가 열여덟 시간인 세계였다고 진술함. 복귀 시각은 {{2|이동 5분 전}}으로 기록됨.',
      en: '{id} returns after three days with a statement: two moons, an eighteen-hour day. The return is timestamped {{2|five minutes before the shift}}.',
    },
    choices: [
      { id: 'debrief', label: { ko: '진술서를 자세히 쓴다', en: 'Write a detailed statement' }, outcomes: [
        { p: 65, text: { ko: '진술서가 일관되어 관측 자료로 채택됨. 담당자는 "시차 보정표"를 새 양식으로 만듦.', en: 'The statement is consistent and filed as observation data. A staffer drafts a new jet-lag correction form.' }, effects: { trust: 10, exposure: -6 }, setFlags: ['scp507.liked_world'] },
        { p: 35, text: { ko: '{id:이} 진술서에 두 번째 달의 이름을 지어 붙이느라 면담이 길어짐. 서류는 늘었음.', en: '{id} spends the statement naming the second moon, and the interview overruns. The paperwork grows.' }, effects: { trust: 4, mind: -4 } },
      ] },
      { id: 'sleep', label: { ko: '일단 잠부터 잔다', en: 'Sleep first' }, outcomes: [
        { p: 100, text: { ko: '14시간을 잔 뒤 진술은 한결 짧아짐. 두 번째 달은 "작았음"으로 요약됨.', en: 'After fourteen hours of sleep the statement is much shorter. The second moon is summarized as "small."' }, effects: { mind: 8, health: 5, trust: -3 } },
      ] },
      { id: 'sketch', label: { ko: '기억나는 대로 그린다', en: 'Draw it from memory' }, outcomes: [
        { p: 70, text: { ko: '스케치가 정밀해 연구진이 사본을 요청함. 호위는 연필 개수를 세어 회수함.', en: 'The sketch is detailed enough that researchers ask for copies. The escort counts the pencils back in.' }, effects: { trust: 7, mind: 5, exposure: 4 } },
        { p: 30, text: { ko: '스케치 속 지평선이 일지 사진과 어긋남. 검토가 길어지고 열람이 제한됨.', en: 'The skyline in the sketch disagrees with the log photos. Review drags on and access is restricted.' }, effects: { trust: -8, exposure: 8 } },
      ] },
    ],
  },
  {
    id: 'scp507.retrieval_call', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    title: { ko: '회수조 파견 검토', en: 'Retrieval Review' },
    text: {
      ko: '{id:이} 넘어간 지 엿새째. 복귀 예정 기록은 없고 호위 책임자가 회수조 파견 서류를 들고 왔음. 결재란은 비어 있음.',
      en: 'Day six since the shift. No return is projected, and the escort lead arrives with retrieval paperwork. The approval line is blank.',
    },
    choices: [
      { id: 'wait', label: { ko: '표식을 남기고 기다린다', en: 'Leave a mark and wait' }, outcomes: [
        { p: 60, text: { ko: '표식 곁에서 하루를 보내자 길이 열려 {id:은} 원래 자리에 나타남. "길이 막혔음"이라고만 말했고 호위는 사유서를 보류함.', en: 'A day by the mark, and the way opens. {id} reappears at the old spot, saying only "traffic." The escort shelves the form.' }, effects: { trust: 12, exposure: -5 } },
        { p: 40, text: { ko: '하루가 더 지나도 길이 열리지 않음. 뒤늦게 복귀한 {id:은} 대기가 "판단 지연"이라는 문책을 받음.', en: 'Another day and the way stays shut. On returning late, {id} is cited for "delayed judgment."' }, effects: { trust: -10, mind: -5 }, setFlags: ['reprimanded'] },
      ] },
      { id: 'send', label: { ko: '돌아갈 길을 찾아 나선다', en: 'Go looking for the way back' }, outcomes: [
        { p: 70, text: { ko: '길을 찾아 헤매다 회수조의 신호를 만나 접촉 없이 복귀함. 보고서 제목은 "예방적 조치"임.', en: 'Wandering, {id} meets the retrieval signal and is guided back without contact. The report is titled "precautionary measure."' }, effects: { trust: 6, exposure: 5, health: -3 } },
        { p: 30, text: { ko: '길을 못 찾고 헤매다 회수조가 빈손으로 돌아옴. 장비 손실 목록이 일곱 줄이고 경위서는 비공개임.', en: 'The way stays lost, and the retrieval team returns empty-handed. The equipment loss list is seven lines; the account is sealed.' }, effects: { trust: -12, exposure: 8, mind: -4 } },
      ] },
      { id: 'sign', label: { ko: '비상 신호기를 켠다', en: 'Switch on the beacon' }, outcomes: [
        { p: 100, text: { ko: '신호기를 켜자 지원자가 없어 기록은 "자원자 0"으로 닫힘. {id:은} 이틀 뒤 스스로 돌아옴.', en: 'With the beacon on, no staff volunteer; the record closes at "volunteers: 0." {id} walks back two days later, unescorted.' }, effects: { trust: 4, exposure: -4, mind: 4 } },
      ] },
    ],
  },
  {
    id: 'scp507.request_list', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 12, once: false, sources: ['scp-507'],
    title: { ko: '장비 신청서', en: 'The Request List' },
    text: {
      ko: '돌아온 {id:이} 방수 노트, 소금 한 포대, 접이식 사다리를 신청함. 용도란에는 "그쪽 사정"이라고만 적었음. 담당자는 한숨을 쉼.',
      en: 'Back from a shift, {id} requests a waterproof notebook, a sack of salt and a folding ladder. Purpose: "local conditions." The clerk sighs.',
    },
    choices: [
      { id: 'approve', label: { ko: '전부 신청한다', en: 'Request everything' }, outcomes: [
        { p: 75, text: { ko: '지급품은 다음 이동 후 사다리만 부러져 돌아옴. {id:은} 감사 인사와 함께 반납함.', en: 'After the next shift only the ladder returns, broken. {id} hands it in with thanks.' }, effects: { trust: 10, mind: 5, exposure: 4 } },
        { p: 25, text: { ko: '지급품 일부가 돌아오지 않음. 재고 담당은 "분실 사유: 타 세계"를 쓸 칸이 없다고 항의함.', en: 'Part of the issue never returns. Inventory complains there is no box for "lost: other world."' }, effects: { trust: -4, exposure: 6 } },
      ] },
      { id: 'trim', label: { ko: '꼭 필요한 것만 적는다', en: 'List only the essentials' }, outcomes: [
        { p: 100, text: { ko: '{id:이} 노트와 소금만 적어 냄. 지급은 이의 없이 끝났고 사다리는 "다음 기회"로 미룸.', en: '{id} lists only notebook and salt. The issue goes through without protest; the ladder can wait.' }, effects: { trust: 5, exposure: -5 } },
      ] },
      { id: 'deny', label: { ko: '신청을 접는다', en: 'Withdraw the request' }, outcomes: [
        { p: 100, text: { ko: '{id:이} 신청을 접자 철회 확인서가 도착함. 확인서 뒷면에 사다리 도면을 그려 재신청함.', en: '{id} withdraws; a confirmation notice arrives. On its back {id} draws a ladder and resubmits.' }, effects: { trust: -8, mind: -5, exposure: -4 } },
      ] },
    ],
  },
  {
    id: 'scp507.meet_talker', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'], minTurn: 3 }, weight: 10, once: false, sources: ['scp-507'],
    title: { ko: '면담 신청', en: 'A Meeting Request' },
    text: {
      ko: '{id:은} 말이 통하는 다른 개체와 신화에 관해 대화하고 싶다고 신청함. 보안은 인지·감염 위험 평가서를 요구함.',
      en: '{id} applies to talk mythology with another entity that can hold a conversation. Security demands a cognitive and contagion risk sheet.',
    },
    choices: [
      { id: 'apply', label: { ko: '평가서를 작성해 신청한다', en: 'File the risk sheet' }, outcomes: [
        { p: 55, text: { ko: '위험 평가를 통과해 감독 아래 짧은 면담이 열림. 기록은 12쪽이고 마지막 쪽은 "전부 신화 얘기"임.', en: 'Risk review passes and a short supervised meeting is held. The record runs 12 pages; the last reads "all mythology."' }, effects: { trust: 14, mind: 8, exposure: 3 } },
        { p: 30, text: { ko: '평가서가 반려됨. 사유란에는 "상대 개체가 이미 선약이 있음"이라고 적힘.', en: 'The sheet is rejected. Stated reason: "the other party has a prior engagement."' }, effects: { trust: -3, mind: -4 } },
        { p: 15, text: { ko: '면담 평가가 우수해 {id:은} 직접 면담 승인 권한을 받는 시범 대상이 됨. 보안등급이 조정됨.', en: 'The meeting is rated so well that {id} becomes a pilot case for self-requested meetings. Clearance is adjusted upward.' }, effects: { trust: 15, mind: 6, clearance: 1 } },
      ] },
      { id: 'postpone', label: { ko: '신청을 다음 분기로 미룬다', en: 'Defer to next quarter' }, outcomes: [
        { p: 100, text: { ko: '신청서는 "보류" 도장을 받음. {id:은} 도장 모양을 그림으로 옮겨 호위에게 선물함.', en: 'The request gets a "pending" stamp. {id} copies the stamp into a drawing and gives it to the escort.' }, effects: { mind: -4, trust: 3, exposure: -4 } },
      ] },
      { id: 'books', label: { ko: '자료실 열람으로 만족한다', en: 'Settle for the archive' }, outcomes: [
        { p: 100, text: { ko: '자료실에서 한나절을 보낸 {id:은} 메모 석 장과 함께 만족한 표정으로 복귀함.', en: 'Half a day in the archive, and {id} returns with three pages of notes and a satisfied face.' }, effects: { mind: 6, trust: 3 } },
      ] },
    ],
  },
  {
    id: 'scp507.fresh_arrival', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    title: { ko: '2주의 규칙', en: 'The Two-Week Rule' },
    text: {
      ko: '복귀 이틀째. 신입 청소 직원이 모르고 {id}의 어깨 쪽으로 손을 뻗음. 호위가 사이에 끼어들었고 관련자는 모두 놀람.',
      en: 'Day two after a return. A new cleaner, unbriefed, reaches toward the shoulder of {id}. The escort steps between. Everyone is startled.',
    },
    choices: [
      { id: 'report', label: { ko: '사건을 직접 보고한다', en: 'Report it yourself' }, outcomes: [
        { p: 80, text: { ko: '접촉은 없었음. 전 직원 대상 안내문이 재배포되고 {id:은} 안내문 모델이 됨.', en: 'No contact was made. The notice is reissued facility-wide, with {id} as its model.' }, effects: { trust: 8, exposure: -4, mind: -3 } },
        { p: 20, text: { ko: '경위서가 길어져 직원 면담이 석 달간 이어짐. {id:은} 그동안 방 밖에 나오지 못함.', en: 'The incident report grows and staff interviews run three months. {id} stays in the room throughout.' }, effects: { trust: 2, mind: -6 } },
      ] },
      { id: 'quiet', label: { ko: '조용히 넘어간다', en: 'Let it pass quietly' }, outcomes: [
        { p: 70, text: { ko: '아무 일도 없었던 것으로 처리됨. 다음 날 청소 직원은 두 칸 떨어져 일함.', en: 'Treated as a non-event. The next day the cleaner works two doors away.' }, effects: { trust: -3, exposure: -3, mind: 3 } },
        { p: 30, text: { ko: '이 일이 감사팀에 알려져 "경미한 은폐"로 분류됨. 호위는 서면 경고를 받음.', en: 'Audit hears of it and files it as "minor concealment." The escort receives a written warning.' }, effects: { trust: -12, exposure: 3 } },
      ] },
      { id: 'train', label: { ko: '직원 교육을 열어 달라 한다', en: 'Ask for a staff briefing' }, outcomes: [
        { p: 100, text: { ko: '교육은 20분간 진행됨. {id:은} 맨 앞줄에서 질문을 세 개 해 사회자를 난처하게 함.', en: 'A twenty-minute briefing is held. {id} sits in front and asks three questions that trouble the presenter.' }, effects: { trust: 10, mind: 3, exposure: 3 } },
      ] },
    ],
  },
  {
    id: 'scp507.filter_loophole', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'] }, weight: 10, once: false, sources: ['scp-507'],
    title: { ko: '필터의 빈틈', en: 'A Gap in the Filter' },
    text: {
      ko: '{id:은} 걸러진 인터넷 필터가 이름에 "신화"가 들어간 요리 사이트는 통과시킨다는 사실을 찾아냄. 호위 앞에서 시연을 시작함.',
      en: '{id} finds that the web filter passes any cooking site with "myth" in its name, and starts a demonstration in front of the escort.',
    },
    choices: [
      { id: 'tell', label: { ko: '빈틈을 직접 신고한다', en: 'Report the gap yourself' }, outcomes: [
        { p: 70, text: { ko: '필터가 수정되고 {id:은} 감사 메일을 받음. 메일은 자동 발송이며 서명이 없음.', en: 'The filter is patched and {id} gets a thank-you mail. It is automated and unsigned.' }, effects: { trust: 12, mind: -3 } },
        { p: 20, text: { ko: '보안팀이 {id}의 성의를 높이 사 인터넷 접근 범위를 한 항목 넓힘. 보안등급이 오름.', en: 'Infosec values the effort and widens the access list by one category. Clearance rises.' }, effects: { trust: 16, mind: 4, clearance: 1 } },
        { p: 10, text: { ko: '수정 중 필터 전체가 꺼져 하루 동안 무방비가 됨. 책임 소재는 "미상"으로 처리됨.', en: 'The patch takes the whole filter down for a day. Responsibility is filed as "undetermined."' }, effects: { trust: -4, exposure: 6 } },
      ] },
      { id: 'use', label: { ko: '조용히 계속 쓴다', en: 'Keep using it quietly' }, outcomes: [
        { p: 55, text: { ko: '한 달간 {id:은} 요리 사이트로 신화 자료를 읽음. 요리 실력은 늘지 않음.', en: 'For a month {id} reads myths through cooking sites. Cooking does not improve.' }, effects: { mind: 8, trust: -3 } },
        { p: 45, text: { ko: '접속 기록이 감사에 걸림. {id}의 인터넷 특권이 한 달간 중지되고 호위도 문책됨.', en: 'Access logs flag the pattern. Internet privileges are suspended a month and the escort is reprimanded.' }, effects: { trust: -15, mind: -4, clearance: -1 }, setFlags: ['reprimanded'] },
      ] },
      { id: 'ask', label: { ko: '정식 요청서를 쓴다', en: 'File a proper request' }, outcomes: [
        { p: 100, text: { ko: '요청서는 접수되었으나 처리 예정일이 "미정"임. {id:은} 접수증을 액자에 넣음.', en: 'The request is received; the processing date is "TBD." {id} puts the receipt in a frame.' }, effects: { trust: 4, mind: -2, exposure: -3 } },
      ] },
    ],
  },
  {
    id: 'scp507.shift_surge', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'], minTurn: 6, stats: { exposure: { min: 62 } } }, weight: 14, once: false, sources: ['scp-507'],
    title: { ko: '이동 간격 단축', en: 'Shorter Intervals' },
    text: {
      ko: '이번 주 이동이 일곱 번이고 간격은 점점 짧아짐. 호위는 교대를 두 번 놓쳤고 의무실은 "충분한 수면"을 처방함.',
      en: 'Seven shifts this week, each interval shorter than the last. The escort misses two handovers; medical prescribes "adequate sleep."',
    },
    choices: [
      { id: 'log', label: { ko: '이동 일지를 쓴다', en: 'Keep a shift diary' }, outcomes: [
        { p: 65, text: { ko: '{id:이} 쓴 일지에서 정오 무렵 이동이 잦다는 패턴이 보임. 식사 시간이 조정되고 이동이 줄어듦.', en: 'The diary {id} kept shows a pattern around noon. Meal times are shifted and the count drops.' }, effects: { exposure: -14, trust: 6, mind: 3 } },
        { p: 35, text: { ko: '일지는 더 많은 질문만 낳음. 분석 보고서 부제는 "원인 불명, 상관은 있음"임.', en: 'The diary mostly generates questions. The report subtitle: "cause unknown, correlation present."' }, effects: { exposure: -4, mind: -5 } },
      ] },
      { id: 'rest', label: { ko: '휴식 주간을 신청한다', en: 'Request a rest week' }, outcomes: [
        { p: 100, text: { ko: '일주일간 활동이 중지되고 이동은 두 번으로 줄어듦. {id:은} 책 한 권을 다 읽음.', en: 'A week without activity; shifts drop to two. {id} finishes an entire book.' }, effects: { health: 8, mind: 8, exposure: -8, trust: -3 } },
      ] },
      { id: 'tighten', label: { ko: '호위를 늘려 달라고 한다', en: 'Ask for more escorts' }, outcomes: [
        { p: 55, text: { ko: '호위가 네 명으로 늘어 서로 부딪히는 일이 생김. 이동 대응은 빨라짐.', en: 'Four escorts now, bumping into each other. Response to a shift gets faster.' }, effects: { exposure: -6, trust: 2, mind: -3 } },
        { p: 45, text: { ko: '{id:은} 감시가 늘었다며 말수를 줄임. 이동은 오히려 한 번 더 늘어남.', en: '{id} responds to extra watching by talking less. Shifts rise by one.' }, effects: { exposure: 6, trust: -6, mind: -4 } },
      ] },
    ],
  },

  // ── 엔딩 사건 ──
  {
    id: 'scp507.stay_there', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'], minTurn: 10, flags: ['scp507.liked_world'], notFlags: ['scp507.stay_declined'] }, weight: 6, once: true, sources: ['scp-507'],
    title: { ko: '머물 만한 세계', en: 'A World Worth Staying In' },
    text: {
      ko: '이번 세계에서 {id:은} 낯선 마을의 창가에 앉아 차를 마심. 문 앞에 서 있는 이들은 {{3|이쪽 호위가 아님}}.',
      en: 'This time {id} sits at a window in a quiet village, tea in hand. The people at the door are {{3|not from the escort}}.',
    },
    choices: [
      { id: 'stay', label: { ko: '이곳에 머문다', en: 'Stay here' }, outcomes: [
        { p: 45, text: { ko: '{id:은} 배낭을 벗어 문 앞에 놓음. 이쪽 세계에는 복귀가 기록되지 않음.', en: '{id} sets the pack down by the door. Back home, no return is recorded.' }, end: 'ESCAPED' },
        { p: 55, text: { ko: '마을 사람들이 정중히 거절함. {id:은} 며칠 뒤 원래 자리로 돌아와 "예약이 안 됐음"이라고 보고함.', en: 'The villagers politely decline. A few days later {id} is back at the old spot: "no reservation."' }, effects: { trust: 4, mind: -6, exposure: -3 }, setFlags: ['scp507.stay_declined'] },
      ] },
      { id: 'return', label: { ko: '예정대로 돌아간다', en: 'Go back as planned' }, outcomes: [
        { p: 100, text: { ko: '{id:은} 마을을 한 바퀴 더 걷고 돌아옴. 호위는 안도했고 보고서 끝에 "아쉬워함"이 한 줄 붙음.', en: '{id} takes one more walk through the village and returns. The escort is relieved; the report adds a line: "wistful."' }, effects: { trust: 12, mind: -5, exposure: 4 }, setFlags: ['scp507.stay_declined'] },
      ] },
    ],
  },
  {
    id: 'scp507.no_shift_year', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-507'], minTurn: 12 }, weight: 4, once: true, sources: ['scp-507'],
    title: { ko: '조용한 일 년', en: 'A Quiet Year' },
    text: {
      ko: '지난 열 달 동안 이동이 한 번도 없었음. {id:은} 배낭을 싸 둔 채 기다리고, 호위는 일지의 "특이 사항 없음"을 조심스럽게 적음.',
      en: 'No shifts for the past ten months. {id} keeps the pack ready; the escort carefully writes "nothing to report" in the log.',
    },
    choices: [
      { id: 'observe', label: { ko: '두 달 더 지켜보자고 한다', en: 'Propose two more months' }, outcomes: [
        { p: 40, text: { ko: '두 달이 더 지나도 이동은 없음. 격리 번호는 "해제" 도장과 함께 서랍으로 들어감.', en: 'Two more months pass without a shift. The containment number goes into a drawer with a "decommissioned" stamp.' }, end: 'EXPLAINED' },
        { p: 60, text: { ko: '관찰 마지막 주에 이동이 한 번 일어남. 기록은 "관찰 연장"으로 정정됨.', en: 'In the final week of observation, a shift occurs. The record is amended to "observation extended."' }, effects: { exposure: 8, mind: -3, trust: 5 } },
      ] },
      { id: 'declare', label: { ko: '즉시 해제를 신청한다', en: 'Apply for release now' }, outcomes: [
        { p: 25, text: { ko: '심사위가 해제를 승인함. {id:은} 서류에 본명 대신 별명으로 서명했다가 반려된 뒤 다시 승인됨.', en: 'The board approves release. {id} signs the form with a nickname, is bounced, then approved on resubmission.' }, end: 'EXPLAINED' },
        { p: 75, text: { ko: '심사위가 "기간 부족"으로 반려함. 대기 중이던 호위는 한 명 줄었음.', en: 'The board rejects it as "insufficient period." One escort is reassigned.' }, effects: { trust: -5, mind: -3, exposure: -3 } },
      ] },
    ],
  },
];
