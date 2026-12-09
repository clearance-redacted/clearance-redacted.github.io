// 사건: scp — SCP-2006 전용 (CC BY-SA 3.0)
// 원작: content/sources.js의 'scp-2006'. 설정 요약과 피할 것은 docs/plans/real-scp-2.md.

const W = { anomaly: ['scp-2006'] };
const S = ['scp-2006'];

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'scp2006.film_of_the_month', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '이달의 상영작은 「늪지에서 온 접시」. 상영 뒤 {id:은} "역시 이게 정수야"라는 감상문을 제출함.',
      en: 'Screening: "Saucer from the Swamp." Afterwards {id} files a review: "Peak craft. Nothing comes close."',
    },
    outcomes: [{ p: 60, effects: { trust: 2, mind: 1 } }, { p: 40, effects: { mind: -2 } }],
  },
  {
    id: 'scp2006.acting_certificate', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '복도에 "공포 반응 연기 교육 이수자 명단"이 붙음. {id:이} 명단을 세 번 읽고 이름 수를 셈.',
      en: 'A list of staff certified in "Fear Response Performance" goes up. {id} reads it thrice and counts names.',
    },
    outcomes: [{ p: 50, effects: { exposure: 2 } }, { p: 50, effects: { mind: -1, exposure: 1 } }],
  },
  {
    id: 'scp2006.hallway_shadow', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '{id:이} 관측 창에 긴 그림자를 드리우는 연습을 함. 창 너머 직원이 "오오" 하고 메모함.',
      en: '{id} practises casting a long shadow across the viewing window. A staffer outside says "ooh" and notes it.',
    },
    outcomes: [{ p: 60, effects: { mind: 2 } }, { p: 40, effects: { trust: -1, exposure: 1 } }],
  },
  {
    id: 'scp2006.back_to_friendly', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '놀래키기를 마친 {id:이} 바로 "점심은 드셨어요?"라고 물음. 연구원은 "네"라고 답하고 시간을 기록함.',
      en: 'Its scare finished, {id} immediately asks, "Had lunch yet?" The researcher says yes and logs the time.',
    },
    outcomes: [{ p: 70, effects: { trust: 3 } }, { p: 30, effects: { trust: 1, exposure: 1 } }],
  },
  {
    id: 'scp2006.air_check', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '격리실 기밀 점검일. 점검원이 틈새를 세 번 확인하는 동안 {id:은} 환풍기 소리를 흉내 냄.',
      en: 'Cell airtightness inspection. As the inspector checks the seals three times, {id} imitates the fan.',
    },
    outcomes: [{ p: 55, effects: { trust: 2 } }, { p: 45, effects: { exposure: -2, mind: -1 } }],
  },
  {
    id: 'scp2006.shape_log', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '하루에 모양을 열한 번 바꿔 기록 담당이 장부를 두 권째 씀. 마지막 항목은 "다시 공"임.',
      en: 'Eleven shape changes in one day; the records clerk opens a second ledger. The last entry reads "ball, again."',
    },
    outcomes: [{ p: 50, effects: { exposure: 3 } }, { p: 50, effects: { trust: 2, mind: -1 } }],
  },
  {
    id: 'scp2006.survey_form', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '관람 만족도 설문 5점 척도에서 직원 전원이 "4"를 고름. {id:은} 이 결과가 5점 미만이라는 점을 따짐.',
      en: 'On the audience survey, every staffer circles "4" out of 5. {id} takes up the matter of the missing point.',
    },
    outcomes: [{ p: 50, effects: { mind: -2 } }, { p: 50, effects: { trust: -1, exposure: 1 } }],
  },
  {
    id: 'scp2006.no_test_items', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '내구성 시험 계획서의 "수행 가능 항목" 칸이 올해도 공란임. {id:은} 상관없다는 듯 데굴데굴 굴러다님.',
      en: 'The durability test plan lists no feasible items again. {id} rolls about as if unconcerned.',
    },
    outcomes: [{ p: 60, effects: { mind: 2 } }, { p: 40, effects: { trust: 1, exposure: -1 } }],
  },
  {
    id: 'scp2006.scream_grade', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '직원의 비명이 평소보다 반 박자 빠름. {id:은} 대본을 먼저 읽은 것 같다고 말했다가 곧 웃어넘김.',
      en: 'A staffer\'s scream lands half a beat early. {id} remarks someone read the script, then laughs it off.',
    },
    outcomes: [{ p: 50, effects: { exposure: 3, trust: -1 } }, { p: 50, effects: { mind: 1 } }],
  },
  {
    id: 'scp2006.agree_film', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '상영 담당이 "역시 걸작이죠"라고 맞장구쳤으나 졸음을 참느라 대사가 한 박자 늦었음.',
      en: 'The screening host agrees, "A masterpiece, truly," a beat late; the host is stifling a yawn.',
    },
    outcomes: [
      { p: 60, text: { ko: '맞장구에 만족한 {id:은} 상영 뒤 감상 시간을 짧게 끝냄. 관찰 기록: "협조적".', en: 'Satisfied with the agreement, {id} keeps the post-screening discussion short. Observation log: "cooperative."' }, effects: { trust: 2 } },
      { p: 40, text: { ko: '{id:이} 늦은 대사를 알아채고 그 장면을 처음부터 다시 틂. 상영이 자정을 넘김.', en: '{id} catches the late line and rewinds the scene from the start. The screening runs past midnight.' }, effects: { trust: -2, mind: -1 } },
    ],
  },
  {
    id: 'scp2006.catalog_of_monsters', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '{id:이} 거대 곤충, 늑대인간, 미라 모양을 차례로 선보이고 관객 수를 묻자 서기가 "세 명"이라 답함.',
      en: '{id} cycles through giant insect, werewolf and mummy, then asks the audience count. The clerk says, "Three."',
    },
    outcomes: [{ p: 50, effects: { exposure: 2 } }, { p: 50, effects: { mind: 2, exposure: -1 } }],
  },
  {
    id: 'scp2006.tape_return', kind: 'minor', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    text: {
      ko: '대여한 영화 필름이 반납 기한을 넘김. {id:은} 연체 서류를 받아 들고 한동안 조용해짐.',
      en: 'The loaned film reel is past its return date. {id} receives the overdue notice and goes quiet for a while.',
    },
    outcomes: [{ p: 50, effects: { mind: -3 } }, { p: 50, effects: { trust: 2, exposure: -2 } }],
  },

  // ── 큰 사건 ──
  {
    id: 'scp2006.monthly_screening', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    title: { ko: '이달의 상영회', en: 'Monthly Screening' },
    text: {
      ko: '이달의 영화는 줄거리가 두 번 되풀이되는 괴물 영화임. 상영 담당이 의견을 구하며 연필을 쥐고 기다림.',
      en: 'This month\'s film is a monster picture whose plot repeats itself twice. The host waits, pencil ready, for an opinion.',
    },
    choices: [
      { id: 'praise', label: { ko: '걸작이라고 열변을 토한다', en: 'Rave about the masterpiece' }, outcomes: [
        { p: 65, text: { ko: '담당이 열성적으로 맞장구침. 다음 달 상영 목록에는 같은 감독의 영화 두 편이 올라옴.', en: 'The host agrees with great enthusiasm. Next month\'s list carries two more films by the same director.' }, effects: { trust: 8, mind: 3 } },
        { p: 35, text: { ko: '맞장구가 지나치게 매끄러움. {id:은} 이 대사를 이미 외운 듯하다고 느낌.', en: 'The agreement is suspiciously smooth. {id} gets the feeling the line was memorised in advance.' }, effects: { exposure: 6, trust: -3 } } ] },
      { id: 'remake', label: { ko: '결말을 직접 바꿔 연기한다', en: 'Act out a better ending' }, outcomes: [
        { p: 60, text: { ko: '직원들이 박수를 침. 개정본이 "참고 상영본"으로 문서함에 보관됨.', en: 'The staff applaud. The revised ending is filed as a "reference cut."' }, effects: { mind: 6, trust: 5, exposure: 3 } },
        { p: 40, text: { ko: '괴물 역을 하느라 상영이 한 시간 길어짐. 담당이 퇴근 시간 조정 양식을 작성함.', en: 'Playing the monster runs the screening an hour long. The host files a shift-adjustment form.' }, effects: { mind: -4, trust: -4 } } ] },
    ],
  },
  {
    id: 'scp2006.behind_the_door', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    title: { ko: '조명 갓 위에서', en: 'Above the Light' },
    text: {
      ko: '점검 시간이 되어 직원이 곧 들어옴. 천장 조명 갓 위에는 몸을 숨길 만한 자리가 있음.',
      en: 'Inspection hour. A staffer is about to enter, and there is just enough room above the ceiling light to hide in.',
    },
    choices: [
      { id: 'wolf', label: { ko: '늑대인간이 되어 기다린다', en: 'Wait as a werewolf' }, outcomes: [
        { p: 55, text: { ko: '직원이 들어와 "으악, 늑대인간"이라고 또박또박 말함. {id:은} 흡족해하며 보고서의 서명란을 쳐다봄.', en: 'The staffer enters and says, "Oh no, a werewolf," in clear syllables. {id} is satisfied and eyes the signature line.' }, effects: { mind: 5, trust: 4, exposure: 3 } },
        { p: 45, text: { ko: '직원이 문 앞에서 한 박자 쉼. 이름표에 "연기 교육 이수" 표시가 보임. {id:은} 말을 잇지 못함.', en: 'The staffer pauses a beat at the threshold. The badge reads "performance-trained." {id} loses its next line.' }, effects: { exposure: 8, mind: -5, trust: -3 } } ] },
      { id: 'coat', label: { ko: '옷걸이 모양으로 내려와 선다', en: 'Drop down as a coat stand' }, outcomes: [
        { p: 70, text: { ko: '직원이 외투를 거기 걸어 두고 나감. 외투는 규정상 반입 불가 물품으로 기록됨.', en: 'The staffer hangs a coat on it and leaves. The coat is logged as a prohibited item.' }, effects: { trust: 3, mind: -2 } },
        { p: 30, text: { ko: '직원이 한참 보다가 "옷걸이는 어제 없었는데"라고 적음. {id:은} 웃음을 참음.', en: 'The staffer studies it and writes, "No coat stand yesterday." {id} holds in a laugh.' }, effects: { exposure: 5, mind: 3 } } ] },
    ],
  },
  {
    id: 'scp2006.fresh_trainee', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    title: { ko: '교육 갓 마친 직원', en: 'Fresh from Training' },
    text: {
      ko: '교육을 갓 마친 직원이 첫 방문을 함. 손에 든 카드에는 "여기서 놀람"이라는 표시가 세 군데 있음.',
      en: 'A staffer fresh from training makes a first visit. The card in their hand has three spots marked "startle here."',
    },
    choices: [
      { id: 'second', label: { ko: '표시 위치에 맞춰 나타난다', en: 'Appear right on the marks' }, outcomes: [
        { p: 60, text: { ko: '직원이 정확히 카드대로 놀람. 보고서에 "연기 수준 우수"가 적힘.', en: 'The staffer startles exactly as the card says. The report reads "performance: excellent."' }, effects: { trust: 7, exposure: 4 } },
        { p: 40, text: { ko: '타이밍이 맞았는데도 직원이 카드를 확인하며 놀람. {id:이} 이를 눈치챔.', en: 'The timing is perfect, yet the staffer checks the card mid-gasp. {id} notices.' }, effects: { exposure: 8, mind: -4 } } ] },
      { id: 'off', label: { ko: '표시 없는 곳에서 뛰어나온다', en: 'Jump out between the marks' }, outcomes: [
        { p: 50, text: { ko: '직원이 카드를 놓침. 한 박자 늦은 비명이 나옴. 서기는 이를 "임기응변"으로 적음.', en: 'The staffer drops the card; a scream follows a beat late. The clerk records it as "improvisation."' }, effects: { mind: 6, trust: 3 } },
        { p: 50, text: { ko: '직원이 표시 없는 놀람은 점수가 없다며 점잖게 항의함. 양식이 한 장 늘어남.', en: 'The staffer politely objects that unmarked scares do not score. One more form is issued.' }, effects: { trust: -6, mind: -3 } } ] },
    ],
  },
  {
    id: 'scp2006.line_practice', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    title: { ko: '대사 연습', en: 'Rehearsing Lines' },
    text: {
      ko: '관측 담당이 없는 시간대임. {id:은} 거울 대신 벽면 광택을 보며 새 악당 대사를 연습할 수 있음.',
      en: 'Nobody is observing at this hour. {id} could rehearse new villain lines against the glossy wall, which will do for a mirror.',
    },
    choices: [
      { id: 'deep', label: { ko: '목소리를 낮게 깔고 연습한다', en: 'Practise in a deep voice' }, outcomes: [
        { p: 60, text: { ko: '낮은 목소리가 환풍구를 타고 퍼져 옆 사무실의 컵이 떨림. 민원이 "소음 양호"로 접수됨.', en: 'The low voice carries through the vent and rattles cups next door. A complaint is filed as "noise: acceptable."' }, effects: { mind: 5, exposure: 5 } },
        { p: 40, text: { ko: '목소리가 갈라져 엉뚱한 억양이 됨. {id:은} 한 시간 동안 공 모양으로 있음.', en: 'The voice cracks into an odd accent. {id} sulks as a ball for an hour.' }, effects: { mind: -5, trust: -2 } } ] },
      { id: 'borrowed', label: { ko: '직원 목소리를 빌려 연습한다', en: 'Borrow a staffer\'s voice' }, outcomes: [
        { p: 55, text: { ko: '격리실 인터폰 시험 중 소리가 잠시 끊겼다 복구됨. 보안팀이 같은 목소리의 점검 방송을 확인함.', en: 'The cell intercom test cuts out and returns. Security confirms the same voice on the inspection announcement.' }, effects: { exposure: 8, trust: -4 } },
        { p: 45, text: { ko: '남의 목소리로 말하니 어색해 연습을 멈춤. 그 대신 진짜 인사말을 연습함.', en: 'Using the borrowed voice feels odd, so {id} stops and rehearses a real greeting instead.' }, effects: { trust: 6, mind: 3 } } ] },
    ],
  },
  {
    id: 'scp2006.shape_report', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    title: { ko: '변신 보고서', en: 'Shape Report' },
    text: {
      ko: '이번 주 변신 기록이 보고 기준을 넘음. 담당 서기는 모양별 크기와 무게를 {id:이} 직접 불러 주기를 기대함.',
      en: 'This week\'s transformations exceed the reporting threshold. The clerk expects {id} to dictate each shape\'s size and weight.',
    },
    choices: [
      { id: 'dictate', label: { ko: '모양마다 정확히 불러 준다', en: 'Dictate every figure exactly' }, outcomes: [
        { p: 70, text: { ko: '기록이 깔끔하다는 평가를 받아 상부의 검토 절차가 단순해짐. 접근 등급이 한 단계 오름.', en: 'The record is judged tidy and review is simplified. Access is raised a level.' }, effects: { clearance: 1, trust: 8, exposure: 3 } },
        { p: 30, text: { ko: '무게를 매번 다르게 말해 서기가 저울을 점검함. 저울은 이상 없음.', en: 'The weights given differ each time, and the clerk checks the scales. The scales are fine.' }, effects: { trust: -5, mind: -2 } } ] },
      { id: 'mix', label: { ko: '일부러 숫자를 섞어 말한다', en: 'Mix the numbers on purpose' }, outcomes: [
        { p: 45, text: { ko: '서기가 웃음을 참고 숫자를 모두 받아 적음. 장부에 이상한 숫자가 생김.', en: 'The clerk stifles a laugh and writes every number down. The ledger now has odd figures.' }, effects: { mind: 5, exposure: 4 } },
        { p: 55, text: { ko: '기록 신뢰성 문제로 접근 등급이 한 단계 내려감. {id:은} 이유를 모르겠다고 함.', en: 'A reliability issue in the record lowers access a level. {id} claims not to know why.' }, effects: { clearance: -1, trust: -8, mind: -3 } } ] },
    ],
  },
  {
    id: 'scp2006.committee_demo', kind: 'major', roles: ['scp'], when: W, weight: 10, once: false, sources: S,
    title: { ko: '위원회 시연', en: 'Committee Demonstration' },
    text: {
      ko: '평가 위원회가 시연을 요청함. 위원 넷은 모두 "겁먹는 연기 교육"을 받았다는 이수 표지를 달고 있음.',
      en: 'The review committee requests a demonstration. All four members wear the badge for completed "fear performance" training.',
    },
    choices: [
      { id: 'classic', label: { ko: '거대 곤충 모양으로 등장한다', en: 'Enter as a giant insect' }, outcomes: [
        { p: 55, text: { ko: '위원들이 일제히 뒷걸음질함. 만장일치로 "효과 인정"이 기록되고 접근 등급이 한 단계 오름.', en: 'The members recoil in unison. "Effect acknowledged" is recorded unanimously and access is raised a level.' }, effects: { clearance: 1, trust: 6, mind: 4 } },
        { p: 45, text: { ko: '위원 한 명이 손목시계를 보며 뒷걸음질함. 평가표에는 "연기력 보통"이 적힘.', en: 'One member backs away while checking a wristwatch. The form says "acting: average."' }, effects: { exposure: 6, mind: -4 } } ] },
      { id: 'honest', label: { ko: '공 모양으로 직접 물어본다', en: 'Ask them directly, as a ball' }, outcomes: [
        { p: 50, text: { ko: '위원들이 침묵하다가 "교육 내용은 비밀"이라고 대답함. {id:은} 어느 정도 알아챔.', en: 'The members fall silent, then reply that the training is confidential. {id} gets the gist.' }, effects: { exposure: 10, trust: 4, mind: -3 } },
        { p: 50, text: { ko: '질문이 연출 규정 위반으로 판정됨. 접근 등급이 한 단계 내려감.', en: 'The question is ruled a breach of demonstration rules. Access is lowered a level.' }, effects: { clearance: -1, trust: -6, exposure: 6 } } ] },
    ],
  },
  {
    id: 'scp2006.noticed_acting', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-2006'], minTurn: 4 }, weight: 8, once: false, sources: S,
    title: { ko: '연기라는 눈치', en: 'The Penny Drops' },
    text: {
      ko: '직원의 비명이 세 번 연속 똑같은 높이였음. 비명 직후마다 직원이 큐카드를 한 장씩 넘김.',
      en: 'The staffer\'s scream comes out at the same pitch three times running, and each time a cue card is turned straight after.',
    },
    choices: [
      { id: 'play', label: { ko: '모르는 척 계속 놀래킨다', en: 'Keep scaring, pretend not to know' }, outcomes: [
        { p: 60, text: { ko: '{id:은} 조용히 연기를 받아 줌. 직원은 안도한 얼굴로 일지에 "양호"라고 적음.', en: '{id} quietly plays along. The relieved staffer writes "satisfactory" in the log.' }, effects: { trust: 6, mind: -4 }, setFlags: ['scp2006.noticed'] },
        { p: 40, text: { ko: '직원의 비명이 한 번 더 같은 높이로 나옴. {id:은} 눈치챘다는 사실을 숨기지 못하고 한동안 말이 없어짐.', en: 'The scream comes out at the same pitch once more. {id} cannot hide that it has noticed and falls silent for a while.' }, effects: { exposure: 8, mind: -6 }, setFlags: ['scp2006.noticed'] } ] },
      { id: 'ask', label: { ko: '진짜 무서웠는지 대놓고 묻는다', en: 'Ask outright if it was scary' }, outcomes: [
        { p: 50, text: { ko: '직원이 한참 고민한 끝에 "무서웠다"고 답함. 서기는 거짓말 여부를 기록하지 않음.', en: 'After a long think the staffer says it was scary. The clerk does not record whether that was a lie.' }, effects: { exposure: 10, trust: -4 }, setFlags: ['scp2006.noticed'] },
        { p: 50, text: { ko: '직원이 정중하게 사실을 인정함. {id:은} 한동안 말없이 있다가 먼저 사과함.', en: 'The staffer admits it politely. {id} says nothing for a while, then apologises first.' }, effects: { trust: 8, mind: -8, exposure: 4 }, setFlags: ['scp2006.noticed'] } ] },
      { id: 'harder', label: { ko: '더 무섭게 변신해 본다', en: 'Transform into something worse' }, outcomes: [
        { p: 55, text: { ko: '변신체가 너무 어설퍼 직원이 큐카드를 뒤적이다 비명 타이밍을 놓침. 서기가 "반응 지연"으로 적음.', en: 'The new shape is so clumsy the staffer fumbles the cue cards and misses the scream. The clerk logs "delayed response."' }, effects: { mind: -5, exposure: 6 } },
        { p: 45, text: { ko: '모양이 실패해 공이 한쪽으로 찌그러짐. 접근 등급이 한 단계 내려감.', en: 'The shape fails and the ball sags to one side. Access is lowered a level.' }, effects: { clearance: -1, mind: -4, trust: -5 } } ] },
    ],
  },
  {
    id: 'scp2006.real_fright', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-2006'], minTurn: 8 }, weight: 6, once: true, sources: S,
    title: { ko: '진짜 표정', en: 'The Real Look' },
    text: {
      ko: '회계 감사 서류를 든 직원이 굳은 표정으로 복도를 지나감. 연기 교육 카드에 없는 얼굴임. {id:은} 이를 알아봄.',
      en: 'A staffer carrying audit papers passes down the corridor with a frozen face. It is not on any training card, and {id} notices.',
    },
    choices: [
      { id: 'study', label: { ko: '그 표정을 따라 해 본다', en: 'Try to copy the expression' }, outcomes: [
        { p: 50, text: { ko: '{id:은} 처음으로 무엇이 정말 무서운지 짐작해 봄. 보고서에 "관찰 주의"가 붙음.', en: 'For the first time {id} guesses what is actually frightening. The report is stamped "observe with caution."' }, effects: { mind: 4, exposure: 12 } },
        { p: 50, text: { ko: '따라 한 표정이 서류 양식 모양으로 굳어 버림. 서기가 "해석 불가"라고 적음.', en: 'The copied expression sets into the shape of a form. The clerk writes "uninterpretable."' }, effects: { mind: -4, exposure: 5 } } ] },
      { id: 'ignore', label: { ko: '공 모양으로 시선을 돌린다', en: 'Roll aside as a ball' }, outcomes: [
        { p: 100, text: { ko: '{id:은} 다음 연습으로 넘어감. 직원은 끝까지 감사 서류를 놓지 않고 지나감.', en: '{id} moves on to the next rehearsal. The staffer keeps both hands on the papers all the way past.' }, effects: { exposure: -6, mind: 3, trust: -3 } } ] },
    ],
  },
  {
    id: 'scp2006.film_canister', kind: 'major', roles: ['scp'], when: { anomaly: ['scp-2006'], minTurn: 8 }, weight: 4, once: false, sources: S,
    title: { ko: '반납 필름 통', en: 'The Return Canister' },
    text: {
      ko: '다 본 영화 필름 통이 반납용 수레에 실림. 통은 {id} 몸집과 비슷한 크기로, 수레는 곧 격리실을 나감.',
      en: 'The finished reel is loaded into its canister and onto the return cart. It is about the size of {id}, and the cart is leaving the cell shortly.',
    },
    choices: [
      { id: 'canister', label: { ko: '필름 통 모양으로 변신한다', en: 'Become a film canister' }, outcomes: [
        { p: 15, text: { ko: '통이 수레째 반출됨. 다음 날 배급처가 필름 통이 한 통 더 도착했다고 알림.', en: 'The canister leaves aboard the cart. The next day the distributor reports one canister too many.' }, end: 'ESCAPED' },
        { p: 55, text: { ko: '통이 규격보다 반 센티미터 두꺼워 검수에서 걸림. 담당이 크기 불일치를 보고함.', en: 'The canister is half a centimetre over spec and fails inspection. The clerk reports a size mismatch.' }, effects: { exposure: 8, trust: -4 } },
        { p: 30, text: { ko: '검수원이 통을 열려다 멈춤. 반출은 취소되고 접근 등급이 한 단계 내려감.', en: 'The inspector goes to open the canister and stops. The removal is cancelled and access is lowered a level.' }, effects: { clearance: -1, trust: -8 } } ] },
      { id: 'stay', label: { ko: '공 모양으로 수레를 지켜본다', en: 'Watch the cart go, as a ball' }, outcomes: [
        { p: 100, text: { ko: '수레가 복도 끝으로 사라짐. {id:은} 다음 달 영화 제목을 물음.', en: 'The cart disappears down the corridor. {id} asks for next month\'s title.' }, effects: { mind: 3, trust: 3, exposure: -4 } } ] },
    ],
  },
];
