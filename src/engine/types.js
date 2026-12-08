// JSDoc 타입 정의만 둔다(실행 코드 없음). 계획서 docs/plans/mvp.md의 스키마와 같은 이름을 쓴다.

/** @typedef {import('./i18n.js').LocText} LocText */
/** @typedef {import('./i18n.js').Lang} Lang */

/** @typedef {'dclass' | 'security' | 'researcher' | 'field' | 'mtf' | 'director' | 'scp' | 'o5'} RoleId */
/** @typedef {'health' | 'mind' | 'trust' | 'exposure'} StatKey */
/** @typedef {{ health: number, mind: number, trust: number, exposure: number }} Stats */
/** @typedef {{ min?: number, max?: number }} Range */
/** @typedef {'week' | 'quarter' | 'half' | 'year'} TimeUnit */

/**
 * 등장·가중치 조건. 적힌 조건을 모두 만족해야 참.
 * @typedef {object} When
 * @property {number} [minTurn]
 * @property {number} [maxTurn]
 * @property {number} [minAge]
 * @property {number} [maxAge]
 * @property {Range} [clearance]
 * @property {Partial<Record<StatKey, Range>>} [stats]
 * @property {string[]} [flags]      전부 있어야 함
 * @property {string[]} [notFlags]   하나도 없어야 함
 * @property {string[]} [traits]     하나라도 있으면 됨
 * @property {string[]} [backgrounds] 하나라도 맞으면 됨
 * @property {string[]} [anomaly]    협력 SCP 판의 개체 id 가운데 하나('original' = 실제 SCP가 아닌 개체)
 */

/**
 * @typedef {object} Effects
 * @property {number} [health]
 * @property {number} [mind]
 * @property {number} [trust]
 * @property {number} [exposure]
 * @property {number} [clearance]
 */

/**
 * @typedef {object} Outcome
 * @property {number} p                          같은 목록의 p 합은 100
 * @property {{ if: When, add: number }[]} [adj] 조건이 맞으면 p에 더함(최종 max(0, …))
 * @property {LocText} [text]
 * @property {Effects} [effects]
 * @property {string[]} [setFlags]
 * @property {string[]} [clearFlags]
 * @property {string} [end]                      엔딩 코드
 */

/**
 * @typedef {object} Choice
 * @property {string} id
 * @property {LocText} label
 * @property {Outcome[]} outcomes
 */

/**
 * @typedef {object} EventDef
 * @property {string} id                 '<파일명>.<snake_case>'
 * @property {'minor' | 'major'} kind
 * @property {RoleId[] | '*'} roles
 * @property {When} [when]
 * @property {number} weight             1–100
 * @property {boolean} once
 * @property {string[]} sources          SOURCES의 id
 * @property {LocText} [title]
 * @property {LocText} text
 * @property {Outcome[]} [outcomes]      minor 전용
 * @property {Choice[]} [choices]        major 전용
 */

/**
 * @typedef {object} Background
 * @property {string} id
 * @property {number} weight             역할 안에서 합 100
 * @property {LocText} name
 * @property {Effects} [mods]
 * @property {string[]} [flags]
 */

/**
 * @typedef {object} RoleDef
 * @property {RoleId} id
 * @property {LocText} name
 * @property {LocText} intro
 * @property {number} permille           뽑힐 확률(‰), 전체 합 1000
 * @property {TimeUnit} unit
 * @property {number} cap                턴 상한
 * @property {string} capEnding
 * @property {{ start: number, min: number, max: number }} clearance
 * @property {Stats} stats
 * @property {Partial<Stats>} drift      턴당 변화(소수면 확률적으로 반올림)
 * @property {{ min: number, max: number } | null} age
 * @property {number | null} retireAge
 * @property {string | null} ageEnding
 * @property {Record<StatKey, string>} zeroEndings   능력치가 0이 될 때(노출은 100이 될 때) 엔딩
 * @property {string | null} trustMaxEnding         신뢰 100 엔딩(D계급만)
 * @property {string} designation        '#'은 숫자, '{site}', '{seat}' 자리표시자
 * @property {Background[]} backgrounds
 * @property {number} [anomalyShare]     이 역할 판 가운데 실제 SCP로 배정할 비율(‰, scp만)
 */

/**
 * @typedef {object} TraitDef
 * @property {string} id
 * @property {LocText} name
 * @property {LocText} desc
 * @property {Effects} mods
 */

/**
 * @typedef {object} EndingDef
 * @property {string} code
 * @property {RoleId[]} roles
 * @property {LocText} name
 * @property {LocText} summary
 * @property {Partial<Record<RoleId, LocText>>} [summaryByRole]
 * @property {Record<string, LocText>} [summaryByEvent]  그 사건의 결과로 끝났을 때의 설명(사건 id → 문구). 역할별 문구보다 먼저 쓴다
 * @property {boolean} [amnestic]
 * @property {boolean} [sealed]
 */

/**
 * @typedef {object} Nationality
 * @property {string} id
 * @property {LocText} name
 * @property {number} weight
 * @property {boolean} familyFirst
 * @property {LocText[]} given
 * @property {LocText[]} family
 */

/**
 * @typedef {object} Source
 * @property {string} id
 * @property {string} title
 * @property {string[]} authors
 * @property {LocText} [note] 저자 표기가 단순하지 않을 때(개작 등) 그대로 쓰는 문구
 * @property {string} url
 * @property {string} license
 * @property {string[]} [allowNames] 이 출처가 달린 곳에서만 쓸 수 있는 금지어(원작 표기 그대로)
 */

/**
 * 실제 SCP 문서 기반 협력 개체. id는 SOURCES id와 같고, 지정 번호는 그 출처의 title이다.
 * id는 바꾸거나 지우지 않는다(보관소가 참조).
 * @typedef {object} AnomalyDef
 * @property {string} id
 * @property {number} weight             실제 SCP 안에서의 가중치
 * @property {LocText} alias             별칭(진행 화면의 이름)
 * @property {LocText | null} name       이름 칸(없으면 '해당 없음')
 * @property {LocText | null} nationality 국적 칸(없으면 '미상')
 * @property {LocText} age               나이 칸 문구
 * @property {LocText} intake            확보 경위
 * @property {LocText} intro             배정 화면 소개
 * @property {LocText} ability           능력 한 줄
 * @property {string[]} traits
 * @property {Stats} stats
 * @property {number} clearance
 * @property {Partial<Stats>} [drift]    없으면 역할 값
 * @property {string[]} [flags]          시작 플래그
 * @property {string[]} [excludeEvents]  이 개체에게는 나오지 않는 공용 사건 id(사람 몸을 전제한 일상 등)
 * @property {string[]} endings          나올 수 있는 엔딩 코드
 * @property {Record<StatKey, string>} zeroEndings
 * @property {Record<string, LocText>} endingText  endings마다 하나
 */

/** @typedef {LocText & { ability: LocText }} Codename */

/**
 * @typedef {object} Content
 * @property {RoleDef[]} roles
 * @property {TraitDef[]} traits
 * @property {EndingDef[]} endings
 * @property {Record<string, LocText>} strings
 * @property {{ NATIONALITIES: Nationality[], CODENAMES: Codename[] }} people
 * @property {{ SOURCES: Record<string, Source>, WIKI_SOURCE: { title: string, url: string, license: string } }} sources
 * @property {EventDef[]} events
 * @property {Record<string, EventDef[]>} eventFiles
 * @property {AnomalyDef[]} anomalies
 */

/**
 * @typedef {object} Character
 * @property {number} nat            NATIONALITIES 인덱스
 * @property {number} given          이름 인덱스
 * @property {number} family         성 인덱스
 * @property {number | null} startAge
 * @property {string[]} traits
 * @property {string} background
 * @property {string} designation
 * @property {number} site
 * @property {number} [codename]     CODENAMES 인덱스(실제 SCP가 아닌 협력 SCP)
 * @property {string} [anomaly]      실제 SCP 개체 id(AnomalyDef.id)
 */

/**
 * @typedef {object} LogEntry
 * @property {number} turn
 * @property {string} eventId        내장 필러는 '_filler'
 * @property {'minor' | 'major' | 'start' | 'clearance' | 'end'} kind
 * @property {string} [choiceId]
 * @property {number} outcome        결과 인덱스(-1은 없음)
 * @property {number} clearance      기록 당시 등급
 * @property {Effects} [delta]       실제로 바뀐 양(표시용)
 * @property {boolean} [auto]        큰 사건을 자동 선택으로 골랐음
 */

/**
 * @typedef {object} EndInfo
 * @property {string} code
 * @property {{ type: 'event' | 'stat' | 'age' | 'cap', ref?: string }} cause
 */

/**
 * @typedef {object} RunState
 * @property {string} seed
 * @property {RoleId} roleId
 * @property {boolean} forced
 * @property {Character} char
 * @property {Stats} stats
 * @property {number} clearance
 * @property {number} turn
 * @property {string[]} flags
 * @property {string[]} used          한 번 나온 once 사건 id
 * @property {Record<string, number>} lastSeen
 * @property {number} minorStreak
 * @property {LogEntry[]} log
 * @property {{ eventId: string } | null} pending
 * @property {EndInfo | null} ended
 */

export {};
