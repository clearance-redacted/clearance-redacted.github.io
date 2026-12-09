// 사건: dclass (CC BY-SA 3.0)

/** 불시 점검에서 고른 선택. 한 번에 하나만 남아, 다음 점검의 도입이 지난번 선택을 따른다. */
const INSPECT_MARKS = ['dclass.inspect_owned', 'dclass.inspect_silent', 'dclass.inspect_named'];

/**
 * 불시 점검의 선택지(네 점검 사건이 같이 쓴다). 첫 사건(dclass.inspection)의 결과 순서는 바꾸지 않는다(보관소가 위치로 참조).
 * @returns {import('../../src/engine/types.js').Choice[]}
 */
function inspectionChoices() {
  /** @param {string} mark */
  const only = (mark) => INSPECT_MARKS.filter((m) => m !== mark);
  return [
    { id: 'own', label: { ko: '내 것이라 말한다', en: 'Claim it' }, outcomes: [
      { p: 80, text: { ko: '경고 한 장으로 마무리됨. 옆 사람이 이후 식사를 나눠 줌.', en: 'One warning, filed. The neighbour shares meals afterward.' }, effects: { trust: -6, mind: 4 }, setFlags: ['reprimanded', 'dclass.inspect_owned'], clearFlags: only('dclass.inspect_owned') },
      { p: 20, text: { ko: '물건이 압수되고 대신 사유서 양식이 지급됨.', en: 'The item is confiscated; a form issued in its place.' }, effects: { trust: -3, mind: 2 }, setFlags: ['dclass.inspect_owned'], clearFlags: only('dclass.inspect_owned') } ] },
    { id: 'silent', label: { ko: '침묵한다', en: 'Stay silent' }, outcomes: [
      { p: 100, text: { ko: '평가팀은 방 전체에 경고를 부과함. 연대 책임이라 함.', en: 'Auditors penalise the whole room. Collective responsibility, they say.' }, effects: { trust: -4, mind: -3 }, setFlags: ['dclass.inspect_silent'], clearFlags: only('dclass.inspect_silent') } ] },
    { id: 'point', label: { ko: '소유자를 알려 준다', en: 'Name the owner' }, outcomes: [
      { p: 100, text: { ko: '평가팀이 고개를 끄덕이며 메모함. 그날 밤 방 안이 조용했음.', en: 'Auditors nod and take notes. The room is very quiet that night.' }, effects: { trust: 10, mind: -8 }, setFlags: ['dclass.inspect_named'], clearFlags: ['dclass.friend', ...only('dclass.inspect_named')] } ] },
  ];
}

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ───────────── 소사건 ─────────────
  { id: 'dclass.headcount', kind: 'minor', roles: ['dclass'], weight: 10, once: false, sources: [],
    text: { ko: '아침 점호 인원이 어제보다 셋 적음. 배식량은 그대로임.', en: 'Morning headcount: three fewer than yesterday. Portions unchanged.' },
    outcomes: [
      { p: 60, effects: { mind: -2 } },
      { p: 40, text: { ko: '점호 담당이 명단을 다시 셈. 오기였음.', en: 'The guard recounts. Clerical error.' }, effects: { mind: 1 } } ] },
  { id: 'dclass.pudding_day', kind: 'minor', roles: ['dclass'], weight: 10, once: false, sources: [],
    text: { ko: '식당에서 푸딩이 나옴. 사유는 공지되지 않음.', en: 'Pudding appears in the cafeteria. No reason is posted.' },
    outcomes: [
      { p: 70, text: { ko: '전원이 말없이 끝까지 먹음.', en: 'Everyone eats in respectful silence.' }, effects: { mind: 3 } },
      { p: 30, text: { ko: '유통기한 확인 요청은 반려됨. 맛은 괜찮음.', en: 'Request to check the expiry date is denied. Tastes fine.' }, effects: { mind: 1 } } ] },
  { id: 'dclass.letter_home', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '검열을 마친 편지가 전달됨. 본문의 3분의 2가 먹칠됨.', en: 'A censored letter is delivered. Two-thirds of it is blacked out.' },
    outcomes: [
      { p: 60, text: { ko: '남은 3분의 1에 안부가 있었음.', en: 'The remaining third includes “hope you are well.”' }, effects: { mind: 4 } },
      { p: 40, text: { ko: '남은 부분은 주소 변경 안내였음.', en: 'The remaining third is a change-of-address notice.' }, effects: { mind: -1 } } ] },
  { id: 'dclass.yard_hour', kind: 'minor', roles: ['dclass'], weight: 10, once: false, sources: [],
    text: { ko: '실외 운동 시간이 허가됨. 실외는 지붕이 있는 안뜰임.', en: 'Exercise hour is approved. “Outdoors” is a roofed courtyard.' },
    outcomes: [
      { p: 60, effects: { health: 2, mind: 2 } },
      { p: 40, text: { ko: '농구공이 한 개 있었으나 골대는 없음.', en: 'One basketball, no hoop. Morale unaffected.' }, effects: { mind: 1 } } ] },
  { id: 'dclass.coffee_machine', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '복도 커피 자판기에 “직원 전용” 스티커가 붙어 있음.', en: 'The corridor coffee machine carries a “Staff Only” sticker.' },
    outcomes: [
      { p: 40, text: { ko: '경비원이 못 본 척함. 커피는 미지근함.', en: 'The guard looks away. The coffee is lukewarm.' }, effects: { mind: 3, trust: 1 } },
      { p: 40, text: { ko: '지나가는 직원이 한 잔 뽑아 줌.', en: 'A passing staffer buys one and says nothing.' }, effects: { mind: 2 } },
      { p: 20, text: { ko: '경고 카드가 발부됨. 카드 재질은 좋음.', en: 'A warning card is issued. Decent card stock.' }, effects: { trust: -2 } } ] },
  { id: 'dclass.card_game', kind: 'minor', roles: ['dclass'], when: { notFlags: ['dclass.friend', 'dclass.friend_gone'] }, weight: 9, once: false, sources: [],
    text: { ko: '같은 방 동료가 배식 쿠폰을 걸고 카드를 권함.', en: 'A bunkmate offers a card game for meal coupons.' },
    outcomes: [
      { p: 50, text: { ko: '이긴 쪽이 쿠폰을 돌려줌. 이후 동료는 {name:을} 이름으로 부름.', en: 'The winner hands the coupons back. From then on, the bunkmate calls {name} by name.' }, effects: { mind: 3 }, setFlags: ['dclass.friend'] },
      { p: 50, text: { ko: '쿠폰 두 장을 잃음. 즐거웠음.', en: 'Two coupons lost. Pleasant evening anyway.' }, effects: { mind: 1 } } ] },
  { id: 'dclass.decon_shower', kind: 'minor', roles: ['dclass'], weight: 9, once: false, sources: [],
    text: { ko: '{{1|제2 세척실}}에서 정기 제염 샤워가 실시됨. 수건은 한 장.', en: 'Routine decontamination shower in {{1|Wash Room 2}}. One towel issued.' },
    outcomes: [
      { p: 70, effects: { exposure: -4, mind: 1 } },
      { p: 30, text: { ko: '온수가 중간에 끊김. 시간은 정량대로 계산됨.', en: 'Hot water cuts out mid-cycle. The full time is still logged.' }, effects: { exposure: -2, mind: -1 } } ] },
  { id: 'dclass.triplicate', kind: 'minor', roles: ['dclass'], weight: 10, once: false, sources: [],
    text: { ko: '식기 반납 확인서를 3부 작성하라는 지시를 받음.', en: 'Subject must fill out a tray-return receipt in triplicate.' },
    outcomes: [
      { p: 50, effects: { mind: -2 } },
      { p: 30, text: { ko: '제출 후 서류는 “접수됨” 도장만 받고 사라짐.', en: 'Stamped “Received.” No one sees it again.' } },
      { p: 20, text: { ko: '정확히 작성해 담당자가 고개를 끄덕임.', en: 'Flawless entry. The clerk nods once.' }, effects: { trust: 2 } } ] },
  { id: 'dclass.flicker', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '{{1|B동}} 복도 조명이 세 번 깜빡임. 정비팀은 “정상 범위”라고 회신함.', en: 'Lights in {{1|Wing B}} flicker three times. Maintenance replies: “within tolerance.”' },
    outcomes: [
      { p: 50, effects: { mind: -2 } },
      { p: 50, text: { ko: '아무 일도 없음.', en: 'Nothing follows.' } } ] },
  { id: 'dclass.checkup', kind: 'minor', roles: ['dclass'], weight: 9, once: false, sources: [],
    text: { ko: '정기 건강 검진. 의료진이 기록판을 보며 “양호”를 두 번 반복함.', en: 'Routine medical. The nurse says “good” twice while reading the chart.' },
    outcomes: [
      { p: 60, effects: { health: 3, exposure: -2 } },
      { p: 40, text: { ko: '비타민제가 처방됨. 용도는 설명되지 않음.', en: 'Vitamins prescribed. Purpose not explained.' }, effects: { health: 1 } } ] },
  { id: 'dclass.orientation_video', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '안전 교육 영상 시청. 결론은 “도망치지 말 것”뿐임.', en: 'Safety video shown. Its only conclusion: “do not run.”' },
    outcomes: [
      { p: 50, effects: { mind: -1 } },
      { p: 50, text: { ko: '졸다가 출석만 인정됨.', en: 'Attendance credited. Consciousness optional.' } } ] },
  { id: 'dclass.night_hum', kind: 'minor', roles: ['dclass'], weight: 9, once: false, sources: [],
    text: { ko: '밤새 {{2|북쪽 격리실}} 쪽에서 낮은 소리가 들림. 경비는 환기구 소리라고 함.', en: 'A low sound from the {{2|north holding cells}} all night. The guard says ventilation.' },
    outcomes: [
      { p: 50, effects: { mind: -3 } },
      { p: 50, text: { ko: '귀마개 한 쌍이 지급됨. 사유는 불명.', en: 'A pair of earplugs is issued. No reason is given.' }, effects: { mind: 1 } } ] },
  { id: 'dclass.guard_nod', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '복도에서 경비원이 {name:을} 향해 고개를 한 번 끄덕임.', en: 'A guard gives {name} one nod in the corridor.' },
    outcomes: [
      { p: 70, text: { ko: '규정상 의미 없는 동작임. 기분은 나아짐.', en: 'No regulatory significance. Morale improves anyway.' }, effects: { mind: 2, trust: 2 } },
      { p: 30, text: { ko: '다른 사람에게 한 인사였음.', en: 'It was meant for someone behind.' }, effects: { mind: -1 } } ] },
  { id: 'dclass.book_cart', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '이동 도서함이 도착함. 책 대부분이 3권 중 2권임.', en: 'The book cart arrives. Most titles are volume two of three.' },
    outcomes: [
      { p: 60, text: { ko: '둘째 권부터 읽어도 이야기는 이해됨.', en: 'Starting at volume two works fine.' }, effects: { mind: 3 } },
      { p: 40, text: { ko: '요리책을 빌림. 식단이 갑자기 중요해짐.', en: 'A cookbook is borrowed. The menu suddenly matters.' }, effects: { mind: 2 } } ] },
  { id: 'dclass.mop_duty', kind: 'minor', roles: ['dclass'], weight: 9, once: false, sources: [],
    text: { ko: '복도 청소 작업 배정. 지정 구역은 {{1|C구역 전체}}.', en: 'Assigned to corridor mopping across {{1|all of Zone C}}.' },
    outcomes: [
      { p: 60, text: { ko: '청소 상태가 “적정”으로 기록됨.', en: 'Rated “adequate.”' }, effects: { trust: 3 } },
      { p: 40, text: { ko: '허리가 아픔. 양동이는 이상 없음.', en: 'Back aches. The bucket is fine.' }, effects: { health: -1 } } ] },
  { id: 'dclass.lost_pen', kind: 'minor', roles: ['dclass'], weight: 7, once: false, sources: [],
    text: { ko: '필기구 지급 수량이 한 자루 맞지 않음. 조사 대상이 됨.', en: 'One issued pen is unaccounted for. Subject is questioned.' },
    outcomes: [
      { p: 40, text: { ko: '펜은 담당자의 주머니에서 발견됨.', en: 'The pen is in the clerk’s own pocket.' }, effects: { mind: 1 } },
      { p: 60, text: { ko: '진술서를 작성함. 같은 펜으로.', en: 'Statement filed. Using the same pen, eventually.' }, effects: { trust: -2 } } ] },
  { id: 'dclass.release_rumor', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '식당에서 “조용히 지낸 사람은 나간다”는 소문이 돎.', en: 'Cafeteria rumour: “quiet ones get sent home.”' },
    outcomes: [
      { p: 50, effects: { mind: 2 } },
      { p: 50, text: { ko: '소문을 낸 사람은 어제 이송됨.', en: 'The person who started it was transferred yesterday.' }, effects: { mind: -2 } } ] },
  { id: 'dclass.infirmary_followup', kind: 'minor', roles: ['dclass'], when: { flags: ['injured'] }, weight: 30, once: false, sources: [],
    text: { ko: '의무실 재진. 의료진이 부상 부위를 확인함.', en: 'Infirmary follow-up. Staff inspect the old injury.' },
    outcomes: [
      { p: 80, text: { ko: '경과 양호로 처리됨. 붕대는 반납함.', en: 'Cleared as healed. Return the bandage.' }, effects: { health: 5 }, clearFlags: ['injured'] },
      { p: 20, text: { ko: '하루 더 경과 관찰이 필요하다는 판정.', en: 'One more day of observation advised.' }, effects: { health: 2 } } ] },
  { id: 'dclass.friend_story', kind: 'minor', roles: ['dclass'], when: { flags: ['dclass.friend'] }, weight: 20, once: false, sources: [],
    text: { ko: '동료가 소등 후 고향의 시장 이야기를 들려줌.', en: 'After lights-out, the bunkmate talks about the market back home.' },
    outcomes: [
      { p: 80, effects: { mind: 4 } },
      { p: 20, text: { ko: '이야기가 길어져 소등 위반 경고를 받음.', en: 'The story runs long. A lights-out warning follows.' }, effects: { mind: 2, trust: -2 } } ] },
  { id: 'dclass.watch_lifted', kind: 'minor', roles: ['dclass'], when: { flags: ['watched'] }, weight: 20, once: false, sources: [],
    text: { ko: '감시 대상 명단 갱신. 이름이 목록의 아래쪽으로 내려감.', en: 'Watch list updated. Name moves down a few lines.' },
    outcomes: [
      { p: 60, text: { ko: '“주의 요망” 항목이 삭제됨.', en: 'The “caution” note is struck out.' }, effects: { mind: 2 }, clearFlags: ['watched'] },
      { p: 40, text: { ko: '명단 순서만 바뀜.', en: 'Only the ordering changes.' } } ] },
  { id: 'dclass.sound_sleep', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '이 주에는 소등부터 기상까지 한 번도 깨지 않음.', en: 'A full week of sleeping straight through lights-out to wake-up.' },
    outcomes: [
      { p: 80, effects: { mind: 4, health: 1 } },
      { p: 20, text: { ko: '기상 벨을 못 들어 지각 처리됨.', en: 'Slept through the bell. Logged as late.' }, effects: { mind: 2, trust: -1 } } ] },
  { id: 'dclass.chaplain', kind: 'minor', roles: ['dclass'], weight: 7, once: false, sources: [],
    text: { ko: '지정 면담 시간에 위로 담당자가 방문함. 소속은 밝혀지지 않음.', en: 'A counselor visits during scheduled hours. Affiliation unstated.' },
    outcomes: [
      { p: 70, text: { ko: '말을 거의 하지 않고 들어 줌.', en: 'Mostly listens. It helps more than expected.' }, effects: { mind: 4 } },
      { p: 30, text: { ko: '면담 후 만족도 설문 작성을 요청받음.', en: 'A satisfaction survey follows the session.' }, effects: { mind: 1 } } ] },
  { id: 'dclass.psych_survey', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '심리 설문 120문항. 문항 47과 91은 같은 질문임.', en: 'A 120-item psych survey. Items 47 and 91 are the same question.' },
    outcomes: [
      { p: 50, text: { ko: '두 번 모두 같게 답해 “일관성 있음” 판정.', en: 'Answers match both times. Rated “consistent.”' }, effects: { trust: 3 } },
      { p: 50, effects: { mind: -2 } } ] },
  { id: 'dclass.window_wall', kind: 'minor', roles: ['dclass'], weight: 7, once: false, sources: [],
    text: { ko: '식당 벽에 창문 그림이 새로 걸림. 날씨는 매일 맑음.', en: 'A painting of a window hangs in the cafeteria. Weather: sunny daily.' },
    outcomes: [
      { p: 50, effects: { mind: 2 } },
      { p: 50, text: { ko: '비 오는 날 그림으로 교체됨. 분위기는 더 무거워짐.', en: 'Swapped for a rainy-day version. Mood worsens.' }, effects: { mind: -1 } } ] },
  { id: 'dclass.stocktake', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '{{1|3번 창고}} 재고 조사에 동원됨. 목록에 없는 상자가 두 개 나옴.', en: 'Pulled into stocktake at {{1|Storeroom 3}}. Two boxes are not on the list.' },
    outcomes: [
      { p: 50, text: { ko: '상자는 목록에 “추가”로 기재되고 봉인됨.', en: 'Boxes added to the list and sealed.' }, effects: { trust: 2 } },
      { p: 50, text: { ko: '상자 얘기를 한 이유로 면담이 잡힘.', en: 'Mentioning the boxes earns an interview slot.' }, effects: { mind: -2, exposure: 2 } } ] },
  { id: 'dclass.rec_room_tv', kind: 'minor', roles: ['dclass'], weight: 8, once: false, sources: [],
    text: { ko: '휴게실 TV는 재단 사보 영상만 틀어 줌. 오늘은 안전 표어 대회 결과 발표임.', en: 'The rec room TV only plays internal newsletters. Today: safety slogan winners.' },
    outcomes: [
      { p: 60, effects: { mind: 2 } },
      { p: 40, text: { ko: '우승작은 “뛰지 말자”였음.', en: 'The winning slogan is “Walk, Don’t Run.”' }, effects: { mind: 1 } } ] },

  { id: 'dclass.vent_delay', kind: 'minor', roles: ['dclass'], when: { flags: ['dclass.escape_plan'] }, weight: 45, once: false, sources: [],
    text: { ko: '세탁물 사이에 쪽지가 끼어 있음. “이번 주도 미뤄짐. 순찰표가 바뀌었음.”', en: 'A note tucked into the laundry: “Not this week either. The patrol rota changed.”' },
    outcomes: [
      { p: 70, effects: { mind: -2 } },
      { p: 30, text: { ko: '쪽지 끝에 “셋 중 하나가 망설이는 중”이라고 덧붙어 있음.', en: 'A postscript: “One of the three is getting cold feet.”' }, effects: { mind: -3 } } ] },
  { id: 'dclass.compliance_notice', kind: 'minor', roles: ['dclass'], when: { stats: { trust: { max: 15 } } }, weight: 40, once: false, sources: [],
    text: { ko: '협조 점수표가 게시됨. {id} 칸 옆에 연필로 “계약 재검토 대상”이라 적혀 있음.', en: 'The compliance chart goes up. Next to {id}, in pencil: “contract under review.”' },
    outcomes: [{ p: 100, effects: { mind: -2 } }] },

  // ───────────── 큰 사건 ─────────────
  { id: 'dclass.door_label', kind: 'major', roles: ['dclass'], weight: 10, once: false, sources: [],
    title: { ko: '문패가 바뀐 문', en: 'The Relabelled Door' },
    text: { ko: '{id:은} {{1|A-12 시험실}} 앞에 호출됨. 문패는 어제와 다른 글자이며, {{2|SCP-████}}의 영향 가능성이 있다고 함. 입실 여부는 선택 사항임.',
            en: '{id} is called to {{1|Test Room A-12}}. The door label differs from yesterday. Staff suspect {{2|SCP-████}}. Entry is “optional.”' },
    choices: [
      { id: 'enter', label: { ko: '입실한다', en: 'Enter the room' }, outcomes: [
        { p: 55, text: { ko: '방은 비어 있음. 문패가 퇴실 시 원래대로 돌아와 연구원이 만족함.', en: 'Room empty. Label reverts on exit. The researcher is pleased.' }, effects: { trust: 10, exposure: 6 } },
        { p: 30, text: { ko: '방은 비어 있으나 나올 때 문이 둘이었음. 한쪽은 열림.', en: 'Room empty, but there are two exits. One opens.' }, effects: { mind: -8, exposure: 8, trust: 5 } },
        { p: 15, adj: [{ if: { traits: ['lucky'] }, add: -10 }], text: { ko: '문틈에 손을 낌. 의무실 이송.', en: 'Hand caught in the frame. Sent to the infirmary.' }, effects: { health: -12, exposure: 5 }, setFlags: ['injured'] } ] },
      { id: 'knock', label: { ko: '먼저 노크한다', en: 'Knock first' }, outcomes: [
        { p: 70, text: { ko: '응답 없음. 노크 사실이 “절차 준수”로 기록됨.', en: 'No answer. The knock is logged as “procedure followed.”' }, effects: { trust: 4, mind: 2 } },
        { p: 30, text: { ko: '안쪽에서 두 번 노크가 돌아옴. 시험은 즉시 종료됨.', en: 'Two knocks come back. Test terminated at once.' }, effects: { mind: -6, exposure: 3 } } ] },
      { id: 'decline', label: { ko: '입실을 거부한다', en: 'Decline to enter' }, outcomes: [
        { p: 100, text: { ko: '거부 확인서에 서명함. “선택 사항”이 정정되고, 하단에 “다음 비협조 시 계약 재검토”가 추가됨.', en: 'Refusal form signed. The word “optional” is revised, and a footer is added: “further non-compliance: contract review.”' }, effects: { trust: -12, mind: -2 }, setFlags: ['watched'] } ] } ] },
  { id: 'dclass.volunteer_form', kind: 'major', roles: ['dclass'], weight: 10, once: false, sources: [],
    title: { ko: '지원 시험 모집', en: 'Call for Volunteers' },
    text: { ko: '게시판에 “지원 시험 참가자 모집, 식사 업그레이드 제공”이 붙음. 시험 내용 란은 {{3|전 항목 공란}}임. 신청서는 일 쪽임.',
            en: 'Notice: “Volunteers wanted for testing. Meal upgrade offered.” The description field is {{3|blank in full}}. One-page form.' },
    choices: [
      { id: 'sign', label: { ko: '서명한다', en: 'Sign up' }, outcomes: [
        { p: 55, text: { ko: '시험은 무난히 끝남. 식사는 업그레이드되고 평가는 “협조적”임.', en: 'Test passes without incident. Meal upgraded; rated “cooperative.”' }, effects: { trust: 12, mind: 3, exposure: 4 }, setFlags: ['commended'] },
        { p: 30, text: { ko: '시험 후 두통과 이명이 며칠 이어짐. 식사는 업그레이드됨.', en: 'Headache and ringing for days afterward. Meal still upgraded.' }, effects: { trust: 10, health: -8, exposure: 8 } },
        { p: 15, text: { ko: '시험 중 이상 징후 발생. 후속 검사 대상이 됨.', en: 'Anomalous effects mid-test. Subject enrolled in follow-up.' }, effects: { trust: 8, mind: -10, exposure: 12 } } ] },
      { id: 'ask', label: { ko: '내용부터 묻는다', en: 'Ask for details first' }, outcomes: [
        { p: 100, text: { ko: '담당자가 “내용은 공개 불가”라고 답함. 질문 접수는 “확인함”으로 처리됨.', en: 'The clerk replies, “Contents not disclosed.” Question logged as “noted.”' }, effects: { mind: -2, trust: 1 } } ] },
      { id: 'skip', label: { ko: '무시한다', en: 'Ignore the notice' }, outcomes: [
        { p: 100, text: { ko: '식당에서 신청자들이 업그레이드된 식사를 먹는 모습을 지켜봄.', en: 'Watch the volunteers eat their upgraded meals in the cafeteria.' }, effects: { mind: -3, trust: -3 } } ] } ] },
  { id: 'dclass.hum_headset', kind: 'major', roles: ['dclass'], when: { notFlags: ['dclass.headset_done'] }, weight: 10, once: false, sources: [],
    title: { ko: '헤드폰 청취 시험', en: 'The Headphone Test' },
    text: { ko: '{id:은} 헤드폰을 쓰고 {{2|개체 SCP-████}}가 낸 음원을 열 분간 들으라는 지시를 받음. 연구원은 반응을 “숫자 하나”로 적는다고 함.',
            en: '{id} is told to listen to a recording of {{2|SCP-████}} for ten minutes. The researcher will record one number: the reaction.' },
    choices: [
      { id: 'listen', label: { ko: '끝까지 듣는다', en: 'Listen to the end' }, outcomes: [
        { p: 50, text: { ko: '반응 수치는 “3”. 연구원이 만족스럽게 고개를 끄덕임.', en: 'Reaction logged as “3.” The researcher nods, satisfied.' }, effects: { trust: 10, mind: -5, exposure: 6 }, setFlags: ['dclass.headset_done'] },
        { p: 35, text: { ko: '이후 사흘간 익숙한 노래가 다르게 들림.', en: 'For three days, familiar songs sound different.' }, effects: { trust: 8, mind: -12, exposure: 8 }, setFlags: ['dclass.headset_done'] },
        { p: 15, text: { ko: '헤드폰을 벗은 뒤에도 한 시간 동안 소리가 남음. 의무실 검사 대상.', en: 'The sound lingers an hour after removal. Referred for medical review.' }, effects: { mind: -15, exposure: 10, health: -5 }, setFlags: ['injured', 'dclass.headset_done'] } ] },
      { id: 'remove', label: { ko: '중간에 벗는다', en: 'Take them off early' }, outcomes: [
        { p: 100, text: { ko: '시험이 “중단됨”으로 처리됨. 사유란에 “대상자 판단”이라 적힘.', en: 'Test recorded as “aborted.” Reason: “subject’s judgement.”' }, effects: { trust: -8, mind: 2 }, setFlags: ['dclass.headset_done'] } ] } ] },
  { id: 'dclass.hum_headset_retest', kind: 'major', roles: ['dclass'], when: { flags: ['dclass.headset_done'] }, weight: 7, once: false, sources: [],
    title: { ko: '헤드폰 재시험', en: 'The Headphone Test, Again' },
    text: { ko: '{id:은} 같은 헤드폰 앞에 다시 앉음. 연구원이 지난번 기록지를 옆에 펼쳐 두고, 오늘 수치를 그 옆에 나란히 적겠다고 함.',
            en: '{id} sits down at the same headphones. The researcher lays out the last sheet and will log today’s number right beside it.' },
    choices: [
      { id: 'listen', label: { ko: '끝까지 듣는다', en: 'Listen to the end' }, outcomes: [
        { p: 50, text: { ko: '반응 수치는 “2”. 연구원이 지난 기록과 견주어 보고 “적응 중”이라 적음.', en: 'Reaction logged as “2.” Comparing it with the last sheet, the researcher writes “adapting.”' }, effects: { trust: 10, mind: -4, exposure: 6 } },
        { p: 35, text: { ko: '지난번에 들은 대목에서 또 숨을 참음. 연구원이 그 시각에 표시함.', en: 'Breath held again at the passage from last time. The researcher marks the timestamp.' }, effects: { trust: 8, mind: -10, exposure: 8 } },
        { p: 15, text: { ko: '헤드폰을 벗은 뒤 지난번 대목까지 함께 들려옴. 의무실 검사 대상.', en: 'After removal, last time’s passage starts playing too. Referred for medical review.' }, effects: { mind: -15, exposure: 10, health: -5 }, setFlags: ['injured'] } ] },
      { id: 'remove', label: { ko: '중간에 벗는다', en: 'Take them off early' }, outcomes: [
        { p: 100, text: { ko: '“중단됨” 기록이 지난번 기록지 옆에 붙음. 사유란은 이번에도 “대상자 판단”임.', en: 'An “aborted” entry is clipped beside the last sheet. Reason, again: “subject’s judgement.”' }, effects: { trust: -8, mind: 2 } } ] } ] },
  { id: 'dclass.informant_offer', kind: 'major', roles: ['dclass'], when: { minTurn: 4 }, weight: 10, once: false, sources: [],
    title: { ko: '경비원의 제안', en: 'A Guard’s Request' },
    text: { ko: '경비원이 {name:을} 불러 같은 방 사람들의 동향을 주 단위로 보고하라고 함. 대가는 {{1|식당 쿠폰 5장}}과 “성실 평가”임.',
            en: 'A guard asks {name} for weekly reports on the bunk room. Pay: {{1|five meal coupons}} and a “reliability” note.' },
    choices: [
      { id: 'report', label: { ko: '보고하기로 한다', en: 'Agree to report' }, outcomes: [
        { p: 70, text: { ko: '보고서는 짧고 무해한 내용으로 채워짐. 쿠폰이 지급됨.', en: 'Reports stay short and harmless. Coupons are paid.' }, effects: { trust: 12, mind: -4 }, setFlags: ['dclass.informant'] },
        { p: 30, text: { ko: '보고 사실이 방 안에 알려짐. 이후 식당에서 혼자 앉게 됨.', en: 'The arrangement gets out. Meals are now eaten alone.' }, effects: { trust: 8, mind: -10 }, setFlags: ['dclass.informant'], clearFlags: ['dclass.friend'] } ] },
      { id: 'vague', label: { ko: '얼버무린다', en: 'Stall politely' }, outcomes: [
        { p: 100, text: { ko: '“생각해 보겠음”이 접수됨. 담당자는 메모를 한 줄 적음.', en: '“Will consider it” is accepted. The guard jots a line.' }, effects: { trust: -2, mind: -2 } } ] },
      { id: 'refuse', label: { ko: '단호히 거절한다', en: 'Refuse outright' }, outcomes: [
        { p: 100, text: { ko: '거절 사유가 “비협조”로 기재됨. 담당 경비가 바뀜.', en: 'Logged as “uncooperative.” The guard rotation changes.' }, effects: { trust: -15, mind: 3 }, setFlags: ['watched'] } ] } ] },
  { id: 'dclass.friend_gone', kind: 'major', roles: ['dclass'], when: { flags: ['dclass.friend'], notFlags: ['dclass.friend_gone'], minTurn: 8 }, weight: 25, once: true, sources: [],
    title: { ko: '비어 있는 침상', en: 'The Empty Bunk' },
    text: { ko: '아침에 동료의 침상이 정돈된 채 비어 있음. 이름표도 벽에서 사라짐. 점호 명단에는 처음부터 한 명이 적음.',
            en: 'The bunkmate’s bed is made and empty. The name tag is gone from the wall. The roll lists one fewer, as if always so.' },
    choices: [
      { id: 'ask', label: { ko: '경비원에게 묻는다', en: 'Ask the guard' }, outcomes: [
        { p: 60, text: { ko: '“이송됨”이라는 답이 돌아옴. 행선지는 {{3|공란}}으로 표시됨.', en: 'Answer: “transferred.” Destination field: {{3|blank}}.' }, effects: { mind: -6, trust: -4 }, setFlags: ['dclass.friend_gone'], clearFlags: ['dclass.friend'] },
        { p: 40, text: { ko: '경비원이 소지품 상자를 건네줌. 안에는 카드 한 벌이 있음.', en: 'The guard hands over a small box. It holds a deck of cards.' }, effects: { mind: -2, trust: 2 }, setFlags: ['dclass.friend_gone'], clearFlags: ['dclass.friend'] } ] },
      { id: 'search', label: { ko: '침상 주변을 살핀다', en: 'Check around the bunk' }, outcomes: [
        { p: 50, text: { ko: '매트리스 밑에서 쪽지를 찾음. “고마웠음.” 한 줄뿐임.', en: 'A note under the mattress: “Thanks.” Nothing more.' }, effects: { mind: 3 }, setFlags: ['dclass.friend_gone'], clearFlags: ['dclass.friend'] },
        { p: 50, text: { ko: '수색 중 순찰에게 적발되어 경고를 받음.', en: 'A patrol catches the search. Verbal warning issued.' }, effects: { mind: -4, trust: -6 }, setFlags: ['dclass.friend_gone', 'reprimanded'], clearFlags: ['dclass.friend'] } ] },
      { id: 'accept', label: { ko: '말없이 넘어간다', en: 'Say nothing' }, outcomes: [
        { p: 100, text: { ko: '식당에서 의자 하나를 비워 둠. 아무도 이유를 묻지 않음.', en: 'An empty chair at the cafeteria table. No one asks.' }, effects: { mind: -8, trust: 3 }, setFlags: ['dclass.friend_gone'], clearFlags: ['dclass.friend'] } ] } ] },
  { id: 'dclass.escape_whisper', kind: 'major', roles: ['dclass'], when: { minTurn: 6, notFlags: ['dclass.escape_plan'] }, weight: 9, once: false, sources: [],
    title: { ko: '환기구 계획', en: 'A Plan for the Vent' },
    text: { ko: '배식 줄에서 누군가 속삭임. “{{1|세탁실 환기구}}는 매주 {{2|3일째 새벽}} 점검이 없음.” 참가자는 세 명이며 한 자리가 비어 있다고 함.',
            en: 'In the food line, someone whispers: no inspection of the {{1|laundry vent}} on {{2|day three}}. Three in, one seat open.' },
    choices: [
      { id: 'join', label: { ko: '계획에 낀다', en: 'Join the plan' }, outcomes: [
        { p: 100, text: { ko: '내일부터 세탁 당번이 됨. 필요한 도구는 알아서 챙기라는 말을 들음.', en: 'Laundry duty starts tomorrow. Tools not provided, apparently.' }, effects: { mind: 4, trust: -3 }, setFlags: ['dclass.escape_plan'] } ] },
      { id: 'report', label: { ko: '경비원에게 알린다', en: 'Tell a guard' }, outcomes: [
        { p: 70, text: { ko: '정보가 “유용”으로 분류됨. 포상으로 식권이 지급됨.', en: 'Tip rated “useful.” A meal voucher is awarded.' }, effects: { trust: 15, mind: -4 }, setFlags: ['commended'] },
        { p: 30, text: { ko: '환기구 점검이 매일로 변경됨. 이후 동료들이 말을 걸지 않음.', en: 'Vent inspections become daily. The others stop talking to {name}.' }, effects: { trust: 10, mind: -10 } } ] },
      { id: 'ignore', label: { ko: '못 들은 척한다', en: 'Pretend not to hear' }, outcomes: [
        { p: 100, text: { ko: '수프를 받고 자리에 앉음. 속삭인 사람은 이미 다른 줄에 있음.', en: 'Take soup, sit down. The whisperer is already in another line.' }, effects: { mind: -1 } } ] } ] },
  { id: 'dclass.vent_night', kind: 'major', roles: ['dclass'], when: { flags: ['dclass.escape_plan'], minTurn: 10 }, weight: 25, once: true, sources: [],
    title: { ko: '3일째 새벽', en: 'Dawn of Day Three' },
    text: { ko: '약속한 새벽이 됨. 환기구 덮개는 풀려 있고 바깥은 {{2|정비용 통로}}로 이어짐. 세 명 중 한 명은 오지 않음.',
            en: 'The agreed dawn arrives. The vent cover is loose and leads to a {{2|maintenance crawlway}}. One of the three has not shown.' },
    choices: [
      { id: 'go', label: { ko: '통로로 들어간다', en: 'Go through the vent' }, outcomes: [
        { p: 35, adj: [{ if: { traits: ['lucky'] }, add: 15 }, { if: { stats: { health: { max: 40 } } }, add: -15 }], text: { ko: '통로는 {{3|폐기된 배관실}}로 이어져 있었고, 출구는 잠겨 있지 않았음. 이탈 확인.', en: 'The crawlway ends in a {{3|decommissioned pipe room}} with an unlocked exit. Subject has left the facility.' }, end: 'DESERTED' },
        { p: 40, text: { ko: '통로 끝에서 순찰과 마주침. 경고 조치와 감시 지정.', en: 'A patrol is waiting at the far end. Reprimand and watch listing.' }, effects: { trust: -20, mind: -6 }, setFlags: ['reprimanded', 'watched'], clearFlags: ['dclass.escape_plan'] },
        { p: 25, text: { ko: '통로 중간에서 몸이 끼어 구조대가 출동함. 의무실 이송.', en: 'Stuck mid-crawlway. A rescue crew is dispatched. Infirmary.' }, effects: { health: -14, trust: -15, mind: -5 }, setFlags: ['injured'], clearFlags: ['dclass.escape_plan'] } ] },
      { id: 'abort', label: { ko: '계획에서 빠진다', en: 'Back out' }, outcomes: [
        { p: 100, text: { ko: '침상으로 돌아감. 아침에 두 자리가 비어 있었다는 이야기가 들림.', en: 'Return to bed. By morning, two bunks are said to be empty.' }, effects: { mind: -4 }, clearFlags: ['dclass.escape_plan'] } ] },
      { id: 'tip', label: { ko: '경비를 호출한다', en: 'Call a guard' }, outcomes: [
        { p: 100, text: { ko: '현장에서 두 명이 확인됨. 신고자는 “모범 사례”로 표창 서류가 접수됨.', en: 'Two are found at the vent. The reporter is put up for a commendation.' }, effects: { trust: 18, mind: -8 }, setFlags: ['commended'], clearFlags: ['dclass.escape_plan'] } ] } ] },
  { id: 'dclass.cafeteria_riot', kind: 'major', roles: ['dclass'], weight: 10, once: false, sources: [],
    title: { ko: '식당 소동', en: 'Trouble in the Cafeteria' },
    text: { ko: '식당에서 식판 하나가 날아감. 곧 서른 명이 일어서고 경비원 둘이 곤봉 대신 확성기를 듦. {name:은} 출구와 가장 먼 자리에 있음.',
            en: 'A tray flies across the cafeteria. Thirty people stand. Two guards raise megaphones, not batons. {name} is farthest from the exit.' },
    choices: [
      { id: 'hide', label: { ko: '식탁 밑에 숨는다', en: 'Get under the table' }, outcomes: [
        { p: 80, text: { ko: '소동은 십 분 만에 끝남. 식판 값은 전원에게 청구됨.', en: 'Over in ten minutes. The tray is billed to everyone.' }, effects: { mind: -2 } },
        { p: 20, text: { ko: '떨어진 식탁에 부딪혀 무릎을 다침.', en: 'A falling bench catches the knee.' }, effects: { health: -8 }, setFlags: ['injured'] } ] },
      { id: 'help', label: { ko: '경비를 돕는다', en: 'Help the guards' }, outcomes: [
        { p: 65, text: { ko: '주변 사람들을 진정시킴. 경비 반장이 이름을 확인함.', en: 'Calm the people nearby. The guard captain notes the name.' }, effects: { trust: 14, mind: -3 }, setFlags: ['commended'] },
        { p: 35, text: { ko: '제지하다 팔을 맞음. 소동은 정리됨.', en: 'Hit on the arm while restraining someone. Order restored.' }, effects: { trust: 10, health: -10 }, setFlags: ['injured'] } ] },
      { id: 'join', label: { ko: '소동에 가담한다', en: 'Join in' }, outcomes: [
        { p: 70, text: { ko: '가담자 전원이 격리실 하루 대기 조치를 받음. 음식은 제공됨.', en: 'All participants get a day in holding. Food is provided.' }, effects: { trust: -15, mind: 3 }, setFlags: ['reprimanded'] },
        { p: 30, text: { ko: '주도자로 오인됨. 인사 파일에 “요주의” 표기가 추가됨.', en: 'Mistaken for the ringleader. File gains a “high caution” tag.' }, effects: { trust: -22, mind: -4 }, setFlags: ['watched', 'reprimanded'] } ] } ] },
  { id: 'dclass.breach_alarm', kind: 'major', roles: ['dclass'], when: { minTurn: 5 }, weight: 9, once: false, sources: [],
    title: { ko: '격리 위반 경보', en: 'Containment Breach Alert' },
    text: { ko: '{site:으로} 격리 위반 경보가 발령됨. 방송은 “침착하게 이동하라”만 반복함. {{2|SCP-████}}의 소재는 방송에 없음.',
            en: 'A containment breach alert sounds at {site}. The broadcast repeats “remain calm.” The location of {{2|SCP-████}} is not mentioned.' },
    choices: [
      { id: 'cell', label: { ko: '방에 머문다', en: 'Stay in the cell' }, outcomes: [
        { p: 65, text: { ko: '문이 잠긴 채 두 시간이 지나감. 경보가 해제되고 점호가 재개됨.', en: 'Two hours behind a locked door. Alert lifted; roll call resumes.' }, effects: { mind: -4, exposure: 2 } },
        { p: 25, text: { ko: '환기구로 이상한 냄새가 유입됨. 방역 후 샤워가 실시됨.', en: 'An odd smell enters the vent. Followed by mandatory decon.' }, effects: { mind: -6, exposure: 8 } },
        { p: 10, adj: [{ if: { traits: ['lucky'] }, add: -6 }, { if: { stats: { health: { max: 30 } } }, add: 6 }], text: { ko: '정전 중 격벽이 닫힘. 이후 생체 신호 소실 확인.', en: 'Blast door closes during power loss. Vital signs later confirmed absent.' }, end: 'DECEASED' } ] },
      { id: 'follow', label: { ko: '경비를 따라 이동한다', en: 'Follow the guards' }, outcomes: [
        { p: 70, text: { ko: '지하 대피실로 안내됨. 점호 후 간이 식사가 나옴.', en: 'Escorted to the shelter. Roll call, then sandwiches.' }, effects: { trust: 8, mind: -2 } },
        { p: 30, text: { ko: '대피 중 인파에 밀려 넘어짐. 경비가 부축해 줌.', en: 'Knocked down in the crush. Hauled back up by a guard.' }, effects: { trust: 10, health: -6 } } ] },
      { id: 'run', label: { ko: '출구 쪽으로 달린다', en: 'Run for the exit' }, outcomes: [
        { p: 50, text: { ko: '방벽에서 정지당함. 경위서 작성을 요청받음.', en: 'Stopped at the barrier. A report is demanded.' }, effects: { trust: -14, mind: -3 }, setFlags: ['reprimanded'] },
        { p: 35, text: { ko: '봉쇄 직전 인파를 따라 빠져나가 바깥 복도에서 대기함. 전원 점호 후 복귀.', en: 'Slip out ahead of the lockdown. Counted, then returned.' }, effects: { trust: -6, mind: -2, exposure: 4 } },
        { p: 15, text: { ko: '낯선 복도에서 길을 잃고 연락이 끊김. 추적 기록은 {{3|중단됨}}.', en: 'Lost in an unmapped corridor. Tracking record: {{3|discontinued}}.' }, end: 'MIA' } ] } ] },
  { id: 'dclass.walk_test', kind: 'major', roles: ['dclass'], when: { minTurn: 4 }, weight: 8, once: false, sources: [],
    title: { ko: '통과 시험', en: 'The Crossing Test' },
    text: { ko: '{id:은} 길이 십 미터 방의 반대편 문까지 걸어가라는 지시를 받음. 이전 참가자 중 {{3|둘}}은 서류상 “장기 대기 중”임.',
            en: '{id} must walk to the far door of a ten-metre room. Of earlier participants, {{3|two}} are listed as “awaiting further notice.”' },
    choices: [
      { id: 'walk', label: { ko: '지시대로 걷는다', en: 'Walk across' }, outcomes: [
        { p: 66, text: { ko: '끝까지 도착함. 연구원이 시계를 보고 “좋음”이라고 적음.', en: 'Door reached. The researcher checks the clock and writes “good.”' }, effects: { trust: 12, mind: -3, exposure: 5 } },
        { p: 24, text: { ko: '도중에 방 안의 소리가 멈춤. 도착은 했으나 이명이 이어짐.', en: 'Mid-crossing, all sound stops. Arrival confirmed, ears ringing.' }, effects: { trust: 10, mind: -10, exposure: 8 } },
        { p: 10, adj: [{ if: { traits: ['lucky'] }, add: -6 }, { if: { traits: ['cautious'] }, add: -3 }], text: { ko: '방 중앙에서 쓰러짐. 생체 신호 소실 확인.', en: 'Subject collapses mid-room. Vital signs confirmed absent.' }, end: 'DECEASED' } ] },
      { id: 'slow', label: { ko: '벽을 따라 천천히 간다', en: 'Edge along the wall' }, outcomes: [
        { p: 80, text: { ko: '직선이 아니라는 지적이 있었으나 도착은 인정됨.', en: 'Not a straight line, but arrival is accepted.' }, effects: { trust: 3, mind: -2, exposure: 3 } },
        { p: 20, text: { ko: '벽을 따라간 일이 “불필요한 우회”로 평가됨.', en: 'Wall-hugging rated an “unnecessary detour.”' }, effects: { trust: -4, mind: -2 } } ] },
      { id: 'refuse', label: { ko: '걷기를 거부한다', en: 'Refuse to walk' }, outcomes: [
        { p: 100, text: { ko: '대기실로 복귀. 거부 사유서 양식이 건네짐.', en: 'Returned to the waiting room. A refusal form is handed over.' }, effects: { trust: -14, mind: 1 } } ] } ] },
  { id: 'dclass.wrong_corridor', kind: 'major', roles: ['dclass'], when: { minTurn: 8 }, weight: 6, once: true, sources: [],
    title: { ko: '지도에 없는 복도', en: 'The Unmapped Corridor' },
    text: { ko: '이송 중 호송원이 “지도에 없는 복도”를 지나가겠다고 함. 복도 끝 문에는 {{1|내부 구역 번호}}가 없음. 호송원도 처음이라고 함.',
            en: 'During a transfer, the escort proposes a corridor “not on the map.” The door at the end carries no {{1|internal zone number}}. The escort has not used it either.' },
    choices: [
      { id: 'follow', label: { ko: '호송원을 따른다', en: 'Follow the escort' }, outcomes: [
        { p: 70, text: { ko: '복도는 평범한 창고로 이어짐. 서명 후 원래 경로로 복귀함.', en: 'The corridor ends in an ordinary storeroom. Sign, then back on route.' }, effects: { mind: -4, exposure: 5, trust: 4 } },
        { p: 30, text: { ko: '복도를 지난 뒤 호송 기록이 끊김. 소재 불명으로 처리됨.', en: 'Escort log ends past the corridor. Listed as location unknown.' }, end: 'MIA' } ] },
      { id: 'ask_form', label: { ko: '이송 확인서를 요구한다', en: 'Request a transfer form' }, outcomes: [
        { p: 100, text: { ko: '호송원이 서류 작성 후 다른 경로를 택함. 오 분 늦음.', en: 'The escort files the form and takes the mapped route. Five minutes late.' }, effects: { trust: 5, mind: 2 } } ] } ] },
  { id: 'dclass.early_release', kind: 'major', roles: ['dclass'], when: { minTurn: 14, stats: { trust: { min: 35 }, mind: { min: 20 } } }, weight: 8, once: true, sources: [],
    title: { ko: '조기 방출 심사', en: 'Early Release Review' },
    text: { ko: '심사 위원 셋이 {id:을} 면담함. 협조 기록이 양호하다며 기억소거 후 방출을 제안함. 서약서는 한 장이며 서명란이 두 곳임. 위원이 서약서를 밀어 주며 “조건 변경은 심사 대상이 아님”이라 함.',
            en: 'A three-person panel meets {id}. Cooperation record is “good.” Offer: amnestic treatment and release. One page, two signature lines. A panelist slides it across: “The terms are not under review.”' },
    choices: [
      { id: 'accept', label: { ko: '제안을 받아들인다', en: 'Accept the offer' }, outcomes: [
        { p: 85, text: { ko: '서명 후 기억소거제를 투약받음. 출구까지 걸어 나가는 기억은 남지 않음.', en: 'Sign, receive the amnestic. The walk to the exit is not remembered.' }, effects: { trust: 5 }, end: 'RELEASED' },
        { p: 15, text: { ko: '서약서 서식이 구판이라 반려됨. 새 서식은 “추후 배포 예정”이고 심사단은 해산됨.', en: 'The pledge is on an outdated form and is rejected. The new form is “to be issued.” The panel disbands.' }, effects: { mind: -4 } } ] },
      { id: 'stay', label: { ko: '정중히 사양한다', en: 'Politely decline' }, outcomes: [
        { p: 100, text: { ko: '위원 한 명이 눈썹을 올림. 기록에 “재단 잔류 의사”로 기재됨.', en: 'One panelist raises an eyebrow. Logged as “willing to remain.”' }, effects: { trust: 14, mind: -2 }, setFlags: ['commended'] } ] },
      { id: 'bargain', label: { ko: '조건을 협상한다', en: 'Negotiate terms' }, outcomes: [
        { p: 60, text: { ko: '식사 개선이 확약됨. 방출 건은 보류되어 다시 상정되지 않음.', en: 'Better meals are promised. The release is shelved and never comes back up.' }, effects: { mind: 4, trust: -2 } },
        { p: 40, text: { ko: '“협상 능력 우수”로 기록되나 심사는 중단됨.', en: 'Recorded as “skilled negotiator.” Review suspended.' }, effects: { trust: -8, mind: -2 } } ] } ] },
  { id: 'dclass.staff_offer', kind: 'major', roles: ['dclass'], when: { minTurn: 12, stats: { trust: { min: 55 } } }, weight: 14, once: false, sources: [],
    title: { ko: '정규직 면담', en: 'A Staff Interview' },
    text: { ko: '인사 담당자가 {id:을} 사무실로 부름. “귀하의 근속 기록은 D계급으로는 이례적임.” 정규 인력 전환 면담 일정이 잡힘. 양식은 열네 쪽임.',
            en: 'Personnel calls {id} to an office. “Your record is unusual for Class-D.” An interview for staff conversion is set. The form is fourteen pages.' },
    choices: [
      { id: 'apply', label: { ko: '면담에 응한다', en: 'Attend the interview' }, outcomes: [
        { p: 75, text: { ko: '면담이 무사히 끝남. 인사 담당자가 “검토 중”이라 적고 명함을 건넴.', en: 'Interview goes well. “Under review,” says Personnel, handing over a card.' }, effects: { trust: 20, mind: -3 }, setFlags: ['commended'] },
        { p: 25, text: { ko: '면담 중 과거 기록이 거론됨. 분위기가 식음.', en: 'Old records come up mid-interview. The room cools.' }, effects: { trust: 8, mind: -8 } } ] },
      { id: 'later', label: { ko: '다음으로 미룬다', en: 'Ask for a later date' }, outcomes: [
        { p: 100, text: { ko: '일정이 변경됨. 담당자의 서랍에는 이미 서류가 한 묶음 있음.', en: 'Rescheduled. The clerk’s drawer already holds a stack of {id}’s forms.' }, effects: { trust: -3, mind: 2 } } ] },
      { id: 'no', label: { ko: '재단 소속이 되길 거절한다', en: 'Decline staff status' }, outcomes: [
        { p: 100, text: { ko: '거절 사유서가 접수됨. 작성자 칸에 이름이 두 번 적힘.', en: 'Refusal filed. The signature block lists {name} twice.' }, effects: { trust: -18, mind: 4 }, setFlags: ['watched'] } ] } ] },
  { id: 'dclass.infirmary_ward', kind: 'major', roles: ['dclass'], when: { flags: ['injured'] }, weight: 30, once: false, sources: [],
    title: { ko: '의무실 입원', en: 'A Bed in the Infirmary' },
    text: { ko: '부상이 가라앉지 않아 의무실에 배정됨. 침대는 창이 없는 쪽이고, 퇴원 심사는 {{1|월요일}} 오전에만 열림.',
            en: 'The injury has not settled. Assigned a bed in the infirmary, windowless side. Discharge hearings: {{1|Monday mornings}} only.' },
    choices: [
      { id: 'rest', label: { ko: '입원해 쉰다', en: 'Stay and rest' }, outcomes: [
        { p: 100, text: { ko: '식사는 일정하고 조명은 어두움. 며칠 후 퇴원 판정이 나옴.', en: 'Regular meals, dim lights. Cleared for discharge in a few days.' }, effects: { health: 15, mind: 5 }, clearFlags: ['injured'] } ] },
      { id: 'early', label: { ko: '조기 복귀를 요청한다', en: 'Request early return' }, outcomes: [
        { p: 60, text: { ko: '작업 복귀가 허용됨. 근태 기록은 “성실”로 정정됨.', en: 'Allowed back to duty. Attendance reads “diligent.”' }, effects: { trust: 8, health: 4 }, clearFlags: ['injured'] },
        { p: 40, text: { ko: '복귀 후 하루 만에 증상이 재발해 재입원함.', en: 'Symptoms return within a day. Readmitted.' }, effects: { trust: 4, health: -6, mind: -4 } } ] } ] },
  { id: 'dclass.sample_run', kind: 'major', roles: ['dclass'], when: { minTurn: 3 }, weight: 10, once: false, sources: [],
    title: { ko: '시료 운반 작업', en: 'Sample Delivery Duty' },
    text: { ko: '연구원이 밀봉 용기를 {{1|연구동 4층}}까지 옮기라고 함. 용기 표면에는 “기울이지 말 것” 스티커가 겹쳐 붙어 있음. 연구원은 “아마 괜찮음”이라 함.',
            en: 'A researcher asks {id} to carry a sealed case to {{1|Lab Level 4}}. It is covered in “Do Not Tilt” stickers. “Probably fine,” she says.' },
    choices: [
      { id: 'carry', label: { ko: '조심히 운반한다', en: 'Carry it carefully' }, outcomes: [
        { p: 70, text: { ko: '무사히 인계됨. 연구원이 커피 쿠폰 한 장을 건넴.', en: 'Handover completed. The researcher gives a coffee coupon.' }, effects: { trust: 12, mind: 3 }, setFlags: ['commended'] },
        { p: 20, text: { ko: '도중 용기에서 낮은 진동이 느껴짐. 이후 사흘간 손이 저림.', en: 'A low vibration mid-route. Hands tingle for three days.' }, effects: { trust: 10, exposure: 8, mind: -5 } },
        { p: 10, text: { ko: '계단에서 발을 헛디딤. 용기는 무사하나 발목을 접질림.', en: 'Trip on the stairs. The case survives; the ankle does not.' }, effects: { trust: 6, health: -10 }, setFlags: ['injured'] } ] },
      { id: 'cart', label: { ko: '운반 카트를 요청한다', en: 'Request a cart' }, outcomes: [
        { p: 100, text: { ko: '카트 신청서 승인에 이틀이 걸림. 그동안 용기는 옆방에 있었음.', en: 'Cart request takes two days to approve. The case waits in the next room.' }, effects: { trust: -2, mind: 1 } } ] },
      { id: 'decline', label: { ko: '운반을 거절한다', en: 'Refuse the task' }, outcomes: [
        { p: 100, text: { ko: '다른 D계급이 대신 운반함. 사유서에 “겁이 많음”이라 적힘.', en: 'Another subject carries it. {id}’s file now says “timid.”' }, effects: { trust: -12, mind: -2 } } ] } ] },
  { id: 'dclass.spill_cleanup', kind: 'major', roles: ['dclass'], when: { minTurn: 6 }, weight: 9, once: false, sources: [],
    title: { ko: '자원 제염 작업', en: 'Volunteer Cleanup' },
    text: { ko: '{{1|서쪽 창고}}에서 용기가 엎질러짐. 방호복은 두 벌뿐이며 청소는 한 시간 안에 끝내야 함. 지원자에게는 “근무 평가 가점”이 부여됨.',
            en: 'A container spills in the {{1|west storage}}. Two hazard suits, one hour allowed. Volunteers receive “performance credit.”' },
    choices: [
      { id: 'volunteer', label: { ko: '자원한다', en: 'Volunteer' }, outcomes: [
        { p: 60, text: { ko: '한 시간 안에 완료됨. 가점 서류가 상급자에게 전달됨.', en: 'Done in an hour. Credit forms go up the chain.' }, effects: { trust: 18, exposure: 8, mind: -3 }, setFlags: ['commended'] },
        { p: 30, text: { ko: '방호복이 한 치수 작아 호흡이 불편했음. 제염 처리됨.', en: 'Suit one size small; breathing is difficult. Decon follows.' }, effects: { trust: 15, exposure: 10, health: -6 } },
        { p: 10, text: { ko: '작업 후 어지러움이 이어져 정밀 검사를 받음.', en: 'Dizziness persists. Sent for full tests.' }, effects: { trust: 12, exposure: 14, mind: -8 }, setFlags: ['injured'] } ] },
      { id: 'wait', label: { ko: '지켜본다', en: 'Wait and watch' }, outcomes: [
        { p: 100, text: { ko: '다른 두 명이 지원함. 이후 식당에서 눈이 마주침.', en: 'Two others step forward. Eye contact is avoided at lunch.' }, effects: { mind: -2, trust: -1 } } ] },
      { id: 'hide', label: { ko: '자리를 피한다', en: 'Slip away' }, outcomes: [
        { p: 70, text: { ko: '아무도 눈치채지 못함.', en: 'No one notices.' }, effects: { mind: 1 } },
        { p: 30, text: { ko: '점호에서 빠진 사실이 드러나 경고를 받음.', en: 'Roll call exposes the absence. A warning is issued.' }, effects: { trust: -10 }, setFlags: ['reprimanded'] } ] } ] },
  { id: 'dclass.memory_dose', kind: 'major', roles: ['dclass'], when: { minTurn: 10, stats: { exposure: { min: 40 } } }, weight: 12, once: false, sources: [],
    title: { ko: '기억소거제 투약', en: 'An Amnestic Dose' },
    text: { ko: '의무 직원이 기억소거제 투약을 권함. 이번 주 {{3|시험 기억}}만 지운다고 함. 부작용은 “일시적 건망증”이며 동의서는 한 쪽임.',
            en: 'A medic offers an amnestic dose. It would erase only {{3|this month’s test memories}}. Side effects: “temporary forgetfulness.” One-page consent.' },
    choices: [
      { id: 'take', label: { ko: '투약받는다', en: 'Take the dose' }, outcomes: [
        { p: 80, text: { ko: '두 주 동안의 기억이 흐려짐. 불안과 노출 수치가 함께 내려감.', en: 'Two weeks blur out. Anxiety and exposure readings drop together.' }, effects: { exposure: -15, mind: 6, trust: 2 } },
        { p: 20, text: { ko: '지운 기억 외에 점심 메뉴도 잊음. 동료 이름이 잠시 낯섦.', en: 'Lost more than planned, including lunch. A bunkmate’s name feels odd.' }, effects: { exposure: -12, mind: -3 } } ] },
      { id: 'refuse', label: { ko: '거부한다', en: 'Refuse it' }, outcomes: [
        { p: 100, text: { ko: '의무 직원이 거부 사실을 기록함. 시험 기억은 그대로 남음.', en: 'The medic records the refusal. The memories stay.' }, effects: { trust: -5, mind: -3 } } ] } ] },
  { id: 'dclass.inspection', kind: 'major', roles: ['dclass'], when: { notFlags: INSPECT_MARKS }, weight: 8, once: false, sources: [],
    title: { ko: '불시 점검', en: 'Surprise Inspection' },
    text: { ko: '평가팀이 생활 구역을 불시 점검함. 침상 밑에서 규정에 없는 물건이 한 개 나옴. 소유자는 옆 침상이라고 모두 알고 있음.',
            en: 'Auditors inspect the bunk room unannounced. An unlisted item turns up under a bed. Everyone knows whose it is, and it is the next bunk’s.' },
    choices: inspectionChoices() },
  // 두 번째 점검부터는 지난번 선택을 방 사람들이 기억한다(같은 선택지, 도입만 다름).
  { id: 'dclass.inspection_owned', kind: 'major', roles: ['dclass'], when: { flags: ['dclass.inspect_owned'] }, weight: 8, once: false, sources: [],
    title: { ko: '다시 온 점검', en: 'Another Inspection' },
    text: { ko: '평가팀이 생활 구역을 다시 불시 점검함. 이번에도 옆 침상의 물건이 침상 밑에서 나옴. 지난번 대신 나서 준 일을 기억하는지, 옆 사람이 먼저 {name:을} 봄.',
            en: 'Auditors sweep the bunk room again, and once more the next bunk’s item turns up under a bed. The neighbour, who remembers who stepped up last time, looks at {name} first.' },
    choices: inspectionChoices() },
  { id: 'dclass.inspection_silent', kind: 'major', roles: ['dclass'], when: { flags: ['dclass.inspect_silent'] }, weight: 8, once: false, sources: [],
    title: { ko: '다시 온 점검', en: 'Another Inspection' },
    text: { ko: '평가팀이 생활 구역을 다시 불시 점검함. 침상 밑에서 또 옆 침상의 물건이 나옴. 지난번 연대 책임 경고를 기억하는 방 사람들이 일제히 {name:을} 봄.',
            en: 'Auditors sweep the bunk room again, and the next bunk’s item turns up again. Remembering the collective warning last time, the whole room turns to {name}.' },
    choices: inspectionChoices() },
  { id: 'dclass.inspection_named', kind: 'major', roles: ['dclass'], when: { flags: ['dclass.inspect_named'] }, weight: 8, once: false, sources: [],
    title: { ko: '다시 온 점검', en: 'Another Inspection' },
    text: { ko: '평가팀이 생활 구역을 다시 불시 점검함. 침상 밑에서 또 옆 침상의 물건이 나옴. 지난번 일 이후로 옆 사람은 {name:과} 한 번도 눈을 마주치지 않음.',
            en: 'Auditors sweep the bunk room again, and the next bunk’s item turns up again. Since last time, the neighbour has not once met {name}’s eyes.' },
    choices: inspectionChoices() },
  { id: 'dclass.arrival_new', kind: 'major', roles: ['dclass'], when: { minTurn: 3 }, weight: 9, once: false, sources: [],
    title: { ko: '신규 입소자', en: 'The New Arrival' },
    text: { ko: '새 D계급이 입소함. 이름표 없이 혼자 서서 {name:과} 눈이 마주침. 안내 담당은 “선배가 안내해 줄 것”이라며 자리를 뜸.',
            en: 'A new Class-D arrives without a name tag and meets {name}’s eyes. The orientation clerk leaves, saying “a senior will show you around.”' },
    choices: [
      { id: 'guide', label: { ko: '안내해 준다', en: 'Show them around' }, outcomes: [
        { p: 70, text: { ko: '식당과 샤워 시간을 알려 줌. 신입은 고맙다고 하며 빵을 건넴.', en: '{name} explains mealtimes and showers. The newcomer shares bread.' }, effects: { mind: 4, trust: 3 }, setFlags: ['dclass.friend'] },
        { p: 30, text: { ko: '신입이 다음 주 시험에 불려 가고 돌아오지 않음.', en: 'The newcomer is called to testing and does not return.' }, effects: { mind: -6 } } ] },
      { id: 'warn', label: { ko: '조용히 거리를 둔다', en: 'Keep your distance' }, outcomes: [
        { p: 100, text: { ko: '신입은 다른 줄에 앉음. 어쩔 수 없었다고 생각함.', en: 'The newcomer sits elsewhere. It could not be helped.' }, effects: { mind: -2 } } ] } ] },
];
