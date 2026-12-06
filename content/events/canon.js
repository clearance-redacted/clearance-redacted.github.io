// 사건: 등록된 실제 SCP 문서 기반 (CC BY-SA 3.0)
// 각 사건은 해당 문서의 널리 알려진 핵심 설정만 우리 말로 새로 쓴 장면이다. 문서의 문장·절차·기록은 옮기지 않았다.

/** @type {import('../../src/engine/types.js').RoleId[]} */
const STAFF = ['security', 'researcher', 'field', 'mtf', 'director'];

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── SCP-173 ──
  { id: 'canon.cleaning_173', kind: 'major', roles: ['dclass'], when: { minTurn: 3 }, weight: 6, once: true, sources: ['scp-173'],
    title: { ko: `청소 배정`, en: `Cleaning Detail` },
    text: { ko: `{id:은} 격리실 바닥 청소에 배정됨. 동행 요원은 "눈을 떼지 말 것"만 되풀이함. 대상은 {{2|SCP-173}} 개체이고 지금은 가만히 서 있음.`, en: `{id} is assigned to clean a containment floor. The escort keeps repeating "don't take your eyes off it." The occupant, {{2|SCP-173}}, is standing very still.` },
    choices: [
      { id: 'stare', label: { ko: `눈을 부릅뜨고 청소한다`, en: `Clean without blinking` }, outcomes: [
        { p: 60, text: { ko: `눈물이 났으나 청소는 완료됨. 개체는 처음 위치에서 움직이지 않은 것으로 기록됨.`, en: `Eyes streaming, but the floor is clean. The occupant is logged as not having moved.` }, effects: { mind: -8, trust: 8 } },
        { p: 30, text: { ko: `요원이 눈 깜박임 교대를 지시해 순조롭게 끝남. 청소 도구는 반납됨.`, en: `The escort organises blinking in turns and it all goes smoothly. Mop returned.` }, effects: { trust: 10, mind: -3 } },
        { p: 10, adj: [{ if: { traits: ['cautious'] }, add: -6 }], text: { ko: `시선이 끊긴 순간이 있었음. 생체 신호 소실 확인.`, en: `There was a moment when nobody was looking. Loss of vital signs confirmed.` }, end: 'DECEASED' } ] },
      { id: 'take_turns', label: { ko: `요원과 교대로 지켜본다`, en: `Watch in turns with the escort` }, outcomes: [
        { p: 80, text: { ko: `교대 방식이 안전하다고 요원이 인정함. 청소 시간은 두 배가 걸림.`, en: `The escort admits the rotation is sound. The job takes twice as long.` }, effects: { trust: 12, mind: -3 } },
        { p: 20, text: { ko: `교대 신호가 엇갈려 청소가 중단됨. 아무도 다치지 않음.`, en: `The turn signals get crossed and the job is halted. Nobody is hurt.` }, effects: { mind: -6 } } ] },
      { id: 'refuse', label: { ko: `배정을 거부한다`, en: `Refuse the assignment` }, outcomes: [
        { p: 100, text: { ko: `거부 사유서 작성 지시가 내려옴. 청소는 다른 D계급에게 넘어감.`, en: `A refusal statement is ordered. The job passes to another Class-D.` }, effects: { trust: -12, mind: -2 } } ] },
    ] },
  { id: 'canon.blink_rota_173', kind: 'minor', roles: ['security', 'mtf'], weight: 6, once: false, sources: ['scp-173'],
    text: { ko: `{{2|SCP-173}} 감시 교대표가 결재 대기 중임. "개인별 깜박임 선호" 칸이 새로 생김.`, en: `The watch rota for {{2|SCP-173}} awaits approval. A new column asks for "personal blinking preferences."` },
    outcomes: [{ p: 100, effects: { mind: -1, trust: 1 } }] },

  // ── SCP-914 ──
  { id: 'canon.dial_914', kind: 'major', roles: ['researcher'], weight: 6, once: false, sources: ['scp-914'],
    title: { ko: `다이얼 시험 의뢰`, en: `Dial Test Request` },
    text: { ko: `시험 의뢰서에 SCP-914의 설정 다이얼이 지정됨. 투입물은 낡은 회중시계 한 개이고, 의뢰자는 "더 좋은 시계"를 기대한다고 적음.`, en: `A test request specifies a dial setting for SCP-914. Input: one worn pocket watch. The requester writes that they expect "a better watch."` },
    choices: [
      { id: 'low', label: { ko: `낮은 설정으로 돌린다`, en: `Set the dial low` }, outcomes: [
        { p: 70, text: { ko: `시계가 정교해져 나옴. 의뢰자는 만족해 연구비 추가 신청서를 보냄.`, en: `The watch comes out finer. The requester is pleased and sends a funding top-up request.` }, effects: { trust: 8, mind: 3 } },
        { p: 30, text: { ko: `같은 시계가 나왔으나 정확히 3분 빨랐음. 의뢰자는 "오히려 편하다"며 그대로 씀.`, en: `The same watch comes out, running exactly three minutes fast. The requester calls it "convenient" and keeps it.` }, effects: { mind: -3 } } ] },
      { id: 'high', label: { ko: `높은 설정으로 돌린다`, en: `Set the dial high` }, outcomes: [
        { p: 50, text: { ko: `시계는 시간 대신 다른 것을 표시함. 의뢰자는 "혁신적"이라 기록함.`, en: `The watch no longer shows the time. It shows something else. The requester notes "innovative."` }, effects: { exposure: 6, mind: -3 } },
        { p: 50, text: { ko: `시계가 아닌 무언가가 나옴. 폐기 결재가 요청됨.`, en: `What comes out is no longer a watch. A disposal approval is requested.` }, effects: { mind: -4 } } ] },
      { id: 'control', label: { ko: `다이얼을 건드리지 않고 돌린다`, en: `Run it without touching the dial` }, outcomes: [
        { p: 100, text: { ko: `결과물은 투입 전과 같은 시계였음. 노트에 "대조군 확보"라 기록됨.`, en: `The output is the same watch as before. The notes read: "control sample secured."` }, effects: { trust: 5, mind: 2 } } ] },
    ] },
  { id: 'canon.pen_914', kind: 'minor', roles: ['dclass'], weight: 6, once: false, sources: ['scp-914'],
    text: { ko: `{{2|SCP-914}}에 볼펜을 넣고 지정 설정으로 다이얼을 돌리는 일을 배정받음.`, en: `Assigned to feed a ballpoint pen into {{2|SCP-914}} and turn its dial to the marked setting.` },
    outcomes: [
      { p: 60, text: { ko: `나온 볼펜은 전보다 잘 써짐. 연구원이 볼펜을 가져감.`, en: `The pen writes better than before. A researcher takes it away.` }, effects: { trust: 3, mind: 1 } },
      { p: 40, text: { ko: `볼펜은 사라지고 열쇠가 나옴. 열쇠도 연구원이 가져감.`, en: `The pen is gone. A key is there instead. A researcher takes that too.` }, effects: { mind: -1, exposure: 1 } },
    ] },

  // ── SCP-294 ──
  { id: 'canon.coffee_294', kind: 'major', roles: STAFF, weight: 6, once: false, sources: ['scp-294'],
    title: { ko: `자판기 앞에서`, en: `At the Vending Machine` },
    text: { ko: `휴게동 구석의 {{2|SCP-294}} 개체는 입력한 음료를 그대로 내주는 자판기임. 줄이 길고 "과도한 주문 금지" 안내가 붙어 있음.`, en: `In the corner of the lounge, {{2|SCP-294}} dispenses whatever drink is typed into it. The queue is long. A sign reads "No excessive orders."` },
    choices: [
      { id: 'plain', label: { ko: `평범한 커피를 주문한다`, en: `Order an ordinary coffee` }, outcomes: [
        { p: 80, text: { ko: `커피가 나옴. 평범하다고 하기엔 맛이 지나치게 좋았음.`, en: `Coffee comes out. Too good to be called ordinary.` }, effects: { mind: 10, health: 2 } },
        { p: 20, text: { ko: `줄 선 사람들이 "평범"의 기준을 두고 토론함. 커피는 식음.`, en: `The queue debates what "ordinary" means. The coffee goes cold.` }, effects: { mind: 2 } } ] },
      { id: 'refresh', label: { ko: `피로가 풀리는 음료를 주문한다`, en: `Order something to cure tiredness` }, outcomes: [
        { p: 70, text: { ko: `마시자 개운해짐. 라벨 성분란은 비어 있었음.`, en: `Refreshing. The ingredients box on the label is empty.` }, effects: { health: 12, mind: 6 } },
        { p: 30, text: { ko: `맛은 별로였으나 효과는 있었음. 사흘 뒤 졸음이 한꺼번에 옴.`, en: `Tasted awful but worked. Three days later, all the sleep arrives at once.` }, effects: { health: 4, mind: -5 } } ] },
      { id: 'absurd', label: { ko: `엉뚱한 음료를 주문한다`, en: `Order something absurd` }, outcomes: [
        { p: 50, text: { ko: `"월요일 아침 기분"을 입력함. 컵에서 한숨 소리가 났음.`, en: `Typed: "Monday morning feeling." The cup sighs.` }, effects: { mind: -6, exposure: 4 } },
        { p: 50, text: { ko: `"내일 마감 취소"를 입력함. 컵은 빈 채로 나옴. 마감은 그대로임.`, en: `Typed: "cancelled deadline." An empty cup. The deadline stands.` }, effects: { mind: -2 } } ] },
    ] },
  { id: 'canon.queue_294', kind: 'minor', roles: STAFF, weight: 8, once: false, sources: ['scp-294'],
    text: { ko: `{{2|SCP-294}} 이용 사유서 양식이 신설됨. 사유란에는 거의 전원이 "커피"라고 적음.`, en: `A usage-reason form for {{2|SCP-294}} is introduced. Nearly everyone writes "coffee."` },
    outcomes: [{ p: 100, effects: { mind: 2 } }] },

  // ── SCP-500 ──
  { id: 'canon.pill_500', kind: 'major', roles: STAFF, weight: 1, once: true, sources: ['scp-500'],
    title: { ko: `귀한 알약 신청`, en: `The Rare Pill Request` },
    text: { ko: `거의 모든 병을 낫게 하는 알약 {{2|SCP-500}}의 사용 신청서가 올라옴. 재고는 한정적이고 사유란은 크게 마련되어 있음.`, en: `A request to use {{2|SCP-500}}, a pill said to cure almost any illness, reaches the desk. Stock is limited. The justification box is large.` },
    choices: [
      { id: 'self', label: { ko: `본인에게 사용을 신청한다`, en: `Request it for yourself` }, outcomes: [
        { p: 50, text: { ko: `승인됨. 알약을 삼키자 묵은 피로까지 풀림. 사용 기록은 길게 남음.`, en: `Approved. One swallow and even old fatigue lifts. The usage record is long.` }, effects: { health: 25, mind: 8 }, clearFlags: ['injured'], setFlags: ['canon.took_pill'] },
        { p: 50, text: { ko: `심사가 길어지는 사이 증상이 저절로 나음. 신청서는 "사유 소멸"로 종결됨.`, en: `The review drags on long enough for the symptoms to clear up on their own. The request is closed: "cause no longer applicable."` }, effects: { mind: -5, trust: -2 } } ] },
      { id: 'colleague', label: { ko: `아픈 동료에게 양보한다`, en: `Yield it to a sick colleague` }, outcomes: [
        { p: 100, text: { ko: `동료가 회복해 복귀함. 감사 인사 대신 책상에 커피 쿠폰이 놓임.`, en: `The colleague recovers and returns. Instead of thanks, a coffee voucher turns up on the desk.` }, effects: { trust: 10, mind: 10 } } ] },
      { id: 'hold', label: { ko: `신청하지 않는다`, en: `Do not apply` }, outcomes: [
        { p: 100, text: { ko: `신청서는 서랍에 보관됨. 서랍을 열 때마다 마음이 편해지지는 않음.`, en: `The application stays in a drawer. Opening the drawer does not get easier.` }, effects: { trust: 3, mind: -2 } } ] },
    ] },

  // ── SCP-999 ──
  { id: 'canon.orange_999', kind: 'minor', roles: ['dclass', ...STAFF], weight: 8, once: false, sources: ['scp-999'],
    text: { ko: `복도에서 {{2|SCP-999}} 개체와 마주침. 주황색 젤리 같은 몸이 발에 닿자 하루의 걱정이 가벼워짐.`, en: `Met {{2|SCP-999}} in the corridor: orange, jelly-like, and very friendly. Its touch took the edge off the day.` },
    outcomes: [{ p: 100, effects: { mind: 5 } }] },
  { id: 'canon.orange_visit_999', kind: 'major', roles: ['dclass'], weight: 6, once: false, sources: ['scp-999'],
    title: { ko: `주황색 면회`, en: `Orange Visitor` },
    text: { ko: `{id:은} 연구원의 지시로 {{2|SCP-999}} 개체와 한동안 동석함. 상대는 주황색 젤리형이고 처음 보는 사람에게도 먼저 다가옴.`, en: `{id} is ordered to spend some time with {{2|SCP-999}}. The orange, jelly-like occupant approaches even strangers first.` },
    choices: [
      { id: 'let_come', label: { ko: `다가오는 대로 둔다`, en: `Let it come close` }, outcomes: [
        { p: 100, text: { ko: `개체가 몸을 기대 옴. 연구원은 "대상자 호전"이라 적고 한 번 더 확인함.`, en: `The occupant leans in. The researcher writes "subject improved" and checks it once more.` }, effects: { mind: 15, trust: 6 } } ] },
      { id: 'hand', label: { ko: `손을 내밀어 본다`, en: `Offer a hand` }, outcomes: [
        { p: 100, text: { ko: `손끝이 따뜻하고 간지러움. 오래 잊었던 웃음이 나옴.`, en: `Warm and ticklish against the fingers. A laugh long since forgotten.` }, effects: { mind: 12, health: 5 } } ] },
      { id: 'distance', label: { ko: `거리를 둔다`, en: `Keep your distance` }, outcomes: [
        { p: 100, text: { ko: `개체는 조용히 곁에 머무름. 기분은 나아졌으나 경계를 풀지 못해 조금 지침.`, en: `The occupant simply stays nearby. Better for it, though a little worn out from staying guarded.` }, effects: { mind: 5, trust: -2 } } ] },
    ] },

  // ── SCP-682 ──
  { id: 'canon.reptile_682', kind: 'major', roles: ['security', 'mtf'], when: { minTurn: 4 }, weight: 5, once: false, sources: ['scp-682'],
    title: { ko: `격리 재확립 지원`, en: `Containment Re-Establishment` },
    text: { ko: `적대적인 파충류형 개체 {{2|SCP-682}}의 격리실에서 이상 신호가 옴. 잘 죽지 않는 개체로 알려져 있고, 지원 대기 명단에 이름이 올라 있음.`, en: `An anomaly signal comes from the cell of {{2|SCP-682}}, a hostile reptilian occupant that is notoriously hard to kill. {name} is on the support roster.` },
    choices: [
      { id: 'join', label: { ko: `지원조에 합류한다`, en: `Join the support team` }, outcomes: [
        { p: 70, text: { ko: `격리 재확립 완료. 개체는 불만을 한참 표시한 뒤 잠잠해짐.`, en: `Containment re-established. The occupant expresses displeasure at length, then settles.` }, effects: { trust: 10, health: -5, exposure: 3 } },
        { p: 20, text: { ko: `재확립 중 충격으로 쓰러짐. 의무실 후송 후 경상으로 분류됨.`, en: `Knocked down during the operation. Taken to the clinic; classified as minor injury.` }, effects: { health: -15, trust: 8 }, setFlags: ['injured'] },
        { p: 10, text: { ko: `격리 재확립 완료. 지원조 내 생체 신호 소실 1건 확인됨.`, en: `Containment re-established. One loss of vital signs confirmed within the support team.` }, end: 'DECEASED' } ] },
      { id: 'hold_corridor', label: { ko: `통로 봉쇄를 맡는다`, en: `Hold the corridor` }, outcomes: [
        { p: 90, text: { ko: `봉쇄가 유지됨. 격리 재확립은 두 시간 뒤 완료됨.`, en: `The line holds. Re-establishment is complete two hours later.` }, effects: { trust: 5, mind: -3 } },
        { p: 10, text: { ko: `봉쇄 구역에서 충돌 소음이 이어짐. 보고서에는 "소음"으로만 기록됨.`, en: `Impact noises continue behind the cordon. The report says only "noise."` }, effects: { mind: -8 } } ] },
      { id: 'standby', label: { ko: `대기 요원으로 남는다`, en: `Remain on standby` }, outcomes: [
        { p: 100, text: { ko: `명단을 지킴. 지원 요청은 다른 조로 넘어갔고 결과는 나중에 통보됨.`, en: `Stays on the roster as listed. The call goes to another team; results are relayed later.` }, effects: { mind: -2, trust: -2 } } ] },
    ] },
  { id: 'canon.budget_682', kind: 'minor', roles: ['researcher', 'director'], weight: 6, once: false, sources: ['scp-682'],
    text: { ko: `SCP-682 파괴 연구 예산안에 "성공 시 환수" 항목이 신설됨. 환수 사례는 없음.`, en: `The SCP-682 destruction research budget gains a line: "refundable on success." No refund has been claimed.` },
    outcomes: [{ p: 100, effects: { mind: -1, trust: 1 } }] },

  // ── SCP-096 ──
  { id: 'canon.footage_096', kind: 'major', roles: ['security', 'researcher', 'mtf', 'director'], when: { minTurn: 4 }, weight: 3, once: true, sources: ['scp-096'],
    title: { ko: `얼굴 가림 영상 검수`, en: `Face-Masked Footage Review` },
    text: { ko: `{{2|SCP-096}} 개체 영상 검수가 배당됨. 규정상 얼굴을 보면 안 되며 영상은 대부분 가림 처리됨. 한 편만 가림 표시가 빠져 있음.`, en: `Review of footage of {{2|SCP-096}} is assigned to {name}. Its face must never be seen, and most clips are masked. One clip is missing its mask tag.` },
    choices: [
      { id: 'seal', label: { ko: `재생하지 않고 반납한다`, en: `Return it unplayed` }, outcomes: [
        { p: 100, text: { ko: `영상은 봉인 상태로 반납됨. 담당자는 "확인 안 함"이라고 서명함.`, en: `The clip is returned sealed. The clerk signs "not examined."` }, effects: { trust: 6, mind: -2 } } ] },
      { id: 'request_mask', label: { ko: `가림 처리를 요청한다`, en: `Request masking` }, outcomes: [
        { p: 80, text: { ko: `전문 편집팀이 가림 처리를 마침. 편집팀은 작업 후 한참 쉬었음.`, en: `The specialist edit team finishes the masking, then takes a long break.` }, effects: { trust: 4, mind: -4 } },
        { p: 20, text: { ko: `처리가 지연되어 접수 순서가 밀림. 영상은 보관됨.`, en: `Masking is delayed and the queue slips. The clip is held in storage.` }, effects: { mind: -2 } } ] },
      { id: 'play', label: { ko: `확인차 재생한다`, en: `Play it to check` }, outcomes: [
        { p: 80, text: { ko: `재생된 부분에는 얼굴이 없었음. 검수 완료로 처리됨. 심장은 한동안 뛰었음.`, en: `The playable part contained no face. Review marked complete. Pulse stayed up for a while.` }, effects: { mind: -8, exposure: 3 } },
        { p: 20, text: { ko: `격리 위반 경보 발령. 재확립 완료. 검수 담당 생체 신호 소실 확인.`, en: `Breach alarm raised. Re-established. Loss of the reviewer's vital signs confirmed.` }, end: 'DECEASED' } ] },
    ] },

  // ── SCP-106 ──
  { id: 'canon.stain_106', kind: 'major', roles: ['security', 'researcher', 'mtf', 'director'], when: { minTurn: 3 }, weight: 5, once: false, sources: ['scp-106'],
    title: { ko: `복도 벽의 얼룩`, en: `Stain on the Wall` },
    text: { ko: `복도 벽에 검은 부식 얼룩이 번짐. 정비팀은 "습기"로 기록함. 단단한 벽도 통과하는 노인형 개체 {{2|SCP-106}}의 흔적일 수도 있음.`, en: `A dark corroded stain spreads on a corridor wall. Maintenance logs it as "damp." It could also be the mark of {{2|SCP-106}}, the old-man figure that passes through solid walls.` },
    choices: [
      { id: 'report', label: { ko: `개체 가능성으로 보고한다`, en: `Report it as a possible sign` }, outcomes: [
        { p: 70, text: { ko: `확인 결과 개체는 격리 중이었음. 얼룩은 오래된 누수로 판정됨.`, en: `Checked: the occupant is in its cell. The stain is ruled an old leak.` }, effects: { trust: 5, mind: -2 } },
        { p: 30, text: { ko: `보고가 옳았음. 격리 재확립 완료. 벽은 재도장됨.`, en: `The report was right. Containment re-established. The wall is repainted.` }, effects: { trust: 10, exposure: 3 } } ] },
      { id: 'repair', label: { ko: `정비 요청만 올린다`, en: `File a maintenance request only` }, outcomes: [
        { p: 80, text: { ko: `정비팀이 페인트를 덧칠함. 얼룩은 이틀 뒤 다시 번짐.`, en: `Maintenance paints over it. The stain returns in two days.` }, effects: { mind: -5 } },
        { p: 20, text: { ko: `덧칠 중 바닥이 무르게 느껴져 작업이 중단됨. 구역이 폐쇄됨.`, en: `The floor feels soft during repainting. Work stops and the zone is closed.` }, effects: { trust: -3, mind: -3 } } ] },
      { id: 'close_zone', label: { ko: `구역 통행을 폐쇄한다`, en: `Close the corridor` }, outcomes: [
        { p: 60, text: { ko: `구역 폐쇄가 승인됨. 통행 불편 민원이 접수됨.`, en: `Closure approved. Complaints about the detour are filed.` }, effects: { trust: 6, mind: -2 } },
        { p: 40, text: { ko: `폐쇄 중 사고는 없었음. 폐쇄 해제 요청이 접수됨.`, en: `No incidents during the closure. A request to reopen is filed.` }, effects: { trust: 2 } } ] },
    ] },

  // ── SCP-049 ──
  { id: 'canon.cure_049', kind: 'major', roles: ['researcher', 'security', 'mtf', 'director'], when: { minTurn: 3 }, weight: 5, once: false, sources: ['scp-049'],
    title: { ko: `"치료" 면담`, en: `A "Cure" Interview` },
    text: { ko: `역병 의사를 닮은 인간형 개체 {{2|SCP-049}}의 면담 요청이 접수됨. 개체는 "안색이 좋지 않다"며 "치료"를 권함.`, en: `An interview request arrives from {{2|SCP-049}}, a humanoid in a plague doctor's dress. It says {name} looks unwell and recommends its "cure."` },
    choices: [
      { id: 'decline', label: { ko: `정중히 거절한다`, en: `Politely decline` }, outcomes: [
        { p: 100, text: { ko: `개체는 실망한 듯 고개를 숙이나 예의는 지킴. 면담은 평화롭게 끝남.`, en: `The occupant bows its head, disappointed but courteous. The interview ends peacefully.` }, effects: { mind: -3, trust: 3 } } ] },
      { id: 'opinion_only', label: { ko: `안색에 대한 소견만 듣는다`, en: `Hear its opinion only` }, outcomes: [
        { p: 70, text: { ko: `개체가 휴식을 권함. 의무실 소견과 같아 확인 도장만 찍힘.`, en: `The occupant advises rest. Same as the clinic's view, so a confirmation stamp is applied.` }, effects: { mind: 4, health: 2 } },
        { p: 30, text: { ko: `소견이 장황하게 이어져 면담이 길어짐. 오후 일정이 전부 취소됨.`, en: `The opinion runs on and on. The afternoon schedule is cancelled.` }, effects: { mind: -3 } } ] },
      { id: 'try_cure', label: { ko: `"치료"를 받아 본다`, en: `Try the "cure"` }, outcomes: [
        { p: 85, text: { ko: `동석한 요원이 즉시 제지함. 위험 사례로 기록됨.`, en: `The escort stops it at once. Recorded as a risk case.` }, effects: { trust: -5, mind: -8 } },
        { p: 15, text: { ko: `치료 시도는 중단되지 못함. 생체 신호 소실 확인.`, en: `The treatment is not stopped in time. Loss of vital signs confirmed.` }, end: 'DECEASED' } ] },
    ] },
  { id: 'canon.form_049', kind: 'minor', roles: ['researcher', 'director', 'mtf'], weight: 5, once: false, sources: ['scp-049'],
    text: { ko: `SCP-049 면담 요청서 양식에 "환자 본인이 치료를 희망함" 칸이 있음. 체크한 사람은 없음.`, en: `The SCP-049 interview request form has a box: "Patient seeks treatment." Nobody has ever ticked it.` },
    outcomes: [{ p: 100, effects: { mind: -1, trust: 1 } }] },
];
