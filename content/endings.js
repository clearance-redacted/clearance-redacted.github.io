// 엔딩 19개 (CC BY-SA 3.0). 재단과의 연결이 끊기는 방식.
// amnestic: 인사 기록에 "대상자는 아래 내용을 기억하지 않음" 머리말. sealed: 기록 전체 봉인.

/** @typedef {import('../src/engine/types.js').RoleId} RoleId */
/** @type {RoleId[]} */
const HUMAN = ['dclass', 'security', 'researcher', 'field', 'mtf', 'director', 'o5'];
/** @type {RoleId[]} */
const STAFF = ['security', 'researcher', 'field', 'mtf', 'director'];

/** @type {import('../src/engine/types.js').EndingDef[]} */
export const ENDINGS = [
  {
    code: 'DECEASED',
    roles: HUMAN,
    name: { ko: '사망', en: 'Deceased' },
    summary: { ko: '생체 신호 소실 확인. 인사 기록은 종결 처리됨.', en: 'Loss of vital signs confirmed. Personnel file closed.' },
  },
  {
    code: 'ANOMALIZED',
    roles: HUMAN,
    name: { ko: '변칙개체로 재분류', en: 'Reclassified as Anomalous' },
    summary: {
      ko: '대상은 더 이상 직원 명부에 없음. 대신 격리 대상 목록에 새 항목이 추가됨.',
      en: 'Subject no longer appears on the staff roster. A new entry has been added to the containment list instead.',
    },
  },
  {
    code: 'BREAKDOWN',
    roles: HUMAN,
    name: { ko: '정신적 사유로 이탈', en: 'Psychological Discharge' },
    summary: {
      ko: '심리 평가 결과 직무 수행 불가 판정. 기억소거 후 요양 시설로 이송됨.',
      en: 'Psychological evaluation: unfit for duty. Amnesticized and transferred to a care facility.',
    },
    amnestic: true,
  },
  {
    code: 'MIA',
    roles: ['dclass', ...STAFF],
    name: { ko: '실종', en: 'Missing in Action' },
    summary: {
      ko: '마지막 위치 기록 이후 행방 불명. 수색은 규정 기간이 지나 중단됨.',
      en: 'Whereabouts unknown since last recorded position. Search suspended after the mandated period.',
    },
  },
  {
    code: 'DESERTED',
    roles: ['dclass', ...STAFF],
    name: { ko: '이탈', en: 'Deserted' },
    summary: {
      ko: '대상은 퇴직 절차와 기억소거를 거치지 않은 채 재단 관리망을 벗어남. 기억은 그대로 남아 있으며, 추적 기록은 별도 문서로 관리됨.',
      en: 'Subject left Foundation oversight without completing separation or amnestic protocol. Memories remain intact. Pursuit records are kept in a separate file.',
    },
    summaryByRole: {
      dclass: {
        ko: '대상은 계약 만료와 기억소거를 거치지 않은 채 시설을 벗어남. 기억은 그대로 남아 있으며, 추적 기록은 별도 문서로 관리됨.',
        en: 'Subject left the facility before contract expiry and without amnestics. Memories remain intact. Pursuit records are kept in a separate file.',
      },
    },
  },
  {
    code: 'TERMINATED',
    roles: ['dclass'],
    name: { ko: '계약 조기 종결', en: 'Contract Terminated' },
    summary: {
      ko: '협조 불량으로 계약이 조기 종결됨. 처리 결과는 상급 등급 문서에만 기재됨.',
      en: 'Contract terminated early for non-compliance. Disposition is recorded only in higher-clearance files.',
    },
  },
  {
    code: 'RECRUITED',
    roles: ['dclass'],
    name: { ko: '정규직 채용', en: 'Recruited as Staff' },
    summary: {
      ko: '탁월한 협조 기록을 근거로 D계급 계약 해지, 정규 직원으로 재채용됨. 새 출입증이 발급됨.',
      en: 'Exemplary record. Class-D contract voided; rehired as regular staff. A new badge has been issued.',
    },
  },
  {
    code: 'RELEASED',
    roles: ['dclass'],
    name: { ko: '기억소거 후 방출', en: 'Amnesticized and Released' },
    summary: {
      ko: '계약 기간 만료. 기억소거제 투여 후 새 신원과 함께 사회로 방출됨.',
      en: 'Contract period complete. Administered amnestics and released into society with a new identity.',
    },
    summaryByEvent: {
      'dclass.early_release': {
        ko: '조기 방출 심사 승인. 계약 기간을 채우기 전에 기억소거제 투여 후 새 신원과 함께 사회로 방출됨.',
        en: 'Early release approved. Administered amnestics before the contract period was complete and released into society with a new identity.',
      },
    },
    amnestic: true,
  },
  {
    code: 'DISMISSED',
    roles: STAFF,
    name: { ko: '기억소거 후 해고', en: 'Dismissed' },
    summary: {
      ko: '신뢰 상실로 직위 해제. 기억소거 후 퇴사 처리됨. 퇴직금은 지급됨.',
      en: 'Relieved of duty after loss of trust. Amnesticized and discharged. Severance was paid.',
    },
    amnestic: true,
  },
  {
    code: 'RETIRED',
    roles: [...STAFF, 'o5'],
    name: { ko: '퇴직', en: 'Retired' },
    summary: {
      ko: '정년 퇴직. 표준 기억소거 절차를 거쳐 평범한 경력이 기억에 남음.',
      en: 'Retired at the end of service. Standard amnestic protocol left a pleasantly ordinary career in memory.',
    },
    summaryByRole: {
      o5: {
        ko: '평의회 의석을 후임에게 넘김. 남은 기억의 범위는 평의회가 정함.',
        en: 'Seat passed to a successor. The Council decided how much would be remembered.',
      },
    },
    amnestic: true,
  },
  {
    code: 'REMOVED',
    roles: ['o5'],
    name: { ko: '평의회 해임', en: 'Removed from the Council' },
    summary: {
      ko: '평의회 표결로 해임됨. 의석은 비어 있는 상태로 다음 회의를 맞음.',
      en: 'Removed by Council vote. The seat stood empty at the next session.',
    },
  },
  {
    code: 'ERASED',
    roles: ['director', 'o5'],
    name: { ko: '기록 말소', en: 'Expunged' },
    summary: {
      ko: '이 인물에 관한 모든 기록이 말소됨. 이 문서는 존재하지 않음.',
      en: 'All records of this individual have been expunged. This document does not exist.',
    },
    sealed: true,
  },
  {
    code: 'NEUTRALIZED',
    roles: ['scp'],
    name: { ko: '무력화', en: 'Neutralized' },
    summary: { ko: '변칙성 소멸과 함께 생명 활동이 정지함. 격리 기록은 보관 처리됨.', en: 'Anomalous and biological activity ceased together. Containment file archived.' },
  },
  {
    code: 'ESCALATED',
    roles: ['scp'],
    name: { ko: '격리 등급 상향', en: 'Containment Escalated' },
    summary: {
      ko: '변칙성이 통제 범위를 넘어섬. 협력 관계는 종료되고 격리 절차가 전면 개정됨.',
      en: 'Anomalous properties exceeded controllable limits. Cooperation ended; containment procedures fully revised.',
    },
  },
  {
    code: 'DORMANT',
    roles: ['scp'],
    name: { ko: '휴면', en: 'Dormant' },
    summary: { ko: '외부 자극에 반응하지 않음. 정기 점검 대상으로 전환됨.', en: 'No response to external stimuli. Moved to periodic inspection.' },
  },
  {
    code: 'RECONTAINED',
    roles: ['scp'],
    name: { ko: '협력 해지·재격리', en: 'Cooperation Revoked' },
    summary: { ko: '협력 협정이 파기됨. 특권 목록이 회수되고 표준 격리로 돌아감.', en: 'Cooperation agreement voided. Privileges revoked; returned to standard containment.' },
  },
  {
    code: 'ESCAPED',
    roles: ['scp'],
    name: { ko: '탈출', en: 'Escaped' },
    summary: { ko: '격리 구역 밖에서 마지막으로 목격됨. 현재 위치 미상.', en: 'Last sighted outside the containment zone. Current location unknown.' },
  },
  {
    code: 'EXPLAINED',
    roles: ['scp'],
    name: { ko: '변칙성 소실·해제', en: 'Decommissioned' },
    summary: {
      ko: '변칙성이 확인되지 않아 격리 해제됨. 기억소거 후 평범한 사람으로 사회에 돌아감.',
      en: 'No anomalous properties detected; decommissioned. Amnesticized and returned to society as an ordinary person.',
    },
    amnestic: true,
  },
  {
    code: 'ARCHIVED',
    roles: ['scp'],
    name: { ko: '장기 보관 전환', en: 'Archived' },
    summary: {
      ko: '협력 업무 종료. 장기 보관 구역으로 옮겨져 연 1회 면담만 진행됨.',
      en: 'Cooperative duties concluded. Moved to long-term storage; one interview per year.',
    },
  },
];
