// 사건: director (CC BY-SA 3.0)

// 감사 결과 통보. 감사단 도착(director.audit_visit)에서 나온 지적 사항을 결과서에 한 줄로 보여 준다.
// 지적 사항마다 사건 하나(선택지는 같음). 한 판에 결과 통보는 한 번뿐이다(VERDICT_DONE).
// 지적 표시가 없는 경우(이 표시가 생기기 전에 시작한 판)는 원래 사건 director.audit_verdict가 맡는다.
const VERDICT_DONE = 'director.verdict_done';
/** @type {[string, string, string][]} 지적 표시, 지적 사항(ko), 지적 사항(en) */
const FINDINGS = [
  ['director.finding_receipts', '영수증 철이 지나치게 정돈되어 있음', 'receipts filed suspiciously neatly'],
  ['director.finding_coffee', '커피 구입비 항목 과다', 'excessive spending on coffee'],
  ['director.finding_gaps', '사고 일지 공백 중 소명되지 않은 부분', 'unexplained gaps in the incident log'],
  ['director.finding_dates', '사고 일지와 예산 장부의 날짜 불일치', 'incident log and budget ledger dates do not match'],
  ['director.finding_delay', '감사 자료 제출 지연', 'late submission of audit materials'],
];
const VERDICT_CLEAR = ['director.audit_open', ...FINDINGS.map(([f]) => f)];

/** @returns {import('../../src/engine/types.js').Choice[]} */
function verdictChoices() {
  return [
    { id: 'attend', label: { ko: '성실히 면담에 응한다', en: 'Attend the interview in good faith' }, outcomes: [
      { p: 60, text: { ko: '면담은 한 시간 만에 끝남. 결과서에 "개선 권고" 한 줄이 추가됨.', en: 'The interview lasts an hour. The report gains one line: "Improvement recommended."' }, effects: { trust: 5, mind: -3 }, setFlags: [VERDICT_DONE], clearFlags: VERDICT_CLEAR },
      { p: 25, text: { ko: '면담이 길어져 밤을 넘김. 아침에 "이상 없음" 도장이 찍힘.', en: 'The interview runs overnight. By morning the stamp reads "No findings."' }, effects: { trust: 12, mind: -8 }, setFlags: ['commended', VERDICT_DONE], clearFlags: VERDICT_CLEAR },
      { p: 15, text: { ko: '이사관직 해임이 의결됨. 인수인계서는 사흘 안에 제출해야 함.', en: 'Removal from the Site Director post is carried. A handover memo is due within three days.' }, end: 'DISMISSED' },
    ] },
    { id: 'counter', label: { ko: '반박 자료를 제출한다', en: 'Submit a rebuttal' }, outcomes: [
      { p: 40, text: { ko: '반박이 받아들여짐. 감사관 한 명이 전출되었다는 소문이 돎.', en: 'The rebuttal is accepted. Rumour has it one auditor was reassigned.' }, effects: { trust: 8, mind: 3 }, setFlags: [VERDICT_DONE], clearFlags: VERDICT_CLEAR },
      { p: 60, text: { ko: '반박 자료는 "참고용"으로 분류됨. 감사 결과는 유지됨.', en: 'The rebuttal is filed "for reference only." The findings stand.' }, effects: { trust: -10, mind: -6 }, setFlags: ['reprimanded', VERDICT_DONE], clearFlags: VERDICT_CLEAR },
    ] },
  ];
}

const VERDICT_TITLE = { ko: '감사 결과 통보', en: 'The Audit Verdict' };

/** @type {import('../../src/engine/types.js').EventDef[]} */
const AUDIT_VERDICTS = [
  {
    id: 'director.audit_verdict', kind: 'major', roles: ['director'], weight: 20, once: true, sources: [],
    when: { flags: ['director.audit_open'], notFlags: [VERDICT_DONE, ...FINDINGS.map(([f]) => f)] },
    title: VERDICT_TITLE,
    text: {
      ko: '감사 결과서가 도착함. 결론란은 비어 있고, 별지에 "면담을 요청함"이라고만 적혀 있음.',
      en: 'The audit verdict arrives. The conclusion field is blank. An attached slip reads: "Interview requested."',
    },
    choices: verdictChoices(),
  },
  ...FINDINGS.map(([flag, ko, en]) => ({
    id: `director.audit_verdict_${flag.slice('director.finding_'.length)}`, kind: /** @type {const} */ ('major'), roles: /** @type {import('../../src/engine/types.js').RoleId[]} */ (['director']), weight: 20, once: true, sources: [],
    when: { flags: ['director.audit_open', flag], notFlags: [VERDICT_DONE] },
    title: VERDICT_TITLE,
    text: {
      ko: `감사 결과서가 도착함. 지적 사항은 한 줄, "${ko}". 결론란은 비어 있고, 별지에 "면담을 요청함"이라고만 적혀 있음.`,
      en: `The audit verdict arrives. One finding is listed: "${en}." The conclusion field is blank. An attached slip reads: "Interview requested."`,
    },
    choices: verdictChoices(),
  })),
];

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ── 소사건 ──
  {
    id: 'director.signature_pile', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '결재 대기 서류 212건. 직인이 마르기도 전에 다음 서류가 도착함.',
      en: '212 documents await signature. The next batch arrives before the stamp ink dries.',
    },
    outcomes: [
      { p: 55, effects: { mind: -2 } },
      { p: 45, text: { ko: '비서가 서류 40건을 "이사관 결재 불필요"로 분류함.', en: 'The secretary reclassifies 40 items as "Director signature not required."' }, effects: { mind: 2, trust: 1 } },
    ],
  },
  {
    id: 'director.coffee_budget', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '예산 회의. 커피 구입비가 "비상 물자"로 승인됨.',
      en: 'Budget meeting. Coffee is approved under "emergency supplies."',
    },
    outcomes: [
      { p: 70, effects: { mind: 3 } },
      { p: 30, text: { ko: '회계과가 "비상 물자"의 정의를 문의해 옴.', en: 'Accounting asks for a definition of "emergency."' }, effects: { trust: -2 } },
    ],
  },
  {
    id: 'director.agenda_carryover', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '부서장 회의. 안건 아홉 건 중 여덟 건이 차기 회의로 이월됨.',
      en: 'Department heads meet. Eight of nine agenda items are carried over to the next meeting.',
    },
    outcomes: [
      { p: 40, effects: { mind: 1 } },
      { p: 35 },
      { p: 25, effects: { trust: -2 } },
    ],
  },
  {
    id: 'director.emergency_light', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '정기 점검에서 Safe 구역 비상등 한 개가 꺼져 있음이 확인됨.',
      en: 'Routine inspection: one emergency light in a Safe-class wing is out.',
    },
    outcomes: [
      { p: 60, text: { ko: '당일 교체됨. 점검표에는 "즉시 조치"로 기재됨.', en: 'Replaced the same day. The checklist reads "Immediate action."' }, effects: { trust: 2 } },
      { p: 40, text: { ko: '교체 요청서가 결재 대기 중임.', en: 'The replacement request is awaiting approval.' }, effects: { trust: -2 } },
    ],
  },
  {
    id: 'director.cafeteria_complaints', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '식당 불만 접수 건수가 격리 위반 신고 건수를 넘어섬.',
      en: 'Cafeteria complaints now outnumber containment breach reports.',
    },
    outcomes: [
      { p: 55, text: { ko: '메뉴를 개정함. 직원들이 이사관 이름을 처음으로 호의적으로 거론함.', en: 'The menu is revised. Staff mention the Director favourably for the first time.' }, effects: { mind: 3, trust: 1 } },
      { p: 45 },
    ],
  },
  {
    id: 'director.transfer_requests', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '전출 신청서 3건 접수. 사유란이 모두 "일신상 사유"임.',
      en: 'Three transfer requests filed. All three cite "personal reasons."',
    },
    outcomes: [
      { p: 40, effects: { trust: -2 } },
      { p: 35 },
      { p: 25, text: { ko: '한 명이 신청을 철회함. 이유는 적지 않음.', en: 'One withdraws the request. No reason is given.' }, effects: { mind: 2 } },
    ],
  },
  {
    id: 'director.council_memo', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '평의회 서신 도착. 본문은 "귀 기지의 노고를 확인함" 한 줄임.',
      en: 'A memo from the Council: "The Site\'s efforts have been noted." One line.',
    },
    outcomes: [
      { p: 55, effects: { trust: 3 } },
      { p: 45, text: { ko: '"확인함"이 칭찬인지 경고인지 비서실에서 토론함.', en: 'The front office debates whether "noted" is praise or warning.' }, effects: { mind: -2 } },
    ],
  },
  {
    id: 'director.window_repair', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '이사관실 창문이 수리됨. 창밖은 여전히 지하 3층 주차장임.',
      en: 'The Director\'s office window is repaired. It still faces the Level B3 car park.',
    },
    outcomes: [
      { p: 70, effects: { mind: 3 } },
      { p: 30 },
    ],
  },
  {
    id: 'director.night_walk', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '야간 순찰을 직접 돎. 당직자가 "이사관님도 잠이 없으시군요"라고 함.',
      en: 'A night walk through the corridors. The duty officer says the Director must not sleep either.',
    },
    outcomes: [
      { p: 55, effects: { mind: 2 } },
      { p: 45, effects: { health: -2 } },
    ],
  },
  {
    id: 'director.form_revision', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '사고 보고서 양식이 개정됨. 새 양식에는 "사고 없음" 칸이 없음.',
      en: 'The incident report form is revised. The new version has no "no incident" box.',
    },
    outcomes: [
      { p: 50, effects: { mind: -2 } },
      { p: 50 },
    ],
  },
  {
    id: 'director.checkup', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '정기 건강검진. 의사가 "수면"을 처방함. 처방전은 결재 대기 중임.',
      en: 'Annual physical. The doctor prescribes "sleep." The prescription awaits the Director\'s own approval.',
    },
    outcomes: [
      { p: 60, effects: { health: 3 } },
      { p: 40, effects: { mind: 1 } },
    ],
  },
  {
    id: 'director.stale_memo_bin', kind: 'minor', roles: ['director'], weight: 10, once: false, sources: [],
    text: {
      ko: '결재함 맨 아래에서 3년 전 서류가 발견됨. 기한은 "차주"로 적혀 있음.',
      en: 'A three-year-old form surfaces at the bottom of the tray. Its deadline reads "next week."',
    },
    outcomes: [
      { p: 50, effects: { mind: -1 } },
      { p: 50, text: { ko: '이미 처리된 건으로 확인됨. 서류만 처리가 안 됨.', en: 'The matter was resolved long ago. Only the paperwork was not.' }, effects: { mind: 2 } },
    ],
  },
  {
    id: 'director.old_ally_call', kind: 'minor', roles: ['director'], weight: 8, once: false, sources: [],
    when: { flags: ['commended'] },
    text: {
      ko: '타 기지 이사관이 표창 소식을 듣고 전화함. 용건은 인력 요청임.',
      en: 'A Director from another Site calls with congratulations. The real purpose is a staffing request.',
    },
    outcomes: [
      { p: 50, effects: { trust: 2 } },
      { p: 50, effects: { mind: 2 } },
    ],
  },

  // ── 큰 사건 ──
  {
    id: 'director.budget_line', kind: 'major', roles: ['director'], weight: 10, once: false, sources: [],
    title: { ko: '예산안 결재', en: 'The Budget Line' },
    text: {
      ko: '평의회가 {site} 내년 예산을 15% 삭감하라고 통보함. 연구동은 증액을, 보안동은 현상 유지를 요청하고 있음.',
      en: 'The Council orders {site}\'s budget cut by 15%. Research wants an increase. Security wants the status quo.',
    },
    choices: [
      { id: 'cut_research', label: { ko: '연구동 예산을 깎는다', en: 'Cut the research wing' }, outcomes: [
        { p: 60, text: { ko: '연구부장이 항의 메모 7쪽을 제출함. 결재는 그대로 확정됨.', en: 'The head of research files a seven-page protest. The cut stands.' }, effects: { trust: 5, mind: -4 } },
        { p: 40, text: { ko: '연구동 진행 중 실험 둘이 중단됨. 평의회는 "효율"이라는 단어를 씀.', en: 'Two experiments halt mid-run. The Council uses the word "efficiency."' }, effects: { trust: 8, mind: -8 } },
      ] },
      { id: 'cut_security', label: { ko: '보안동 예산을 깎는다', en: 'Cut the security wing' }, outcomes: [
        { p: 55, text: { ko: '순찰 횟수가 줄었으나 한 분기 동안 별일 없음. 회계과가 만족함.', en: 'Patrols drop. A quarter passes without incident. Accounting is pleased.' }, effects: { trust: 4, mind: 3 } },
        { p: 45, text: { ko: '순찰이 줄자 경보가 두 건 늦게 접수됨. 인명 피해는 없었음.', en: 'With fewer patrols, two alarms are logged late. No casualties.' }, effects: { trust: -6, mind: -6, health: -3 } },
      ] },
      { id: 'appeal', label: { ko: '평의회에 이의를 제기한다', en: 'Appeal to the Council' }, outcomes: [
        { p: 35, text: { ko: '삭감률이 15%에서 9%로 조정됨. 회신에 "이번 한 번"이라는 문구가 있음.', en: 'The cut drops from 15% to 9%. The reply includes the phrase "this once."' }, effects: { trust: 3, mind: 8 } },
        { p: 65, text: { ko: '이의는 "접수됨"으로만 회신됨. 담당자 이름은 없음.', en: 'The appeal is answered with one word: "Received." No sender is named.' }, effects: { trust: -8, mind: -4 }, setFlags: ['reprimanded'] },
      ] },
    ],
  },
  {
    id: 'director.breach_response', kind: 'major', roles: ['director'], weight: 10, once: false, sources: [],
    title: { ko: '구역 C 경보', en: 'Alarm in Zone C' },
    text: {
      ko: '구역 C에서 격리 위반 경보가 울림. 현장 지휘관은 즉시 봉쇄를, 연구부는 관찰 지속을 요청함. 결재는 {id:이} 해야 함.',
      en: 'A containment breach alarm sounds in Zone C. Field command wants immediate lockdown. Research wants continued observation. The call is {id}\'s.',
    },
    choices: [
      { id: 'lockdown', label: { ko: '구역을 봉쇄한다', en: 'Seal the zone' }, outcomes: [
        { p: 70, text: { ko: '봉쇄 11분 만에 상황 종료. 연구부는 관찰 기회가 사라졌다는 의견서를 제출함.', en: 'Resolved 11 minutes after lockdown. Research files a note on the lost observation window.' }, effects: { trust: 6, mind: -3 } },
        { p: 30, text: { ko: '봉쇄 중 직원 두 명이 구역에 고립됨. 구조는 성공했고 진술서만 남음.', en: 'Two staff are trapped inside during the seal. Both are recovered; statements are on file.' }, effects: { trust: -3, mind: -8 }, setFlags: ['injured'] },
      ] },
      { id: 'observe', label: { ko: '관찰을 지속한다', en: 'Keep observing' }, outcomes: [
        { p: 50, text: { ko: '위반은 자연 종료됨. 연구부가 이사관실에 감사 편지를 보냄.', en: 'The breach ends on its own. Research sends the office a thank-you note.' }, effects: { trust: 8, mind: 5, exposure: 4 } },
        { p: 50, text: { ko: '경보 구역이 두 칸 넓어짐. 사후 보고서의 제목은 "예상보다 큼"임.', en: 'The affected zone grows by two corridors. The after-action report is titled "Larger than expected."' }, effects: { trust: -10, mind: -10, exposure: 8 }, setFlags: ['reprimanded'] },
      ] },
      { id: 'go_in', label: { ko: '직접 현장으로 간다', en: 'Go to the scene yourself' }, outcomes: [
        { p: 55, text: { ko: '이사관의 현장 지휘로 혼란이 정리됨. 직원들 사이에서 무용담이 됨.', en: 'The Director\'s presence settles the chaos. It becomes a story the staff retell.' }, effects: { trust: 10, mind: 4 }, setFlags: ['commended'] },
        { p: 33, text: { ko: '현장에서 쓰러져 의무실로 이송됨. 회복에 2주가 소요됨.', en: 'Collapses at the scene; taken to the infirmary. Recovery takes two weeks.' }, effects: { health: -18, mind: -5 }, setFlags: ['injured'] },
        { p: 12, text: { ko: '현장 도착 후 생체 신호 소실 확인. 사후 보고서는 이사관 본인이 결재했을 서식으로 작성됨.', en: 'Loss of vital signs confirmed shortly after arrival. The after-action report is on a form the Director would normally have signed.' }, end: 'DECEASED' },
      ] },
    ],
  },
  {
    id: 'director.personnel_pick', kind: 'major', roles: ['director'], weight: 10, once: false, sources: [],
    title: { ko: '부장 인사', en: 'Choosing a Department Head' },
    text: {
      ko: '연구부장 후보가 두 명임. 한 명은 성과는 높으나 평판이 나쁘고, 한 명은 무난하나 실적이 거의 없음.',
      en: 'Two candidates for head of research. One has results and a reputation. The other has neither problem nor progress.',
    },
    choices: [
      { id: 'productive', label: { ko: '성과 높은 후보를 임명한다', en: 'Appoint the high performer' }, outcomes: [
        { p: 60, text: { ko: '연구 성과가 올라감. 부서 내 퇴직 상담은 3배로 늘어남.', en: 'Output rises. Exit interviews in the department triple.' }, effects: { trust: 7, mind: -3 } },
        { p: 40, text: { ko: '새 부장이 이사관실 바로 위층에 별도 승인 라인을 만듦.', en: 'The new head sets up a separate approval line, one floor above the Director\'s office.' }, effects: { trust: 3, mind: -8 }, setFlags: ['director.rival'] },
      ] },
      { id: 'safe', label: { ko: '무난한 후보를 임명한다', en: 'Appoint the safe candidate' }, outcomes: [
        { p: 80, text: { ko: '아무 일도 일어나지 않음. 분기 보고서는 사상 최고 두께임.', en: 'Nothing happens. The quarterly report is the thickest on record.' }, effects: { mind: 5, trust: -2 } },
        { p: 20, text: { ko: '탈락한 후보가 타 기지로 전출함. 전출 사유는 "발전적 이동"임.', en: 'The passed-over candidate transfers out. Stated reason: "career development."' }, effects: { trust: -4 } },
      ] },
      { id: 'vacant', label: { ko: '자리를 비워 둔다', en: 'Leave the post vacant' }, outcomes: [
        { p: 100, text: { ko: '이사관이 연구부장 업무를 겸함. 결재 서류가 하루 50건 늘어남.', en: 'The Director absorbs the head\'s duties. Fifty more documents arrive each day.' }, effects: { mind: -8, trust: 2, health: -3 } },
      ] },
    ],
  },
  {
    id: 'director.press_cover', kind: 'major', roles: ['director'], weight: 10, once: false, sources: [],
    title: { ko: '언론 대응', en: 'The Reporter' },
    text: {
      ko: '지역지 기자가 기지 인근의 집단 정전을 "원인 불명 집단 환각"으로 보도하려 함. 홍보실이 대응 지침을 요청함.',
      en: 'A local reporter prepares a story on the blackout near the Site: "mass hallucination, cause unknown." Press office wants a directive.',
    },
    choices: [
      { id: 'cover_story', label: { ko: '표지 이야기를 배포한다', en: 'Release a cover story' }, outcomes: [
        { p: 70, text: { ko: '"변전소 점검"으로 보도됨. 변전소는 실제로 점검을 받게 됨.', en: 'Reported as "substation maintenance." The substation is, in fact, now maintained.' }, effects: { trust: 5, mind: 2 } },
        { p: 30, text: { ko: '기자가 변전소 점검 일지에 날짜가 없다는 점을 지적함.', en: 'The reporter notes that the maintenance log has no dates.' }, effects: { trust: -3, mind: -5 }, setFlags: ['director.press_watching'] },
      ] },
      { id: 'amnestics', label: { ko: '목격자에게 기억소거를 시행한다', en: 'Amnesticize the witnesses' }, outcomes: [
        { p: 80, text: { ko: '기억소거제 소모량이 분기 한도의 30%를 넘음. 보도 건은 사라짐.', en: 'Amnestic use passes 30% of the quarterly allotment. The story disappears.' }, effects: { trust: 4, mind: -5 } },
        { p: 20, text: { ko: '기자는 "기억에 안 남는 특종"이라는 제목의 칼럼을 올림.', en: 'The reporter publishes a column titled "The Scoop I Can\'t Remember."' }, effects: { trust: -6, mind: -6 }, setFlags: ['director.press_watching', 'watched'] },
      ] },
      { id: 'truth_lite', label: { ko: '무해한 일부를 사실대로 알린다', en: 'Disclose a harmless fraction' }, outcomes: [
        { p: 50, text: { ko: '"원인 조사 중"이라는 답변이 호평받음. 기자는 후속 취재를 하지 않음.', en: '"Cause under investigation" goes over well. The reporter does not follow up.' }, effects: { trust: 2, mind: 6 } },
        { p: 50, text: { ko: '"일부 사실"의 일부가 더 큰 질문을 낳음. 평의회가 해명서를 요구함.', en: 'The fraction of truth raises a larger question. The Council requests an explanation.' }, effects: { trust: -7, mind: -4 }, setFlags: ['director.press_watching', 'reprimanded'] },
      ] },
    ],
  },
  {
    id: 'director.council_directive', kind: 'major', roles: ['director'], weight: 10, once: false, sources: [],
    title: { ko: '평의회 지시서', en: 'Council Directive' },
    text: {
      ko: '평의회 지시서 도착: {{5|인접 기지의 격리 개체 한 건을 이 기지로 이송 수용할 것}}. 현재 수용 여력은 11%임.',
      en: 'A Council directive arrives: {{5|Accept one contained entity transferred from a neighbouring Site}}. Current capacity stands at 11%.',
    },
    choices: [
      { id: 'accept', label: { ko: '지시대로 수용한다', en: 'Comply as ordered' }, outcomes: [
        { p: 65, text: { ko: '이송은 무사히 끝남. 격리실 배치도가 다시 그려짐.', en: 'Transfer completes without incident. The cell layout is redrawn.' }, effects: { trust: 8, mind: -4, exposure: 3 } },
        { p: 35, text: { ko: '이송 중 인접 구역 직원 몇 명이 두통을 호소함. 원인은 조사 중임.', en: 'Several staff in adjacent zones report headaches during the transfer. Cause under review.' }, effects: { trust: 5, mind: -8, exposure: 8 } },
      ] },
      { id: 'delay', label: { ko: '수용 시기 연기를 요청한다', en: 'Request a delay' }, outcomes: [
        { p: 55, text: { ko: '두 분기 유예가 승인됨. 유예 사유서는 평의회에 보관됨.', en: 'A two-quarter delay is granted. The justification is filed with the Council.' }, effects: { trust: -2, mind: 5 } },
        { p: 45, text: { ko: '요청은 기각됨. 기각 서한의 마지막 문장은 "재고하지 말 것"임.', en: 'Request denied. The letter ends: "Do not reconsider."' }, effects: { trust: -6, mind: -5 }, setFlags: ['reprimanded'] },
      ] },
      { id: 'refuse', label: { ko: '수용을 거부한다', en: 'Refuse the transfer' }, outcomes: [
        { p: 40, text: { ko: '평의회는 이사관의 판단을 존중한다고 회신함. 이후 회신은 없음.', en: 'The Council says it respects the Director\'s judgment. No further replies arrive.' }, effects: { trust: -4, mind: 6 }, setFlags: ['director.defiant'] },
        { p: 60, text: { ko: '지시 불이행 사유서 제출 명령이 내려옴. 양식은 열네 쪽임.', en: 'An order to file a non-compliance statement follows. The form is fourteen pages.' }, effects: { trust: -12, mind: -5 }, setFlags: ['director.defiant', 'reprimanded'] },
      ] },
    ],
  },
  {
    id: 'director.audit_visit', kind: 'major', roles: ['director'], weight: 10, once: false, sources: [],
    when: { notFlags: ['director.audit_open'] },
    title: { ko: '감사단 도착', en: 'The Auditors Arrive' },
    text: {
      ko: '평의회 감사단이 도착함. 감사관은 예산 장부와 사고 일지 중 하나를 먼저 보겠다고 하며, 순서는 이사관에게 맡김.',
      en: 'Council auditors arrive. They will review either the budget ledger or the incident log first, and leave the order to the Director.',
    },
    choices: [
      { id: 'ledger', label: { ko: '예산 장부를 먼저 내놓는다', en: 'Offer the budget ledger first' }, outcomes: [
        { p: 70, text: { ko: '장부는 깨끗함. 감사관이 영수증 철이 지나치게 깔끔하다고 메모함.', en: 'The ledger is clean. The auditor notes the receipts are suspiciously tidy.' }, effects: { trust: 3, mind: -3 }, setFlags: ['director.audit_open', 'director.finding_receipts'] },
        { p: 30, text: { ko: '커피 항목이 문제가 됨. 해명에 한 시간이 걸림.', en: 'The coffee line draws questions. The explanation takes an hour.' }, effects: { trust: -4, mind: -4 }, setFlags: ['director.audit_open', 'director.finding_coffee'] },
      ] },
      { id: 'log', label: { ko: '사고 일지를 먼저 내놓는다', en: 'Offer the incident log first' }, outcomes: [
        { p: 55, text: { ko: '일지의 공백 3곳이 소명됨. 나머지 공백은 "추후 소명"으로 처리됨.', en: 'Three gaps in the log are explained. The rest are marked "to follow."' }, effects: { trust: 2, mind: -5 }, setFlags: ['director.audit_open', 'director.finding_gaps'] },
        { p: 45, text: { ko: '일지와 장부의 날짜가 서로 어긋남이 발견됨.', en: 'The dates in the log and the ledger do not agree.' }, effects: { trust: -7, mind: -6 }, setFlags: ['director.audit_open', 'director.finding_dates', 'watched'] },
      ] },
      { id: 'stall', label: { ko: '서류 정리를 이유로 지연시킨다', en: 'Stall for "document organization"' }, outcomes: [
        { p: 50, text: { ko: '사흘을 벎. 감사관들은 사흘 동안 식당 메뉴만 평가함.', en: 'Three days gained. The auditors spend them grading the cafeteria.' }, effects: { mind: 4, trust: -4 }, setFlags: ['director.audit_open', 'director.finding_delay'] },
        { p: 50, text: { ko: '지연 사실이 감사 보고서의 첫 문단에 오름.', en: 'The delay appears in the first paragraph of the audit report.' }, effects: { trust: -10, mind: -3 }, setFlags: ['director.audit_open', 'director.finding_delay', 'reprimanded'] },
      ] },
    ],
  },
  ...AUDIT_VERDICTS,
  {
    id: 'director.press_followup', kind: 'major', roles: ['director'], weight: 12, once: true, sources: [],
    when: { flags: ['director.press_watching'] },
    title: { ko: '기자의 재방문', en: 'The Reporter Returns' },
    text: {
      ko: '지난번의 기자가 정문에 나타남. 손에는 정전 당일의 {{5|기지 외부 감시 영상 사본}}이 들려 있음.',
      en: 'The same reporter appears at the main gate, holding {{5|a copy of the Site\'s exterior surveillance footage}} from the night of the blackout.',
    },
    choices: [
      { id: 'meet', label: { ko: '직접 만나 설득한다', en: 'Meet and persuade' }, outcomes: [
        { p: 55, text: { ko: '한 시간의 면담 끝에 기자가 원고를 철회함. 커피 값은 이사관실이 지불함.', en: 'After an hour, the reporter withdraws the piece. The office pays for the coffee.' }, effects: { trust: 6, mind: 2 }, clearFlags: ['director.press_watching'] },
        { p: 45, text: { ko: '기자는 면담 내용을 녹음해 두었음. 녹음은 기억소거 대상에서 빠져 있었음.', en: 'The reporter recorded the meeting. The recording was missed in the amnestic sweep.' }, effects: { trust: -8, mind: -8 }, clearFlags: ['director.press_watching'], setFlags: ['reprimanded'] },
      ] },
      { id: 'legal', label: { ko: '법무팀에 맡긴다', en: 'Hand it to the legal team' }, outcomes: [
        { p: 70, text: { ko: '법무팀이 보도를 지연시킴. 기자는 다른 취재로 옮겨 감.', en: 'Legal delays the story. The reporter moves on to something else.' }, effects: { trust: 2, mind: 3 }, clearFlags: ['director.press_watching'] },
        { p: 30, text: { ko: '법무팀의 서한이 오히려 기사 소재가 됨.', en: 'Legal\'s letter becomes the basis of a new article.' }, effects: { trust: -8, mind: -4 }, clearFlags: ['director.press_watching'], setFlags: ['watched'] },
      ] },
    ],
  },
  {
    id: 'director.erasure_order', kind: 'major', roles: ['director'], weight: 2, once: true, sources: [],
    title: { ko: '정리 대상 문서', en: 'Document for Disposal' },
    text: {
      ko: '결재함에 "{id:을} 포함한 {site} 이사관 기록 정리" 서류가 있음. 발신란은 비어 있고, 결재자 서명란에는 이미 {id:이} 서명한 것으로 되어 있음.',
      en: 'The tray holds a file titled "Disposal of Director records, {id}, {site}." The sender field is blank. The approval line already bears {id}\'s signature.',
    },
    choices: [
      { id: 'cancel', label: { ko: '서류를 반려한다', en: 'Return the file' }, outcomes: [
        { p: 60, text: { ko: '서류는 사라짐. 서명이 누구 것이었는지는 확인되지 않음.', en: 'The file vanishes. No one confirms whose signature it was.' }, effects: { mind: -6, trust: -3 } },
        { p: 40, text: { ko: '반려 서류는 사라짐. 다음 날 비서실의 명패 한 장이 비어 있음.', en: 'The returned file vanishes. The next morning a nameplate in the front office is blank.' }, effects: { mind: -12 } },
      ] },
      { id: 'sign', label: { ko: '서명을 확인하고 넘긴다', en: 'Confirm the signature' }, outcomes: [
        { p: 45, text: { ko: '이사관 기록이 문서고에서 사라짐. 이후 서류의 서명란은 모두 비어 있음.', en: 'The Director records leave the archive. Every later signature field is blank.' }, end: 'ERASED' },
        { p: 55, text: { ko: '아무 일도 일어나지 않음. 서류는 "처리 완료"로 표시됨.', en: 'Nothing happens. The file is marked "Processed."' }, effects: { mind: -8, trust: -4 } },
      ] },
    ],
  },
];
