'use strict';

LEVELS.push(
  {
    theme: 'salinas', name: 'SALINAS GRANDES', music: 'salinas', boss: 'pelado',
    tip: 'Pisá los bancos de sal sobre la laguna.\nEl Pelado espera en la otra orilla.',
    length: 2980, speed: 94, speedMax: 114,
  },
  {
    theme: 'observatorio', name: 'OBSERVATORIO BOSQUE ALEGRE', music: 'observatorio', boss: 'gato',
    tip: 'Subí por las pasarelas de la cúpula.\nHay un gato gigante de guardia.',
    length: 3180, speed: 99, speedMax: 121,
  },
);

THEME.salinas = {
  sign: 'salinasSign', dust: '#e5c4bc',
  animals: ['liebre', 'liebre', 'hornero', 'paloma'], birds: ['hornero', 'paloma'],
  deco: [['jume', 4], ['halita', 2], ['reglaSal', 1]],
  gap: { bank: '#917987', water: '#448996', hi: '#8fd5ce', deep: '#347784', spark: '#ecfff1', edge: '#685064' },
  puddle: { edge: '#407185', fill: '#68b7bc', shine: '#c4f6e5' },
};
THEME.observatorio = {
  sign: 'observatorioSign', dust: '#a69b90',
  animals: ['cat', 'liebre', 'cotorra', 'hornero'], birds: ['cotorra', 'hornero'],
  deco: [['telescopio', 2], ['balizaRoja', 2], ['helecho', 3]],
  gap: { bank: '#393846', water: '#264363', hi: '#537991', deep: '#192f4e', spark: '#bdcfca', edge: '#232535' },
  puddle: { edge: '#192b43', fill: '#4d7587', shine: '#b5cfd0' },
};

Object.assign(PAT, {
  // Shallow steps of salt crust, then a hopping route over a brine channel.
  terrazasSal(x) {
    addPlat('bancoSal', x, 34, 12);
    addPlat('bancoSal', x + 34, 38, 22);
    addSogaLine(x + 5, 2, GROUND - 22, 12);
    addSogaLine(x + 42, 3, GROUND - 32, 11);
    return 74;
  },
  islaSal(x) {
    addGap(x + 12, 86);
    addPlat('bancoSal', x + 42, 26, 7, 23);
    addSogaArc(x, 4, 49, 29);
    addSogaArc(x + 59, 4, 49, 29);
    return 110;
  },
  salmuera(x) {
    addPuddle(x + 12, 24);
    addPlat('bancoSal', x + 55, 37, 15);
    addSogaArc(x, 5, 57, 32);
    addSogaLine(x + 67, 2, GROUND - 25, 13);
    return 94;
  },
  // Light service trestles. The high route is reachable with one held jump.
  galeria(x) {
    addPlat('pasarela', x, 38, 19);
    addPlat('pasarela', x + 58, 46, 34);
    addSogaArc(x + 16, 5, 53, 22, GROUND - 30);
    addSogaLine(x + 76, 2, GROUND - 44, 13);
    return 106;
  },
  desague(x) {
    addPlat('pasarela', x, 36, 16);
    addGap(x + 36, 39);
    addPlat('pasarela', x + 75, 33, 16);
    addSogaArc(x + 22, 6, 69, 33, GROUND - 25);
    return 110;
  },
  mirador(x) {
    addPlat('pasarela', x + 12, 54, 27);
    addSogaLine(x + 21, 3, GROUND - 37, 12);
    addAnimal(x + 58, GROUND - 27, 'hornero');
    return 69;
  },
  cruzDelSur(x) {
    // A cross to collect in one long jump, like the chart above the dome.
    for (const [dx, h] of [[0, 15], [16, 38], [33, 51], [32, 30], [49, 39], [66, 15]]) {
      addSoga(x + dx, GROUND - h);
    }
    return 68;
  },
});
for (const name of ['islaSal', 'salmuera', 'desague']) HAZARDS.add(name);
WEIGHTS.salinas = [
  ['terrazasSal', 4, 0], ['salmuera', 3, 0], ['islaSal', 4, 0.12], ['arroyo', 1.5, 0],
  ['animals', 2.5, 0], ['flying', 1.5, 0], ['sogaLine', 1, 0], ['sogaHigh', 1, 0.25], ['power', 1, 0.18],
];
WEIGHTS.observatorio = [
  ['galeria', 3, 0.1], ['desague', 3.5, 0.18], ['mirador', 3, 0], ['cruzDelSur', 3, 0],
  ['puddle', 2, 0], ['cloud', 1, 0.3], ['animals', 2, 0], ['flying', 1, 0], ['power', 1, 0.18],
];

const buildDestinosArt = (() => {
  // All postcard art is painted once into pixel buffers, including the repeated
  // scenery. Different tile widths and scroll factors keep landmarks apart.
  function line(P, x, y, xx, yy, col) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(xx - x), Math.abs(yy - y))));
    for (let i = 0; i <= n; i++) P.p(lerp(x, xx, i / n), lerp(y, yy, i / n), col);
  }
  function star(P, x, y, col, core) {
    P.r(x - 2, y, 5, 1, col); P.r(x, y - 2, 1, 5, col); P.p(x, y, core);
  }
  function wash(P, w, stops) {
    // Deliberately quantized bands of ink; no browser antialiasing.
    for (let i = 1; i < stops.length; i++) {
      const [a, c0] = stops[i - 1], [b, c1] = stops[i];
      const lo = hexToRgb(c0), hi = hexToRgb(c1);
      for (let y = a; y < b; y += 2) {
        const t = (y - a) / (b - a);
        const rgb = lo.map((v, k) => Math.round(lerp(v, hi[k], t)));
        P.r(0, y, w, Math.min(2, b - y), `rgb(${rgb.join(',')})`);
      }
    }
  }
  function saltBird(P, x, y, feeding) {
    // Separate legs, black primaries and the downturned bill survive at 1x.
    P.r(x, y - 8, 1, 7, '#ac7585'); line(P, x + 3, y - 7, x + 5, y - 1, '#ac7585');
    P.r(x - 4, y - 11, 9, 3, '#e58d99'); P.r(x - 2, y - 12, 6, 2, '#ffd2bd');
    P.r(x - 4, y - 10, 4, 2, '#c96d84'); P.r(x - 5, y - 10, 2, 1, '#61566d');
    if (feeding) {
      line(P, x + 5, y - 10, x + 7, y - 6, '#ea9a9f'); P.r(x + 7, y - 6, 1, 4, '#e39a9e');
      P.r(x + 7, y - 3, 3, 1, '#ffe0c8'); P.p(x + 9, y - 2, '#61566d');
    } else {
      P.r(x + 4, y - 14, 2, 5, '#eaa0a3'); P.r(x + 6, y - 17, 1, 4, '#eaa0a3');
      P.r(x + 5, y - 19, 3, 3, '#ffc9b8'); P.r(x + 8, y - 18, 2, 1, '#ffe4be'); P.p(x + 9, y - 17, '#61566d');
    }
    P.r(x - 3, y, 10, 1, '#92bec1'); P.r(x - 1, y + 2, 5, 1, '#bdb3b7');
  }
  function salinas() {
    const horizon = 89;
    const sky = sprite(420, H, (P) => {
      wash(P, 420, [[0, '#5099b2'], [35, '#99cfcc'], [58, '#efceb5'], [89, '#ffe3b5'],
        [90, '#fff0d6'], [106, '#c6ded2'], [127, '#9cc9ce'], [151, '#e3d8d1'], [180, '#efd7cb']]);
      P.e(145, 57, 13, 13, '#ffdeb1'); P.e(145, 57, 10, 10, '#fff4cc');
      P.r(129, 61, 9, 1, '#efceb5'); P.r(151, 63, 10, 1, '#f2d1b4');
      const R = mulberry32(1730);
      for (let i = 0; i < 53; i++) {
        const y = horizon + 2 + i * 0.66;
        const radius = 4 + (y - horizon) * 0.64;
        const x = 145 + (R() - 0.5) * radius * 2;
        P.r(x - 4, y, 2 + R() * 12, 1, i % 4 ? '#f3e7c7' : '#fff3d4');
      }
    }, null);
    const air = sprite(478, H, (P) => {
      const R = mulberry32(714);
      for (const [x, y, w] of [[12, 30, 60], [175, 23, 23], [258, 46, 70], [381, 27, 35]]) {
        for (let i = 0; i < 9; i++) {
          const dx = i * w / 12;
          P.r(x + dx, y + 2 * Math.sin(i / 2) - i / 2, 4 + R() * w / 2, 1 + (i % 3 === 0), i % 3 ? '#e5ded2' : '#f8e7d4');
        }
      }
    }, null);
    const range = sprite(512, H, (P) => {
      // The mountain and its flattened reflection share a horizon and parallax.
      for (const [seed, base, spread, ink, light, reflection] of [
        [504, 88, 16, '#ae9ba6', '#c4a8aa', '#d2bcc0'],
        [139, 90, 11, '#8e8b9b', '#a69aa3', '#b6b5ba'],
      ]) {
        const hs = ridgeHeights(512, base, [[2, spread], [5, 5], [12, 3], [24, 1.5]], seed);
        for (let x = 0; x < 512; x++) {
          const y = hs[x], h = horizon - y;
          P.r(x, y, 1, h + 1, ink);
          const shoulder = Math.max(0, hs[(x + 505) % 512] - y);
          if (shoulder) P.r(x, y, 1, Math.min(h, shoulder + 1), light);
          P.r(x, horizon + 1, 1, Math.round(h * 0.5), reflection);
        }
      }
      const R = mulberry32(84);
      for (let i = 0; i < 115; i++) P.r(3 + R() * 485, 90 + R() * 11, 2 + R() * 19, 1, i % 3 ? '#d4d7cc' : '#e5dbcd');
    }, null);
    const flats = sprite(556, H, (P) => {
      const R = mulberry32(1576);
      for (let i = 0; i < 130; i++) {
        const y = 101 + R() * 42;
        P.r(R() * 535, y, 1 + R() * 17, 1, i % 3 ? '#dbe6dd' : '#a2c6c5');
      }
      // A low island with a line of distant waders, then two closer colonies.
      P.e(323, 107, 48, 1, '#d7c7ba'); P.r(300, 106, 34, 1, '#f1ded2');
      for (const x of [295, 308, 315, 338]) {
        P.r(x, 101, 4, 2, '#d99aa4'); P.r(x + 3, 99, 1, 3, '#d99aa4'); P.r(x + 2, 103, 1, 3, '#b299a4');
      }
      for (const [x, y, f] of [[38, 121, true], [63, 118, false], [177, 123, false],
        [198, 126, true], [402, 119, false], [431, 124, false], [452, 123, true]]) saltBird(P, x, y, f);
      // Perspective seams: wider, deeper polygons as the pan approaches Toki.
      const edge = ridgeHeights(556, 139, [[2, 4], [6, 2]], 63);
      for (let x = 0; x < 556; x++) {
        P.r(x, edge[x], 1, H - edge[x], '#edddd3'); P.p(x, edge[x], '#fcf2df');
        if (x % 17 < 10) P.p(x, edge[x] + 1, '#d5c6c4');
      }
      for (let i = -1; i < 14; i++) {
        const x = i * 42, y = 141 + Math.sin(i * 2) * 1.5;
        line(P, x - 8, y - 2, x, y, '#d5c8c7'); line(P, x, y, x + 20, y, '#d5c8c7');
        line(P, x + 20, y, x + 32, y + 5, '#cebec0'); line(P, x + 32, y + 5, x + 27, y + 8, '#cebec0');
      }
    }, null);
    const ground = sprite(120, 32, (P) => {
      const R = mulberry32(223);
      P.r(0, 2, 120, 30, '#c4a6a4'); P.r(0, 2, 120, 4, '#fff6dc');
      for (let x = 0; x < 120; x++) {
        const a = Math.sin(x * Math.PI / 20) * 1.6 + Math.sin(x * Math.PI / 6) * 0.9;
        P.r(x, 5 + a, 1, 5, '#e7ccbc'); P.p(x, 4 + a, '#f0dac8');
        P.r(x, 12 + a, 1, 2, '#b79094'); P.r(x, 17 - a, 1, 4, '#d7b6ac'); P.r(x, 26 - a, 1, 6 + a, '#ac929b');
      }
      for (let i = 0; i < 65; i++) P.r(R() * 119, 3 + R() * 28, 1 + R() * 2, 1, i % 4 ? '#e1c4b8' : '#f9e9d1');
      for (const [x, y] of [[12, 15], [48, 23], [88, 11]]) {
        P.r(x, y, 3, 3, '#f5dac7'); P.r(x + 1, y + 1, 2, 2, '#d2b4ad'); P.r(x - 2, y + 2, 2, 2, '#edd1bf');
      }
    }, null);
    return { sky, ground, layers: [{ img: air, f: 0.045, drift: 2 }, { img: range, f: 0.12 }, { img: flats, f: 0.34 }] };
  }

  function dome(P, x, base, r) {
    const cy = base - Math.round(r * 0.62);
    const rise = Math.round(r * 0.84);
    for (let y = 0; y <= rise; y++) {
      const hw = Math.round(r * Math.sqrt(1 - ((rise - y) / rise) ** 2));
      const left = x - hw, yy = cy - rise + y;
      P.r(left, yy, hw * 2 + 1, 1, '#7298ad');
      P.r(left, yy, Math.max(1, hw * 0.41), 1, '#acc5c2');
      P.r(x + hw * 0.54, yy, hw * 0.46 + 1, 1, '#526b88');
      for (const meridian of [-0.73, -0.37, 0.54, 0.84]) P.p(x + hw * meridian, yy, '#627e93');
      P.r(x + hw * 0.11, yy, Math.max(1, hw * 0.19), 1, '#253d55');
      P.p(x + hw * 0.11 - 1, yy, '#d7d8c6');
    }
    P.r(x - r - 1, cy, r * 2 + 3, 3, '#45576e'); P.r(x - r, cy, r * 2 + 1, 1, '#c6c6b7');
    P.r(x - r + 2, cy + 3, r * 2 - 3, base - cy - 2, '#8d93a0');
    P.r(x + r * 0.39, cy + 3, r * 0.54, base - cy - 2, '#626c81');
    for (let dx = -r + 6; dx < r - 4; dx += 7) {
      P.r(x + dx, cy + 5, 3, 5, '#38445a'); P.r(x + dx, cy + 6, 1, 3, '#c69382');
    }
    P.r(x - r, base - 2, r * 2 + 1, 3, '#4d5366');
    P.r(x - r - 2, base, r * 2 + 5, 1, '#9d979b');
  }
  function fir(P, x, base, h, body, light) {
    P.r(x, base - h, 1, h, body);
    for (let k = 1; k < h - 2; k++) {
      const half = Math.floor(k * 0.23) - (k % 5 === 0 ? 1 : 0);
      if (half < 0) continue;
      P.r(x - half, base - h + k, half * 2 + 1, 1, body);
      if (k % 5 === 3) P.r(x - half, base - h + k, half + 1, 1, light);
    }
  }
  function observatorio() {
    const sky = sprite(420, H, (P) => {
      wash(P, 420, [[0, '#10142f'], [36, '#242945'], [66, '#444361'], [94, '#81617d'], [118, '#cf9a95'], [180, '#665d79']]);
      const R = mulberry32(1942);
      // A dusty fork in the Milky Way: neighboring stars cluster around two
      // diagonal arms rather than forming a screen-wide scatter of white dots.
      for (let i = 0; i < 2300; i++) {
        const x = R() * 420;
        const spine = 85 - x * 0.30 + 5 * Math.sin(x * 0.04);
        const offset = (R() + R() + R() - 1.5) * 13 + (i % 3 ? -5 : 6);
        const y = spine + offset;
        if (y < 0 || y > 98) continue;
        P.r(x, y, i % 7 ? 1 : 2, 1, i % 5 ? 'rgba(177,161,188,0.12)' : 'rgba(155,191,209,0.25)');
      }
      for (let i = 0; i < 165; i++) {
        const x = R() * 420, y = R() * 97;
        P.p(x, y, ['#8d92ab', '#aaa8b9', '#92a0b7', '#cfbeb5'][i % 4]);
      }
      // Crux and its two pointers, traced like a penciled star atlas.
      const cross = [[108, 26], [116, 43], [102, 38], [122, 33]];
      for (const [i, j] of [[0, 1], [2, 3]]) {
        for (let k = 1; k < 8; k++) P.p(lerp(cross[i][0], cross[j][0], k / 8), lerp(cross[i][1], cross[j][1], k / 8), '#5a5e79');
      }
      for (const [x, y] of [...cross, [77, 51], [68, 58], [339, 25]]) star(P, x, y, '#9ba8b5', '#fff0c8');
      // Crescent with earthshine.
      P.e(204, 38, 9, 9, '#e4d7b8'); P.e(201, 36, 8, 8, '#33374f');
      for (const [x, y] of [[208, 43], [210, 40], [205, 45]]) P.p(x, y, '#c1bec0');
    }, null);
    const distance = sprite(480, H, (P) => {
      const hs = ridgeHeights(480, 122, [[2, 17], [4, 8], [9, 3]], 78);
      const R = mulberry32(483);
      for (let x = 0; x < 480; x++) {
        P.r(x, hs[x], 1, H - hs[x], '#55546d'); P.p(x, hs[x], '#8f738a');
        if (R() < 0.16) P.r(x, hs[x] + 7 + R() * 11, 1 + R() * 2, 1, '#b59a99');
      }
    }, null);
    const campus = sprite(512, H, (P) => {
      const hs = ridgeHeights(512, 132, [[2, 10], [4, 5], [7, 2]], 8);
      const R = mulberry32(2231);
      for (let x = 2; x < 508; x += 3 + Math.floor(R() * 7)) fir(P, x, hs[x] + 2, 6 + Math.floor(R() * 9), '#475268', '#596379');
      for (let x = 0; x < 512; x++) P.r(x, hs[x], 1, H - hs[x], '#43485a');
      for (const [x, r] of [[162, 28], [390, 16]]) {
        const b = hs[x] + 5;
        P.r(x - r - 27, b - 9, 29, 10, '#757d8c'); P.r(x - r - 29, b - 10, 32, 2, '#39475c');
        for (let dx = -23; dx <= -5; dx += 7) { P.r(x - r + dx, b - 6, 3, 4, '#3c4254'); P.p(x - r + dx, b - 5, '#dbac91'); }
        dome(P, x, b, r);
        line(P, x - 5, b + 1, x - 38, b + 8, '#838089');
        line(P, x - 38, b + 8, x + 30, b + 13, '#767480');
      }
    }, null);
    const woods = sprite(478, H, (P) => {
      const hs = ridgeHeights(478, 150, [[3, 6], [7, 2]], 388), R = mulberry32(927);
      for (let x = 0; x < 478; x++) P.r(x, hs[x], 1, H - hs[x], '#203c41');
      for (let x = 4; x < 473; x += 4 + Math.floor(R() * 8)) {
        const h = Math.round(5 + (0.5 + 0.5 * Math.sin(x * 0.052)) * (8 + R() * 12));
        fir(P, x, hs[x] + 4, h, '#264448', '#3a595b');
      }
      for (let i = 0; i < 88; i++) P.r(R() * 475, 145 + R() * 8, 1 + R() * 3, 1, '#4c6261');
    }, null);
    const ground = sprite(96, 32, (P) => {
      const R = mulberry32(993);
      P.r(0, 2, 96, 30, '#3c4353');
      for (let row = 0; row < 3; row++) {
        const y = 7 + row * 9;
        for (let i = -1; i < 5; i++) {
          const x = i * 24 + row % 2 * 11;
          P.r(x + 1, y, 22, 7, i % 3 ? '#525666' : '#4b5364');
          P.r(x + 2, y, 18, 1, '#636778'); P.r(x + 4, y + 6, 18, 1, '#444a58');
        }
      }
      P.r(0, 2, 96, 4, '#7b817e'); P.r(0, 2, 96, 1, '#b0b4a1');
      for (let i = 0; i < 100; i++) {
        const x = R() * 96, y = R() * 31;
        if (y < 6) P.r(x, y, 2, 1, '#718574');
        else P.p(x, y, i % 5 ? '#5d6270' : '#858178');
      }
    }, null);
    return { sky, ground, layers: [{ img: distance, f: 0.1 }, { img: campus, f: 0.25 }, { img: woods, f: 0.52 }] };
  }

  function enamel(lines, night) {
    const w = Math.max(...lines.map(s => textWidth(s))) + 24;
    const ink = night ? '#273747' : '#63404f', trim = night ? '#c29869' : '#c98171';
    const c = sprite(w, 39, (P) => {
      for (const x of [7, w - 9]) { P.r(x, 23, 3, 16, '#665a5d'); P.r(x, 25, 1, 14, '#9d8b7b'); }
      P.r(1, 2, w - 2, 23, ink); P.r(2, 1, w - 4, 25, ink);
      P.r(3, 3, w - 6, 1, trim); P.r(3, 23, w - 6, 1, trim);
      P.r(15, 5, 1, 16, trim);
      if (night) {
        star(P, 8, 10, '#d9bf9a', '#fff3c9'); P.p(6, 15, '#f0d7b7'); P.p(11, 13, '#f0d7b7');
        P.r(5, 19, 7, 1, '#adb8b4');
      } else {
        P.e(8, 11, 3, 3, '#f5d2a4'); P.r(4, 16, 9, 1, '#a3d8ce'); P.r(6, 19, 5, 1, '#a3d8ce');
      }
      for (const x of [3, w - 4]) { P.p(x, 5, '#d7ccba'); P.p(x, 21, '#d7ccba'); }
    }, null);
    lines.forEach((s, i) => drawText(s, (w + 13) / 2, 5 + i * 9, '#fff0d4', { align: 'center', ctx: c.getContext('2d') }));
    return c;
  }
  function deco() {
    DECO_IMG.salinasSign = enamel(['SALINAS', 'GRANDES'], false);
    DECO_IMG.observatorioSign = enamel(['OBSERVATORIO', 'BOSQUE ALEGRE'], true);
    DECO_IMG.jume = sprite(28, 14, (P) => {
      for (const [x, y, dx, dy] of [[3, 12, 7, 6], [7, 12, 6, 3], [11, 12, 16, 4], [17, 12, 19, 6], [19, 12, 24, 5]]) {
        line(P, x, y, dx, dy, '#80766e');
        P.r(dx - 1, dy, 3, 3, '#9a9790'); P.r(dx, dy - 1, 2, 2, '#b99b91'); P.p(dx + 1, dy - 2, '#ce9a8b');
      }
    }, null);
    DECO_IMG.halita = sprite(21, 9, (P) => {
      for (const [x, y, w] of [[1, 4, 6], [6, 1, 7], [12, 3, 5], [16, 5, 3]]) {
        P.r(x, y, w, 9 - y, '#bca6ae'); P.r(x, y, w - 2, 8 - y, '#e4d5cc'); P.r(x, y, w - 1, 2, '#fff1db');
      }
    }, null);
    DECO_IMG.reglaSal = sprite(13, 26, (P) => {
      P.r(5, 1, 3, 24, '#8d7580'); P.r(5, 2, 2, 21, '#e5dcc9');
      for (let y = 4; y < 22; y += 4) P.r(5, y, 2, 2, '#a85963');
      P.e(6, 24, 5, 1, '#d9c7bc');
    }, null);
    DECO_IMG.telescopio = sprite(33, 31, (P) => {
      line(P, 15, 15, 7, 29, '#b49d84'); line(P, 16, 15, 24, 29, '#b49d84'); P.r(15, 17, 2, 12, '#7e8390');
      line(P, 11, 23, 20, 23, '#696e78');
      for (let i = 0; i < 22; i++) {
        const y = 13 - i * 0.54;
        P.r(5 + i, y, 1, 5, i < 4 || i > 18 ? '#566d80' : '#b5c4be');
        P.p(5 + i, y, i < 4 || i > 18 ? '#a4b9bd' : '#e2d7b9'); P.p(5 + i, y + 4, '#697b8c');
      }
      P.r(2, 16, 5, 2, '#b7a487'); P.r(13, 12, 6, 3, '#9e805e'); P.e(15, 16, 3, 2, '#697385'); P.p(15, 15, '#e0b27e');
    }, null);
    DECO_IMG.balizaRoja = sprite(11, 23, (P) => {
      P.r(4, 9, 3, 14, '#46515c'); P.r(4, 11, 1, 12, '#798387');
      P.r(2, 5, 7, 6, '#313e50'); P.r(3, 7, 5, 2, '#cd746a'); P.r(4, 7, 3, 1, '#ffb990');
      P.r(2, 4, 7, 2, '#7c8390'); P.r(3, 3, 5, 1, '#a4a4a2');
    }, null);
    DECO_IMG.helecho = sprite(24, 13, (P) => {
      for (const [x, y] of [[1, 4], [7, 1], [13, 2], [21, 4], [19, 8]]) {
        line(P, 11, 12, x, y, '#617b70');
        for (let i = 0; i < 4; i++) P.r(lerp(x, 11, i / 4) - 1, lerp(y, 12, i / 4), 4, 1, i % 2 ? '#759185' : '#517668');
      }
    }, null);
  }

  function saltBlock(w, h) {
    return sprite(w + 2, h + 2, (P) => {
      P.r(1, 1, w, h, '#c4a7aa'); P.r(2, 1, w - 2, 3, '#fff7dd');
      for (let x = 2; x < w; x++) {
        const lip = Math.round(1.3 * Math.sin(x * 0.24));
        P.r(x, 4 + lip, 1, 3, '#ebe0cf'); P.p(x, 7 + lip, '#ab96a2');
      }
      for (let x = 5; x < w - 3; x += 9) {
        const y = Math.floor(h * 0.64 + x % 3);
        P.r(x, y, 3, 2, '#dac5be'); P.p(x, y, '#f1d8c4');
      }
    }, '#836b7a');
  }
  function catwalk(w, h) {
    return sprite(w + 2, h + 2, (P) => {
      for (const x of [3, w - 5]) {
        P.r(x, 5, 3, h - 4, '#576575'); P.r(x, 6, 1, h - 5, '#9d998e'); P.r(x - 1, h - 1, 5, 2, '#414b5b');
      }
      line(P, 6, h - 2, w - 5, 7, '#78808a'); line(P, 6, 7, w - 5, h - 2, '#626f7b');
      P.r(1, 1, w, 5, '#54616d'); P.r(1, 1, w, 2, '#d6c3a0');
      for (let x = 3; x < w; x += 6) P.r(x, 4, 2, 1, '#aca79b');
    }, '#303547');
  }
  const platforms = new Map(), originalPlat = DRAW.plat;
  DRAW.plat = function (o, cx) {
    if (o.kind !== 'bancoSal' && o.kind !== 'pasarela') return originalPlat(o, cx);
    const key = `${o.kind}:${o.w}:${o.drawH}`;
    if (!platforms.has(key)) platforms.set(key, (o.kind === 'bancoSal' ? saltBlock : catwalk)(o.w, o.drawH));
    ctx.drawImage(platforms.get(key), Math.round(o.x - cx) - 1, o.top - 1);
  };
  return function build() {
    ART.bg.salinas = salinas();
    ART.bg.observatorio = observatorio();
    deco();
  };
})();
