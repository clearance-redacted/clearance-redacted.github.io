// 콘텐츠 모음 (CC BY-SA 3.0). 엔진·화면은 이 파일만 읽는다.
import { ROLES } from './roles.js';
import { TRAITS } from './traits.js';
import { ENDINGS } from './endings.js';
import { STRINGS } from './strings.js';
import { NATIONALITIES, CODENAMES } from './people.js';
import { SOURCES, WIKI_SOURCE } from './sources.js';
import { ANOMALIES } from './anomalies.js';
import { EVENTS as dclass } from './events/dclass.js';
import { EVENTS as security } from './events/security.js';
import { EVENTS as mtf } from './events/mtf.js';
import { EVENTS as researcher } from './events/researcher.js';
import { EVENTS as field } from './events/field.js';
import { EVENTS as director } from './events/director.js';
import { EVENTS as o5 } from './events/o5.js';
import { EVENTS as scp } from './events/scp.js';
import { EVENTS as common } from './events/common.js';
import { EVENTS as canon } from './events/canon.js';
import { EVENTS as scp999 } from './events/scp999.js';
import { EVENTS as scp073 } from './events/scp073.js';
import { EVENTS as scp507 } from './events/scp507.js';
import { EVENTS as scp085 } from './events/scp085.js';
import { EVENTS as scp2006 } from './events/scp2006.js';
import { EVENTS as scp698 } from './events/scp698.js';
import { EVENTS as scp163 } from './events/scp163.js';
import { EVENTS as scp600 } from './events/scp600.js';

/** 파일 이름(사건 id 접두어) → 사건 목록 */
export const EVENT_FILES = { dclass, security, mtf, researcher, field, director, o5, scp, common, canon, scp999, scp073, scp507, scp085, scp2006, scp698, scp163, scp600 };

/** @type {import('../src/engine/types.js').Content} */
export const CONTENT = {
  roles: ROLES,
  traits: TRAITS,
  endings: ENDINGS,
  strings: STRINGS,
  people: { NATIONALITIES, CODENAMES },
  sources: { SOURCES, WIKI_SOURCE },
  events: Object.values(EVENT_FILES).flat(),
  eventFiles: EVENT_FILES,
  anomalies: ANOMALIES,
};
