// 사건: scp — SCP-600 전용 (CC BY-SA 3.0)
// 원작: content/sources.js의 'scp-600'. 설정 요약과 피할 것은 docs/plans/real-scp-2.md.

const W = { anomaly: ['scp-600'] };

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp600.weather_opener', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '교대 경비가 들어서자 {id:은} 먼저 "오늘 흐리네요"라고 함. 여긴 지하라 경비는 답이 없음.',
      en: 'The relief guard steps in; {id} opens with "Grey out today." The room is underground. No reply.',
    },
    outcomes: [{ p: 60, effects: { trust: 2 } }, { p: 40, effects: { mind: 2, trust: 1 } }],
  },
  {
    id: 'scp600.camera_review', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '화면 속 {id}에게는 얼굴이 없음. 감시실 직원은 그래도 "특이사항 없음"이라 적음.',
      en: 'On the monitor, {id} has no face. The operator logs "Nothing unusual" all the same.',
    },
    outcomes: [{ p: 60, effects: { exposure: -2 } }, { p: 40, effects: { exposure: 1, mind: -1 } }],
  },
  {
    id: 'scp600.jargon_corner', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '회계팀 직원에게 {id:이} "분기 마감이 변수죠"라고 공감함. 직원은 영수증 한 장을 더 가져옴.',
      en: 'To an accounts clerk {id} offers "Quarter-end is the variable." The clerk nods, fetches one more receipt.',
    },
    outcomes: [{ p: 65, effects: { trust: 3 } }, { p: 35, effects: { trust: 1, mind: 2 } }],
  },
  {
    id: 'scp600.long_stand', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '{id:이} 사흘째 같은 자세로 서 있음. 야간 경비의 순찰 일지 비고란이 "변동 없음"으로 통일됨.',
      en: '{id} has held one pose for three days. The night guard\'s round log now reads "no change" in every remark.',
    },
    outcomes: [{ p: 60, effects: { mind: -3 } }, { p: 40, effects: { health: -2, exposure: 1 } }],
  },
  {
    id: 'scp600.dog_bump', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '순찰견이 복도에서 {id:과} 부딪힌 뒤에야 짖기 시작함. 조련사는 "직전까지 모른 듯"이라 적음.',
      en: 'A patrol dog barks only after walking into {id}. The handler logs: "Noticed nothing until contact."',
    },
    outcomes: [{ p: 50, effects: { health: -2 } }, { p: 50, effects: { exposure: 2 } }],
  },
  {
    id: 'scp600.door_threshold', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '강철문이 열린 동안 {id:은} 문턱 반 걸음 안쪽에 멈춰 서 있음. 직원은 "고맙다"고 하고 문을 닫음.',
      en: 'With the steel door open, {id} stops half a step inside the threshold. The staffer says thanks, shuts it.',
    },
    outcomes: [{ p: 70, effects: { trust: 3 } }, { p: 30, effects: { trust: 1, mind: -1 } }],
  },
  {
    id: 'scp600.third_person', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '"이쪽은 오늘 상태 양호합니다"라는 보고를 받은 서기가 주어를 고치려다 말고 그대로 접수함.',
      en: 'A clerk receives the report "This one is in good shape today," starts to fix the subject, and files it as is.',
    },
    outcomes: [
      { p: 55, text: { ko: '보고는 원문 그대로 접수됨. 담당관 비고: "보고 형식 일관됨".', en: 'Filed verbatim. Handler’s note: "reporting format consistent."' }, effects: { trust: 2 } },
      { p: 45, text: { ko: '서기가 결국 주어를 고쳐 다시 올림. 두 판본을 비교하는 회의가 잡힘.', en: 'The clerk corrects the subject after all and refiles. A meeting is scheduled to compare the two versions.' }, effects: { mind: 2, trust: -1 } },
    ],
  },
  {
    id: 'scp600.office_rumor', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '{id:이} 청소 직원에게 "요즘 윗선이 뒤숭숭하다던데요"라고 함. 직원은 처음 듣는 소식이라 메모함.',
      en: '{id} tells a cleaner, "Word is the upper floors are unsettled." The cleaner hadn\'t heard and jots it down.',
    },
    outcomes: [
      { p: 50, text: { ko: '메모가 다른 층으로 돌며 소문이 커짐. 출처를 거슬러 올라가니 {id}에게 닿음.', en: 'The note travels between floors and the rumour grows. Traced back, it leads to {id}.' }, effects: { exposure: 2, trust: -2 } },
      { p: 50, text: { ko: '직원이 메모를 보안 담당에게 넘김. 소문은 번지기 전에 조용히 종결됨.', en: 'The cleaner hands the note to security. The matter closes quietly before it spreads.' }, effects: { trust: 2, exposure: -1 } },
    ],
  },
  {
    id: 'scp600.own_procedure', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '출입 절차 점검 중 {id:이} "그건 원래 그렇죠"라고 한마디 보탬. 점검자는 항목에 체크 표시를 함.',
      en: 'During an access-procedure check {id} adds, "That\'s how it\'s always done." The inspector ticks the item.',
    },
    outcomes: [
      { p: 50, text: { ko: '덧붙인 말이 실제 절차와 일치함. 점검표 비고란에 "숙지 양호"가 적힘.', en: 'The remark matches the actual procedure. The checklist notes: "well versed."' }, effects: { trust: 3 } },
      { p: 50, text: { ko: '덧붙인 말은 개정 전 절차였음. 어디서 알았는지 묻는 질문지가 따로 옴.', en: 'The remark describes the procedure before its last revision. A separate questionnaire asks where {id} learned it.' }, effects: { trust: -2, exposure: 1 } },
    ],
  },
  {
    id: 'scp600.name_request', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    text: {
      ko: '{id:이} 원하는 이름으로 불러 달라고 또 신청함. 불허 통보에 "알겠습니다"라며 양식 끝에 서명함.',
      en: '{id} asks once more to be called by the name it has chosen. Told no, it says "Understood" and signs the form.',
    },
    outcomes: [{ p: 60, effects: { trust: 2, mind: 1 } }, { p: 40, effects: { mind: 2 } }],
  },
  {
    id: 'scp600.stiff_arm', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-600'], stats: { health: { max: 45 } } }, weight: 12, once: false, sources: ['scp-600'],
    text: {
      ko: '{id}의 팔이 굳어 펴지지 않음. 시설과가 스트레칭 안내문을 붙이자 {id:은} 그대로 팔을 돌림.',
      en: '{id}\'s arm has stiffened. Facilities posts a stretching notice, and {id} begins rolling the arm as shown.',
    },
    outcomes: [{ p: 70, effects: { health: 4 } }, { p: 30, effects: { health: 2, mind: 1 } }],
  },
  {
    id: 'scp600.first_hello', kind: 'minor', roles: ['scp'], when: { anomaly: ['scp-600'], maxTurn: 12 }, weight: 8, once: true, sources: ['scp-600'],
    text: {
      ko: '인수 서류 맨 위에 "확보 당시 먼저 인사함"이 적혀 있음. {id:은} 그 줄을 읽는 직원에게도 먼저 인사함.',
      en: 'The intake file leads with "said hello first." {id} says hello first to the staffer reading that line.',
    },
    outcomes: [{ p: 100, effects: { trust: 3, exposure: 1 } }],
  },

  // ── 큰 사건 ──
  {
    id: 'scp600.follow_researcher', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    title: { ko: '점심 행렬', en: 'The Lunch Walk' },
    text: {
      ko: '연구원이 점심을 먹으러 문을 나섬. 복도에는 {{1|식당으로 가는 인파}}가 이어지고, {id:은} 무심코 그 뒤에 서 있음.',
      en: 'A researcher heads out for lunch. The corridor fills with {{1|a crowd bound for the canteen}}, and {id} finds itself behind them.',
    },
    choices: [
      { id: 'follow', label: { ko: '연구원을 따라간다', en: 'Follow the researcher' }, outcomes: [
        { p: 55, text: { ko: '식당 입구에서 저지당함. 연구원이 "돌아가요"라고 하자 순순히 돌아가고, 사유서는 한 줄로 끝남.', en: 'Stopped at the canteen door. Told "go back," it goes back, and the incident report runs one line.' }, effects: { trust: -6, exposure: 2, mind: 3 } },
        { p: 45, text: { ko: '식당 줄 세 번째까지 서 있었으나 아무도 눈치채지 못함. 식권 대조에서 걸려 정중히 안내됨.', en: 'Stands third in the canteen queue unnoticed. The meal-ticket check catches it and it is politely escorted back.' }, effects: { exposure: 4, trust: -4, mind: 4 } } ] },
      { id: 'stay', label: { ko: '제자리에 서 있는다', en: 'Stay where you stand' }, outcomes: [
        { p: 100, text: { ko: '연구원이 돌아오며 "잘 기다렸어요"라고 함. 신뢰도 평가란에 "문턱 준수"가 기재됨.', en: 'The researcher returns: "Good, you waited." The trust review notes "threshold observed."' }, effects: { trust: 8, mind: -3 } } ] },
      { id: 'return', label: { ko: '돌아가라는 말에 돌아간다', en: 'Go back when told to' }, outcomes: [
        { p: 60, text: { ko: '복귀 속도가 빨랐다고 평가됨. 출입 허가 검토서에 긍정 의견이 붙고 열람 권한이 넓어짐.', en: 'Return speed is rated favourably. A positive note goes on the access review and read access widens.' }, effects: { clearance: 1, trust: 10 } },
        { p: 40, text: { ko: '복귀 직후 같은 문 앞에서 한 번 더 서 있다가 돌아감. 기록에는 "재복귀"로 남음.', en: 'After returning, it stands at the same door again, then goes back again. The log says "repeat return."' }, effects: { trust: 3, mind: -4 } } ] },
    ],
  },
  {
    id: 'scp600.jargon_interview', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    title: { ko: '분야 전문가 면담', en: 'The Specialist Visit' },
    text: {
      ko: '외부 감사 전문가가 방문함. {id:은} 전문가의 분야 용어를 아는 듯 말하지만 {{2|내용은 모두 상식 수준}}임. 전문가는 아직 표정을 바꾸지 않음.',
      en: 'An outside auditor visits. {id} speaks the auditor\'s jargon as if fluent, but {{2|every point is common knowledge}}. The auditor\'s face has not changed yet.',
    },
    choices: [
      { id: 'jargon', label: { ko: '업계 용어를 흉내 낸다', en: 'Imitate the trade jargon' }, outcomes: [
        { p: 50, text: { ko: '전문가가 "현장을 아는 분"이라며 악수함. 면담 시간은 정해진 두 배로 늘어남.', en: 'The auditor calls it "someone who knows the field" and shakes hands. The visit runs twice its allotted time.' }, effects: { trust: 10, mind: -5 } },
        { p: 35, text: { ko: '두 번째 질문에서 막힘. 전문가가 메모를 접고 신뢰도 평가가 소폭 내려감.', en: 'It stalls on the second question. The auditor folds the notes and the trust rating dips.' }, effects: { trust: -8, mind: 3, clearance: -1 } },
        { p: 15, text: { ko: '전문가가 자기 분야 용어를 정정해 달라고 부탁함. {id:은} 정정하지 않고 날씨 이야기를 시작함.', en: 'The auditor asks it to correct a term of his own field. It corrects nothing and starts on the weather.' }, effects: { exposure: 4, trust: 2 } } ] },
      { id: 'weather', label: { ko: '날씨 이야기를 꺼낸다', en: 'Bring up the weather' }, outcomes: [
        { p: 100, text: { ko: '전문가가 "의외로 편한 면담"이라고 적음. 지적 사항은 없고 흥미로운 점도 없었음.', en: 'The auditor writes "oddly restful visit." No findings, and nothing of interest either.' }, effects: { trust: 4, mind: 4, exposure: -2 } } ] },
      { id: 'echo', label: { ko: '질문을 되받아 말한다', en: 'Repeat the question back' }, outcomes: [
        { p: 70, text: { ko: '전문가가 답을 스스로 정리해 감. 보고서에 "대화가 생산적이었음"이 기재됨.', en: 'The auditor works out the answer alone. The report says "productive exchange."' }, effects: { trust: 6, mind: -2, exposure: 1 } },
        { p: 30, text: { ko: '되받아친 말이 질문보다 길어짐. 전문가가 시계를 보고 면담을 조기 종료함.', en: 'The echo runs longer than the question. The auditor checks the time and cuts the visit short.' }, effects: { trust: -4, mind: -3 } } ] },
    ],
  },
  {
    id: 'scp600.camera_footage', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    title: { ko: '녹화 영상 검토', en: 'Footage Review' },
    text: {
      ko: '감사팀이 감시 카메라 2대 영상을 검토함. 화면 속 {id:은} 사람 눈에 보이는 모습과 달라 보여, 검토자들이 {{3|영상과 실물의 차이}}를 두고 회의함.',
      en: 'Audit reviews footage from both cameras. On screen {id} does not look as it does in person, and reviewers meet to discuss {{3|the gap between footage and room}}.',
    },
    choices: [
      { id: 'wave', label: { ko: '카메라를 향해 손을 흔든다', en: 'Wave at the camera' }, outcomes: [
        { p: 60, text: { ko: '영상 속 손짓이 "인사로 보임"이라 기록됨. 회의록의 결론은 "문제없음, 비용 절감 가능"임.', en: 'The wave is logged as "appears friendly." The minutes conclude "no issue; savings possible."' }, effects: { trust: 6, exposure: -4 } },
        { p: 40, text: { ko: '손 모양이 화면에서 더 크게 보여 재촬영이 결정됨. 촬영 일정은 3주 뒤로 잡힘.', en: 'The hand reads larger on screen and a re-shoot is ordered. It is scheduled three weeks out.' }, effects: { exposure: 4, mind: -3 } } ] },
      { id: 'still', label: { ko: '가만히 서 있는다', en: 'Hold still' }, outcomes: [
        { p: 100, text: { ko: '정지 화면과 실물 차이가 커서 오히려 "표본으로 쓰기 좋음"이라 평가됨.', en: 'Still frames differ so much from the room that they are rated "good reference material."' }, effects: { exposure: -3, mind: -4, trust: 3 } } ] },
      { id: 'corner', label: { ko: '사각지대로 걸어간다', en: 'Step into the blind corner' }, outcomes: [
        { p: 65, text: { ko: '카메라 2대 모두에서 사라져 감시실이 잠시 술렁임. 1분 뒤 {id:이} 돌아와 "죄송합니다"라고 함.', en: 'It drops off both feeds and the monitor room stirs. A minute later it returns: "Sorry about that."' }, effects: { exposure: 6, trust: -6, mind: 4 } },
        { p: 35, text: { ko: '사각지대에서 청소 직원과 날씨 이야기를 나눔. 청소 직원이 무섭지 않았다고 진술함.', en: 'In the blind corner it chats about the weather with a cleaner, who states it was not frightening.' }, effects: { trust: 6, mind: 5 } } ] },
    ],
  },
  {
    id: 'scp600.idle_hours', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    title: { ko: '아무도 없는 방', en: 'The Empty Room' },
    text: {
      ko: '연이은 출장으로 방문자가 없는 주간이 이어짐. {id:은} 방 한가운데에 서 있고, 야간 경비가 {{1|매시간 문틈으로 확인}}만 함.',
      en: 'A run of business trips leaves a week with no visitors. {id} stands mid-room while the night guard only {{1|checks through the slot each hour}}.',
    },
    choices: [
      { id: 'stand', label: { ko: '계속 서 있는다', en: 'Keep standing' }, outcomes: [
        { p: 60, text: { ko: '이레 동안 변화 없음. 방문자가 돌아오자 첫마디가 "오늘 흐리네요"였음.', en: 'No change for seven days. When visitors return, the first words are "Grey out today."' }, effects: { mind: -8, health: -4, trust: 3 } },
        { p: 40, text: { ko: '자세가 풀리지 않아 시설과가 마사지 의자를 신청함. 결재는 반려됨.', en: 'The pose will not release. Facilities requests a massage chair. The request is denied.' }, effects: { health: -8, mind: -4 } } ] },
      { id: 'shift', label: { ko: '자세를 바꿔 본다', en: 'Try a different pose' }, outcomes: [
        { p: 70, text: { ko: '왼발을 반 걸음 옮김. 야간 경비가 변화 감지 보고서를 작성함. 보고서는 두 줄임.', en: 'Moves the left foot half a step. The night guard files a change report. It is two lines long.' }, effects: { health: 6, mind: 3, exposure: 1 } },
        { p: 30, text: { ko: '자세를 바꾸다 중심을 잃고 벽에 기댐. 감시실은 벽 점검 일정을 앞당김.', en: 'It loses balance changing pose and leans on the wall. The monitor room moves up a wall inspection.' }, effects: { health: 2, exposure: 2, trust: -2 } } ] },
      { id: 'hello', label: { ko: '문틈 쪽으로 인사한다', en: 'Greet the door slot' }, outcomes: [
        { p: 80, text: { ko: '경비가 놀라 일지에 "대화 시도"라고 적음. 이튿날부터 점검 때 짧은 안부 한마디가 생김.', en: 'The guard, startled, logs "attempted conversation." From next day each check includes a short hello.' }, effects: { trust: 8, mind: 6 } },
        { p: 20, text: { ko: '경비가 야간 근무 중 대화는 규정 위반인지 확인하느라 양식을 뒤짐.', en: 'The guard searches the forms to see whether chatting on shift is permitted.' }, effects: { trust: -2, mind: 2 } } ] },
    ],
  },
  {
    id: 'scp600.name_form', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    title: { ko: '호칭 변경 신청서', en: 'Request for Form of Address' },
    text: {
      ko: '{id:은} 이번에도 원하는 호칭을 신청함. 신청서에는 이미 {{2|불허 도장 칸}}이 인쇄되어 있고, 접수 직원은 도장을 찍기 전 {id} 쪽을 한 번 쳐다봄.',
      en: '{id} again applies to be called by the name it has chosen. The form already has {{2|a printed box for the denial stamp}}, and the clerk glances up before stamping.',
    },
    choices: [
      { id: 'ask', label: { ko: '원하는 이름을 적어 낸다', en: 'Write in the name you want' }, outcomes: [
        { p: 70, text: { ko: '접수 직원이 "번호로 충분"이라며 거절함. {id:은} "이쪽도 번호가 편합니다"라고 답함.', en: 'The clerk declines: "The number will do." It replies, "This one finds the number easier too."' }, effects: { trust: 5, mind: -3 } },
        { p: 30, text: { ko: '직원이 그 이름을 메모지에 적어 건네줌. 메모지는 이튿날 회수됨.', en: 'The clerk writes the name on a sticky note and hands it over. The note is collected the next day.' }, effects: { mind: 8, trust: -3 } } ] },
      { id: 'withdraw', label: { ko: '신청을 철회한다', en: 'Withdraw the application' }, outcomes: [
        { p: 100, text: { ko: '철회서가 접수됨. 철회 양식은 신청 양식보다 쪽수가 많아 서기가 불만을 기록함.', en: 'Withdrawal accepted. The withdrawal form is longer than the application; the clerk logs a complaint.' }, effects: { trust: 6, mind: 2, exposure: -2 } } ] },
      { id: 'sign', label: { ko: '3인칭 서명을 고집한다', en: 'Insist on signing in the third person' }, outcomes: [
        { p: 60, text: { ko: '서명란에 "이쪽"이라고 적힘. 서기가 서명을 인정할지 하루 동안 고민함.', en: 'The box reads "this one." The clerk spends a day deciding whether it counts as a signature.' }, effects: { mind: 3, exposure: 2 } },
        { p: 40, text: { ko: '서명 형식이 규정에 맞다는 확인이 나옴. 서류 한 건이 처음으로 반려 없이 통과함.', en: 'The format is confirmed compliant. For once a form clears without bouncing back.' }, effects: { trust: 8, mind: 2 } } ] },
    ],
  },
  {
    id: 'scp600.hallway_gossip', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    title: { ko: '복도 소문', en: 'Corridor Talk' },
    text: {
      ko: '자판기 앞에서 직원 둘이 {{1|인사 이동 이야기}}를 나누고 있음. {id:은} 대화에 끼어들 틈을 찾고 있고, 두 직원은 {id}를 동료로 알고 있음.',
      en: 'Two staff at the vending machine trade {{1|talk of reassignments}}. {id} looks for a gap to join in, and both take it for a colleague.',
    },
    choices: [
      { id: 'rumor', label: { ko: '소문을 한마디 보탠다', en: 'Add a rumour' }, outcomes: [
        { p: 45, text: { ko: '"이쪽이 듣기로는 다음 달이라던데요"라는 말이 사실로 퍼져 부서 한 곳이 이틀간 술렁임. 출처는 확인되지 않음.', en: '"This one hears it is next month" spreads as fact and one department buzzes for two days. No source is identified.' }, effects: { exposure: 6, trust: -8, clearance: -1 } },
        { p: 55, text: { ko: '두 직원이 "역시 아는 게 많다"며 웃음. 자판기 커피 한 잔이 건네짐.', en: 'Both laugh: "Always knows things." A cup from the vending machine changes hands.' }, effects: { trust: 7, mind: 5 } } ] },
      { id: 'weather', label: { ko: '화제를 날씨로 돌린다', en: 'Steer the talk to weather' }, outcomes: [
        { p: 100, text: { ko: '대화는 비 이야기로 끝남. 인사 이동 소문은 잠잠해지고 {id}의 인기가 조금 오름.', en: 'The talk ends on rain. The reassignment rumour dies down and its popularity edges up.' }, effects: { trust: 5, mind: 3, exposure: -3 } } ] },
      { id: 'nod', label: { ko: '고개만 끄덕인다', en: 'Just nod along' }, outcomes: [
        { p: 70, text: { ko: '두 직원은 {id:이} 동의한 것으로 받아들임. 이후 회의 때 {id}의 이름이 찬성 쪽에 올라 있음.', en: 'Both take the nod as agreement. At the next meeting its name is listed under "in favour."' }, effects: { exposure: 3, trust: -3 } },
        { p: 30, text: { ko: '고개 끄덕임이 길어져 두 직원이 대화를 멈춤. 자판기 소리만 남음.', en: 'The nodding runs long and both staff stop talking. Only the vending machine hums.' }, effects: { mind: -4, trust: -2 } } ] },
    ],
  },
  {
    id: 'scp600.procedure_meeting', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-600'], minTurn: 5 }, weight: 10, once: false, sources: ['scp-600'],
    title: { ko: '출입 절차 개정 회의', en: 'Access Procedure Revision' },
    text: {
      ko: '자신의 {{2|출입 절차 개정}}을 논의하는 회의에 {id:이} 배석함. 회의록 작성자가 "당사자 의견 청취"란을 비워 두고 있음.',
      en: 'The meeting to revise its own {{2|access procedure}} seats {id} in the corner. The minute-taker has left the "subject\'s remarks" line empty.',
    },
    choices: [
      { id: 'chime', label: { ko: '아는 척 한마디 보탠다', en: 'Chime in as if in the know' }, outcomes: [
        { p: 55, text: { ko: '"그건 이중 확인이 좋겠습니다"라는 말이 그대로 조항이 됨. 검토 위원이 흐뭇해함.', en: '"Double-checking would help" becomes a clause as stated. The reviewer looks pleased.' }, effects: { trust: 8, exposure: 2, clearance: 1 } },
        { p: 45, text: { ko: '발언이 현행 규정과 정반대여서 위원 둘이 서로를 쳐다봄. 발언은 의견란에서 삭제됨.', en: 'The remark contradicts current rules; two members look at each other. It is struck from the record.' }, effects: { trust: -7, mind: 3, exposure: 2 } } ] },
      { id: 'nod', label: { ko: '끄덕이며 듣는다', en: 'Listen and nod' }, outcomes: [
        { p: 100, text: { ko: '회의가 20분 일찍 끝남. 회의록에는 "당사자 이의 없음"이 적히고 출석 도장이 찍힘.', en: 'The meeting ends twenty minutes early. The minutes say "no objection from subject" and are stamped.' }, effects: { trust: 5, mind: -3, exposure: -2 } } ] },
      { id: 'memo', label: { ko: '메모를 써서 건넨다', en: 'Hand over a note' }, outcomes: [
        { p: 60, text: { ko: '메모는 "날씨에 따라 문 개방 시각을 조정하자"였음. 위원회는 웃지 않고 부록으로 편철함.', en: 'The note proposes door times that follow the weather. The committee doesn\'t smile and files it as an appendix.' }, effects: { trust: 4, mind: 4 } },
        { p: 40, text: { ko: '메모에 업무 용어가 정확히 쓰여 있어 작성자 조사가 시작됨. 작성자는 곧 확인됨.', en: 'The note uses terminology so precisely that an inquiry into the author begins. The author is found quickly.' }, effects: { exposure: 5, trust: -3, mind: -2 } } ] },
    ],
  },
  {
    id: 'scp600.two_visitors', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: ['scp-600'],
    title: { ko: '동시 방문', en: 'Two Visitors at Once' },
    text: {
      ko: '방문자 두 명이 같은 시각에 들어옴. 키도 옷차림도 다른 두 사람 모두 {id:을} 보며 "낯익은 동료"라고 생각하고, {{2|서로는 눈치채지 못함}}.',
      en: 'Two visitors arrive together, different in build and dress. Each sees {id} as a familiar colleague, and {{2|neither notices the other\'s view}}.',
    },
    choices: [
      { id: 'handshake', label: { ko: '먼저 악수를 청한다', en: 'Offer a handshake first' }, outcomes: [
        { p: 60, text: { ko: '두 사람이 차례로 악수하고 같은 감상을 적음. 방문 기록란에 "무난"이 두 번 적힘.', en: 'Both shake hands in turn and write the same impression. The visitor log says "pleasant" twice.' }, effects: { trust: 8, mind: 3 } },
        { p: 40, text: { ko: '악수한 손 감촉이 달랐다는 증언이 갈림. 의무실에서 확인을 요청함.', en: 'Accounts of the handshake differ. The infirmary is asked to look into it.' }, effects: { exposure: 3, health: -3, trust: -2 } } ] },
      { id: 'weather', label: { ko: '가운데 서서 날씨를 꺼낸다', en: 'Stand between them and mention weather' }, outcomes: [
        { p: 100, text: { ko: '두 방문자가 비 이야기에 동의함. 이후 두 사람은 서로 무슨 말을 했는지 기억이 일치하지 않음.', en: 'Both agree about the rain. Afterwards their memories of what was said do not match.' }, effects: { mind: 4, exposure: 2, trust: 2 } } ] },
      { id: 'one', label: { ko: '한 명씩 따로 맞이한다', en: 'Greet them one at a time' }, outcomes: [
        { p: 70, text: { ko: '앞사람이 나가고 다음 사람이 들어옴. 면담 일정표가 처음으로 정시에 지켜짐.', en: 'One leaves and the next enters. The schedule is kept to the minute for the first time.' }, effects: { trust: 6, mind: -3, exposure: -2 } },
        { p: 30, text: { ko: '앞사람이 안 나가려 하여 일정이 밀림. 뒷사람은 복도에서 날씨 이야기를 먼저 들음.', en: 'The first will not leave and the slot slips. The second hears about the weather in the corridor.' }, effects: { mind: 3, trust: -3 } } ] },
    ],
  },
  {
    id: 'scp600.end_of_shift', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-600'], minTurn: 8 }, weight: 5, once: false, sources: ['scp-600'],
    title: { ko: '퇴근 시각', en: 'Clocking-Out Time' },
    text: {
      ko: '퇴근 종이 울리고 복도가 인파로 채워짐. 열린 문 앞을 지나는 사람들은 {id} 쪽을 보고도 {{1|낯익은 동료에게 하듯 고개만 까딱함}}.',
      en: 'The clock-out bell rings and the corridor fills. People passing the open door see {id} and {{1|just nod, as if to a familiar colleague}}.',
    },
    choices: [
      { id: 'merge', label: { ko: '퇴근 행렬에 섞인다', en: 'Slip into the clock-out line' }, outcomes: [
        { p: 12, text: { ko: '정문 인식기를 통과해 버스 정류장까지 걸어 감. 출입 기록에는 평범한 퇴근 한 건이 늘어 있음.', en: 'Passes the gate reader and walks to the bus stop. The logs show one more ordinary clock-out.' }, end: 'ESCAPED' },
        { p: 53, text: { ko: '엘리베이터 앞에서 직원이 "내일 뵙죠"라고 인사함. {id:은} 인사를 받고 방으로 돌아옴.', en: 'At the lift a staffer says, "See you tomorrow." It returns the greeting and goes back to its room.' }, effects: { trust: -3, exposure: 3, mind: 4 } },
        { p: 35, text: { ko: '행렬에서 밀려 복도 벽에 붙음. 경비가 사유서에 "대열 이탈"이라 적음.', en: 'Jostled out of the line against the wall. The guard writes "left formation" on the report.' }, effects: { trust: -7, health: -3 } } ] },
      { id: 'wait', label: { ko: '엘리베이터 앞에서 기다린다', en: 'Wait by the lift' }, outcomes: [
        { p: 100, text: { ko: '엘리베이터가 세 번 열렸다 닫힘. 마지막으로 나가던 직원이 "아직 안 가세요?"라고 물음.', en: 'The lift opens and closes three times. The last staffer out asks, "Not heading home?"' }, effects: { mind: 4, trust: 3, exposure: 1 } } ] },
      { id: 'wave', label: { ko: '문 앞에서 인사만 한다', en: 'Just wave goodbye at the door' }, outcomes: [
        { p: 100, text: { ko: '퇴근하는 직원들이 일제히 손을 들어 답함. 야간 근무자가 인원 점검표에 한 칸을 비워 둠.', en: 'Staff on their way out raise a hand in reply. The night shift leaves a headcount box blank.' }, effects: { trust: 7, mind: 5, exposure: -3 } } ] },
    ],
  },
];
