// 사건: field (CC BY-SA 3.0)

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ───────────── 소사건 ─────────────
  { id: 'field.expense_report', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '경비 정산서의 식비란에 영수증 일곱 장이 붙음. 그중 셋은 다른 도시 것임.', en: 'Expense report: seven meal receipts attached. Three are from a different city.' },
    outcomes: [
      { p: 70, text: { ko: '출장 기록과 일치하지 않음. 소명서 양식이 함께 돌아옴.', en: 'The receipts do not match the travel log. A statement form comes back with them.' }, effects: { trust: -2 } },
      { p: 30, text: { ko: '타 기지 지원 출장 건으로 확인되어 정산됨.', en: 'Matched to a support trip to another Site. Reimbursed.' }, effects: { trust: 1 } } ] },
  { id: 'field.handler_call', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '담당관이 안부 전화를 걸어 옴. 용건은 영수증임. 통화는 15분간 이어짐.', en: 'The handler phones for a welfare check. The real subject is receipts. The call lasts fifteen minutes.' },
    outcomes: [{ p: 100, effects: { mind: 3 } }] },
  { id: 'field.diner_regular', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '잠복 중인 식당에서 종업원이 "단골"이라 부름. 지정석 요청이 접수됨.', en: 'Stakeout at a diner. The waitress now calls {name} "a regular." A reserved seat is requested.' },
    outcomes: [{ p: 100, effects: { mind: 2 } }] },
  { id: 'field.library_clipping', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '지역 도서관에서 오래된 신문을 열람함. 사진 속 {{2|가로등}}의 그림자만 방향이 다름.', en: 'Reads old newspapers at the local library. In one photo only {{2|the streetlamp}} casts its shadow the other way.' },
    outcomes: [{ p: 100, effects: { exposure: 2, mind: -1 } }] },
  { id: 'field.motel_wallpaper', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '숙박업소 벽지가 위장 신분의 이력서보다 오래됨. 투숙은 문제없이 완료됨.', en: 'The motel wallpaper is older than the cover identity\'s entire résumé. Check-in goes without problems.' },
    outcomes: [{ p: 60, effects: { mind: -1 } }, { p: 40, effects: { mind: 1 } }] },
  { id: 'field.border_review', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '입국 심사가 길어짐. 심사관이 "출장이 잦으시네요"라고 함. 사실임.', en: 'Border review runs long. The officer says "you travel a lot." True.' },
    outcomes: [{ p: 100, effects: { mind: -2 } }] },
  { id: 'field.laundry_socks', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '안전 가옥 세탁기가 양말을 한 짝씩만 돌려줌. 원인은 조사하지 않기로 함.', en: 'The safe-house washer returns socks one at a time. Cause not investigated, by decision.' },
    outcomes: [{ p: 100 }] },
  { id: 'field.alias_slip', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '위장 이름으로 불렸는데 한 박자 늦게 돌아봄. 상대는 눈치채지 못함.', en: 'Addressed by the alias, {name} turns a beat late. The other person does not notice.' },
    outcomes: [{ p: 80, effects: { trust: -1 } }, { p: 20, effects: { trust: -4, mind: -2 } }] },
  { id: 'field.home_leave', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '분기 휴가가 허가됨. 가족에게는 "출장 연장"이라고 말해 둠.', en: 'Quarterly leave approved. Family has been told the business trip was extended.' },
    outcomes: [{ p: 100, effects: { mind: 5, exposure: -1 } }] },
  { id: 'field.debrief_cake', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '복귀 보고가 끝나자 사무실에 케이크가 놓임. 누구의 생일인지는 확인되지 않음.', en: 'A cake appears in the office after the debrief. Whose birthday it is remains unconfirmed.' },
    outcomes: [{ p: 100, effects: { mind: 3 } }] },
  { id: 'field.field_decon', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '현장 복귀 후 오염 제거 절차를 거침. 신발은 폐기 처리됨.', en: 'Passes through decontamination after returning from the field. Shoes are disposed of.' },
    outcomes: [{ p: 100, effects: { exposure: -4 } }] },
  { id: 'field.wrong_tail', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '미행하던 대상은 같은 의뢰의 다른 요원이었음. 서로 보고서를 교환함.', en: 'The tailing target turns out to be another agent on the same assignment. Reports are swapped.' },
    outcomes: [{ p: 100, effects: { trust: 1, mind: 1 } }] },
  { id: 'field.market_rumor', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '시장 노인들이 "밤마다 {{2|동쪽 우물}}에서 소리가 난다"고 함. 메모해 둠.', en: 'Old men at the market say sounds come from {{2|the east well}} each night. Noted.' },
    outcomes: [{ p: 70, effects: { mind: -1 } }, { p: 30, effects: { exposure: 1 }, setFlags: ['field.lead'] }] },
  { id: 'field.counseling_call', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '원격 상담이 배정됨. 상담사는 위장 신분 이름을 세 번 틀리게 부름.', en: 'A remote counseling session is arranged. The counselor gets the cover name wrong three times.' },
    outcomes: [{ p: 100, effects: { mind: 4 } }] },
  { id: 'field.amnestic_form', kind: 'minor', roles: ['field'], weight: 10, once: false, sources: [],
    text: { ko: '기억소거제 휴대 신청서에 "용도"란이 있음. "필요시"라고 적음.', en: 'The amnestic carry-request form has a "purpose" field. Entered: "as needed."' },
    outcomes: [{ p: 100 }] },
  { id: 'field.clinic_followup', kind: 'minor', roles: ['field'], when: { flags: ['injured'] }, weight: 20, once: false, sources: [],
    text: { ko: '현지 협력 병원에서 경과를 확인함. 진료 기록은 가명으로 남음.', en: 'Follow-up at a partner clinic. The medical file is kept under the alias.' },
    outcomes: [{ p: 100, effects: { health: 5 }, clearFlags: ['injured'] }] },
  { id: 'field.reprimand_lapse', kind: 'minor', roles: ['field'], when: { flags: ['reprimanded'] }, weight: 15, once: false, sources: [],
    text: { ko: '경고 기록의 보존 기간이 만료됨. 담당관은 그 사실을 먼저 말해 줌.', en: 'The reprimand reaches the end of its retention period. The handler is the first to mention it.' },
    outcomes: [{ p: 100, effects: { trust: 2, mind: 2 }, clearFlags: ['reprimanded'] }] },
  { id: 'field.gray_car', kind: 'minor', roles: ['field'], when: { flags: ['watched'] }, weight: 15, once: false, sources: [],
    text: { ko: '같은 회색 차량이 사흘째 따라옴. 차량 번호는 재단 등록 번호임.', en: 'The same gray car has been tailing {name} for three days. The plate is a Foundation registration.' },
    outcomes: [{ p: 70, effects: { mind: -2 } }, { p: 30, effects: { trust: 2 }, clearFlags: ['watched'] }] },
  { id: 'field.journalist_habit', kind: 'minor', roles: ['field'], when: { backgrounds: ['journalist'] }, weight: 10, once: false, sources: [],
    text: { ko: '취재 시절의 습관으로 현지인에게 말을 걸어 얻은 정보가 보고서에 도움이 됨.', en: 'Old reporter habits pay off: a chat with a local yields a useful line for the report.' },
    outcomes: [{ p: 100, effects: { trust: 3 } }] },

  { id: 'field.well_tape', kind: 'minor', roles: ['field'], when: { flags: ['field.lead'] }, weight: 20, once: false, sources: [],
    text: { ko: '우물 녹음 테이프의 분석 순번이 한 칸 앞당겨짐. 재생하면 여전히 잡음뿐임.', en: 'The well recording moves up one place in the analysis queue. Played back, it is still only static.' },
    outcomes: [{ p: 100, effects: { mind: -1 } }] },
  // ───────────── 큰 사건 ─────────────
  { id: 'field.cover_cracks', kind: 'major', roles: ['field'], weight: 12, once: false, sources: [],
    title: { ko: '위장 신분의 허점', en: 'Cracks in the Cover' },
    text: { ko: '위장 직장의 동료가 신분증 사진이 다르다며 묻기 시작함. 매뉴얼은 {{3|예비 신분으로의 교체}}를 권하나 서류에 2주가 걸림.', en: 'A coworker at the cover job asks why the ID photo looks different. The manual recommends {{3|switching to the backup identity}}, which takes two weeks of paperwork.' },
    choices: [
      { id: 'bluff', label: { ko: '태연히 둘러댄다', en: 'Bluff it out' }, outcomes: [
        { p: 55, adj: [{ if: { traits: ['calm'] }, add: 10 }], text: { ko: '"머리를 잘랐음"이라는 설명이 통함. 동료는 더 묻지 않음.', en: '"Got a haircut" does the job. The coworker drops it.' },
          effects: { trust: 5, mind: -2 } },
        { p: 45, text: { ko: '동료가 인사과에 문의함. 위장 서류 보강 요청이 접수됨.', en: 'The coworker contacts HR. A request for further cover documents is filed.' },
          effects: { trust: -8, mind: -5 }, setFlags: ['reprimanded'] } ] },
      { id: 'swap', label: { ko: '예비 신분으로 교체한다', en: 'Swap to the backup identity' }, outcomes: [
        { p: 100, text: { ko: '신분이 교체됨. 새 신분의 취미는 "낚시"로 되어 있어 낚시 용품을 사야 함.', en: 'Identity swapped. The new profile lists "fishing" as a hobby, so fishing gear is purchased.' },
          effects: { trust: 2, mind: -5 } } ] },
      { id: 'confide', label: { ko: '동료에게 일부만 털어놓는다', en: 'Tell the coworker part of it' }, outcomes: [
        { p: 50, text: { ko: '동료가 비밀을 지키기로 함. 이후 업무에서 여러 번 도움을 줌.', en: 'The coworker agrees to keep quiet and helps several times afterwards.' },
          effects: { mind: 5, trust: -8 } },
        { p: 50, text: { ko: '동료의 입이 가볍다고 판단되어 기억소거 절차가 개시됨. 서류가 두 배로 늘어남.', en: 'The coworker is judged a talker, so amnestic procedures begin. Paperwork doubles.' },
          effects: { trust: -15, mind: -4 }, setFlags: ['reprimanded'] } ] } ] },

  { id: 'field.rumor_trace', kind: 'major', roles: ['field'], weight: 14, once: false, sources: [],
    title: { ko: '소문 추적', en: 'Chasing a Rumor' },
    text: { ko: '한 마을에서 "밤마다 우물이 노래한다"는 소문이 돎. 지역 신문에 {{2|세 번}} 실렸음. 증거는 없음. 마을 사람들은 별로 걱정하지 않음.', en: 'A village says "the well sings at night." The local paper has run it {{2|three times}}. No evidence. Locals do not seem very concerned.' },
    choices: [
      { id: 'investigate', label: { ko: '직접 조사한다', en: 'Investigate in person' }, outcomes: [
        { p: 50, adj: [{ if: { traits: ['curious'] }, add: 10 }], text: { ko: '우물가에서 음향 기록을 확보함. 재생하면 잡음만 남음.', en: 'An audio recording is obtained at the well. Played back, it is only static.' },
          effects: { exposure: 8, mind: -4, trust: 3 }, setFlags: ['field.lead'] },
        { p: 30, text: { ko: '밤샘 잠복에도 아무것도 없었음. 새벽에 마을 사람이 커피를 내어 줌.', en: 'A night-long stakeout finds nothing. At dawn a villager brings coffee.' },
          effects: { mind: -6, health: -2 } },
        { p: 20, text: { ko: '우물 덮개가 부서져 낙상함. 현지 병원에서 발목 염좌 진단을 받음.', en: 'The well cover gives way underfoot. A local clinic diagnoses a sprained ankle.' },
          effects: { health: -12, trust: -2 }, setFlags: ['injured'] } ] },
      { id: 'report_only', label: { ko: '소문을 보고만 한다', en: 'Just file the rumor' }, outcomes: [
        { p: 100, text: { ko: '보고가 접수됨. 담당관은 "일단 접수했음"이라는 답신을 보냄.', en: 'Report received. The handler replies "noted, for now."' },
          effects: { trust: 3, mind: 2 } } ] },
      { id: 'dismiss', label: { ko: '소문으로 치부한다', en: 'Dismiss it as gossip' }, outcomes: [
        { p: 100, text: { ko: '다음 일정으로 이동함. 우물에 대한 소문은 옆 마을에서도 들림.', en: 'On to the next task. The same well rumor reaches the neighboring village.' },
          effects: { mind: 3, trust: -3 } } ] } ] },

  { id: 'field.rumor_payoff', kind: 'major', roles: ['field'], when: { flags: ['field.lead'] }, weight: 30, once: false, sources: [],
    title: { ko: '단서의 끝', en: 'End of the Trail' },
    text: { ko: '예전에 "노래하는 우물"에서 녹음한 잡음의 분석 결과가 나옴. 잡음 속에서 {{3|특정 도로명}}이 반복됨. 현지 지부는 인력이 없다고 함. 도로명은 우물에서 이십 분 거리임.', en: 'Analysis finally comes back on the static recorded at the "singing well." It hides a repeating {{3|street name}}. The local office has no one to spare. The street is twenty minutes from the well.' },
    choices: [
      { id: 'go_alone', label: { ko: '단독으로 가 본다', en: 'Go alone' }, outcomes: [
        { p: 40, text: { ko: '은닉 장소를 확인함. 수용팀이 파견되고 보안 등급 상향이 결재됨.', en: 'Hiding place confirmed. A containment team is dispatched and a clearance upgrade is approved.' },
          effects: { trust: 12, mind: 4, clearance: 1 }, setFlags: ['commended'], clearFlags: ['field.lead'] },
        { p: 35, text: { ko: '도로명은 우체국 이름이었음. 돌아오는 길에 발목을 삠.', en: 'The street name is that of a post office. Twisted ankle on the way back.' },
          effects: { health: -10, mind: -5 }, setFlags: ['injured'], clearFlags: ['field.lead'] },
        { p: 15, text: { ko: '단서는 허탕이었음. 초과 근무 수당 신청서가 반려됨.', en: 'A dead end. The overtime pay request is rejected.' },
          effects: { mind: -7, trust: -3 }, clearFlags: ['field.lead'] },
        { p: 10, text: { ko: '이후 연락이 없음. 마지막 확인 위치는 도로 끝 건물 앞임. 실종 처리됨.', en: 'No contact afterwards. Last confirmed position: a building at the end of the street. Filed as missing.' }, end: 'MIA' } ] },
      { id: 'request_team', label: { ko: '지원 팀을 요청한다', en: 'Request a support team' }, outcomes: [
        { p: 35, text: { ko: '팀이 도착해 단서를 확보함. 공로 보고서에 담당 요원으로 이름이 오름.', en: 'The team arrives and secures the lead. The credit report lists {name} as lead agent.' },
          effects: { trust: 10, mind: 3, clearance: 1 }, clearFlags: ['field.lead'] },
        { p: 65, text: { ko: '팀이 도착함. 단서는 이미 철거된 건물이었음. 철거 허가서만 확보함.', en: 'The team arrives. The lead was a demolished building. Only the demolition permit is recovered.' },
          effects: { trust: 4, mind: -2 }, clearFlags: ['field.lead'] } ] } ] },

  { id: 'field.witness_amnestic', kind: 'major', roles: ['field'], weight: 12, once: false, sources: [],
    title: { ko: '목격자 기억소거', en: 'Witness Amnestic' },
    text: { ko: '가정집 주방에서 변칙 현상을 본 주민이 있음. 기억소거제는 {{1|한 시간}} 안에 써야 효과가 확실함. 주민은 차를 내어 주었음.', en: 'A resident saw an anomalous event in their own kitchen. Amnestics are reliable only within {{1|one hour}}. The resident has offered tea.' },
    choices: [
      { id: 'administer', label: { ko: '기억소거제를 쓴다', en: 'Administer the amnestic' }, outcomes: [
        { p: 70, text: { ko: '주민은 차를 내던 순간부터 잊음. 차는 식은 채 남음.', en: 'The resident forgets everything from pouring the tea onward. The tea goes cold.' },
          effects: { trust: 8, mind: -6 } },
        { p: 30, text: { ko: '투여량 오차로 주민이 같은 이야기를 반복함. 추가 처치팀이 파견됨.', en: 'A dosing error leaves the resident repeating one story. A follow-up team is dispatched.' },
          effects: { mind: -10, exposure: 5, trust: -2 } } ] },
      { id: 'cover_story', label: { ko: '둘러대고 떠난다', en: 'Offer a cover story and go' }, outcomes: [
        { p: 60, text: { ko: '"가스 누출 점검"이라는 설명이 받아들여짐. 점검 확인서에 서명을 받음.', en: '"Gas leak inspection" is accepted. The resident even signs the inspection slip.' },
          effects: { trust: -6, mind: 3 } },
        { p: 40, text: { ko: '목격담이 지역 게시판에 올라옴. 삭제 요청서가 접수됨.', en: 'The sighting is posted on a local forum. A takedown request is filed.' },
          effects: { exposure: 12, trust: -12 } } ] },
      { id: 'ask_hq', label: { ko: '상부에 판단을 요청한다', en: 'Ask HQ to decide' }, outcomes: [
        { p: 100, text: { ko: '회신은 이틀 뒤에 도착함. 권장 사항은 "한 시간 안에 처리"였음.', en: 'The reply comes two days later. Recommendation: "act within one hour."' },
          effects: { trust: 2, mind: -3, exposure: 4 } } ] } ] },

  { id: 'field.outside_contact', kind: 'major', roles: ['field'], weight: 10, once: true, sources: [],
    title: { ko: '외부 조직과의 접촉', en: 'Outside Organization Contact' },
    text: { ko: '카페에서 외부 조직 연락원이 {{2|거래 문서}}를 내밂. 재단 정보 일부와 교환하자는 제안임. 커피는 연락원이 계산함.', en: 'In a cafe, a contact from an outside organization slides over {{2|a trade proposal}}: swap information for information. The contact picks up the coffee bill.' },
    choices: [
      { id: 'report', label: { ko: '즉시 보고한다', en: 'Report it at once' }, outcomes: [
        { p: 100, text: { ko: '보고가 접수됨. 담당관이 "커피값은 개인 부담"이라고 함.', en: 'Report received. The handler notes that the coffee is a personal expense.' },
          effects: { trust: 8, mind: -2 } } ] },
      { id: 'play_along', label: { ko: '탐색적으로 응한다', en: 'Play along to learn more' }, outcomes: [
        { p: 55, text: { ko: '일부 정보를 얻음. 연락원은 다음 만남 시각을 정함. 감사 부서가 기록을 열람함.', en: 'Some information gained. The contact sets a next meeting. Audit reviews the record.' },
          effects: { trust: -8, exposure: 6, mind: -3 }, setFlags: ['field.contact', 'watched'] },
        { p: 45, text: { ko: '연락원이 먼저 낌새를 채고 사라짐. 문서만 남음. 문서는 백지였음.', en: 'The contact senses something and vanishes. Only the proposal remains. It is blank.' },
          effects: { mind: -4, trust: 2 } } ] },
      { id: 'join', label: { ko: '제안을 받아들인다', en: 'Accept the offer' }, outcomes: [
        { p: 65, adj: [{ if: { stats: { trust: { max: 30 } } }, add: 15 }], text: { ko: '이틀 뒤 연락이 끊김. 안전 가옥은 비어 있고 이탈로 처리됨.', en: 'Contact stops two days later. The safe house is empty. Recorded as desertion.' }, end: 'DESERTED' },
        { p: 35, text: { ko: '연락원이 약속 장소에 나오지 않음. 보안 조사가 개시됨.', en: 'The contact does not show at the meeting point. A security inquiry opens.' },
          effects: { trust: -20, mind: -5 }, setFlags: ['watched'] } ] } ] },

  { id: 'field.contact_followup', kind: 'major', roles: ['field'], when: { flags: ['field.contact'] }, weight: 25, once: false, sources: [],
    title: { ko: '연락원의 재접촉', en: 'Contact Returns' },
    text: { ko: '지난번 연락원이 "{{3|추가 자료}}가 있음"이라는 쪽지를 보냄. 이번엔 장소가 시외 휴게소임. 쪽지는 커피 영수증 뒷면에 적혀 있음.', en: 'The earlier contact sends a note: "{{3|more material}} available." This time it is a highway rest stop. The note is on the back of a coffee receipt.' },
    choices: [
      { id: 'feed_false', label: { ko: '거짓 정보를 준다', en: 'Feed false information' }, outcomes: [
        { p: 55, text: { ko: '연락원이 정보를 받아 감. 이후 외부 조직의 움직임이 한 달간 어긋남.', en: 'The contact takes it. The outside organization is off-balance for a month.' },
          effects: { trust: 14, mind: -3 }, setFlags: ['commended'], clearFlags: ['field.contact'] },
        { p: 45, text: { ko: '연락원이 가짜임을 알아챔. 시외 도로에서 한 시간을 걸어 돌아옴.', en: 'The contact sees through it. The walk back along the highway takes an hour.' },
          effects: { health: -5, exposure: 6, trust: -5 }, clearFlags: ['field.contact'] } ] },
      { id: 'cut_ties', label: { ko: '연락을 끊는다', en: 'Cut contact' }, outcomes: [
        { p: 100, text: { ko: '전화번호를 폐기함. 경위서에 "자진 종료"로 기재됨.', en: 'Number discarded. The file records "voluntarily ended."' },
          effects: { trust: -3, mind: 4 }, clearFlags: ['field.contact'] } ] } ] },

  // 잠입 중 두절은 두 갈래: 예비 연락망이 살아 있다는 기록이 있으면(이 사건) 기다리는 편이, 기록이 비어 있으면(deep_cover_dark) 철수하는 편이 안전하다.
  { id: 'field.deep_cover_lost', kind: 'major', roles: ['field'], weight: 6, once: false, sources: [],
    title: { ko: '잠입 중 두절', en: 'Silence Under Cover' },
    text: { ko: '{{2|항구 도시}}의 조직에 잠입 3주째. 정기 연락 시각에 연락 수단이 사라짐. 안전 가옥 열쇠만 주머니에 남음. 안전 가옥 연락 대장에는 예비 연락망이 어젯밤 정시에 응답한 기록이 있음.', en: 'Three weeks undercover with a group in {{2|a port city}}. At the scheduled check-in, the contact channel is gone. All that remains is the safe house key. The safe-house log shows the backup channel answered on schedule last night.' },
    choices: [
      { id: 'wait_backup', label: { ko: '예비 연락 시각까지 기다린다', en: 'Wait for the backup check-in' }, outcomes: [
        { p: 78, text: { ko: '예비 시각에 연락이 닿음. 지연 사유는 "송신 장비 점검"이었음.', en: 'Contact is restored at the backup time. Reason for delay: "transmitter maintenance."' },
          effects: { trust: 3, mind: -4 } },
        { p: 16, text: { ko: '연락이 오지 않음. 대기 장소를 옮기며 이틀을 버팀.', en: 'No contact. Two days on the move, staying out of sight.' },
          effects: { mind: -9, health: -4 } },
        { p: 6, text: { ko: '예비 시각에도 연락 없음. 마지막 확인 기록은 안전 가옥 현관임. 실종 처리됨.', en: 'No contact at the backup time either. Last log: front door of the safe house. Filed as missing.' }, end: 'MIA' } ] },
      { id: 'pull_out', label: { ko: '독자적으로 철수한다', en: 'Withdraw on your own' }, outcomes: [
        { p: 70, text: { ko: '철수에 성공함. 절차 위반 경위서 한 장을 썼고, 신뢰 평가는 조금 깎이는 데 그침.', en: 'Withdrawal succeeds. One procedural-violation statement is written; the trust rating takes only a small hit.' },
          effects: { trust: -4, mind: 2 } },
        { p: 30, text: { ko: '철수 과정에서 조직원과 마주침. 위장이 노출되어 작전이 종료됨.', en: 'A group member spots {name} on the way out. The cover is blown and the operation ends.' },
          effects: { trust: -10, mind: -6 }, setFlags: ['reprimanded'] } ] } ] },

  { id: 'field.deep_cover_dark', kind: 'major', roles: ['field'], weight: 4, once: false, sources: [],
    title: { ko: '잠입 중 두절', en: 'Silence Under Cover' },
    text: { ko: '{{2|항구 도시}}의 조직에 잠입 3주째. 정기 연락 시각에 연락 수단이 사라짐. 안전 가옥 열쇠만 주머니에 남음. 안전 가옥 연락 대장에서 예비 연락망의 마지막 응답 시각란이 비어 있음.', en: 'Three weeks undercover with a group in {{2|a port city}}. At the scheduled check-in, the contact channel is gone. All that remains is the safe house key. In the safe-house log, the backup channel’s last-response time is blank.' },
    choices: [
      { id: 'wait_backup', label: { ko: '예비 연락 시각까지 기다린다', en: 'Wait for the backup check-in' }, outcomes: [
        { p: 40, text: { ko: '예비 시각에 가까스로 연락이 닿음. 예비 연락망도 이틀째 끊겨 있었다는 사실은 복귀한 뒤에 들음.', en: 'Contact comes through at the backup time, barely. Only after returning does {name} learn the backup channel had been down for two days.' },
          effects: { trust: 3, mind: -6 } },
        { p: 30, text: { ko: '연락이 오지 않음. 대기 장소를 옮기며 이틀을 버팀.', en: 'No contact. Two days on the move, staying out of sight.' },
          effects: { mind: -9, health: -4 } },
        { p: 30, text: { ko: '예비 시각에도 연락 없음. 마지막 확인 기록은 안전 가옥 현관임. 실종 처리됨.', en: 'No contact at the backup time either. Last log: front door of the safe house. Filed as missing.' }, end: 'MIA' } ] },
      { id: 'pull_out', label: { ko: '독자적으로 철수한다', en: 'Withdraw on your own' }, outcomes: [
        { p: 80, text: { ko: '철수에 성공함. 예비 연락망 장애가 확인되어 경위서는 한 줄로 끝남.', en: 'Withdrawal succeeds. The backup channel outage is confirmed, so the statement runs to a single line.' },
          effects: { trust: -1, mind: 2 } },
        { p: 20, text: { ko: '철수 과정에서 조직원과 마주침. 위장이 노출되어 작전이 종료됨.', en: 'A group member spots {name} on the way out. The cover is blown and the operation ends.' },
          effects: { trust: -10, mind: -6 }, setFlags: ['reprimanded'] } ] } ] },

  { id: 'field.rain_extraction', kind: 'major', roles: ['field'], weight: 10, once: false, sources: [],
    title: { ko: '폭우 속 철수', en: 'Extraction in the Rain' },
    text: { ko: '폭우로 철수로가 막힘. 헬기는 {{3|40분}} 후 도착함. 현장은 곧 포위될 것으로 판단됨. 가방에는 우산이 없음.', en: 'Rain blocks the extraction route. The helicopter arrives in {{3|forty minutes}}. The site will likely be surrounded soon. No umbrella in the bag.' },
    choices: [
      { id: 'clear_route', label: { ko: '철수로를 직접 확보한다', en: 'Clear the route yourself' }, outcomes: [
        { p: 55, text: { ko: '철수로를 확보함. 헬기 승강장에 시간 맞춰 도착함.', en: 'Route cleared. Pad reached in time.' },
          effects: { trust: 8, mind: -4 } },
        { p: 30, text: { ko: '진흙길에서 넘어져 어깨를 다침. 헬기에서 응급 처치를 받음.', en: 'A fall on the muddy path; shoulder injured. First aid in the helicopter.' },
          effects: { health: -14, trust: 5 }, setFlags: ['injured'] },
        { p: 15, text: { ko: '철수 중 현장이 포위됨. 생체 신호 소실 확인. 소지품 일체가 회수됨.', en: 'The site is surrounded mid-withdrawal. Loss of vital signs confirmed. All personal effects recovered.' }, end: 'DECEASED' } ] },
      { id: 'hold_position', label: { ko: '은신하며 대기한다', en: 'Hide and wait' }, outcomes: [
        { p: 80, text: { ko: '40분을 버텨 헬기에 탑승함. 젖은 외투는 증거물로 오인되어 일시 압수됨.', en: 'Holds out for forty minutes, then boards. The wet coat is mistaken for evidence and briefly confiscated.' },
          effects: { mind: -5, health: -3, trust: 2 } },
        { p: 20, text: { ko: '대기 중 현지인과 마주침. 위장으로 넘어갔으나 현장이 노출됨.', en: 'A local spots {name} during the wait. The cover holds, but the site is compromised.' },
          effects: { exposure: 10, trust: -5, mind: -4 } } ] } ] },

  { id: 'field.field_commendation', kind: 'major', roles: ['field'], when: { flags: ['commended'], clearance: { max: 3 } }, weight: 25, once: false, sources: [],
    title: { ko: '현장 공로 표창', en: 'Field Commendation' },
    text: { ko: '지부 사무실에서 소규모 표창식이 열림. 공로 내용은 {{2|작전 보안 규정}}에 따라 낭독이 생략됨. 상품은 우산임.', en: 'A small ceremony at the regional office. Under {{2|operational security rules}} the citation is not read. The prize is an umbrella.' },
    choices: [
      { id: 'accept', label: { ko: '수상하고 짧게 인사한다', en: 'Accept and keep it brief' }, outcomes: [
        { p: 100, text: { ko: '표창과 함께 보안 등급 상향 서류가 전달됨. 우산은 비 오는 날 쓰기로 함.', en: 'The commendation arrives with clearance upgrade paperwork. The umbrella is saved for a rainy day.' },
          effects: { trust: 8, mind: 5, clearance: 1 }, clearFlags: ['commended'] } ] },
      { id: 'decline_stage', label: { ko: '무대에 오르지 않고 받는다', en: 'Collect it without the stage' }, outcomes: [
        { p: 100, text: { ko: '표창장이 우편으로 전달됨. 등급 상향 서류도 함께 동봉됨. 우산도 같은 상자에 들어 있음.', en: 'The certificate arrives by mail with the upgrade paperwork. The umbrella is in the same box.' },
          effects: { trust: 6, mind: 6, clearance: 1 }, clearFlags: ['commended'] } ] } ] },

  { id: 'field.long_stakeout', kind: 'major', roles: ['field'], weight: 12, once: false, sources: [],
    title: { ko: '잠복 사흘째', en: 'Day Three of the Stakeout' },
    text: { ko: '잠복 사흘째. 대상 건물의 {{2|3층 창문}}에서 불이 켜졌다 꺼짐. 교대 인력은 오지 않음. 차 안의 커피는 떨어짐.', en: 'Day three of the stakeout. A light flicks on and off in the {{2|third-floor window}}. No relief is coming. The coffee in the car is gone.' },
    choices: [
      { id: 'stay_on', label: { ko: '교대 없이 이어 간다', en: 'Carry on without relief' }, outcomes: [
        { p: 50, text: { ko: '새벽에 건물 출입자를 확인함. 얼굴은 확보되었고 의식은 흐릿함.', en: 'Building visitors logged at dawn. The face is on record; the eyes are not what they were.' },
          effects: { trust: 6, mind: -8, health: -4 } },
        { p: 50, text: { ko: '졸음으로 핵심 순간을 놓침. 기록에는 "특이 사항 없음"이라고 적음.', en: 'Dozes off and misses the key moment. The log says "nothing to report."' },
          effects: { mind: -6, health: -3, trust: -3 } } ] },
      { id: 'ask_relief', label: { ko: '교대를 요청한다', en: 'Request relief' }, outcomes: [
        { p: 100, text: { ko: '교대 요원이 반나절 뒤 도착함. 인수인계 서류는 두 장임. 푹 쉬고 복귀함.', en: 'Relief arrives half a day later. Handover is two pages. Rest, then back on duty.' },
          effects: { mind: 5, trust: 2 } } ] },
      { id: 'withdraw', label: { ko: '일단 철수한다', en: 'Withdraw for now' }, outcomes: [
        { p: 100, text: { ko: '잠복을 중단함. 불은 그날 밤 이후 다시 켜지지 않음.', en: 'The stakeout is suspended. The light does not turn on again after that night.' },
          effects: { mind: 3, trust: -4 } } ] } ] },

  { id: 'field.press_inquiry', kind: 'major', roles: ['field'], weight: 10, once: false, sources: [],
    title: { ko: '기자의 질문', en: 'A Reporter Asks' },
    text: { ko: '지역 기자가 위장 신분의 소속 회사를 확인하려 함. 회사는 서류상으로만 존재하고, 대표 전화는 {{1|지부 사무실}}로 연결됨.', en: 'A local reporter is trying to verify the cover company. It exists on paper only. The main line forwards to {{1|the regional office}}.' },
    choices: [
      { id: 'charm', label: { ko: '친근하게 응한다', en: 'Be friendly and answer' }, outcomes: [
        { p: 65, adj: [{ if: { backgrounds: ['journalist'] }, add: 15 }], text: { ko: '기자가 흥미를 잃고 다른 취재처로 감. 명함 교환 후 헤어짐.', en: 'The reporter loses interest and moves on. Cards are exchanged.' },
          effects: { trust: 4, mind: 2 } },
        { p: 35, text: { ko: '기자가 후속 질문을 보냄. 질문 목록은 내용이 정확해서 불쾌할 정도임.', en: 'The reporter sends follow-up questions. The list is uncomfortably accurate.' },
          effects: { exposure: 8, mind: -5 } } ] },
      { id: 'redirect', label: { ko: '홍보 부서로 안내한다', en: 'Refer them to "PR"' }, outcomes: [
        { p: 100, text: { ko: '대표 번호로 연결해 줌. 전화를 받은 담당관이 홍보 부서를 연기함. 기자는 만족한 듯 떠남.', en: 'The main number is given out. The handler plays "PR." The reporter leaves apparently satisfied.' },
          effects: { trust: 2, mind: -2 } } ] },
      { id: 'avoid', label: { ko: '연락을 피한다', en: 'Avoid all contact' }, outcomes: [
        { p: 60, text: { ko: '기자의 연락은 사흘 만에 끊김. 이상은 없음.', en: 'The reporter stops calling after three days. No harm done.' },
          effects: { mind: 2 } },
        { p: 40, text: { ko: '기자가 직접 숙소를 찾아옴. 방문 기록이 감사 부서에 접수됨.', en: 'The reporter shows up at {name}\'s lodging. The visit is logged with Audit.' },
          effects: { trust: -6, exposure: 6 }, setFlags: ['watched'] } ] } ] },
];
