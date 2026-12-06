// 무작위 인물 생성용 국적·이름 풀 (CC BY-SA 3.0).
// 흔한 이름·성의 조합일 뿐 실존 인물을 가리키지 않는다. 성별 속성은 두지 않는다.

/**
 * @typedef {{ ko: string, en: string }} LocText
 * @typedef {object} Nationality
 * @property {string} id
 * @property {LocText} name
 * @property {number} weight            뽑힐 상대 가중치
 * @property {boolean} familyFirst      성을 앞에 쓰는 문화권
 * @property {LocText[]} given
 * @property {LocText[]} family
 */

/** @type {Nationality[]} */
export const NATIONALITIES = [
  {
    id: 'us', name: { ko: '미국', en: 'United States' }, weight: 16, familyFirst: false,
    given: [{ ko: '에밀리', en: 'Emily' }, { ko: '마이클', en: 'Michael' }, { ko: '조던', en: 'Jordan' }, { ko: '새라', en: 'Sarah' }, { ko: '대니얼', en: 'Daniel' }, { ko: '케이시', en: 'Casey' }, { ko: '레이철', en: 'Rachel' }, { ko: '마커스', en: 'Marcus' }],
    family: [{ ko: '밀러', en: 'Miller' }, { ko: '존슨', en: 'Johnson' }, { ko: '가르시아', en: 'Garcia' }, { ko: '브룩스', en: 'Brooks' }, { ko: '헤이스', en: 'Hayes' }, { ko: '콜먼', en: 'Coleman' }, { ko: '리드', en: 'Reed' }],
  },
  {
    id: 'kr', name: { ko: '대한민국', en: 'South Korea' }, weight: 10, familyFirst: true,
    given: [{ ko: '민준', en: 'Min-jun' }, { ko: '서연', en: 'Seo-yeon' }, { ko: '지호', en: 'Ji-ho' }, { ko: '하은', en: 'Ha-eun' }, { ko: '도윤', en: 'Do-yun' }, { ko: '수아', en: 'Su-a' }, { ko: '현우', en: 'Hyun-woo' }, { ko: '예린', en: 'Ye-rin' }],
    family: [{ ko: '김', en: 'Kim' }, { ko: '이', en: 'Lee' }, { ko: '박', en: 'Park' }, { ko: '최', en: 'Choi' }, { ko: '정', en: 'Jung' }, { ko: '한', en: 'Han' }, { ko: '윤', en: 'Yoon' }],
  },
  {
    id: 'gb', name: { ko: '영국', en: 'United Kingdom' }, weight: 8, familyFirst: false,
    given: [{ ko: '올리버', en: 'Oliver' }, { ko: '샬럿', en: 'Charlotte' }, { ko: '해리', en: 'Harry' }, { ko: '이모젠', en: 'Imogen' }, { ko: '토머스', en: 'Thomas' }, { ko: '엘리', en: 'Ellie' }, { ko: '로언', en: 'Rowan' }],
    family: [{ ko: '스미스', en: 'Smith' }, { ko: '테일러', en: 'Taylor' }, { ko: '휴스', en: 'Hughes' }, { ko: '에번스', en: 'Evans' }, { ko: '팔머', en: 'Palmer' }, { ko: '와이엇', en: 'Wyatt' }],
  },
  {
    id: 'jp', name: { ko: '일본', en: 'Japan' }, weight: 7, familyFirst: true,
    given: [{ ko: '하루토', en: 'Haruto' }, { ko: '유이', en: 'Yui' }, { ko: '렌', en: 'Ren' }, { ko: '사쿠라', en: 'Sakura' }, { ko: '소타', en: 'Sota' }, { ko: '미오', en: 'Mio' }, { ko: '히카루', en: 'Hikaru' }],
    family: [{ ko: '사토', en: 'Sato' }, { ko: '스즈키', en: 'Suzuki' }, { ko: '다카하시', en: 'Takahashi' }, { ko: '와타나베', en: 'Watanabe' }, { ko: '이토', en: 'Ito' }, { ko: '나카무라', en: 'Nakamura' }],
  },
  {
    id: 'cn', name: { ko: '중국', en: 'China' }, weight: 8, familyFirst: true,
    given: [{ ko: '웨이', en: 'Wei' }, { ko: '팡', en: 'Fang' }, { ko: '하오', en: 'Hao' }, { ko: '징', en: 'Jing' }, { ko: '레이', en: 'Lei' }, { ko: '샤오린', en: 'Xiaolin' }, { ko: '천', en: 'Chen' }],
    family: [{ ko: '왕', en: 'Wang' }, { ko: '리', en: 'Li' }, { ko: '장', en: 'Zhang' }, { ko: '류', en: 'Liu' }, { ko: '자오', en: 'Zhao' }, { ko: '저우', en: 'Zhou' }],
  },
  {
    id: 'de', name: { ko: '독일', en: 'Germany' }, weight: 6, familyFirst: false,
    given: [{ ko: '루카스', en: 'Lukas' }, { ko: '레오니', en: 'Leonie' }, { ko: '요나스', en: 'Jonas' }, { ko: '한나', en: 'Hanna' }, { ko: '펠릭스', en: 'Felix' }, { ko: '마리', en: 'Marie' }],
    family: [{ ko: '뮐러', en: 'Müller' }, { ko: '슈미트', en: 'Schmidt' }, { ko: '베버', en: 'Weber' }, { ko: '피셔', en: 'Fischer' }, { ko: '바그너', en: 'Wagner' }, { ko: '호프만', en: 'Hoffmann' }],
  },
  {
    id: 'fr', name: { ko: '프랑스', en: 'France' }, weight: 5, familyFirst: false,
    given: [{ ko: '쥘', en: 'Jules' }, { ko: '클로에', en: 'Chloé' }, { ko: '위고', en: 'Hugo' }, { ko: '마농', en: 'Manon' }, { ko: '카미유', en: 'Camille' }, { ko: '앙투안', en: 'Antoine' }],
    family: [{ ko: '마르탱', en: 'Martin' }, { ko: '베르나르', en: 'Bernard' }, { ko: '르루', en: 'Leroux' }, { ko: '모로', en: 'Moreau' }, { ko: '지라르', en: 'Girard' }, { ko: '뒤부아', en: 'Dubois' }],
  },
  {
    id: 'ru', name: { ko: '러시아', en: 'Russia' }, weight: 6, familyFirst: false,
    given: [{ ko: '알렉세이', en: 'Alexei' }, { ko: '아나스타샤', en: 'Anastasia' }, { ko: '드미트리', en: 'Dmitri' }, { ko: '이리나', en: 'Irina' }, { ko: '사샤', en: 'Sasha' }, { ko: '니키타', en: 'Nikita' }],
    family: [{ ko: '이바노프', en: 'Ivanov' }, { ko: '소콜로프', en: 'Sokolov' }, { ko: '페트로프', en: 'Petrov' }, { ko: '볼코프', en: 'Volkov' }, { ko: '모로조프', en: 'Morozov' }],
  },
  {
    id: 'br', name: { ko: '브라질', en: 'Brazil' }, weight: 6, familyFirst: false,
    given: [{ ko: '가브리엘', en: 'Gabriel' }, { ko: '줄리아', en: 'Júlia' }, { ko: '마테우스', en: 'Mateus' }, { ko: '라리사', en: 'Larissa' }, { ko: '하파엘', en: 'Rafael' }, { ko: '비토리아', en: 'Vitória' }],
    family: [{ ko: '시우바', en: 'Silva' }, { ko: '산투스', en: 'Santos' }, { ko: '올리베이라', en: 'Oliveira' }, { ko: '소자', en: 'Souza' }, { ko: '페헤이라', en: 'Ferreira' }],
  },
  {
    id: 'in', name: { ko: '인도', en: 'India' }, weight: 8, familyFirst: false,
    given: [{ ko: '아르준', en: 'Arjun' }, { ko: '프리야', en: 'Priya' }, { ko: '비크람', en: 'Vikram' }, { ko: '아나냐', en: 'Ananya' }, { ko: '로한', en: 'Rohan' }, { ko: '미라', en: 'Meera' }],
    family: [{ ko: '샤르마', en: 'Sharma' }, { ko: '파텔', en: 'Patel' }, { ko: '싱', en: 'Singh' }, { ko: '라오', en: 'Rao' }, { ko: '아이어', en: 'Iyer' }, { ko: '굽타', en: 'Gupta' }],
  },
  {
    id: 'ng', name: { ko: '나이지리아', en: 'Nigeria' }, weight: 4, familyFirst: false,
    given: [{ ko: '추크우에메카', en: 'Chukwuemeka' }, { ko: '아다에제', en: 'Adaeze' }, { ko: '투데', en: 'Tunde' }, { ko: '응고지', en: 'Ngozi' }, { ko: '에메카', en: 'Emeka' }, { ko: '폴라케', en: 'Folake' }],
    family: [{ ko: '오콘쿼', en: 'Okonkwo' }, { ko: '아데예미', en: 'Adeyemi' }, { ko: '은와추쿠', en: 'Nwachukwu' }, { ko: '오군레이', en: 'Ogunleye' }, { ko: '벨로', en: 'Bello' }],
  },
  {
    id: 'mx', name: { ko: '멕시코', en: 'Mexico' }, weight: 4, familyFirst: false,
    given: [{ ko: '디에고', en: 'Diego' }, { ko: '발레리아', en: 'Valeria' }, { ko: '산티아고', en: 'Santiago' }, { ko: '시메나', en: 'Ximena' }, { ko: '알레한드로', en: 'Alejandro' }, { ko: '레히나', en: 'Regina' }],
    family: [{ ko: '에르난데스', en: 'Hernández' }, { ko: '로페스', en: 'López' }, { ko: '마르티네스', en: 'Martínez' }, { ko: '토레스', en: 'Torres' }, { ko: '라미레스', en: 'Ramírez' }],
  },
  {
    id: 'ca', name: { ko: '캐나다', en: 'Canada' }, weight: 4, familyFirst: false,
    given: [{ ko: '리엄', en: 'Liam' }, { ko: '에이바', en: 'Ava' }, { ko: '노아', en: 'Noah' }, { ko: '클레어', en: 'Claire' }, { ko: '이선', en: 'Ethan' }, { ko: '매들린', en: 'Madeleine' }],
    family: [{ ko: '트랑블레', en: 'Tremblay' }, { ko: '맥도널드', en: 'MacDonald' }, { ko: '고티에', en: 'Gauthier' }, { ko: '캠벨', en: 'Campbell' }, { ko: '로이', en: 'Roy' }],
  },
  {
    id: 'pl', name: { ko: '폴란드', en: 'Poland' }, weight: 3, familyFirst: false,
    given: [{ ko: '야쿠프', en: 'Jakub' }, { ko: '조피아', en: 'Zofia' }, { ko: '카롤', en: 'Karol' }, { ko: '알렉산드라', en: 'Aleksandra' }, { ko: '마테우시', en: 'Mateusz' }],
    family: [{ ko: '노바크', en: 'Nowak' }, { ko: '코발스키', en: 'Kowalski' }, { ko: '비시녜프스키', en: 'Wiśniewski' }, { ko: '즈엘린스키', en: 'Zieliński' }, { ko: '카민스키', en: 'Kamiński' }],
  },
  {
    id: 'eg', name: { ko: '이집트', en: 'Egypt' }, weight: 3, familyFirst: false,
    given: [{ ko: '오마르', en: 'Omar' }, { ko: '누르', en: 'Nour' }, { ko: '카림', en: 'Karim' }, { ko: '야스민', en: 'Yasmin' }, { ko: '타리크', en: 'Tarek' }, { ko: '라일라', en: 'Laila' }],
    family: [{ ko: '하산', en: 'Hassan' }, { ko: '마흐무드', en: 'Mahmoud' }, { ko: '살라마', en: 'Salama' }, { ko: '파흐미', en: 'Fahmy' }, { ko: '나세르', en: 'Nasser' }],
  },
  {
    id: 'ph', name: { ko: '필리핀', en: 'Philippines' }, weight: 3, familyFirst: false,
    given: [{ ko: '미겔', en: 'Miguel' }, { ko: '안젤리카', en: 'Angelica' }, { ko: '파올로', en: 'Paolo' }, { ko: '크리스틴', en: 'Kristine' }, { ko: '조슈아', en: 'Joshua' }],
    family: [{ ko: '레예스', en: 'Reyes' }, { ko: '산토스', en: 'Santos' }, { ko: '바우티스타', en: 'Bautista' }, { ko: '멘도사', en: 'Mendoza' }, { ko: '아키노', en: 'Aquino' }],
  },
  {
    id: 'se', name: { ko: '스웨덴', en: 'Sweden' }, weight: 2, familyFirst: false,
    given: [{ ko: '엘리아스', en: 'Elias' }, { ko: '알리세', en: 'Alice' }, { ko: '오스카르', en: 'Oskar' }, { ko: '마야', en: 'Maja' }, { ko: '빌레', en: 'Ville' }],
    family: [{ ko: '안데르손', en: 'Andersson' }, { ko: '린드', en: 'Lind' }, { ko: '베리', en: 'Berg' }, { ko: '닐손', en: 'Nilsson' }, { ko: '홀름', en: 'Holm' }],
  },
  {
    id: 'tr', name: { ko: '튀르키예', en: 'Türkiye' }, weight: 3, familyFirst: false,
    given: [{ ko: '에미르', en: 'Emir' }, { ko: '엘리프', en: 'Elif' }, { ko: '부라크', en: 'Burak' }, { ko: '제이네프', en: 'Zeynep' }, { ko: '데니즈', en: 'Deniz' }],
    family: [{ ko: '일마즈', en: 'Yılmaz' }, { ko: '카야', en: 'Kaya' }, { ko: '데미르', en: 'Demir' }, { ko: '샤힌', en: 'Şahin' }, { ko: '아이든', en: 'Aydın' }],
  },
];

/**
 * 재단 협력 SCP의 코드명(오리지널)과 한 줄 능력. 실제 문서의 별명·고유 발상과 겹치지 않게 골랐다.
 * 보관소가 배열 위치로 저장하므로 뒤에 덧붙이기만 한다.
 * @type {import('../src/engine/types.js').Codename[]}
 */
export const CODENAMES = [
  { ko: '등불지기', en: 'Lamplighter', ability: { ko: '곁에 있으면 꺼진 전등도 다시 켜짐. 비상 조명 인력으로 분류됨.', en: 'Dead bulbs relight when the subject is near. Filed under emergency lighting.' } },
  { ko: '종이학', en: 'Paper Crane', ability: { ko: '손이 닿은 종이가 저절로 접혀 학이 됨. 기밀문서 취급 금지.', en: 'Any paper touched folds itself into cranes. Barred from classified documents.' } },
  { ko: '화요일', en: 'Tuesday', ability: { ko: '주변 사람들은 요일과 상관없이 오늘을 화요일로 기억함.', en: 'People nearby remember every day as a Tuesday.' } },
  { ko: '장부', en: 'Ledger', ability: { ko: '본 숫자는 모두 기억하고, 틀린 숫자를 보면 두통을 호소함.', en: 'Remembers every number ever seen. Wrong figures cause headaches.' } },
  { ko: '고요한 시간', en: 'Quiet Hour', ability: { ko: '하루 한 시간, 반경 20m 안의 소리가 사라짐.', en: 'For one hour a day, all sound within 20 m stops.' } },
  { ko: '여분의 열쇠', en: 'Spare Key', ability: { ko: '잠긴 문 앞에 서면 문 너머에 무엇이 있는지 앎.', en: 'Standing at a locked door, knows exactly what is behind it.' } },
  { ko: '회색 우산', en: 'Grey Umbrella', ability: { ko: '펼친 우산 아래에 있는 것은 감시 카메라에 찍히지 않음.', en: 'Whatever stands under the open umbrella does not appear on camera.' } },
  { ko: '나침반', en: 'Compass', ability: { ko: '잃어버린 물건이 있는 방향을 정확히 가리킴. 사람은 제외.', en: 'Points straight at any lost object. Lost people excluded.' } },
  { ko: '두 번째 그림자', en: 'Second Shadow', ability: { ko: '그림자가 둘이며, 하나는 몇 초 늦게 움직임.', en: 'Casts two shadows. One moves a few seconds late.' } },
  { ko: '찻잔', en: 'Teacup', ability: { ko: '따른 차가 식지 않음. 열흘째 같은 잔임.', en: 'Tea it pours never goes cold. Same cup for ten days now.' } },
  { ko: '빗물 정원사', en: 'Rain Gardener', ability: { ko: '머문 자리에 하루 안에 이끼와 풀이 자람.', en: 'Wherever the subject rests, moss and grass appear within a day.' } },
  { ko: '반쪽 달', en: 'Half Moon', ability: { ko: '달이 기우는 동안에만 깨어 있고, 차오르는 동안은 잠.', en: 'Awake only while the moon wanes. Sleeps while it waxes.' } },
  { ko: '사서', en: 'Librarian', ability: { ko: '책을 펼치지 않고도 내용을 읽음. 빈 책도 읽음.', en: 'Reads books without opening them. Blank ones too.' } },
  { ko: '소금물', en: 'Brine', ability: { ko: '닿은 물이 바닷물로 바뀜. 급수 설비 접근 제한.', en: 'Any water touched turns to seawater. Barred from the water supply.' } },
  { ko: '박하', en: 'Peppermint', ability: { ko: '곁에 있는 사람의 통증을 잠시 덜어 주고, 그만큼 추위를 느낌.', en: 'Briefly eases the pain of anyone nearby, and feels a matching chill.' } },
  { ko: '지도 제작자', en: 'Cartographer', ability: { ko: '가 본 적 없는 건물의 내부 구조를 그려 냄. 대체로 맞음.', en: 'Draws floor plans of buildings never visited. They are mostly right.' } },
  { ko: '느린 시계', en: 'Slow Clock', ability: { ko: '반경 5m 안의 시계가 하루 1분씩 늦어짐.', en: 'Clocks within 5 m lose one minute a day.' } },
  { ko: '우체부', en: 'Postman', ability: { ko: '아직 쓰이지 않은 편지의 내용을 미리 말함.', en: 'Recites letters before they are written.' } },
  { ko: '잿빛 여우', en: 'Ash Fox', ability: { ko: '감정이 격해지면 몸에서 따뜻한 재가 떨어짐. 화재는 아직 없음.', en: 'Sheds warm ash when upset. No fires to date.' } },
  { ko: '메아리', en: 'Echo', ability: { ko: '마지막으로 들은 목소리로만 말할 수 있음.', en: 'Can speak only in the last voice heard.' } },
];
