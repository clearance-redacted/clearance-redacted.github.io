// 사건: researcher (CC BY-SA 3.0)

/**
 * 봉인 시료의 빈틈 선택지(세 사건이 같이 쓴다). mark가 있으면 모든 결과에 그 표시를 남겨,
 * 다음 빈틈이 앞선 사건을 짚는 문장으로 나오게 한다. 첫 사건(researcher.seal_gap)의 결과 순서는 바꾸지 않는다(보관소가 위치로 참조).
 * @param {string | null} mark
 * @returns {import('../../src/engine/types.js').Choice[]}
 */
function sealChoices(mark) {
  /** @type {import('../../src/engine/types.js').Choice[]} */
  const choices = [
    { id: 'fix_gloved', label: { ko: '장갑으로 바로잡는다', en: 'Fix it with a glove' }, outcomes: [
      { p: 60, text: { ko: '밀봉이 맞춰짐. 장갑은 폐기 처리됨. 아무 일도 없었음.', en: 'Seal realigned. Glove discarded. Nothing happened.' },
        effects: { exposure: 6, trust: 3 } },
      { p: 25, text: { ko: '장갑 표면에 미세한 변색이 생김. 오염 제거 절차가 두 번 진행됨.', en: 'The glove surface discolors faintly. Decontamination is run twice.' },
        effects: { exposure: 18, mind: -5 } },
      { p: 15, text: { ko: '접촉 부위의 스펙트럼이 시료와 일치함. 변칙 개체 재분류 심의가 개시됨.', en: 'The contact site matches the sample spectrum. Reclassification proceedings begin.' },
        end: 'ANOMALIZED' } ] },
    { id: 'report_it', label: { ko: '절차대로 보고한다', en: 'Report it by procedure' }, outcomes: [
      { p: 100, text: { ko: '사흘 뒤 점검조가 도착함. 밀봉은 그동안 아무 일 없이 유지됨.', en: 'The inspection team arrives three days later. The seal held the whole time.' },
        effects: { trust: 5, mind: -3 } } ] },
    { id: 'call_colleague', label: { ko: '동료를 불러 함께 본다', en: 'Call a colleague to look' }, outcomes: [
      { p: 70, text: { ko: '동료가 "이건 보고하는 게 낫겠음"이라고 함. 둘이 함께 서명함.', en: 'The colleague says "better report this." Both sign.' },
        effects: { trust: 4, mind: 3 } },
      { p: 30, text: { ko: '동료도 장갑을 끼고 손을 얹음. 합의 사항임. 노출 수치가 나란히 올라감.', en: 'The colleague puts on a glove and joins in. Mutual agreement. Both exposure readings rise.' },
        effects: { exposure: 12, mind: -3 } } ] },
  ];
  if (mark) for (const c of choices) for (const o of c.outcomes) o.setFlags = [...(o.setFlags ?? []), mark];
  return choices;
}

/** @type {import('../../src/engine/types.js').EventDef[]} */
export const EVENTS = [
  // ───────────── 소사건 ─────────────
  { id: 'researcher.coffee_machine', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '휴게실 커피 머신이 새것으로 교체됨. 처음으로 커피 맛이 남.', en: 'The break-room coffee machine is replaced. The coffee tastes like coffee. Maintenance logs a deviation.' },
    outcomes: [{ p: 100, effects: { mind: 3 } }] },
  { id: 'researcher.triplicate_form', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '시료 반출 신청서를 3부 작성함. 결재선에 이름이 열한 개 올라감.', en: 'Sample transfer request filed in triplicate. The approval chain lists eleven names, two of them retired.' },
    outcomes: [{ p: 70, effects: { mind: -2 } }, { p: 30, effects: { trust: 2 } }] },
  { id: 'researcher.paper_cleared', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '논문 초안이 내부 심사를 통과함. 심사평: "수정 불필요. 제목만 수정."', en: 'Draft paper clears internal review. Reviewer comment: "No changes needed except the title."' },
    outcomes: [{ p: 100, effects: { mind: 4, trust: 2 } }] },
  { id: 'researcher.decon_cycle', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '정기 오염 제거 절차를 이수함. 소독약 냄새가 이틀간 남음.', en: 'Completes the routine decontamination cycle. The disinfectant smell stays for two days.' },
    outcomes: [{ p: 100, effects: { exposure: -4 } }] },
  { id: 'researcher.budget_denied', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '장비 예산 증액 요청이 반려됨. 사유란에는 "사유 불충분"이라고만 적힘.', en: 'Equipment budget increase denied. The reason field reads "insufficient reason."' },
    outcomes: [
      { p: 70, text: { ko: '다시 올린 요청은 "사유 과다"로 반려됨. 신청 횟수가 평정에 남음.', en: 'The resubmission is denied for "excessive reason." The number of attempts goes on file.' }, effects: { trust: -2 } },
      { p: 30, text: { ko: '기존 장비로 실험을 마친 일이 "예산 절감" 사례로 공유됨.', en: 'Finishing the work on existing equipment is circulated as a "cost saving" example.' }, effects: { trust: 2, mind: 1 } } ] },
  { id: 'researcher.peer_review', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '동료 평가서가 도착함. 장점란은 "출근이 성실함"으로 끝남.', en: 'Peer evaluation arrives. The strengths section ends at "punctual."' },
    outcomes: [{ p: 50, effects: { mind: -2 } }, { p: 50, effects: { mind: 3 } }] },
  { id: 'researcher.cafeteria_special', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '구내식당 특선의 주재료는 {{1|지하 3층 냉동고}}에서 옴. 맛은 무난함.', en: 'The cafeteria special is sourced from {{1|the sub-level 3 freezer}}. Taste: acceptable.' },
    outcomes: [{ p: 100, effects: { mind: 2 } }] },
  { id: 'researcher.label_handwriting', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '시료 라벨의 필체가 세 종류임. 작성자는 한 명뿐임.', en: 'Sample labels show three handwriting styles. Only one person has labelled samples this month.' },
    outcomes: [{ p: 60, effects: { mind: -1 } }, { p: 40, effects: { exposure: 1 } }] },
  { id: 'researcher.leave_granted', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '밀린 휴가가 승인됨. 사흘간 기지 밖 공기를 마심.', en: 'Accrued leave approved. Three days of air from outside the facility.' },
    outcomes: [{ p: 100, effects: { mind: 5, exposure: -2 } }] },
  { id: 'researcher.lunch_confession', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '점심 때 동료가 지난 실험의 실패담을 털어놓음. 둘 다 웃음.', en: 'At lunch a colleague describes last year\'s failed experiment in detail. Both laugh.' },
    outcomes: [{ p: 100, effects: { mind: 3 } }] },
  { id: 'researcher.night_shift', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '야간 관찰 당번이 겹침. 자동 판매기 커피가 세 번째로 떨어짐.', en: 'Back-to-back overnight observation shifts. The vending machine runs out of coffee for the third time.' },
    outcomes: [{ p: 100, effects: { mind: -2, health: -2 } }] },
  { id: 'researcher.cell_gauge', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '{{2|격리실 B-4}} 점검 중 계측기 바늘이 한 칸 흔들림. 원인 불명.', en: 'During a check of {{2|Cell B-4}}, a gauge needle moves one notch. Cause unknown.' },
    outcomes: [{ p: 100, effects: { exposure: 2 } }] },
  { id: 'researcher.reagent_count', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '시약 재고 실사 결과 장부보다 병이 하나 많음. 아무도 책임지려 하지 않음.', en: 'Reagent audit finds one more bottle than the ledger lists. No one wants to be responsible for it.' },
    outcomes: [{ p: 100 }] },
  { id: 'researcher.conference_cancelled', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '학회 출장이 취소됨. 출장비는 "해당 없음"으로 처리됨.', en: 'Conference trip cancelled. Travel costs filed under "not applicable."' },
    outcomes: [{ p: 100, effects: { mind: -1 } }] },
  { id: 'researcher.new_intern', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '신입 연구원이 배정됨. 첫 질문은 "화장실이 어디입니까"임.', en: 'A new junior researcher is assigned. First question: "Where are the restrooms?"' },
    outcomes: [{ p: 100, effects: { mind: 2 } }] },
  { id: 'researcher.counseling', kind: 'minor', roles: ['researcher'], weight: 10, once: false, sources: [],
    text: { ko: '정기 심리 상담에서 "요즘 잠은 잘 자느냐"는 질문을 받음. 3분 만에 끝남.', en: 'Routine counseling session. One question: "Sleeping well?" It lasts three minutes.' },
    outcomes: [{ p: 100, effects: { mind: 4 } }] },
  { id: 'researcher.infirmary_followup', kind: 'minor', roles: ['researcher'], when: { flags: ['injured'] }, weight: 20, once: false, sources: [],
    text: { ko: '의무실 경과 관찰이 끝남. 판정은 "일상 업무 복귀 가능"임.', en: 'Infirmary follow-up complete. Ruling: fit to return to regular duties.' },
    outcomes: [{ p: 100, effects: { health: 5 }, clearFlags: ['injured'] }] },
  { id: 'researcher.reprimand_lapse', kind: 'minor', roles: ['researcher'], when: { flags: ['reprimanded'] }, weight: 15, once: false, sources: [],
    text: { ko: '경고 기록의 보존 기간이 만료됨. 파일은 보관소로 이관됨.', en: 'The reprimand reaches the end of its retention period. The file moves to the archive.' },
    outcomes: [{ p: 100, effects: { trust: 2, mind: 2 }, clearFlags: ['reprimanded'] }] },
  { id: 'researcher.watcher_in_hall', kind: 'minor', roles: ['researcher'], when: { flags: ['watched'] }, weight: 15, once: false, sources: [],
    text: { ko: '복도에서 낯선 감사 요원과 자주 마주침. 서로 인사는 하지 않음.', en: 'An unfamiliar auditor keeps passing {name} in the corridor. Neither says hello.' },
    outcomes: [{ p: 70, effects: { mind: -2 } }, { p: 30, effects: { trust: 2 }, clearFlags: ['watched'] }] },
  { id: 'researcher.old_lab_habits', kind: 'minor', roles: ['researcher'], when: { backgrounds: ['pharma'] }, weight: 10, once: false, sources: [],
    text: { ko: '시약 라벨의 유효기간 오기를 발견함. 제약 회사 시절 버릇이 소장에게 칭찬받음.', en: 'Catches an expiry-date typo on a reagent label. Pharma-industry habits earn a nod from the lab chief.' },
    outcomes: [{ p: 100, effects: { trust: 3 } }] },

  // ───────────── 큰 사건 ─────────────
  { id: 'researcher.unlogged_experiment', kind: 'major', roles: ['researcher'], weight: 12, once: false, sources: [],
    title: { ko: '미승인 실험', en: 'Unlogged Experiment' },
    text: { ko: '{{2|3번 보관함}}의 시료가 반응하기 시작함. 정식 승인에는 6주가 걸리나, 지금 시험하면 5분이면 됨. 아무도 보고 있지 않음.', en: 'The sample in {{2|Locker 3}} starts to react. Formal approval takes six weeks. Testing it now takes five minutes. No one is watching.' },
    choices: [
      { id: 'run_now', label: { ko: '지금 시험한다', en: 'Run the test now' }, outcomes: [
        { p: 45, adj: [{ if: { traits: ['curious'] }, add: 10 }], text: { ko: '예상 밖의 반응 패턴이 확인됨. 기록에는 "우연한 관찰"로 남김.', en: 'An unexpected reaction pattern is confirmed. Logged as "incidental observation."' },
          effects: { mind: 5, exposure: 5 }, setFlags: ['researcher.project'] },
        { p: 35, text: { ko: '시료가 측정 범위를 벗어남. 장비는 문제없다고 표시됨.', en: 'The reading goes off the scale. The equipment reports no problem.' },
          effects: { exposure: 14, mind: -8 } },
        { p: 20, text: { ko: '용기가 터져 손목에 열상. 사고 보고서와 경고 처분이 접수됨.', en: 'The vessel bursts and cuts a wrist. An incident report and a reprimand follow.' },
          effects: { health: -12, trust: -6 }, setFlags: ['injured', 'reprimanded'] } ] },
      { id: 'file_request', label: { ko: '승인을 신청한다', en: 'File for approval' }, outcomes: [
        { p: 55, text: { ko: '신청서가 접수됨. 6주 뒤 조건부 승인이 나옴. 조건은 "안전하게 할 것"임.', en: 'Request accepted. Six weeks later, conditional approval arrives. The condition: "be safe."' },
          effects: { trust: 5, mind: -2 }, setFlags: ['researcher.project'] },
        { p: 45, text: { ko: '신청서가 반려됨. 사유: 양식 개정 전 버전 사용.', en: 'Request rejected. Reason: used the pre-revision form.' },
          effects: { trust: 1, mind: -5 } } ] },
      { id: 'leave_it', label: { ko: '보류하고 퇴근한다', en: 'Shelve it and go home' }, outcomes: [
        { p: 100, text: { ko: '시료는 내일도 그 자리에 있을 것임. 오늘 저녁은 따뜻한 식사를 함.', en: 'The sample will still be there tomorrow. Tonight there is a warm meal.' },
          effects: { mind: 6 } } ] } ] },

  { id: 'researcher.project_review', kind: 'major', roles: ['researcher'], when: { flags: ['researcher.project'] }, weight: 18, once: false, sources: [],
    title: { ko: '연구 중간 보고', en: 'Interim Project Report' },
    text: { ko: '진행 중인 연구의 중간 보고 시기임. 결과는 쓸 만하나 {{3|재현 실험 한 건}}이 아직 안 끝남. 소장은 이번 분기 안에 성과를 올리기를 원함.', en: 'An interim report is due on {name}\'s project. The results are usable, but {{3|one replication run}} is unfinished. The lab chief wants a result this quarter.' },
    choices: [
      { id: 'submit_now', label: { ko: '지금 제출한다', en: 'Submit as is' }, outcomes: [
        { p: 55, adj: [{ if: { traits: ['lucky'] }, add: 10 }], text: { ko: '보고서가 우수 사례로 선정됨. 보안 등급 상향이 결재됨.', en: 'The report is selected as a model case. A clearance upgrade is signed off.' },
          effects: { trust: 10, mind: 5, clearance: 1 }, setFlags: ['commended'], clearFlags: ['researcher.project'] },
        { p: 45, text: { ko: '재현 실험이 실패함. 보고서는 회수되고 경위서가 요구됨.', en: 'The replication fails. The report is recalled and a statement is required.' },
          effects: { trust: -10, mind: -6 }, setFlags: ['reprimanded'], clearFlags: ['researcher.project'] } ] },
      { id: 'finish_first', label: { ko: '재현 실험을 마치고 제출한다', en: 'Finish the replication first' }, outcomes: [
        { p: 70, text: { ko: '결과가 재현됨. 제출은 한 달 늦었으나 논문 한 편이 나옴.', en: 'The result replicates. Submission is a month late, but yields one paper.' },
          effects: { trust: 6, mind: 4 }, clearFlags: ['researcher.project'] },
        { p: 30, text: { ko: '재현 중 이상이 발견되어 연구가 종료됨. 이상 내용은 기록에서 제외됨.', en: 'An anomaly turns up during replication and the project is closed. The anomaly is excluded from the record.' },
          effects: { exposure: 8, mind: -3, trust: 2 }, clearFlags: ['researcher.project'] } ] } ] },

  { id: 'researcher.project_overheat', kind: 'major', roles: ['researcher'], when: { flags: ['researcher.project'] }, weight: 12, once: false, sources: [],
    title: { ko: '장비 과열', en: 'Equipment Overheat' },
    text: { ko: '연구 장비의 온도가 한계치에 근접함. 냉각 밸브는 {{1|가동 중인 챔버 바로 옆}}에 있음. 경보는 아직 울리지 않음.', en: 'Project equipment nears its thermal limit. The cooling valve sits {{1|right beside the active chamber}}. The alarm has not yet sounded.' },
    choices: [
      { id: 'shutdown', label: { ko: '즉시 가동을 중단한다', en: 'Shut it all down' }, outcomes: [
        { p: 100, text: { ko: '장비가 정지됨. 연구는 중단되나 기록은 보존됨. 소장은 "판단이 적절했음"이라 평함.', en: 'Equipment halted. The project stops but the data survives. The lab chief calls the decision "appropriate."' },
          effects: { trust: 5, mind: -3 }, clearFlags: ['researcher.project'] } ] },
      { id: 'reach_valve', label: { ko: '밸브를 직접 돌린다', en: 'Turn the valve by hand' }, outcomes: [
        { p: 55, text: { ko: '밸브 조작 성공. 온도는 안정됨. 연구는 이어짐.', en: 'Valve turned. Temperature stabilizes. The project continues.' },
          effects: { trust: 8, mind: 3 } },
        { p: 33, text: { ko: '증기에 손과 팔 일부를 데임. 응급 처치 후 업무 복귀가 승인됨.', en: 'Steam scalds a hand and forearm. Returned to duty after first aid.' },
          effects: { health: -14, trust: 4 }, setFlags: ['injured'] },
        { p: 12, text: { ko: '챔버 파손 후 생체 신호 소실 확인. 사고 원인은 "냉각 불량"으로 기재됨.', en: 'Chamber failure. Loss of vital signs confirmed. Cause of incident entered as "cooling fault."' },
          end: 'DECEASED' } ] } ] },

  { id: 'researcher.anomaly_interview', kind: 'major', roles: ['researcher'], weight: 12, once: false, sources: [],
    title: { ko: '변칙 개체 면담', en: 'Subject Interview' },
    text: { ko: '수용 중인 SCP-████와 면담이 잡힘. 개체는 질문 목록을 사전에 요구했고, 목록은 열두 개임. 열세 번째 질문은 {{3|면담관이 직접}} 정함.', en: 'An interview is scheduled with SCP-████. It asked for the question list in advance: twelve items. The thirteenth is {{3|up to the interviewer}}.' },
    choices: [
      { id: 'by_list', label: { ko: '목록대로 질문한다', en: 'Stick to the list' }, outcomes: [
        { p: 80, text: { ko: '면담이 무사히 끝남. 개체는 마지막에 "수고하셨습니다"라고 함.', en: 'Interview ends without incident. The subject says "thank you for your time."' },
          effects: { trust: 4, mind: 2 } },
        { p: 20, text: { ko: '답변이 전부 질문보다 한 줄 먼저 나옴. 면담관은 휴식을 권고받음.', en: 'Every answer arrives one line before the question. The interviewer is advised to rest.' },
          effects: { mind: -8, exposure: 4 } } ] },
      { id: 'off_script', label: { ko: '목록 밖의 질문을 한다', en: 'Ask something off-list' }, outcomes: [
        { p: 45, adj: [{ if: { traits: ['curious'] }, add: 8 }], text: { ko: '개체가 처음으로 대답을 길게 함. 내용은 보안 처리되고 연구원에게는 요약만 전달됨.', en: 'The subject answers at length for the first time. The content is classified; only a summary comes back.' },
          effects: { trust: 8, exposure: 8 }, setFlags: ['watched'] },
        { p: 55, text: { ko: '개체가 연구원의 어릴 적 별명을 정확히 말함. 이후 사흘간 잠을 설침.', en: 'The subject states the researcher\'s childhood nickname exactly. Three nights of poor sleep follow.' },
          effects: { mind: -12, exposure: 10 } } ] },
      { id: 'postpone', label: { ko: '면담을 연기한다', en: 'Postpone the interview' }, outcomes: [
        { p: 100, text: { ko: '연기 신청이 수리됨. 개체는 "기다리겠음"이라고 답함. 일정은 다음 분기로 넘어감.', en: 'Postponement approved. The subject replies "will wait." Rescheduled to next quarter.' },
          effects: { mind: 2, trust: -2 } } ] } ] },

  { id: 'researcher.seal_gap', kind: 'major', roles: ['researcher'], when: { notFlags: ['researcher.seal_seen'] }, weight: 10, once: false, sources: [],
    title: { ko: '봉인 시료의 빈틈', en: 'Gap in the Seal' },
    text: { ko: '시료 용기의 밀봉이 {{3|0.2mm}} 어긋나 있음. 장갑을 낀 손으로 바로잡을 수 있음. 정식 보고 절차에는 사흘이 걸림.', en: 'The seal on a sample vessel is off by {{3|0.2 mm}}. A gloved hand could straighten it. Formal reporting takes three days.' },
    choices: sealChoices('researcher.seal_seen') },
  // 두 번째부터는 앞선 빈틈을 짚어, 반복 자체가 단서가 되게 한다(같은 선택지).
  { id: 'researcher.seal_gap_again', kind: 'major', roles: ['researcher'], when: { flags: ['researcher.seal_seen'], notFlags: ['researcher.seal_twice'] }, weight: 10, once: false, sources: [],
    title: { ko: '다시 어긋난 밀봉', en: 'The Seal, Again' },
    text: { ko: '지난번과 같은 규격의 용기에서 밀봉이 다시 {{3|0.2mm}} 어긋나 있음. 이번에도 장갑으로 바로잡을 수 있고, 정식 보고에는 사흘이 걸림.', en: 'A vessel of the same spec as last time has its seal off by {{3|0.2 mm}} again. A gloved hand could fix it again. Formal reporting still takes three days.' },
    choices: sealChoices('researcher.seal_twice') },
  { id: 'researcher.seal_gap_more', kind: 'major', roles: ['researcher'], when: { flags: ['researcher.seal_twice'] }, weight: 8, once: false, sources: [],
    title: { ko: '세 번째 빈틈', en: 'A Third Gap' },
    text: { ko: '같은 규격의 용기에서 세 번째로 밀봉이 {{3|0.2mm}} 어긋남. 어긋난 방향도 앞의 두 번과 같음. 보고 절차는 여전히 사흘임.', en: 'A third vessel of the same spec, its seal off by {{3|0.2 mm}}. It has shifted the same way as the last two. Reporting still takes three days.' },
    choices: sealChoices(null) },

  { id: 'researcher.promotion_board', kind: 'major', roles: ['researcher'], when: { clearance: { max: 3 }, stats: { trust: { min: 50 } } }, weight: 10, once: false, sources: [],
    title: { ko: '승진 심사', en: 'Promotion Board' },
    text: { ko: '정기 승진 심사에 이름이 오름. 발표 시간은 10분이며, 심사위원 세 명 중 한 명은 {{2|제3 연구동 담당관}}임. 발표 자료는 41장임.', en: '{name} is on the promotion board list. Ten minutes to present. One of three panelists is {{2|the Research Wing 3 supervisor}}. The slide deck is forty-one slides.' },
    choices: [
      { id: 'present', label: { ko: '성과를 발표한다', en: 'Present your results' }, outcomes: [
        { p: 50, adj: [{ if: { traits: ['calm'] }, add: 10 }], text: { ko: '승진이 의결됨. 인사 발령서에는 서명란이 네 개 있으며 모두 채워짐.', en: 'Promotion approved. The appointment order has four signature lines. All are filled.' },
          effects: { trust: 8, mind: 5, clearance: 1 } },
        { p: 50, text: { ko: '심사위원 한 명이 발표 중 졸음. 결과는 "다음 기회에"임.', en: 'One panelist dozes off mid-presentation. Result: "next time."' },
          effects: { trust: -3, mind: -4 } } ] },
      { id: 'cut_slides', label: { ko: '슬라이드를 줄여 간략히 한다', en: 'Cut the deck down' }, outcomes: [
        { p: 35, text: { ko: '간결함이 호평받음. 승진이 의결됨. 슬라이드는 12장으로 정리됨.', en: 'Brevity is praised. Promotion approved. The deck is down to twelve slides.' },
          effects: { trust: 6, mind: 4, clearance: 1 } },
        { p: 65, text: { ko: '무난히 끝남. 의견란에는 "성실함"이라고만 적힘.', en: 'Passes without comment. The remarks field reads "diligent."' },
          effects: { trust: 2, mind: 1 } } ] },
      { id: 'defer', label: { ko: '심사를 다음 분기로 미룬다', en: 'Defer to next quarter' }, outcomes: [
        { p: 100, text: { ko: '연기 신청이 접수됨. 41장짜리 자료는 그대로 서랍에 들어감.', en: 'Deferral filed. The forty-one slides go back into the drawer, unchanged.' },
          effects: { mind: 4 } } ] } ] },

  { id: 'researcher.commendation', kind: 'major', roles: ['researcher'], when: { flags: ['commended'], clearance: { max: 3 } }, weight: 25, once: false, sources: [],
    title: { ko: '표창 수여식', en: 'Commendation Ceremony' },
    text: { ko: '표창 수여식이 열림. 공로 내용은 {{2|해당 시설 보안 규정}}에 따라 낭독이 생략됨. 상품은 머그잔임.', en: 'A commendation ceremony is held. Under {{2|facility security rules}}, the citation is not read aloud. The prize is a mug.' },
    choices: [
      { id: 'accept', label: { ko: '수상하고 인사말을 한다', en: 'Accept and say a few words' }, outcomes: [
        { p: 100, text: { ko: '박수가 짧게 이어짐. 표창과 함께 보안 등급 상향 서류가 전달됨.', en: 'Applause is brief. The commendation comes with clearance upgrade paperwork.' },
          effects: { trust: 8, mind: 5, clearance: 1 }, clearFlags: ['commended'] } ] },
      { id: 'credit_team', label: { ko: '공을 팀에 돌린다', en: 'Credit the team' }, outcomes: [
        { p: 100, text: { ko: '팀원 전원이 머그잔을 받음. 상향 서류는 팀 명의로 접수됨. 개인 승진은 보류됨.', en: 'Everyone on the team gets a mug. The upgrade paperwork is filed under the team name. No personal promotion.' },
          effects: { trust: 10, mind: 6 }, clearFlags: ['commended'] } ] } ] },

  { id: 'researcher.data_discrepancy', kind: 'major', roles: ['researcher'], when: { clearance: { min: 3 } }, weight: 12, once: false, sources: [],
    title: { ko: '수치 불일치', en: 'Numbers Do Not Match' },
    text: { ko: '지난 실험 수치 하나가 장부와 맞지 않음. 고치면 {{3|논문 전체}}를 다시 써야 함. 아직 아무도 모름.', en: 'One figure from last experiment does not match the ledger. Correcting it means rewriting {{3|the entire paper}}. No one else knows yet.' },
    choices: [
      { id: 'quiet_fix', label: { ko: '조용히 수정한다', en: 'Quietly correct it' }, outcomes: [
        { p: 50, text: { ko: '수정본이 문제없이 통과됨. 서랍의 초안은 파쇄됨.', en: 'The corrected version passes. The old draft is shredded.' },
          effects: { mind: -5, trust: 2 } },
        { p: 30, text: { ko: '감사에서 수정 이력이 확인됨. 보안 등급이 한 단계 하향되고 경고가 기록됨.', en: 'An audit finds the edit history. Clearance is lowered one level and a reprimand is filed.' },
          effects: { trust: -15, mind: -6, clearance: -1 }, setFlags: ['reprimanded'] },
        { p: 20, text: { ko: '수정본이 반려됨. 이유는 "서식 오류"뿐임. 다시 제출함.', en: 'Corrected version rejected for "format error" only. Resubmitted.' },
          effects: { trust: -4, mind: -3 } } ] },
      { id: 'self_report', label: { ko: '스스로 보고한다', en: 'Report it yourself' }, outcomes: [
        { p: 70, text: { ko: '경위서 제출로 마무리됨. 경고가 남으나 논문은 정정본으로 처리됨.', en: 'Closed with a written statement. A reprimand stays on file; the paper is reissued as a correction.' },
          effects: { trust: 6, mind: -2 }, setFlags: ['reprimanded'] },
        { p: 30, text: { ko: '정직 사례로 사내 소식지에 실림. 소식지 제목은 "실수는 인간적임"임.', en: 'Featured in the staff newsletter as an honesty case. Headline: "Mistakes Are Human."' },
          effects: { trust: 10, mind: 4 }, setFlags: ['commended'] } ] },
      { id: 'ask_peer', label: { ko: '동료와 먼저 상의한다', en: 'Talk to a peer first' }, outcomes: [
        { p: 100, text: { ko: '동료는 "나도 작년에 비슷했음"이라 함. 결론은 나지 않았으나 마음이 가벼워짐.', en: 'The peer says "same thing happened to me last year." No conclusion, but the load feels lighter.' },
          effects: { mind: 4, trust: -2 } } ] } ] },

  { id: 'researcher.audit_visit', kind: 'major', roles: ['researcher'], when: { flags: ['reprimanded'] }, weight: 20, once: false, sources: [],
    title: { ko: '정기 감사', en: 'Scheduled Audit' },
    text: { ko: '감사관이 연구실을 방문함. 경고 기록 건으로 면담이 잡힘. 감사관의 서류 가방은 {{1|연구실 열쇠 보관함}}만큼 큼.', en: 'An auditor visits the lab to discuss the file on {name}\'s reprimand. The auditor\'s briefcase is as big as {{1|the lab key cabinet}}.' },
    choices: [
      { id: 'cooperate', label: { ko: '성실히 협조한다', en: 'Cooperate fully' }, outcomes: [
        { p: 80, text: { ko: '감사가 종료됨. 경고는 "해소"로 변경됨. 감사관이 커피를 한 잔 얻어 마시고 감.', en: 'Audit closed. The reprimand is marked "resolved." The auditor leaves after a free cup of coffee.' },
          effects: { trust: 8, mind: 3 }, clearFlags: ['reprimanded'] },
        { p: 20, text: { ko: '감사는 끝났으나 추가 서류 7종이 요구됨.', en: 'Audit ends, but seven additional documents are requested.' },
          effects: { trust: 2, mind: -5 } } ] },
      { id: 'stall', label: { ko: '서류 정리를 이유로 미룬다', en: 'Stall for "paperwork"' }, outcomes: [
        { p: 60, text: { ko: '일정이 다음 분기로 연기됨. 감사관은 메모를 남기고 떠남.', en: 'Rescheduled to next quarter. The auditor leaves a note.' },
          effects: { trust: -5, mind: 2 }, setFlags: ['watched'] },
        { p: 40, text: { ko: '지연 사유가 부적절하다고 판단됨. 보안 등급 하향이 결재됨.', en: 'The delay is judged inappropriate. A clearance downgrade is signed off.' },
          effects: { trust: -12, mind: -4, clearance: -1 } } ] } ] },

  { id: 'researcher.reagent_spill', kind: 'major', roles: ['researcher'], weight: 12, once: false, sources: [],
    title: { ko: '시약 유출', en: 'Reagent Spill' },
    text: { ko: '냉각 배관이 터져 {{3|무색의 용액}}이 바닥에 번짐. 비상 샤워기는 반대편 벽에 있음. 용액은 아직 무해한 것으로 추정됨.', en: 'A cooling line bursts and {{3|a clear solution}} spreads over the floor. The emergency shower is on the far wall. It is presumed harmless for now.' },
    choices: [
      { id: 'valve_first', label: { ko: '밸브부터 잠근다', en: 'Close the valve first' }, outcomes: [
        { p: 60, text: { ko: '유출이 멈춤. 바지 밑단 말고는 피해 없음. 청소 담당이 감사 인사를 받음.', en: 'Leak stopped. Only trouser hems are affected. Facilities receives a thank-you note.' },
          effects: { trust: 8, mind: 2 }, setFlags: ['commended'] },
        { p: 40, text: { ko: '미끄러져 손목을 삠. 의무실에서 압박 붕대와 사고 양식을 받음.', en: 'Slips and sprains a wrist. The infirmary issues a bandage and an incident form.' },
          effects: { health: -9, trust: 6 }, setFlags: ['injured'] } ] },
      { id: 'evacuate', label: { ko: '즉시 대피한다', en: 'Evacuate at once' }, outcomes: [
        { p: 100, text: { ko: '구역이 봉쇄됨. 용액은 물로 판명됨. 대피 기록이 모범 사례로 분류됨.', en: 'Area sealed off. The solution turns out to be water. The evacuation log is filed as an example of procedure.' },
          effects: { trust: 3, mind: -3, exposure: 2 } } ] },
      { id: 'sound_alarm', label: { ko: '경보만 누르고 지켜본다', en: 'Hit the alarm and watch' }, outcomes: [
        { p: 70, text: { ko: '경보 후 대응팀이 5분 만에 도착함. 현장 지휘는 대응팀이 맡음.', en: 'The response team arrives five minutes after the alarm and takes command.' },
          effects: { trust: 1, mind: 1 } },
        { p: 30, text: { ko: '용액이 신발 밑창을 변색시킴. 오염 제거와 구두 폐기 신청서가 뒤따름.', en: 'The solution discolors a shoe sole. Decontamination and a shoe disposal form follow.' },
          effects: { exposure: 8, mind: -3 } } ] } ] },

  { id: 'researcher.outside_offer', kind: 'major', roles: ['researcher'], weight: 8, once: true, sources: [],
    title: { ko: '외부 조직의 제안', en: 'An Offer from Outside' },
    text: { ko: '학회장에서 외부 조직 관계자가 명함을 건넴. 연구비 세 배, 보고 의무 없음. 명함에는 전화번호만 적혀 있음.', en: 'At a conference an outside organization representative hands {name} a card. Triple the research budget, no reporting duties. The card has only a phone number.' },
    choices: [
      { id: 'call', label: { ko: '번호로 전화해 본다', en: 'Call the number' }, outcomes: [
        { p: 40, adj: [{ if: { stats: { trust: { max: 35 } } }, add: 20 }], text: { ko: '사직서는 제출되지 않았고 연구실 사물함이 비어 있음. 이탈 처리됨.', en: 'No resignation was filed. The lab locker is empty. Recorded as desertion.' }, end: 'DESERTED' },
        { p: 35, text: { ko: '통화는 연결되지 않음. 번호는 기억에 남음. 감시 부서에 열람 통지가 가지 않기를 바람.', en: 'The call does not connect. The number stays in memory. Hopefully Surveillance has not been notified.' },
          effects: { mind: -4, trust: -4 }, setFlags: ['watched'] },
        { p: 25, text: { ko: '통화 내용이 이미 보안 부서에 전달되어 있었음. 면담이 길어짐.', en: 'The call content was already on file with Security. The meeting runs long.' },
          effects: { trust: -12, mind: -5 }, setFlags: ['watched'] } ] },
      { id: 'hand_in', label: { ko: '명함을 보안 부서에 제출한다', en: 'Hand the card to Security' }, outcomes: [
        { p: 100, text: { ko: '명함이 증거물로 접수됨. 접수증과 함께 수고 인사를 받음.', en: 'The card is logged as evidence. A receipt and a thank-you are issued.' },
          effects: { trust: 8, mind: -2 } } ] },
      { id: 'toss', label: { ko: '명함을 버린다', en: 'Throw the card away' }, outcomes: [
        { p: 90, text: { ko: '명함은 휴지통으로 들어감. 한동안 연구비가 신경 쓰임.', en: 'The card goes into the bin. The budget figure nags for a while.' },
          effects: { mind: 1 } },
        { p: 10, text: { ko: '휴지통을 비우던 직원이 명함을 신고함. 소명서가 요구됨.', en: 'A custodian emptying the bin reports the card. A statement is required.' },
          effects: { trust: -6 }, setFlags: ['watched'] } ] } ] },

  { id: 'researcher.breach_alarm', kind: 'major', roles: ['researcher'], weight: 10, once: false, sources: [],
    title: { ko: '격리 위반 경보', en: 'Containment Alarm' },
    text: { ko: '{{2|제2 시료동}}에서 격리 위반 경보가 울림. 동료 둘이 아직 안에 있음. 출입문은 수동으로 닫을 수 있음.', en: 'A containment breach alarm sounds in {{2|Sample Wing 2}}. Two colleagues are still inside. The door can be closed by hand.' },
    choices: [
      { id: 'close_door', label: { ko: '수동으로 문을 닫는다', en: 'Close the door manually' }, outcomes: [
        { p: 55, text: { ko: '문 폐쇄 확인. 동료 둘은 이미 반대편 출구로 나와 있었음. 표창이 상신됨.', en: 'Door sealed. Both colleagues were already out the other exit. A commendation is submitted.' },
          effects: { trust: 14, mind: -5 }, setFlags: ['commended'] },
        { p: 30, text: { ko: '문틀에 손이 끼어 골절됨. 폐쇄는 성공했고 동료 둘은 반대편 출구로 나옴. 사고 양식이 두 장 필요함.', en: 'A hand is caught in the doorframe and breaks. The seal holds; both colleagues leave by the far exit. Two accident forms required.' },
          effects: { health: -16, trust: 10 }, setFlags: ['injured'] },
        { p: 15, text: { ko: '폐쇄 상태 유지 중 생체 신호 소실 확인. 동료 둘은 대피를 마침. 사후 표창이 상신됨.', en: 'Loss of vital signs confirmed while the seal was held. Both colleagues completed evacuation. Posthumous commendation submitted.' }, end: 'DECEASED' } ] },
      { id: 'evacuate_all', label: { ko: '인원 확인 없이 대피한다', en: 'Evacuate without a headcount' }, outcomes: [
        { p: 100, text: { ko: '동료 둘은 무사했으나 "왜 확인하지 않았는가"가 회의 안건이 됨.', en: 'Both colleagues are fine, but "why no headcount" becomes a meeting item.' },
          effects: { trust: -10, mind: -7 } } ] },
      { id: 'call_guard', label: { ko: '경비에 연락한다', en: 'Call Security' }, outcomes: [
        { p: 100, text: { ko: '경비가 2분 뒤 도착해 문을 닫음. 동료 둘은 그 전에 대피를 마침. 연락 기록이 우수 보고로 접수됨.', en: 'Security arrives in two minutes and closes the door. Both colleagues were already out. The call log is filed as exemplary reporting.' },
          effects: { trust: 5, mind: -2 } } ] } ] },

  { id: 'researcher.stray_memo', kind: 'major', roles: ['researcher'], weight: 8, once: true, sources: [],
    title: { ko: '열람 권한 밖의 메모', en: 'Memo Above Clearance' },
    text: { ko: '복사기 트레이에 {{4|기지 평면도 수정본}}이 놓여 있음. 표지에 "열람 금지"가 찍혀 있고, 첫 줄은 이미 읽힘.', en: 'A memo labelled "do not read" sits in the copier tray: {{4|the revised site floor plan}}. The first line has already been read.' },
    choices: [
      { id: 'keep_reading', label: { ko: '계속 읽는다', en: 'Keep reading' }, outcomes: [
        { p: 50, text: { ko: '지하층 구조에 대한 내용임. 이해하지 못했으나 이해했다는 기분은 듦.', en: 'It concerns the underground layout. None of it makes sense, though it feels as if it does.' },
          effects: { exposure: 6, mind: -6 }, setFlags: ['watched'] },
        { p: 50, text: { ko: '표지만 "열람 금지"고 내용은 구내식당 배치도였음. 담당자 실수로 기록됨.', en: 'Only the cover said "do not read"; the content is a cafeteria seating chart. Logged as a clerical error.' },
          effects: { mind: 3 } } ] },
      { id: 'put_back', label: { ko: '제자리에 두고 간다', en: 'Put it back and leave' }, outcomes: [
        { p: 100, text: { ko: '아무 일도 없었음. 첫 줄의 내용은 한참 머릿속에 남음.', en: 'Nothing happens. The first line lingers for a good while.' },
          effects: { mind: 2 } } ] },
      { id: 'report_memo', label: { ko: '경비실에 신고한다', en: 'Report it to the guard desk' }, outcomes: [
        { p: 100, text: { ko: '신고가 접수됨. 읽은 범위를 묻는 질문지가 4쪽 분량으로 돌아옴.', en: 'Report accepted. A four-page questionnaire on how much was read comes back.' },
          effects: { trust: 6, mind: -3 } } ] } ] },
];
