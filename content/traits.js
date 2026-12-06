// 성향 특성 (CC BY-SA 3.0). 판마다 1개(60%) 또는 2개(40%).

/** @type {import('../src/engine/types.js').TraitDef[]} */
export const TRAITS = [
  { id: 'cautious', name: { ko: '신중함', en: 'Cautious' }, desc: { ko: '두 번 확인하고 한 번 움직임.', en: 'Checks twice, moves once.' }, mods: { mind: 5 } },
  { id: 'curious', name: { ko: '호기심', en: 'Curious' }, desc: { ko: '열지 말라는 것을 오래 쳐다봄.', en: 'Stares a little too long at things marked "do not open".' }, mods: { exposure: 5 } },
  { id: 'stubborn', name: { ko: '고집', en: 'Stubborn' }, desc: { ko: '잘 꺾이지 않음. 명령에도.', en: 'Hard to break. Also hard to order around.' }, mods: { mind: 10, trust: -5 } },
  { id: 'loyal', name: { ko: '충성', en: 'Loyal' }, desc: { ko: '규정을 믿음. 대부분의 경우에는.', en: 'Believes in procedure. Mostly.' }, mods: { trust: 10 } },
  { id: 'reckless', name: { ko: '무모함', en: 'Reckless' }, desc: { ko: '먼저 뛰어들고 나중에 보고함.', en: 'Jumps first, files the report later.' }, mods: { health: 5, trust: -5 } },
  { id: 'calm', name: { ko: '침착함', en: 'Calm' }, desc: { ko: '경보가 울려도 맥박이 그대로임.', en: 'Pulse unchanged when the alarms go off.' }, mods: { mind: 10 } },
  { id: 'frail', name: { ko: '허약함', en: 'Frail' }, desc: { ko: '계단 앞에서 잠시 멈춤.', en: 'Pauses at the bottom of staircases.' }, mods: { health: -15 } },
  { id: 'lucky', name: { ko: '운이 좋음', en: 'Lucky' }, desc: { ko: '설명할 수 없는 확률로 살아남음.', en: 'Survives at statistically unexplainable rates.' }, mods: {} },
];
