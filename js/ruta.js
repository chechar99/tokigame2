'use strict';

// El recorrido cuenta un viaje: se sale de las sierras y se vuelve a casa.
// Las etapas tienen orden fijo; los obstáculos cambian en cada intento.
const TRAIL = ['sierras', 'salinas', 'atardecer', 'observatorio', 'parque', 'circo', 'docta'];
const TRAIL_KEY = 'toki_ruta_v1';
function trailLevel(index) {
  return LEVELS.find((level) => level.theme === TRAIL[index % TRAIL.length]);
}

function readTrail() {
  try {
    const s = JSON.parse(Pocket.get(TRAIL_KEY));
    if (!s || ![s.index, s.hearts, s.score, s.sogas].every(Number.isSafeInteger) ||
        s.index < 0 || s.hearts < 1 || s.hearts > MAX_HEARTS || s.score < 0 || s.sogas < 0 ||
        typeof s.home !== 'boolean' || (s.home && s.index !== TRAIL.length)) return null;
    return s;
  } catch { return null; }
}

let trailStamp = readTrail();
function stampTrail(index, home = false) {
  trailStamp = { index, home, hearts: Game.hearts, score: Game.score, sogas: Game.sogas };
  Pocket.set(TRAIL_KEY, JSON.stringify(trailStamp));
}
function hasTrailSave() { return trailStamp !== null; }
function trailSaveInfo() {
  if (!trailStamp) return null;
  const { index, home } = trailStamp;
  return {
    stage: home ? TRAIL.length : index % TRAIL.length + 1,
    loop: home ? 1 : Math.floor(index / TRAIL.length) + 1,
    name: home ? 'CASA' : trailLevel(index).name,
  };
}
function resumeTrail() {
  if (!trailStamp) { newGame(); return; }
  const { index, home, hearts, score, sogas } = trailStamp;
  Object.assign(Game, { hearts, score, sogas });
  if (home) {
    Game.levelIndex = index - 1;
    VictoryScene.start();
  } else {
    startLevel(index);
  }
}
