'use strict';

const ART = {};
const OUT = '#22140e';

// ================= TOKI =================
const TK = {
  B: '#c77a3e', D: '#8e4a22', L: '#e3a462', W: '#f7f2e8', G: '#d4c8b6',
  N: '#3e201a', E: '#140a06', T: '#ee6f7e', M: '#5a1c1c',
};

function tokiLeg(P, xTop, leg, col, isBack, by) {
  const [dx, lift] = leg;
  const y0 = 13 + by, y1 = 18 - lift;
  const len = Math.max(1, y1 - y0);
  for (let i = 0; i <= len; i++) {
    const x = Math.round(xTop + (dx * i) / len);
    let c = col;
    if (isBack && i < 2) c = col === TK.W ? TK.B : TK.D;
    P.r(x, y0 + i, 2, 1, c);
  }
}

function buildToki(o) {
  return sprite(28, 22, (P) => {
    const b = o.bob || 0;
    tokiLeg(P, 9, o.legs[1], TK.G, true, b);
    tokiLeg(P, 17, o.legs[3], TK.G, false, b);
    // cola
    const t = o.tail;
    if (t === 0) { P.r(5, 7 + b, 3, 2, TK.B); P.r(3, 5 + b, 3, 3, TK.B); P.r(2, 3 + b, 2, 3, TK.B); P.r(1, 2 + b, 2, 2, TK.W); P.p(4, 5 + b, TK.L); }
    else if (t === 1) { P.r(5, 8 + b, 3, 2, TK.B); P.r(2, 6 + b, 4, 3, TK.B); P.r(1, 5 + b, 2, 2, TK.W); P.p(3, 6 + b, TK.L); }
    else if (t === 2) { P.r(5, 8 + b, 3, 2, TK.B); P.r(3, 7 + b, 3, 2, TK.B); P.r(1, 7 + b, 2, 2, TK.W); }
    else { P.r(6, 10 + b, 2, 3, TK.B); P.r(5, 12 + b, 2, 2, TK.W); }
    // cuerpo
    P.r(8, 8 + b, 11, 6, TK.B); P.r(7, 9 + b, 1, 4, TK.B); P.r(9, 7 + b, 8, 1, TK.B);
    P.r(10, 7 + b, 5, 1, TK.L); P.r(9, 8 + b, 3, 1, TK.L);
    P.r(9, 13 + b, 5, 1, TK.D); P.p(11, 10 + b, TK.D); P.p(12, 11 + b, TK.D); P.p(12, 12 + b, TK.D);
    // pecho blanco
    P.r(14, 11 + b, 3, 3, TK.W); P.r(16, 9 + b, 4, 5, TK.W); P.r(15, 13 + b, 4, 1, TK.G);
    // cuello
    P.r(18, 5 + b, 2, 4, TK.B); P.r(19, 6 + b, 3, 5, TK.W);
    // El pañuelo de la postal flamea hacia atrás al correr.
    P.r(16, 7 + b, 6, 2, '#c65339'); P.r(18, 9 + b, 3, 1, '#943e35');
    P.p(19, 10 + b, '#e47748'); P.r(18, 7 + b, 3, 1, '#ffbe75');
    P.r(13, 6 + b - (o.ear === 1 ? 1 : 0), 4, 1, '#df7046'); P.p(16, 7 + b, '#f4a35a');
    // cabeza
    P.r(18, 2 + b, 6, 5, TK.B); P.r(19, 1 + b, 4, 1, TK.B);
    if (o.mouth) {
      P.r(23, 4 + b, 3, 2, TK.W); P.r(23, 6 + b, 3, 1, TK.M); P.p(24, 6 + b, TK.T); P.r(22, 7 + b, 3, 1, TK.W);
    } else {
      P.r(23, 4 + b, 3, 3, TK.W); P.r(23, 6 + b, 2, 1, TK.G);
    }
    P.r(26, 4 + b, 1, 2, TK.N);
    P.r(20, 6 + b, 3, 2, TK.W);
    P.p(21, 1 + b, TK.W); P.p(22, 2 + b, TK.W); P.p(23, 3 + b, TK.W);
    if (o.eye === 'closed') P.r(20, 4 + b, 2, 1, TK.E);
    else if (o.eye === 'wide') { P.r(20, 3 + b, 2, 2, '#ffffff'); P.p(21, 4 + b, TK.E); }
    else { P.p(21, 4 + b, TK.E); P.p(21, 3 + b, TK.D); }
    if (o.pant) { P.p(24, 7 + b, TK.T); P.p(24, 8 + b, TK.T); }
    // oreja
    const e = o.ear || 0;
    if (e === 0) { P.r(17, 2 + b, 2, 4, TK.D); P.p(18, 1 + b, TK.D); }
    else if (e === 1) { P.r(16, 2 + b, 3, 2, TK.D); P.p(15, 3 + b, TK.D); }
    else if (e === 2) { P.r(17, 0 + b, 2, 3, TK.D); P.p(16, 0 + b, TK.D); }
    else { P.r(18, 3 + b, 2, 5, TK.D); }
    // patas cercanas
    tokiLeg(P, 7, o.legs[0], TK.W, true, b);
    tokiLeg(P, 15, o.legs[2], TK.W, false, b);
  }, OUT, 0, 2);
}

function buildTokiSet() {
  const RUN = [
    { legs: [[-3, 0], [-2, 1], [3, 1], [2, 0]], bob: 0, tail: 2, ear: 1 },
    { legs: [[-1, 1], [0, 0], [1, 0], [0, 1]], bob: 0, tail: 1, ear: 0 },
    { legs: [[2, 2], [3, 1], [-2, 2], [-1, 1]], bob: -1, tail: 2, ear: 1 },
    { legs: [[0, 0], [1, 1], [0, 1], [-1, 0]], bob: 0, tail: 1, ear: 0 },
  ];
  const JUMP = { legs: [[-3, 1], [-2, 2], [3, 2], [4, 3]], bob: -1, tail: 0, ear: 2 };
  const FALL = { legs: [[-1, 0], [0, 0], [2, 0], [1, 0]], bob: 0, tail: 0, ear: 2 };
  const IDLE = [
    { legs: [[-1, 0], [0, 0], [0, 0], [1, 0]], tail: 0, ear: 0, pant: true },
    { legs: [[-1, 0], [0, 0], [0, 0], [1, 0]], tail: 1, ear: 0, pant: true },
  ];
  const set = {
    run: RUN.map((f) => buildToki(f)),
    runBark: RUN.map((f) => buildToki({ ...f, mouth: true })),
    jump: buildToki(JUMP), jumpBark: buildToki({ ...JUMP, mouth: true }),
    fall: buildToki(FALL), fallBark: buildToki({ ...FALL, mouth: true }),
    idle: IDLE.map((f) => buildToki(f)),
    idleBark: buildToki({ ...IDLE[0], pant: false, mouth: true, ear: 1 }),
    wet: buildToki({ legs: [[0, 0], [0, 0], [0, 0], [0, 0]], tail: 3, ear: 3, eye: 'closed' }),
    scared: buildToki({ legs: [[-2, 0], [-1, 0], [2, 0], [1, 0]], tail: 3, ear: 2, eye: 'wide', bob: -1 }),
  };
  set.wetRun = set.run.map((c) => tint(c, '#4a8ad8', 0.35));
  set.wetJump = tint(set.jump, '#4a8ad8', 0.35);
  set.wetFall = tint(set.fall, '#4a8ad8', 0.35);
  set.wetWet = tint(set.wet, '#4a8ad8', 0.3);
  return set;
}

function buildPortrait() {
  return sprite(40, 40, (P) => {
    const B = TK.B, D = TK.D, L = TK.L, Wh = TK.W, G = TK.G, E = TK.E;
    P.e(20, 38, 14, 7, Wh);
    P.r(10, 34, 20, 3, '#c65339'); P.r(14, 37, 10, 2, '#df7046'); P.r(17, 39, 3, 1, '#943e35');
    P.e(8, 12, 5, 7, B); P.e(32, 12, 5, 7, B);
    P.e(8, 13, 3, 5, D); P.e(32, 13, 3, 5, D);
    P.e(6, 6, 3, 2, D); P.e(34, 6, 3, 2, D);
    P.e(20, 19, 11, 10, B);
    P.e(10, 25, 4, 4, B); P.e(30, 25, 4, 4, B);
    P.r(14, 10, 3, 1, L); P.r(23, 10, 3, 1, L); P.r(12, 12, 2, 1, L);
    P.r(18, 7, 4, 9, Wh); P.r(17, 14, 6, 3, Wh);
    P.e(20, 32, 9, 4, Wh);
    P.e(20, 24, 6, 5, Wh);
    P.r(15, 28, 10, 1, G);
    P.r(13, 17, 3, 3, E); P.p(13, 17, '#ffffff'); P.r(24, 17, 3, 3, E); P.p(24, 17, '#ffffff');
    P.r(12, 15, 4, 1, D); P.r(24, 15, 4, 1, D);
    P.e(20, 21, 2.5, 1.5, '#8a4a40'); P.r(19, 20, 2, 1, '#c07a70');
    P.p(20, 23, '#5a2a24'); P.p(19, 24, '#5a2a24'); P.p(21, 24, '#5a2a24'); P.p(18, 24, '#5a2a24'); P.p(22, 24, '#5a2a24');
    P.r(19, 25, 3, 2, TK.T); P.p(20, 26, '#c04858');
  }, OUT);
}

// ================= ANIMALES =================
function buildCat(pal) {
  const { C, S, Y } = pal;
  const K = '#e89090';
  const sit = (flick) => sprite(19, 15, (P) => {
    P.e(10, 8, 4, 3.5, C); P.r(4, 5, 4, 6, C); P.e(5, 3, 3, 2.5, C);
    P.p(3, 0, C); P.r(3, 1, 2, 1, C); P.p(7, 0, C); P.r(6, 1, 2, 1, C);
    P.p(4, 3, Y); P.p(6, 3, Y); P.p(5, 4, K);
    P.r(4, 11, 2, 1, C); P.r(7, 11, 2, 1, C);
    if (flick) { P.r(15, 5, 1, 6, C); P.p(16, 4, C); } else { P.r(14, 10, 2, 1, C); P.r(15, 7, 1, 4, C); P.p(16, 6, C); }
    P.p(9, 6, S); P.p(11, 7, S); P.p(10, 9, S); P.p(12, 9, S); P.p(5, 1, S); P.p(13, 8, S);
  }, '#1a1016', 1, 1);
  const run = (f) => sprite(22, 13, (P) => {
    P.r(4, 4, 10, 4, C); P.e(15, 4, 3, 2.5, C);
    P.p(13, 0, C); P.r(13, 1, 2, 1, C); P.p(17, 0, C); P.r(16, 1, 2, 1, C);
    P.p(17, 3, Y); P.p(18, 5, K);
    P.r(1, 0, 1, 4, C); P.r(2, 3, 2, 2, C);
    P.p(6, 5, S); P.p(8, 4, S); P.p(10, 5, S); P.p(12, 4, S);
    if (f === 0) { P.r(3, 8, 1, 1, C); P.r(2, 9, 1, 2, C); P.r(5, 8, 1, 3, C); P.r(12, 8, 1, 3, C); P.r(14, 8, 1, 1, C); P.r(15, 9, 1, 2, C); }
    else { P.r(6, 8, 1, 3, C); P.r(8, 8, 1, 2, C); P.r(10, 8, 1, 3, C); P.r(11, 8, 1, 2, C); }
  }, '#1a1016', 1, 1);
  return { sit: [sit(0), sit(1)], run: [run(0), run(1)] };
}

function buildBird(p) {
  const E = '#140a06', LG = p.leg || '#6a4a30';
  const sit = (peck) => sprite(13, 11, (P) => {
    P.r(9, 3, 2, 2, p.tail); P.p(10, 2, p.tail);
    P.e(6, 5, 3, 2, p.body); P.r(4, 6, 4, 1, p.belly); P.r(6, 4, 3, 1, p.wing);
    const hy = peck ? 2 : 0;
    P.e(3, 3 + hy, 2, 1.5, p.head); P.p(0, 3 + hy, p.beak); P.p(2, 2 + hy, E);
    P.p(5, 8, LG); P.p(7, 8, LG);
  }, '#1a1016', 1, 1);
  const fly = (up) => sprite(15, 11, (P) => {
    P.r(1, 4, 3, 2, p.tail); P.e(6, 5, 3, 1.5, p.body); P.r(5, 6, 3, 1, p.belly);
    P.e(10, 4, 1.5, 1.5, p.head); P.p(12, 4, p.beak); P.p(10, 3, E);
    if (up) { P.r(5, 1, 3, 3, p.wing); P.p(4, 1, p.wing); } else { P.r(5, 6, 3, 3, p.wing); P.p(4, 8, p.wing); }
  }, '#1a1016', 1, 1);
  return { sit: [sit(0), sit(1)], fly: [fly(1), fly(0)] };
}

function buildHare() {
  const C = '#a88e6a', D = '#6e5840', Wt = '#efe6d4', E = '#140a06', Pk = '#d89a90';
  const sit = (f) => sprite(19, 16, (P) => {
    P.e(11, 10, 5, 3.5, C); P.r(8, 12, 7, 2, C);
    P.e(5, 8, 2.5, 2, C);
    if (f) { P.r(6, 2, 1, 5, C); P.r(8, 3, 1, 4, C); P.p(6, 2, D); P.p(8, 3, D); }
    else { P.r(5, 1, 1, 6, C); P.r(7, 1, 1, 6, C); P.p(5, 1, D); P.p(7, 1, D); }
    P.p(4, 7, E); P.p(2, 8, Pk);
    P.r(16, 8, 2, 2, Wt); P.r(9, 13, 4, 1, Wt);
    P.r(5, 10, 1, 4, C); P.r(7, 11, 1, 3, C);
  }, '#1a1016', 1, 1);
  const run = (f) => sprite(23, 13, (P) => {
    P.e(9, 6, 6, 2.5, C); P.e(16, 5, 2, 2, C);
    P.r(11, 2, 4, 1, C); P.r(12, 1, 3, 1, C); P.p(11, 2, D);
    P.p(17, 4, E); P.p(18, 6, Pk); P.r(1, 5, 2, 2, Wt); P.r(7, 8, 4, 1, Wt);
    if (f === 0) { P.r(1, 8, 4, 1, C); P.r(3, 7, 2, 1, C); P.r(15, 8, 4, 1, C); }
    else { P.r(7, 8, 1, 3, C); P.r(11, 8, 1, 3, C); P.r(6, 10, 2, 1, C); }
  }, '#1a1016', 1, 1);
  return { sit: [sit(0), sit(1)], run: [run(0), run(1)] };
}

// ================= OBJETOS =================
function buildItems() {
  ART.soga = sprite(12, 12, (P) => P.map([
    '........ba',
    '.......bab',
    '......cab.',
    '....bbac..',
    '...baabc..',
    '..cbaacb..',
    '..cabb....',
    '.bac......',
    'bab.......',
    'ab........',
  ], { a: '#f4dca4', b: '#c8964e', c: '#8a5e2c' }), '#4a2a14', 1, 1);

  const HEART = ['.rr.rr.', 'rwrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'];
  ART.heart = sprite(9, 8, (P) => P.map(HEART, { r: '#e83848', w: '#ffc0c0' }), '#2a0c10', 1, 1);
  ART.heartEmpty = sprite(9, 8, (P) => P.map(HEART, { r: '#4a3a52', w: '#5a4a62' }), '#140a14', 1, 1);

  ART.bone = sprite(14, 7, (P) => P.map([
    '.ww......ww.',
    'wwwwwwwwwwww',
    '.wwwwwwwwww.',
    'wwwwwwwwwggw',
    '.ww......ww.',
  ], { w: '#f6eedc', g: '#d4c6a8' }), '#3a2a1a', 1, 1);

  ART.umbrella = sprite(17, 16, (P) => {
    for (let y = 0; y <= 6; y++) {
      for (let x = -7; x <= 7; x++) {
        if ((x * x) / 49 + ((6 - y) * (6 - y)) / 36 <= 1) {
          const seg = Math.floor((x + 7.5) / 3);
          P.p(x + 7, y, seg % 2 ? '#f8d040' : '#e83848');
        }
      }
    }
    P.r(2, 1, 2, 1, '#ffffff');
    P.r(7, 6, 1, 7, '#5a3a20'); P.r(5, 12, 2, 1, '#5a3a20'); P.p(5, 11, '#5a3a20');
  }, '#2a1010', 1, 1);

  const cloud = (c, light, dark, angry) => sprite(42, 20, (P) => {
    P.e(10, 12, 8, 5, c); P.e(21, 9, 10, 7, c); P.e(32, 12, 8, 5, c); P.r(4, 12, 34, 5, c);
    P.e(18, 5, 5, 2, light); P.e(9, 9, 3, 1.5, light); P.e(31, 9, 3, 1, light);
    P.r(5, 16, 32, 1, dark);
    const F = '#1e1e28';
    P.r(15, 10, 2, 2, F); P.r(25, 10, 2, 2, F);
    if (angry) {
      P.p(13, 8, F); P.p(14, 8, F); P.p(15, 9, F); P.p(16, 9, F);
      P.p(28, 8, F); P.p(27, 8, F); P.p(26, 9, F); P.p(25, 9, F);
      P.r(19, 14, 4, 1, F); P.p(18, 15, F); P.p(23, 15, F);
    } else {
      P.r(19, 14, 4, 1, F);
    }
  }, '#20202c');
  ART.cloud = cloud('#9ea4b6', '#c6cad8', '#7a8092', false);
  ART.cloudRain = cloud('#666c80', '#8a90a4', '#484c5e', true);

  ART.tub = sprite(28, 19, (P) => {
    P.e(7, 6, 4, 3, '#ffffff'); P.e(13, 5, 4, 3.5, '#f0f8ff'); P.e(19, 6, 4, 3, '#ffffff'); P.e(10, 4, 2, 2, '#dcefff');
    P.e(15, 3, 2.5, 1.5, '#f8d030'); P.e(17, 1, 1.2, 1.2, '#f8d030'); P.p(19, 1, '#f08020'); P.p(17, 1, '#1a1a1a');
    P.r(2, 8, 24, 6, '#f2f2f6'); P.r(3, 14, 22, 1, '#f2f2f6'); P.r(1, 7, 26, 1, '#ffffff');
    P.r(3, 13, 22, 1, '#c8ccd8'); P.r(2, 10, 24, 1, '#e2e4ec'); P.r(4, 11, 20, 1, '#9ac8f0');
    P.r(4, 15, 2, 2, '#d4a040'); P.r(22, 15, 2, 2, '#d4a040');
    P.r(24, 1, 1, 6, '#a8b0c0'); P.r(22, 1, 3, 1, '#a8b0c0');
  }, '#1e1a2a', 0, 1);

  ART.sprinkler = sprite(10, 8, (P) => {
    P.r(2, 3, 6, 3, '#3a8a4a'); P.r(3, 2, 4, 1, '#4aa05a'); P.r(4, 0, 2, 2, '#b8c0c8');
  }, '#142018', 0, 1);

  // Botones táctiles
  const btn = (icon) => sprite(34, 34, (P) => {
    P.e(16, 16, 15, 15, 'rgba(255,255,255,0.9)');
    P.e(16, 16, 13, 13, 'rgba(40,24,60,0.9)');
    icon(P);
  }, null, 1, 1);
  ART.btnJump = btn((P) => {
    const c = '#ffffff';
    for (let i = 0; i < 7; i++) P.r(16 - i, 9 + i, 1 + i * 2, 1, c);
    P.r(13, 16, 7, 7, c);
  });
  ART.btnBark = btn((P) => {
    const c = '#ffffff';
    P.e(16, 19, 5, 4, c); P.e(10, 13, 2, 2.5, c); P.e(14, 10, 2, 2.5, c); P.e(19, 10, 2, 2.5, c); P.e(23, 13, 2, 2.5, c);
  });
}

// ================= DECORACIÓN =================
function buildDeco() {
  ART.espinillo = sprite(34, 30, (P) => {
    const bark = '#786e56', shade = '#768354', leaf = '#92995b';
    paperShape(P,bark,14,30,17,21,15,16,10,12,16,15,18,18,22,12,24,11,20,19,18,23,17,30);
    inkLine(P,17,22,8,17,bark);
    P.e(8,15,6,3,shade); P.e(15,11,7,3,shade); P.e(24,10,8,4,shade);
    P.e(8,13,5,2,leaf); P.e(14,9,7,3,leaf); P.e(25,8,6,3,leaf);
    for (const [x,y] of [[4,13],[8,12],[12,8],[15,9],[18,10],[22,7],[26,6],[29,8]]) {
      P.r(x,y,2,1,'#c7af67'); P.p(x+1,y-1,'#d7c17c');
    }
  }, null);

  ART.palm = sprite(30, 44, (P) => {
    const T = '#9b8666', TD = '#87795d', L1 = '#7e926b', L2 = '#94a374', L3 = '#a9b182';
    for (let y = 12; y < 43; y++) {
      const x = 14 + Math.round(Math.sin(y * 0.12) * 1.2);
      P.r(x, y, 2, 1, y % 3 === 0 ? TD : T);
    }
    const cx = 15, cy = 11;
    for (let a = 0; a < 15; a++) {
      const ang = Math.PI * (0.92 + (a / 14) * 1.16);
      const len = 10 + (a % 3);
      for (let r = 2; r <= len; r++) {
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r + (Math.abs(Math.cos(ang)) * r * r) / 30;
        P.p(x, y, r > len - 3 ? L3 : a % 2 ? L1 : L2);
      }
    }
    P.e(15, 11, 2, 1.5, '#918268');
  }, null);

  ART.cardon = sprite(16, 28, (P) => {
    const C = '#84996e', D = '#738767', L = '#a4b082';
    P.r(6, 2, 4, 25, C); P.r(7, 1, 2, 1, C); P.r(7, 3, 1, 23, L); P.r(9, 3, 1, 23, D);
    P.r(2, 10, 2, 8, C); P.r(2, 17, 4, 2, C); P.p(2, 9, C);
    P.r(12, 6, 2, 8, C); P.r(10, 13, 4, 2, C); P.p(12, 5, C);
    P.p(7, 0, '#c39483');
  }, null, 0, 1);

  ART.pasto = sprite(14, 9, (P) => {
    const c = ['#d8c068', '#b8a048', '#e8d488'];
    for (let i = 0; i < 9; i++) {
      const x = 2 + i + (i % 2);
      const h = 3 + ((i * 7) % 5);
      for (let y = 0; y < h; y++) P.p(x + Math.round((i - 4) * y * 0.12), 8 - y, c[i % 3]);
    }
  }, null);

  ART.stone = sprite(16, 9, (P) => {
    P.e(7, 5, 6, 3.5, '#9c9090'); P.e(6, 4, 4, 2, '#bcb0aa'); P.p(9, 6, '#7a6e6c'); P.p(4, 6, '#c49c92');
    P.e(13, 6, 2.5, 2, '#8a7e7c');
  }, '#2e2626');

  ART.lamp = sprite(14, 46, (P) => {
    const C = '#3e4450', L = '#5a6270';
    P.r(5, 5, 2, 40, C); P.r(5, 5, 1, 40, L); P.r(4, 42, 4, 3, C);
    P.r(5, 3, 7, 2, C); P.r(9, 5, 4, 2, '#2a2e36'); P.r(9, 7, 4, 1, '#fff4c0');
  }, '#14161c');

  ART.lapacho = sprite(40, 46, (P) => {
    const T = '#5a3c2c', A = '#e070a8', B = '#c44c88', Cc = '#f8a4cc';
    P.r(18, 22, 3, 23, T); P.r(14, 20, 5, 2, T); P.r(21, 18, 5, 2, T); P.r(12, 18, 2, 3, T); P.r(26, 16, 2, 3, T);
    P.e(12, 15, 8, 6, B); P.e(28, 14, 8, 6, B); P.e(20, 11, 10, 8, A); P.e(11, 13, 5, 4, A); P.e(29, 12, 5, 4, A);
    P.e(18, 7, 5, 3, Cc); P.e(27, 10, 3, 2, Cc); P.e(9, 11, 3, 2, Cc);
    const R = mulberry32(7);
    for (let i = 0; i < 18; i++) P.p(6 + R() * 28, 5 + R() * 14, i % 2 ? '#ffd0e4' : B);
  }, '#2a1420');

  ART.tree = sprite(34, 44, (P) => {
    const T = '#5a4030', A = '#3f7f3a', B = '#2e6a2e', Cc = '#62a44c';
    P.r(16, 22, 3, 21, T);
    P.e(17, 16, 12, 10, B); P.e(17, 13, 10, 8, A); P.e(12, 11, 4, 3, Cc); P.e(21, 8, 4, 2, Cc);
  }, '#142214');

  ART.bush = sprite(22, 12, (P) => {
    P.e(6, 7, 5, 4, '#3a7a36'); P.e(15, 7, 6, 4, '#3a7a36'); P.e(10, 5, 6, 4, '#4f9a44'); P.e(9, 3, 3, 1.5, '#72b85a');
    P.p(5, 6, '#f0e060'); P.p(14, 5, '#f0e060'); P.p(17, 8, '#f07070');
  }, '#122012');

  ART.lampNight = sprite(16, 48, (P) => {
    const C = '#2a303c', L = '#4a5468';
    P.r(7, 10, 2, 36, C); P.r(7, 10, 1, 36, L); P.r(5, 44, 6, 3, C);
    P.r(3, 5, 10, 2, C); P.r(4, 7, 8, 5, '#2a2418');
    P.r(5, 8, 6, 3, '#ffe9a0'); P.r(6, 9, 4, 1, '#fff8d8');
    P.p(3, 9, '#c8a060'); P.p(12, 9, '#c8a060');
    P.p(4, 6, '#ffe9a0'); P.p(11, 6, '#ffe9a0');
    P.p(7, 4, '#fff4c0'); P.p(8, 3, '#fff6d0');
    P.p(2, 11, '#a88848'); P.p(13, 11, '#a88848');
  }, '#10141c');

  ART.willow = sprite(36, 50, (P) => {
    const T = '#3a3028', L = '#143828', M = '#1e5236', H = '#2e7048';
    P.r(17, 18, 3, 31, T); P.r(16, 28, 2, 2, T); P.r(19, 24, 2, 2, T);
    P.e(18, 14, 12, 7, M); P.e(18, 11, 8, 5, H); P.e(12, 12, 4, 3, H);
    for (let i = 0; i < 8; i++) {
      const x = 4 + i * 4;
      const h = 16 + (i % 3) * 5;
      for (let y = 0; y < h; y++) P.p(x + ((y + i) % 5 === 0 ? 1 : 0), 16 + y, y % 2 ? L : M);
    }
  }, '#0c1810');

  ART.flower = sprite(12, 12, (P) => {
    P.r(5, 5, 1, 7, '#1e5a30');
    P.p(4, 3, '#f07098'); P.p(6, 3, '#f07098'); P.p(5, 2, '#f07098'); P.p(5, 4, '#f07098'); P.p(5, 3, '#ffe070');
    P.p(8, 6, '#f0e060'); P.p(9, 5, '#f0e060'); P.p(8, 5, '#fff4a0');
    P.p(2, 6, '#f07070'); P.p(1, 5, '#f07070');
  }, null);

  ART.junco = sprite(18, 32, (P) => {
    const C = '#6a9830', D = '#3e6818', G = '#e4cc68';
    for (let i = 0; i < 4; i++) {
      const x = 2 + i * 4;
      const h = 20 + (i % 2) * 8;
      for (let y = 0; y < h; y++) {
        const lean = Math.round(Math.sin((y + i * 2) * 0.22) * 1.4);
        P.p(x + lean, 31 - y, y > h - 4 ? G : (i % 2 ? C : D));
      }
    }
  }, null);
}

// Plataformas (con caché por tamaño)
const platCache = {};
function platImage(kind, w, h) {
  const key = kind + w + 'x' + h;
  if (platCache[key]) return platCache[key];
  let c;
  const R = mulberry32(w * 31 + h * 7);
  if (kind === 'rock') {
    c = sprite(w + 2, h + 2, (P) => {
      P.r(1, 2, w - 2, h - 1, '#a89a96'); P.r(0, 4, w, h - 4, '#a89a96'); P.r(2, 1, w - 4, 1, '#a89a96');
      P.r(2, 1, w - 4, 2, '#cbbfb8'); P.r(1, 3, w - 2, 1, '#bcb0aa');
      P.r(1, h - 1, w - 2, 2, '#857874');
      for (let i = 0; i < (w * h) / 10; i++) P.p(1 + R() * (w - 2), 4 + R() * (h - 5), R() < 0.5 ? '#c49c92' : '#7a6e6c');
      for (let i = 0; i < w / 14; i++) { const x = 4 + R() * (w - 8); for (let y = 4; y < 4 + R() * (h - 6); y++) P.p(x + (y % 3 === 0 ? 1 : 0), y, '#6e6260'); }
      for (let x = 2; x < w - 2; x++) if (R() < 0.35) P.p(x, 1, '#7ab048');
    }, '#3a2e2e', 1, 0);
  } else if (kind === 'hedge') {
    c = sprite(w + 2, h + 2, (P) => {
      P.r(1, 1, w, h + 1, '#3a803a'); P.r(1, 1, w, 2, '#5aa84a');
      for (let i = 0; i < (w * h) / 5; i++) P.p(1 + R() * w, 2 + R() * h, R() < 0.5 ? '#2c662c' : '#52984a');
      for (let i = 0; i < w / 6; i++) P.p(2 + R() * (w - 2), 2 + R() * (h - 2), R() < 0.5 ? '#f4f0f0' : '#f0b0c8');
    }, '#122012', 0, 0);
  } else if (kind === 'bench') {
    c = sprite(w + 2, h + 2, (P) => {
      P.r(3, 3, 2, h - 2, '#2e2e36'); P.r(w - 4, 3, 2, h - 2, '#2e2e36');
      P.r(1, 1, w, 2, '#b8743e'); P.r(1, 3, w, 1, '#8a5428'); P.r(1, 1, w, 1, '#d08c50');
    }, '#1a120c', 0, 0);
  } else if (kind === 'container') {
    c = sprite(w + 2, h + 2, (P) => {
      P.r(1, 3, w, h - 2, '#2e7a4a'); P.r(0, 1, w + 2, 3, '#23603a'); P.r(1, 1, w, 1, '#3a9058');
      for (let x = 4; x < w - 2; x += 4) P.r(x, 5, 1, h - 7, '#23603a');
      P.r(3, h - 1, 3, 2, '#1a1a1a'); P.r(w - 4, h - 1, 3, 2, '#1a1a1a');
      P.r(w / 2 - 4, 6, 8, 3, '#e8e8e8'); P.r(w / 2 - 3, 7, 6, 1, '#2e7a4a');
    }, '#0e1e14', 0, 0);
  } else if (kind === 'trampoline') {
    c = sprite(w + 2, h + 2, (P) => {
      P.r(0, h - 2, 3, 3, '#3a3a3a'); P.r(w - 1, h - 2, 3, 3, '#3a3a3a');
      for (let x = 2; x < w; x += 2) P.r(x, h - 3, 1, 4, '#5a5a5a');
      P.r(1, 1, w, 2, '#e83020'); P.r(1, 1, w, 1, '#ff5040');
      for (let x = 0; x < w; x++) if (x % 2 === 0) P.p(x, 2, '#c02020');
    }, '#1a1a1a', 0, 0);
  } else if (kind === 'tightrope') {
    c = sprite(w + 2, 3, (P) => {
      P.r(0, 1, w + 2, 1, '#8a7060'); P.r(0, 0, w + 2, 1, '#b09080');
    }, null, 0, 0);
  }
  platCache[key] = c;
  return c;
}

// ================= FONDOS =================
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// Scenery is printed onto the parallax strips once. Integer scanlines keep
// even the diagonal rock faces and tent ropes on the game's pixel grid.
function paperShape(P, ink, ...xy) {
  const ys = xy.filter((_, i) => i % 2);
  for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) {
    const hits = [], scan = y + 0.5;
    for (let i = 0, j = xy.length - 2; i < xy.length; j = i, i += 2) {
      const a = xy[j + 1], b = xy[i + 1];
      if ((a > scan) !== (b > scan)) hits.push(xy[j] + (xy[i] - xy[j]) * (scan - a) / (b - a));
    }
    hits.sort((a, b) => a - b);
    for (let i = 0; i + 1 < hits.length; i += 2) {
      const x = Math.ceil(hits[i] - 0.5);
      P.r(x, y, Math.ceil(hits[i + 1] - 0.5) - x, 1, ink);
    }
  }
}

function inkLine(P, x, y, xx, yy, ink) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(xx - x), Math.abs(yy - y))));
  for (let i = 0; i <= n; i++) P.p(lerp(x, xx, i / n), lerp(y, yy, i / n), ink);
}

function pathTile(w, seed, [rim, turf, light, soil, seam, shale]) {
  return sprite(w, 32, (P) => {
    const R = mulberry32(seed);
    P.r(0, 2, w, 30, soil);
    for (let x = 0; x < w; x++) {
      const a = 2 * Math.PI * x / w;
      const y = Math.round(19 + 3 * Math.sin(a) + 2 * Math.sin(2 * a));
      P.r(x, y, 1, 32 - y, seam);
      P.r(x, y + 4 + Math.round(2 * Math.sin(3 * a)), 1, 6, soil);
      P.r(x, 2, 1, 4 + R() * 2, turf);
      P.p(x, 2, rim);
      if (R() < 0.14) P.r(x, 1, 2, 1, rim);
    }
    for (let i = 0; i < w / 3; i++) {
      const x = Math.floor(R() * (w - 4)), y = 8 + Math.floor(R() * 22);
      P.r(x, y, 1 + R() * 3, 1, i % 3 ? shale : light);
      if (i % 7 === 0) P.r(x + 1, y + 1, 3, 1, seam);
    }
  }, null);
}

function makeSky(colors, sun) {
  const w = 420, c = makeCanvas(w, H), g = c.getContext('2d');
  const img = g.createImageData(w, H), d = img.data;
  const rgb = colors.map(hexToRgb);
  const n = rgb.length;
  const sunRgb = hexToRgb(sun.col), glowRgb = hexToRgb(sun.glow);
  for (let y = 0; y < H; y++) {
    const f = (y / (H - 1)) * (n - 1);
    const i = Math.min(n - 2, Math.floor(f));
    const fr = f - i;
    for (let x = 0; x < w; x++) {
      const th = BAYER[(y % 4) * 4 + (x % 4)] / 16;
      const step = Math.floor(fr * 6 + th) / 6;
      const d2 = (x - sun.x) ** 2 + (y - sun.y) ** 2;
      const halo = Math.max(0, 1 - d2 / (sun.r * 3.2) ** 2);
      const k = (y * w + x) * 4;
      for (let j = 0; j < 3; j++) {
        d[k + j] = d2 < sun.r * sun.r ? sunRgb[j]
          : lerp(lerp(rgb[i][j], rgb[i + 1][j], step), glowRgb[j], halo * halo * 0.55);
      }
      d[k + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return c;
}

function makeCloudLayer(w, seed, col, shade, count, yMin, yMax) {
  const c = makeCanvas(w, H), g = c.getContext('2d');
  const P = painter(g);
  const R = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const cx = (i + 0.15 + R() * 0.7) * w / count, cy = yMin + R() * (yMax - yMin);
    const s = 0.55 + R() * 0.9;
    for (const off of [-w, 0, w]) {
      const x = cx + off;
      P.e(x - 7 * s, cy, 11 * s, 3 * s, col);
      P.e(x, cy - 2 * s, 8 * s, 5 * s, col);
      P.e(x + 8 * s, cy, 9 * s, 3 * s, col);
      P.e(x, cy + 2 * s, 19 * s, 2 * s, shade);
      P.r(x - 26 * s, cy + s, 40 * s, 1, col);
      P.r(x + 9 * s, cy + 4 * s, 16 * s, 1, shade);
      P.r(x + 29 * s, cy + 4 * s, 5 * s, 1, shade);
    }
  }
  return c;
}

function ridgeHeights(w, base, harm, seed) {
  const R = mulberry32(seed);
  const ph = harm.map(() => R() * Math.PI * 2);
  const hs = [];
  for (let x = 0; x < w; x++) {
    let y = base;
    harm.forEach(([k, a], i) => { y -= a * (0.5 + 0.5 * Math.sin((2 * Math.PI * k * x) / w + ph[i])); });
    hs.push(Math.round(y));
  }
  return hs;
}

function makeRidge(w, hs, fill, ridge, shade) {
  const c = makeCanvas(w, H), g = c.getContext('2d');
  for (let x = 0; x < w; x++) {
    const y = hs[x];
    g.fillStyle = fill; g.fillRect(x, y, 1, H - y);
    const slope = hs[(x + 1) % w] - hs[(x - 1 + w) % w];
    if (slope > 0 && shade) {
      g.fillStyle = shade;
      const len = Math.min(H - y, 4 + slope * 2, 10);
      for (let yy = 1; yy < len; yy++) if (((x + yy) & 1) === 0 || yy < 3) g.fillRect(x, y + yy, 1, 1);
    }
    g.fillStyle = ridge; g.fillRect(x, y, 1, 1);
    if (slope < 0) g.fillRect(x, y + 1, 1, 1);
  }
  return c;
}

function buildSierrasBG() {
  const bg = {};
  bg.sky = makeSky(['#5295ae', '#9dcece', '#f4e3bd', '#ffedca'],
    { x: 185, y: 39, r: 10, col: '#fff3ce', glow: '#ffe6ad' });
  bg.clouds = makeCloudLayer(600, 11, '#ecede0', '#c5dcd5', 5, 34, 69);

  // Two granite groups: blocky tors, warm west faces, cool gullies.
  bg.far = sprite(520, H, (P) => {
    const shape = (c, ...xy) => paperShape(P, c, ...xy);
    shape('#afbbbb', 0,88, 25,82, 47,85, 79,69, 108,76, 148,65, 160,66, 192,79,
      218,75, 265,91, 291,83, 325,85, 374,66, 390,69, 438,79, 469,74, 500,83, 520,88, 520,H, 0,H);
    shape('#80999c', 0,99, 24,89, 39,82, 52,80, 68,65, 73,63, 76,54, 84,52,
      87,56, 90,47, 98,46, 104,51, 107,59, 115,58, 122,69, 137,73, 158,87,
      184,94, 210,89, 245,102, 277,96, 296,85, 318,77, 332,67, 340,69,
      356,58, 368,60, 377,67, 387,68, 406,82, 432,88, 453,85, 475,93, 500,95, 520,99, 520,H, 0,H);
    shape('#c7b9a2', 39,82, 52,80, 68,65, 73,63, 76,54, 84,52, 80,62, 68,75, 64,76, 52,86);
    shape('#d5c3a9', 76,68, 87,56, 90,47, 98,46, 95,54, 91,56, 88,64);
    shape('#a6aba1', 60,88, 76,68, 88,64, 83,73, 88,71, 77,81);
    shape('#718896', 99,48, 104,51, 107,59, 115,58, 122,69, 137,73, 158,87,
      127,77, 120,78, 109,69, 104,71, 108,61, 99,64);
    shape('#a4aaa2', 298,86, 332,67, 339,69, 325,79, 322,77);
    shape('#c8bba6', 335,77, 356,58, 365,59, 353,68, 347,70, 342,77);
    shape('#758e98', 365,62, 377,67, 387,68, 407,83, 382,75, 378,77);
    // Morning haze pools between the successive sierras.
    shape('#93b2aa', 0,102, 32,99, 63,93, 85,96, 117,89, 136,92, 163,98, 187,100,
      204,95, 232,99, 271,106, 305,95, 336,90, 366,95, 413,99, 449,95, 484,104, 520,102, 520,H, 0,H);
    P.r(94,41,1,6,'#697f8a'); P.r(92,43,5,1,'#697f8a');
  }, null);

  const mw = 600, mh = ridgeHeights(mw, 124, [[1, 9], [3, 13], [7, 4]], 5);
  bg.mid = makeRidge(mw, mh, '#8ba58a', '#adc09b', '#8ba58a');
  {
    const P = painter(bg.mid.getContext('2d')), R = mulberry32(9);
    // Down-valley stream: narrow at the head, wider as it turns towards us.
    paperShape(P, '#b9d1c3', 155,116, 188,116, 201,118, 168,121, 177,123, 209,124,
      222,127, 185,132, 190,136, 151,142, 135,139, 173,133, 171,129, 208,126,
      165,124, 160,121, 194,118);
    P.r(175,122,10,1,'#d9debf'); P.r(191,128,9,1,'#d9debf');
    for (let i = 0; i < 48; i++) {
      const x = 3 + Math.floor(R() * (mw - 10)), y = mh[x] + 2 + R() * 6;
      P.e(x, y, 2 + R() * 3, 1 + R(), '#789a87');
    }
    // Capilla serrana, campanario and its avenue of cypresses.
    const x = 219, y = mh[x] + 2;
    for (const d of [-11,-7,22,25]) {
      P.r(x+d, y-5, 1, 6, '#747f70'); P.e(x+d, y-6, 1.5, 4, '#74917e');
    }
    P.r(x,y-6,17,7,'#e1d5b3'); P.r(x+13,y-6,5,7,'#c7bea5');
    paperShape(P,'#b67e68', x-1,y-6, x+3,y-10, x+16,y-10, x+19,y-6);
    P.r(x+1,y-12,5,12,'#eee1bc'); P.r(x+2,y-11,2,3,'#828c87');
    P.r(x+3,y-17,1,5,'#8e8b7b'); P.r(x+2,y-16,3,1,'#8e8b7b');
    P.r(x+9,y-4,2,5,'#8c8d79');
  }

  const nw = 480, nh = ridgeHeights(nw, 147, [[2, 9], [5, 5], [9, 2]], 8);
  bg.near = makeRidge(nw, nh, '#aab278', '#bfc08a', '#a0ac75');
  {
    const P = painter(bg.near.getContext('2d')), R = mulberry32(21);
    for (const [x, s] of [[37,0.8],[60,0.55],[281,1],[299,0.55],[405,0.7]]) {
      const y = nh[x] + 2, trunk = '#707c65';
      inkLine(P,x,y,x+1,y-8*s,trunk); inkLine(P,x+1,y-4*s,x-3*s,y-9*s,trunk);
      P.e(x-2*s,y-9*s,6*s,2*s,'#7c9272'); P.e(x+4*s,y-11*s,6*s,3*s,'#829976');
      P.r(x+2*s,y-13*s,4*s,1,'#a8b184');
    }
    for (let i = 0; i < 65; i++) {
      const x = Math.floor(R() * nw);
      P.r(x, nh[x] + 2 + R() * 11, 1 + R() * 3, 1, i % 4 ? '#bac087' : '#92a374');
    }
  }
  bg.ground = pathTile(64, 4, ['#c5bf79','#859553','#bc946b','#ac7e59','#946b51','#b88b66']);

  bg.layers = [
    { img: bg.clouds, f: 0.05, drift: 5 },
    { img: bg.far, f: 0.12 },
    { img: bg.mid, f: 0.26 },
    { img: bg.near, f: 0.5 },
  ];
  return bg;
}

function drawHouse(P, R, x0, base, hw, hh) {
  const walls = ['#e0c3a9', '#dccdb5', '#d8b8a7', '#d9cfba', '#c8c0af'];
  const wall = walls[Math.floor(R() * walls.length)];
  const top = base - hh;
  const upper = hw-16, ux = x0 + Math.floor(R()*9);
  P.r(x0,top+14,hw,hh-14,wall); P.r(ux,top,upper,16,wall);
  P.r(ux+upper-7,top+1,7,14,'#b7aaa3');
  if (R() < 0.45) {
    paperShape(P,'#b17f73',ux-2,top+1,ux+6,top-5,ux+upper-8,top-5,ux+upper+2,top+1);
    P.r(ux+5,top-4,upper-14,1,'#c89680');
  } else {
    // Roof terrace and the familiar Argentine tanque de agua.
    P.r(ux+upper-12,top-5,6,6,'#a49d9e');
    P.r(ux+upper-13,top-5,8,1,'#b6adab'); P.r(ux+upper-12,top-6,6,1,'#b6adab');
    P.r(ux-1,top-1,upper+2,2,'#ede0c5');
  }
  const glass = '#87969a', slat = '#ab978b';
  P.r(ux+4,top+4,upper-15,7,glass);
  P.r(ux+5,top+4,upper-17,2,'#a1aaa8'); P.r(ux+11,top+4,1,7,wall);
  P.r(x0-1,top+14,hw+2,2,'#e5d1b3'); P.r(x0,top+16,hw-5,2,'#c5b29f');
  P.r(x0+5,top+21,13,hh-24,glass); P.r(x0+6,top+21,4,hh-24,'#afb4ac');
  P.r(x0+10,top+21,1,hh-24,wall);
  if (R() < 0.55) {
    P.r(x0+hw-23,top+21,19,hh-21,slat);
    for (let x = x0+hw-21; x < x0+hw-5; x += 4) P.r(x,top+21,1,hh-21,'#b8a490');
  } else {
    P.r(x0+hw-16,top+20,8,hh-20,'#a58a7f'); P.p(x0+hw-10,base-6,'#ded1a6');
    P.e(x0+hw-3,base-4,3,3,'#9aa490'); P.r(x0+hw-5,base-2,4,3,'#b88c79');
  }
}

function buildDoctaBG() {
  const bg = {};
  bg.sky = makeSky(['#829ab6','#becbd0','#f2d5bd','#f2ddbc'], { x: 96, y: 61, r: 9, col: '#fff0d4', glow: '#f5dec7' });
  bg.clouds = makeCloudLayer(600, 31, '#e9ddd3', '#d3ccce', 4, 33, 71);

  const fw = 540;
  bg.far = makeRidge(fw, ridgeHeights(fw, 126, [[1, 16], [3, 7], [7, 3]], 13), '#b0a5b6', '#c0b3bd', '#b0a5b6');

  const cw = 520;
  bg.city = makeCanvas(cw, H);
  {
    const g = bg.city.getContext('2d'), P = painter(g), R = mulberry32(17);
    let x = 0;
    while (x < cw - 12) {
      const bw = 8 + Math.floor(R() * 14), bh = 8 + Math.floor(R() * 26);
      P.r(x, 142 - bh, bw, bh, '#aca7b3');
      for (let yy = 142 - bh + 3; yy < 140; yy += 4) for (let xx = x + 2; xx < x + bw - 1; xx += 4) if (R() < 0.4) P.r(xx, yy, 2,1,'#c3b9bc');
      x += bw + Math.floor(R() * 5);
    }
    // Faro del Bicentenario
    const fx = 156;
    for (let i = 0; i < 61; i++) {
      const w = 3+Math.round(3*Math.abs(Math.sin(i/9)));
      P.r(fx-w/2,135-i,w,1,'#c4b6b7'); P.p(fx-w/2,135-i,'#e0cbc2');
    }
    P.r(fx-2,72,5,3,'#c6bbbd'); P.r(fx,69,1,3,'#d7c8c1');
  }

  const hw = 720;
  bg.houses = makeCanvas(hw, H);
  {
    const g = bg.houses.getContext('2d'), P = painter(g), R = mulberry32(23);
    P.r(0, 140, hw, 12, '#a1ac93');
    const lap = sprite(30, 36, (Q) => {
      Q.r(14, 15, 2, 21, '#95847f'); Q.e(9, 13, 6, 5, '#bb90a5'); Q.e(21, 12, 6, 5, '#c097a9'); Q.e(15, 9, 8, 6, '#cca2af'); Q.e(14, 6, 4, 2, '#dfb6bf');
      Q.r(8,10,3,1,'#ddafba'); Q.p(21,12,'#e1bcc1');
    }, null);
    const grn = sprite(24, 36, (Q) => {
      Q.r(11, 17, 2, 19, '#95847f'); Q.e(12, 13, 9, 8, '#91a393'); Q.e(10, 10, 6, 5, '#a6b39a');
    }, null);
    const cypress = sprite(10, 34, (Q) => { Q.e(5, 17, 3.5, 15, '#869c92'); Q.e(4, 14, 1.5, 9, '#9cae98'); }, null);
    let x = 6;
    while (x < hw - 90) {
      const w = 46 + Math.floor(R() * 26), h = 30 + Math.floor(R() * 14);
      drawHouse(P, R, x, 144, w, h);
      x += w;
      const gap = 10 + Math.floor(R() * 14);
      const t = R();
      const tree = t < 0.45 ? lap : t < 0.8 ? grn : cypress;
      g.drawImage(tree, Math.round(x + gap / 2 - tree.width / 2), 146 - tree.height);
      x += gap;
    }
    while (x < hw - 20) { g.drawImage(R() < 0.5 ? lap : grn, x, 110); x += 26; }
    // Broken garden hedges leave open views into the patios.
    for (let i = 19; i < hw-32; i += 77) {
      P.e(i+10,144,11,3,'#95a18c'); P.e(i+22,144,7,2,'#9da891');
    }
  }

  bg.ground = sprite(64, 32, (P) => {
    const R = mulberry32(6);
    P.r(0, 2, 64, 12, '#c2bdb3'); P.r(0, 2, 64, 1, '#dcd8d0');
    for (let x = 0; x < 64; x += 16) P.r(x, 3, 1, 11, '#a29d93');
    P.r(0, 8, 64, 1, '#a9a49a');
    for (let i = 0; i < 30; i++) P.p(R() * 64, 3 + R() * 11, R() < 0.5 ? '#b4afa5' : '#d0cbc1');
    P.r(0, 14, 64, 2, '#9a958c'); P.r(0, 16, 64, 1, '#6e6a64');
    P.r(0, 17, 64, 15, '#50505a'); P.r(0, 17, 64, 2, '#3e3e46');
    for (let i = 0; i < 80; i++) P.p(R() * 64, 19 + R() * 13, R() < 0.5 ? '#5c5c66' : '#46464e');
    P.r(4, 25, 20, 2, '#e8d068');
  }, null);

  bg.layers = [
    { img: bg.clouds, f: 0.05, drift: 5 },
    { img: bg.far, f: 0.1 },
    { img: bg.city, f: 0.18 },
    { img: bg.houses, f: 0.45 },
  ];
  return bg;
}

function paintStars(c, count, seed, yMax) {
  const P = painter(c.getContext('2d')), R = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const x = Math.floor(R() * c.width);
    const y = Math.floor(R() * yMax);
    P.p(x, y, R() < 0.18 ? '#c1cbd2' : '#8698af');
  }
}

function buildParqueBG() {
  const bg = {};
  bg.sky = makeSky(
    ['#242c52', '#384968', '#57768a', '#739194'],
    { x: 193, y: 43, r: 8, col: '#e4dfc2', glow: '#8fa6ac' },
  );
  paintStars(bg.sky, 50, 41, 85);
  {
    const P = painter(bg.sky.getContext('2d')), R = mulberry32(42);
    P.e(195,45,2,1.5,'#c7cbb9'); P.p(189,41,'#cad0bb');
    for (const [x,y] of [[66,35],[60,42],[71,44],[64,52]]) {
      P.p(x,y,'#dee2cd'); P.p(x,y+1,'#93a9b5');
    }
    P.r(0,115,420,65,'#536f80'); P.r(0,126,420,54,'#496575');
    for (let i = 0; i < 32; i++) {
      const y = 116+R()*28, x = 193+(R()-0.5)*(8+(y-115)*1.3);
      P.r(x,y,2+R()*7,1,i%3 ? '#788f94' : '#9da9a0');
    }
  }

  bg.clouds = makeCloudLayer(520, 53, '#586883', '#4b5d77', 3, 54, 74);

  const fw = 480;
  bg.far = makeCanvas(fw, H);
  {
    const g = bg.far.getContext('2d'), P = painter(g), R = mulberry32(61);
    const hs = ridgeHeights(fw,111,[[2,9],[7,4],[19,4]],61);
    for (let x = 0; x < fw; x++) P.r(x,hs[x],1,116-hs[x],'#425e70');
    for (let i = 0; i < 24; i++) {
      const x = Math.floor(R() * fw), h = 3+R()*7;
      for (const off of [-fw, 0, fw]) {
        P.e(off+x,hs[x]-1,4+i%6,h,'#425e70');
      }
      if (i%3 === 0) P.r(x,114,2,1,'#c9b797');
      P.r(x,117+i%5,5+i%8,1,'#607e89');
    }
  }

  const mw = 560;
  bg.mid = makeCanvas(mw, H);
  {
    const P = painter(bg.mid.getContext('2d'));
    // Glorieta on the island, amber lamps echoed on the laguna.
    const x = 95, y = 118;
    P.e(x,y+1,36,3,'#415e65'); P.e(x+10,y-1,18,3,'#46696a');
    paperShape(P,'#686d7c',x-17,y-13,x-8,y-17,x,y-23,x+7,y-17,x+17,y-13);
    inkLine(P,x,y-22,x-15,y-14,'#93918e');
    P.r(x,y-26,1,4,'#afb0a2'); P.r(x-18,y-13,36,2,'#a4a295');
    for (const d of [-14,-5,5,14]) P.r(x+d,y-11,1,11,'#899591');
    for (const d of [-10,9]) {
      P.r(x+d,y-10,1,2,'#ac968d'); P.r(x+d-1,y-8,3,3,'#d7bb8e'); P.p(x+d,y-7,'#ebd3a2');
      P.r(x+d-2,y+5,4,1,'#959790'); P.r(x+d,y+8,2,1,'#809094');
    }
    P.r(x-15,y-2,30,1,'#7c8984');
    for (const tx of [225,237,405,422]) {
      P.e(tx,121,15,2,'#46636b'); P.r(tx,114,1,6,'#485d63');
      P.e(tx,111,6,6,'#48696f'); P.e(tx-3,112,4,3,'#48696f');
    }
  }

  const nw = 640;
  bg.near = makeCanvas(nw, H);
  {
    const P = painter(bg.near.getContext('2d'));
    const hs = ridgeHeights(nw,148,[[2,6],[5,4],[12,2]],71);
    for (let x = 0; x < nw; x++) P.r(x,hs[x],1,H-hs[x],'#476864');
    for (const x of [30,39,164,293,307,482,535]) {
      const y = hs[x]+1;
      for (let j = 0; j < 5; j++) {
        inkLine(P,x,y,x+j*2-4,y-4-j%3*2,'#567777');
      }
    }
  }

  bg.ground = pathTile(64,44,['#81a18e','#557b6a','#637b78','#405858','#364e52','#526a66']);

  bg.layers = [
    { img: bg.clouds, f: 0.04, drift: 2 },
    { img: bg.far, f: 0.12 },
    { img: bg.mid, f: 0.28 },
    { img: bg.near, f: 0.5 },
  ];
  return bg;
}

function buildAtardecerBG() {
  const bg = {};
  bg.sky = makeSky(
    ['#655687', '#b57993', '#ed9984', '#ffd395', '#ffdfa8'],
    { x: 91, y: 84, r: 13, col: '#fff0b8', glow: '#ffd49b' },
  );
  {
    // Keep the broken reflection in the sun's coordinate space as land scrolls.
    const P = painter(bg.sky.getContext('2d')), R = mulberry32(97);
    P.r(76,88,22,1,'#ffd3a0'); P.r(83,92,26,1,'#f5ba95');
    P.r(0,113,420,67,'#d99b93'); P.r(0,124,420,56,'#cb9094'); P.r(0,136,420,44,'#be8893');
    for (let i = 0; i < 32; i++) {
      const y = 114 + R()*29, spread = 8+(y-114)*0.8;
      P.r(91+(R()-0.5)*2*spread,y,3+R()*11,1,i%3 ? '#f0b495' : '#f9c99c');
    }
  }
  bg.clouds = makeCloudLayer(600, 83, '#eab4a5', '#ce92a1', 4, 33, 65);

  const fw = 520;
  const fh = ridgeHeights(fw, 115, [[1, 21], [2, 10], [5, 5], [9, 2]], 33);
  bg.far = makeRidge(fw, fh, '#a68596', '#c2979f', '#a68596');
  bg.far.getContext('2d').clearRect(0,114,fw,H-114);

  const mw = 600;
  bg.mid = sprite(mw,H,(P) => {
    const R = mulberry32(37);
    // Terracotta arches on the far bank, with water visible through them.
    const bx = 160, by = 115;
    for (let i = 0; i < 5; i++) {
      const x = bx + i*11;
      P.r(x,by-9,11,2,'#ac8a8c');
      for (let j = 0; j < 11; j++) {
        const k = (j-5)/5, h = Math.round(7-6*Math.sqrt(1-k*k));
        P.r(x+j,by-7,1,h,'#987d86');
      }
      P.r(x,by+1,3,1,'#bc9390');
    }
    for (const [x,w] of [[22,29],[141,18],[226,25],[350,49],[540,33]]) {
      P.e(x,113,w,3,'#9b8289');
      for (let i = 0; i < 6; i++) {
        const xx = x+(R()-0.5)*w*1.6, h = 3+R()*5;
        P.e(xx,111-h/2,2+R()*5,h,'#99848c');
      }
      P.r(x-w/2,117,w,1,'#bb9392');
    }
    for (let i = 0; i < 45; i++) P.r(R()*mw,119+R()*16,3+R()*9,1,'#dfa798');
  }, null);

  const nw = 480, nh = ridgeHeights(nw,147,[[2,5],[5,4],[9,2]],39);
  bg.near = makeRidge(nw,nh,'#a6897b','#c1a085','#a6897b');
  {
    const P = painter(bg.near.getContext('2d')), R = mulberry32(43);
    for (const x of [25,32,115,279,289,392]) {
      const y = nh[x]+1;
      for (let i = 0; i < 5; i++) {
        const tip = x+(i-2)*2, h = 3+R()*6;
        inkLine(P,x,y,tip,y-h,'#9c887d');
        P.r(tip,y-h-2,1,3,'#c7a184');
      }
    }
  }
  bg.ground = pathTile(64,47,['#e2b279','#b48a63','#d59d78','#b98068','#a76f62','#c58d71']);

  bg.layers = [
    { img: bg.clouds, f: 0.05, drift: 4 },
    { img: bg.far, f: 0.12 },
    { img: bg.mid, f: 0.26 },
    { img: bg.near, f: 0.5 },
  ];
  return bg;
}

function buildSock() {
  return sprite(9, 11, (P) => {
    P.r(3, 1, 3, 6, '#f7f2e8');
    P.r(2, 6, 5, 3, '#f7f2e8');
    P.r(3, 2, 3, 1, '#e84858');
    P.r(3, 4, 3, 1, '#3a6ec8');
    P.r(2, 8, 5, 1, '#e4d8c8');
  }, '#3a2820', 1, 1);
}

function buildHairball() {
  return sprite(9, 9, (P) => {
    P.e(4, 4, 3, 3, '#8a6848');
    P.e(4, 4, 2, 2, '#c4a078');
    P.p(2, 3, '#6a4830');
    P.p(5, 2, '#6a4830');
    P.p(6, 5, '#6a4830');
    P.p(3, 6, '#f0e0c8');
  }, '#2a1a10', 1, 1);
}

function buildPelado() {
  const skin = '#f0c0a0', skinD = '#c89070', shine = '#ffe6d4';
  const shirt = '#e23a48', shirtD = '#b02838', shirtL = '#ff7078';
  const pants = '#2a3144', shoe = '#1c1c24', brow = '#6a4030', N = '#1a1218';
  const pose = (name) => sprite(32, 44, (Q) => {
    Q.r(9, 37, 5, 3, shoe);
    Q.r(17, 37, 5, 3, shoe);
    Q.r(10, 29, 4, 8, pants);
    Q.r(17, 29, 4, 8, pants);
    Q.r(8, 18, 15, 12, shirt);
    Q.r(8, 18, 15, 2, shirtL);
    Q.r(8, 28, 15, 2, shirtD);
    Q.r(14, 20, 2, 8, '#f4f0e8');
    Q.r(12, 15, 7, 4, skin);
    Q.e(15, 10, 7, 6, skin);
    Q.e(15, 6, 4, 2, shine);
    Q.r(8, 9, 2, 4, skinD);
    Q.r(21, 9, 2, 4, skinD);
    if (name === 'hurt') {
      Q.r(10, 10, 4, 1, N);
      Q.r(17, 10, 4, 1, N);
      Q.r(12, 13, 6, 2, '#a04848');
    } else {
      Q.r(10, 9, 3, 2, N);
      Q.r(18, 9, 3, 2, N);
      Q.p(11, 9, '#ffffff');
      Q.p(19, 9, '#ffffff');
      Q.r(13, 13, 4, 1, '#a04848');
    }
    Q.r(9, 7, 5, 1, brow);
    Q.r(17, 7, 5, 1, brow);
    Q.p(9, 8, brow);
    Q.p(21, 8, brow);
    Q.p(12, 14, skinD);
    Q.p(17, 14, skinD);
    if (name === 'windup') {
      Q.r(4, 7, 3, 9, skin);
      Q.r(2, 3, 5, 5, skin);
    } else if (name === 'throw') {
      Q.r(2, 17, 8, 3, skin);
      Q.r(1, 18, 2, 2, skinD);
    } else if (name === 'hurt') {
      Q.r(22, 21, 6, 3, skin);
      Q.r(5, 22, 4, 3, skin);
    } else {
      Q.r(4, 20, 4, 3, skin);
      Q.r(22, 20, 4, 3, skin);
    }
  }, '#1a1016', 1, 1);
  return { idle: pose('idle'), windup: pose('windup'), throw: pose('throw'), hurt: pose('hurt') };
}

function buildGiantCat() {
  const C = '#3a3148', D = '#241c30', L = '#5a5068';
  const E = '#ff3858', W = '#f6f2ec', F = '#fff8f2', N = '#140c10', Pnk = '#e87898';
  const pose = (name) => sprite(54, 42, (Q) => {
    const crouch = name === 'crouch' || name === 'dash';
    const yb = crouch ? 7 : 0;
    if (name === 'dash') {
      Q.r(40, 18 + yb, 10, 4, C);
      Q.r(48, 16 + yb, 3, 3, D);
    } else if (name === 'stun') {
      Q.r(40, 8, 4, 12, C);
      Q.p(42, 6, D);
    } else {
      Q.r(38, 6, 4, 12, C);
      Q.r(40, 3, 3, 5, D);
    }
    Q.r(30, 26 + (crouch ? 2 : 0), 8, crouch ? 6 : 10, C);
    Q.r(31, 34, 7, 3, D);
    Q.e(30, 20 + yb, 14, 8, C);
    Q.r(14, 15 + yb, 26, 11, C);
    Q.e(28, 24 + yb, 8, 4, L);
    Q.r(22, 17 + yb, 4, 2, D);
    Q.r(32, 16 + yb, 5, 2, D);
    if (name === 'dash') {
      Q.r(6, 24 + yb, 14, 4, C);
      Q.r(4, 26 + yb, 5, 3, D);
    } else {
      Q.r(14, 26 + (crouch ? 2 : 0), 6, crouch ? 6 : 10, C);
      Q.r(14, 34, 7, 3, D);
    }
    const hx = name === 'dash' ? 1 : 5;
    const hy = 12 + yb;
    Q.e(hx + 9, hy + 2, 8, 7, C);
    Q.r(hx + 3, hy - 7, 3, 6, C);
    Q.p(hx + 3, hy - 8, C);
    Q.r(hx + 11, hy - 7, 3, 6, C);
    Q.p(hx + 13, hy - 8, C);
    Q.r(hx + 4, hy - 5, 1, 3, Pnk);
    Q.r(hx + 12, hy - 5, 1, 3, Pnk);
    Q.e(hx + 7, hy + 5, 4, 3, L);
    if (name === 'stun') {
      Q.r(hx + 4, hy + 2, 4, 1, N);
      Q.r(hx + 11, hy + 2, 4, 1, N);
      Q.r(hx + 6, hy + 6, 3, 2, Pnk);
    } else {
      Q.r(hx + 4, hy, 4, 3, E);
      Q.r(hx + 11, hy, 4, 3, E);
      Q.p(hx + 5, hy + 1, N);
      Q.p(hx + 12, hy + 1, N);
      Q.p(hx + 6, hy, W);
      Q.p(hx + 13, hy, W);
      Q.r(hx + 3, hy - 2, 5, 1, N);
      Q.r(hx + 10, hy - 2, 5, 1, N);
      Q.p(hx + 3, hy - 1, N);
      Q.p(hx + 14, hy - 1, N);
      Q.r(hx + 5, hy + 7, 2, 2, F);
      Q.r(hx + 9, hy + 7, 2, 2, F);
    }
    Q.p(hx + 7, hy + 5, Pnk);
    Q.p(hx + 8, hy + 5, Pnk);
    Q.r(hx + 5, hy + 6, 5, 1, N);
    Q.r(hx, hy + 4, 4, 1, W);
    Q.r(hx + 14, hy + 4, 4, 1, W);
    if (name === 'spit') Q.e(hx + 2, hy + 7, 3, 2, '#6a4830');
  }, '#14080e', 1, 1);
  return {
    idle: pose('idle'), crouch: pose('crouch'), dash: pose('dash'),
    stun: pose('stun'), spit: pose('spit'),
  };
}

function buildPayasoEnemy() {
  const stand = (blink) => sprite(19, 19, (P) => {
    const C1 = '#ff3050', C2 = '#40d0ff', C3 = '#f8e040', S = '#f6e0d0', H = '#e83020', N = '#ff9070';
    P.r(7, 14, 6, 4, '#2a2a2a');
    P.r(7, 13, 6, 1, S);
    P.e(10, 10, 4, 4, C1); P.e(10, 5, 5, 5, S); P.e(10, 8, 3, 2, N);
    P.r(7, 2, 7, 1, H); P.r(6, 3, 9, 2, H); P.r(5, 5, 11, 2, H);
    P.p(4, 6, H); P.p(16, 6, H);
    if (blink) P.r(8, 7, 5, 1, '#1a1010');
    else { P.p(8, 7, '#1a1010'); P.p(11, 7, '#1a1010'); }
    P.r(9, 9, 3, 2, '#c03030'); P.p(10, 9, '#ff6060');
    P.p(5, 11, C2); P.p(15, 11, C2);
  }, '#140a0e', 1, 1);
  const walk = (f) => sprite(20, 19, (P) => {
    const C1 = '#ff3050', S = '#f6e0d0', H = '#e83020', N = '#ff9070';
    if (f === 0) { P.r(6, 14, 3, 4, '#2a2a2a'); P.r(11, 15, 3, 3, '#2a2a2a'); }
    else { P.r(11, 14, 3, 4, '#2a2a2a'); P.r(6, 15, 3, 3, '#2a2a2a'); }
    P.r(6, 13, 8, 1, S); P.e(10, 10, 4, 4, C1);
    P.e(10, 5, 5, 5, S); P.e(10, 8, 3, 2, N);
    P.r(7, 2, 7, 1, H); P.r(6, 3, 9, 2, H); P.r(5, 5, 11, 2, H);
    P.p(4, 6, H); P.p(16, 6, H);
    P.p(8, 7, '#1a1010'); P.p(11, 7, '#1a1010');
    P.r(9, 9, 3, 2, '#c03030'); P.p(10, 9, '#ff6060');
  }, '#140a0e', 1, 1);
  return { stand: [stand(0), stand(1)], walk: [walk(0), walk(1)] };
}

function buildPayasoBoss() {
  const pose = (name) => sprite(38, 48, (P) => {
    const C1 = '#ff3050', C2 = '#40d0ff', C3 = '#f8e040', S = '#f6e0d0', H = '#e83020', N = '#ff9070', B = '#2a2a2a';
    const hurt = name === 'hurt';
    const juggle = name === 'juggle';
    P.r(13, 40, 6, 7, B); P.r(21, 41, 6, 6, B);
    P.r(13, 39, 13, 1, S);
    P.e(19, 29, 9, 11, C1);
    P.e(19, 22, 10, 8, S); P.e(19, 26, 6, 4, N);
    P.r(13, 13, 13, 3, H); P.r(12, 16, 15, 4, H); P.r(11, 20, 17, 3, H);
    P.p(10, 23, H); P.p(28, 23, H);
    if (hurt) P.r(14, 23, 11, 2, '#1a1010');
    else { P.p(14, 23, '#1a1010'); P.p(14, 24, '#1a1010'); P.p(21, 23, '#1a1010'); P.p(21, 24, '#1a1010'); }
    P.r(16, 28, 7, 4, '#c03030'); P.p(19, 28, '#ff6060');
    if (juggle) {
      P.r(5, 18, 4, 8, S); P.r(4, 18, 1, 4, N);
      P.r(30, 18, 4, 8, S); P.r(33, 18, 1, 4, N);
      P.e(5, 14, 3, 3, C2); P.e(33, 12, 3, 3, C3);
    } else {
      P.r(8, 24, 4, 8, S); P.r(7, 24, 1, 4, N);
      P.r(28, 24, 4, 8, S); P.r(31, 24, 1, 4, N);
    }
    P.p(10, 29, C2); P.p(28, 29, C3);
  }, '#140a0e', 1, 1);
  return { idle: pose('idle'), juggle: pose('juggle'), hurt: pose('hurt') };
}

// A radial cut of canvas: each gore widens down a slack, curved roof.
function paintBigTop(P, x, peak, radius, rise, wall, pal) {
  const [canvas, stripe, shade, fold, gold] = pal;
  const hem = peak + rise, side = Math.round(radius * 0.88);
  for (const dir of [-1,1]) {
    inkLine(P,x+dir*(radius-2),hem-1,x+dir*(radius+6),hem+wall,'#9b8585');
  }
  P.r(x-side,hem,side*2,wall,shade);
  for (let i = 0; i < 9; i++) {
    const xl = Math.round(x-side + side*2*i/9), xr = Math.round(x-side + side*2*(i+1)/9);
    P.r(xl,hem,xr-xl,wall,i % 2 ? shade : stripe);
    if (xr-xl > 5) P.r(xl,hem,1,wall,fold);
  }
  paperShape(P, fold, x,hem-1, x+side/4,hem+wall, x-side/4,hem+wall);
  for (let y = 0; y <= rise; y++) {
    const t = y / rise, r = radius * (0.28*t + 0.72*t*t);
    for (let i = 0; i < 9; i++) {
      const a = Math.round(x + r * (2*i/9-1)), b = Math.round(x + r * (2*(i+1)/9-1));
      P.r(a,peak+y, b-a,1, i % 2 ? (i > 6 ? shade : stripe) : (i > 5 ? gold : canvas));
    }
  }
  for (let i = 0; i < 9; i++) {
    const a = x - radius + 2*radius*i/9, w = 2*radius/9;
    P.r(a,hem,w,1,gold);
    P.e(a+w/2,hem+1,Math.max(1,w/2-0.5),Math.max(1,radius/20),i % 2 ? stripe : canvas);
  }
  const pole = Math.max(4,Math.round(rise/4));
  P.r(x,peak-pole,1,pole+1,fold);
  paperShape(P, stripe, x+1,peak-pole, x+pole+2,peak-pole+2, x+pole,peak-pole+3, x+1,peak-pole+3);
  P.p(x,peak-pole-1,gold);
}

function buildCircusDeco() {
  ART.tent = sprite(32, 38, (P) => {
    paintBigTop(P,16,16,13,12,9,['#d2ba96','#88a39a','#799796','#777a79','#c2b08f']);
  }, null);

  ART.flag = sprite(16, 28, (P) => {
    P.r(3,5,1,23,'#9b8479');
    paperShape(P,'#c18677',4,5,10,6,16,5,12,8,7,9,4,8);
    P.r(5,6,3,1,'#d7ad8a');
  }, null);

  ART.balloon = sprite(14, 18, (P) => {
    inkLine(P,3,7,8,17,'#a18c83'); inkLine(P,10,10,8,17,'#a18c83');
    P.e(4,5,3,4,'#a3b8ad'); P.e(10,8,3,4,'#c68b84');
    P.r(3,3,2,1,'#c8d1b8'); P.p(9,6,'#d8aaa0');
  }, null);

  ART.balloonFloat = sprite(24, 36, (P) => {
    const colors = [['#ff3050', '#c02040'], ['#40d0ff', '#2090c0'], ['#f8e040', '#d0b030'], ['#50ff70', '#30c050']];
    const [c1, c2] = colors[Math.floor(Math.random() * 4)];
    P.e(12, 10, 10, 12, c1); P.e(12, 7, 7, 7, '#ffffff'); P.e(12, 8, 5, 6, c2);
    P.r(11, 22, 3, 1, c2); P.r(12, 23, 1, 10, '#a08070');
    P.r(9, 33, 7, 3, '#8a6040'); P.r(9, 32, 7, 1, '#b08050');
  }, null);

  ART.popcorn = sprite(18, 22, (P) => {
    P.e(5,19,2,2,'#827779'); P.e(13,19,2,2,'#827779');
    P.r(3,11,12,7,'#b28278'); P.r(3,11,12,1,'#d6af91');
    P.r(4,4,1,7,'#a0897d'); P.r(13,4,1,7,'#a0897d');
    P.r(2,3,14,2,'#c4a58c'); P.r(4,2,10,1,'#d6b69b');
    P.e(8,10,4,1.5,'#dac3a1'); P.r(6,14,5,2,'#d7bc9a');
  }, null);

  ART.spotlight = sprite(16, 26, (P) => {
    inkLine(P,8,15,4,25,'#958987'); inkLine(P,8,15,12,25,'#958987');
    P.r(7,10,2,8,'#918380');
    paperShape(P,'#9a9190',2,5,4,3,12,8,10,12,6,11);
    inkLine(P,2,5,4,3,'#e1c59c');
  }, null);

  ART.cannon = sprite(28, 22, (P) => {
    P.r(4, 12, 18, 8, '#3a3a3a'); P.r(4, 11, 18, 1, '#5a5a5a');
    P.r(20, 10, 6, 3, '#2a2a2a'); P.r(20, 9, 6, 1, '#4a4a4a');
    P.r(2, 20, 4, 2, '#1a1a1a'); P.r(18, 20, 4, 2, '#1a1a1a');
    P.e(8, 16, 3, 3, '#e83020'); P.e(16, 16, 3, 3, '#e83020');
  }, null);
}

function buildCircusBG() {
  const bg = {};
  bg.sky = makeSky(['#6e749a','#ac95ae','#efb6a4','#f3d9ac'],
    { x: 60, y: 46, r: 8, col: '#f6dfbd', glow: '#ead1ba' });
  bg.clouds = makeCloudLayer(520, 32, '#d8b7b9', '#c4a4b2', 4, 36, 71);

  const fw = 480;
  bg.far = makeRidge(fw, ridgeHeights(fw,127,[[1,9],[3,12],[7,4]],96),
    '#ad98a2','#c0a3ab','#ad98a2');
  {
    // Vuelta al mundo at the edge of town; the sky shows through its spokes.
    const P = painter(bg.far.getContext('2d'));
    const cx = 53, cy = 95, r = 23, steel = '#9b8e9f';
    const point = (i) => [cx+r*Math.sin(i*Math.PI/12),cy-r*Math.cos(i*Math.PI/12)];
    for (let i = 0; i < 24; i++) {
      const [x,y] = point(i);
      inkLine(P,x,y,...point(i+1),steel);
      if (i % 3 === 0) {
        inkLine(P,cx,cy,x,y,'#b19baa');
        P.r(x,y+1,1,2,steel); P.r(x-2,y+3,4,2,'#ac8d98'); P.r(x-1,y+5,2,1,steel);
      }
    }
    inkLine(P,cx,cy,cx-11,126,steel); inkLine(P,cx,cy,cx+12,126,steel);
    P.e(cx,cy,2,2,'#d7b6ab');
  }

  bg.mid = sprite(440, H, (P) => {
    const rose = ['#e5c4a0','#c98781','#ac797c','#927581','#ceb398'];
    const mint = ['#d3c4a4','#94aaa2','#809697','#7f8290','#b6b5a1'];
    paintBigTop(P,208,93,26,27,13,mint);
    paintBigTop(P,149,68,61,49,22,rose);
    paintBigTop(P,374,88,36,32,14,mint);
    // Painted wooden roulotte: bowed roof, shutters, little wheels.
    for (const x of [271,302]) {
      P.e(x,134,4,4,'#8e8287'); P.e(x,134,2,2,'#b6a39a');
    }
    P.r(261,117,49,15,'#91a7a1'); P.r(261,130,49,2,'#7c9090');
    P.r(259,116,53,2,'#a48688'); P.r(262,114,47,2,'#b89b98'); P.r(267,113,36,1,'#d4b5a2');
    for (const x of [265,279]) {
      P.r(x,120,8,6,'#789296'); P.r(x+1,120,2,5,'#c7bca6'); P.r(x+8,120,2,5,'#b6b59e');
    }
    P.r(296,119,8,13,'#bba491'); P.r(298,121,4,4,'#849998');
    P.r(262,128,29,1,'#d3b898');
    P.r(0,139,440,H-139,'#b9a799');
  }, null);

  bg.near = sprite(380, H, (P) => {
    // One loose string of paper flags, not a row of solid barriers.
    const x = 255, y = 106, span = 81;
    P.r(x,y,1,38,'#9b8990'); P.r(x+span,y,1,38,'#9b8990');
    for (let i = 0; i <= span; i++) {
      const u = i/span, yy = y+Math.round(7*4*u*(1-u));
      P.p(x+i,yy,'#a38c91');
      if (i % 10 === 4) {
        paperShape(P,['#c68f86','#ceb58f','#8fa99e'][Math.floor(i/10)%3],
          x+i,yy+1, x+i+5,yy+1, x+i+2,yy+6);
      }
    }
    const R = mulberry32(29);
    for (let i = 0; i < 42; i++) {
      const xx = Math.floor(R()*372), yy = 141+R()*7;
      P.r(xx,yy,2+R()*6,1,i%3 ? '#c5b29c' : '#ab9e92');
    }
  }, null);

  bg.ground = pathTile(56,31,['#e2c197','#b69178','#d1ab85','#bd977a','#ad876f','#c79e7d']);

  bg.layers = [
    { img: bg.clouds, f: 0.04, drift: 8 },
    { img: bg.far, f: 0.15 },
    { img: bg.mid, f: 0.32 },
    { img: bg.near, f: 0.55 },
  ];
  return bg;
}

function buildArt() {
  ART.toki = buildTokiSet();
  ART.portrait = buildPortrait();
  ART.cats = [
    buildCat({ C: '#e89040', S: '#b0602a', Y: '#b8e050' }),
    buildCat({ C: '#3a3642', S: '#26222c', Y: '#f0d040' }),
    buildCat({ C: '#a2a2ae', S: '#6e6e7c', Y: '#90e070' }),
  ];
  ART.birds = {
    hornero: buildBird({ body: '#b07040', belly: '#ecd2a8', head: '#9a6038', tail: '#c8602c', beak: '#e0c890', wing: '#8a5028' }),
    paloma: buildBird({ body: '#8e94a8', belly: '#b0b4c4', head: '#6e8a92', tail: '#5a6070', beak: '#d8a0a0', wing: '#70768a', leg: '#d06060' }),
    cotorra: buildBird({ body: '#5cb848', belly: '#b8d4a8', head: '#a8c4b0', tail: '#3c9038', beak: '#e8c090', wing: '#3a8a3a' }),
  };
  ART.clown = buildPayasoEnemy();
  ART.hare = buildHare();
  ART.sock = buildSock();
  ART.hairball = buildHairball();
  ART.pelado = buildPelado();
  ART.giantCat = buildGiantCat();
  ART.payaso = buildPayasoBoss();
  buildItems();
  buildDeco();
  buildCircusDeco();
  ART.bg = {
    sierras: buildSierrasBG(),
    docta: buildDoctaBG(),
    parque: buildParqueBG(),
    atardecer: buildAtardecerBG(),
    circo: buildCircusBG(),
  };
}
