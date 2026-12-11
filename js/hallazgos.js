'use strict';

// Stops belong to the route generator, not the clock. They consume whole
// stretches just like ordinary patterns; a pause or retry cannot replay one.
const Hallazgos = (() => {
  const ink = '#251c35', mint = '#85efc3', mango = '#ffc56d', lilac = '#ddb5ff';
  const powers = {
    magnet:   { seconds: 9,  color: mint,  label: '¡IMÁN DE SOGAS!' },
    feather:  { seconds: 11, color: lilac, label: '¡SALTO TRIPLE!' },
    umbrella: { seconds: 9,  color: mango, label: '¡PARAGUAS!' },
  };
  const maps = {
    magnet: [
      'ww...ww', 'gg...gg', 'mm...mm', 'mm...mm',
      'mm...mm', 'mmm.mmm', '.mmmmm.', '..ddd..',
    ],
    feather: [
      '.....ww', '....wll', '...wlll', '..wll.d',
      '..wllld', '.wllld.', '.wll...', '.ld....', 'd......',
    ],
    wisp: [
      '...w...', '..wl..l', '.lwwld.', 'wllwwl.',
      '.lllld.', '..ldd..', '.l.....',
    ],
    beacon: [
      '..w..', '.aaa.', 'ddddd', 'dwwwd', 'dawad',
      '.aaa.', 'ddddd', '..d..', '.ddd.',
    ],
    unlit: [
      '..g..', '.ggg.', 'ddddd', 'dgggd', 'dg.gd',
      '.ggg.', 'ddddd', '..d..', '.ddd.',
    ],
  };
  const icons = {};
  function image(kind) {
    if (!maps[kind]) return ART[kind]; // umbrella and bone keep their original art
    if (!icons[kind]) {
      const rows = maps[kind];
      icons[kind] = sprite(rows[0].length + 2, rows.length + 2, (p) => p.map(rows, {
        w: '#fff7df', m: mint, l: lilac, a: mango, g: '#98afb5',
        d: kind === 'magnet' ? '#348877' : kind === 'wisp' || kind === 'feather' ? '#915eaa' : '#855540',
      }, 1, 1), ink);
    }
    return icons[kind];
  }

  function supply(x, kind) {
    addPower(x, GROUND - 14, kind);
    L.lastPower = x;
    if (kind === 'magnet') addSogaArc(x + 24, 5, 68, 34, GROUND - 17);
  }

  function startRoute() {
    L.events = [];
    L.eventsWon = 0;
    L.eventsTotal = 0;
    L.findStage = 0;
    toki.magnet = toki.feather = 0;
    if (L.length > 420) supply(140, Game.levelIndex % 2 ? 'feather' : 'magnet');
  }

  function speedAt(x) {
    return (L.def.speed + (L.def.speedMax - L.def.speed) * clamp(x / L.length, 0, 1)) * (1 + 0.12 * L.loop);
  }

  function generateStop(x) {
    if (L.boss || L.finished || L.finishPlaced || L.findStage > 2) return 0;
    const stage = L.findStage;
    if (stage === 1 && x < L.length * 0.48 || stage === 2 && x < L.length * 0.77) return 0;
    L.findStage++;
    // A final supply is on the same flat path as the new pickups.
    if (stage === 2) {
      if (x + 112 > L.length - 180) return 0;
      supply(x + 28, 'umbrella');
      if (Game.hearts < 3) addPower(x + 74, GROUND - 14, 'bone');
      return 112;
    }

    const beacons = (Game.levelIndex + stage) % 2 === 0;
    const lead = x + (stage === 0 ? 70 : 150);
    const speed = speedAt(lead);
    const spacing = Math.max(92, Math.ceil(speed * 0.70)); // longer than bark cooldown
    const arcSpacing = Math.ceil(speed * 1.32); // land, then set up a second takeoff
    const last = beacons ? lead + 3 * spacing : lead + arcSpacing + Math.ceil(speed * 0.74);
    if (last + 52 > L.length - 180) return 0; // never eat the finish runway
    if (stage === 1) supply(x + 26, beacons ? 'magnet' : 'feather');

    const e = { kind: beacons ? 'beacon' : 'wisp', clearFrom: x, start: lead, end: last, hits: 0, goal: beacons ? 3 : 4, won: false };
    L.events.push(e);
    L.eventsTotal++;
    if (beacons) {
      // Three of four: a missed bark isn't a lost round.
      for (let i = 0; i < 4; i++) addObj({ type: 'beacon', x: lead + i * spacing, y: GROUND - 20, w: 12, event: e });
    } else {
      e.arcs = [lead, lead + arcSpacing];
      e.speed = speed;
      // Four of six. Use the actual single-jump trajectory, measured from
      // Toki's centre, so no powered jump or frame-perfect tap is necessary.
      for (const takeoff of e.arcs) for (const t of [0.12, 0.35, 0.59]) {
        addObj({ type: 'wisp', x: takeoff + t * speed, y: arcY(t), w: 10, event: e });
      }
    }
    return last - x + 52;
  }

  function arcY(t) { return GROUND - 9 - JUMP_V * t + GRAV * t * t / 2; }

  function dryStretch(x0, x1) {
    // Clouds drift after generation. Let them cross a stop without raining
    // on the pickup or on a player following the marked trajectory.
    return L.events.some(e => x1 >= e.clearFrom && x0 <= e.end + 30);
  }

  function tickPowers(dt) {
    if (Game.state !== 'play') return;
    for (const kind in powers) if (toki[kind] > 0) {
      toki[kind] = Math.max(0, toki[kind] - dt);
      if (kind === 'umbrella' && !toki[kind]) floatText(toki.x, toki.y - 30, 'SIN PARAGUAS', mango);
    }
  }

  function collectPower(o) {
    const p = powers[o.kind];
    sparkle(o.x, o.y, 12, p ? p.color : '#ffabb2');
    if (p) {
      toki[o.kind] = p.seconds;
      Sound.sfx('power');
      floatText(toki.x, toki.y - 34, p.label, p.color, 1.2);
    } else if (o.kind === 'bone') {
      Sound.sfx('heart');
      if (Game.hearts < MAX_HEARTS) { Game.hearts++; floatText(toki.x, toki.y - 34, '¡HUESO! +1 VIDA', '#ff8090', 1.2); }
      else { Game.score += 300; floatText(toki.x, toki.y - 34, '+300', mango, 1.2); }
    }
  }

  function attract(o, dt) {
    const dx = toki.x + 2 - o.x, dy = toki.y - 9 - o.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 76 && !o.pulled) return;
    o.pulled = true;
    const k = Math.min(1, dt * 300 / Math.max(1, dist));
    o.x += dx * k;
    o.y += dy * k;
  }

  function targetHit(o) {
    const e = o.event, color = e.kind === 'beacon' ? mango : lilac;
    sparkle(o.x, o.y, 8, color);
    if (!e.won && ++e.hits === e.goal) {
      e.won = true;
      L.eventsWon++;
      Game.score += 300;
      Sound.sfx('power');
      sparkle(toki.x + 8, toki.y - 18, 18, color);
      floatText(toki.x + 30, toki.y - 47, e.kind === 'beacon' ? '¡FAROS! +300' : '¡LUCES! +300', color, 1.4);
    } else {
      Sound.sfx('soga');
    }
  }

  function inReach(o) {
    const dx = o.x - toki.x;
    return dx >= -16 && dx <= 84 && Math.abs(o.y - (toki.y - 9)) < 70;
  }

  function lightBeacon() {
    if (L.boss || L.finished || Game.state !== 'play') return;
    const o = L.objects.find(o => o.type === 'beacon' && !o.lit && inReach(o));
    if (o) { o.lit = true; targetHit(o); }
  }

  function touchWisp(o) {
    if (o.dead || L.boss || L.finished || Game.state !== 'play') return;
    if (Math.abs(o.x - (toki.x + 2)) <= 13 && Math.abs(o.y - (toki.y - 9)) <= 16) {
      o.dead = true;
      targetHit(o);
    }
  }

  function currentEvent() {
    return L.events.find(e => toki.x >= e.start - 156 && toki.x <= e.end + 28);
  }

  function drawTargets(cx) {
    if (L.boss || L.finished) return;
    for (const e of L.events) {
      if (!e.arcs || e.end < cx || e.start > cx + W) continue;
      for (const takeoff of e.arcs) {
        const x = Math.round(takeoff - cx);
        // Twin chevrons mark the launch point; dashes trace the jump to take.
        ctx.fillStyle = ink; ctx.fillRect(x - 6, GROUND - 2, 13, 3);
        ctx.fillStyle = lilac;
        for (const dx of [-4, 1]) {
          ctx.fillRect(x + dx, GROUND - 2, 3, 1);
          ctx.fillRect(x + dx + 2, GROUND - 3, 2, 1);
        }
        for (let i = 1; i < 14; i++) {
          const t = i * 0.05, px = Math.round(x + t * e.speed), py = Math.round(arcY(t));
          ctx.fillStyle = '#725676'; ctx.fillRect(px, py, 2, 2);
          ctx.fillStyle = lilac; ctx.fillRect(px, py, 1, 1);
        }
      }
    }
    for (const o of L.objects) {
      if (o.type !== 'wisp' && o.type !== 'beacon' || o.x < cx - 14 || o.x > cx + W + 14) continue;
      const x = Math.round(o.x - cx), y = Math.round(o.y);
      if (o.type === 'wisp') {
        const bob = Math.round(Math.sin(toki.anim * 0.55 + o.x) * 2);
        ctx.drawImage(image('wisp'), x - 4, y - 4 + bob);
        continue;
      }
      const ready = !o.lit && inReach(o);
      ctx.fillStyle = ink; ctx.fillRect(x - 2, y + 4, 4, GROUND - y - 3);
      ctx.fillStyle = '#b98a64'; ctx.fillRect(x - 1, y + 4, 2, GROUND - y - 4);
      ctx.fillStyle = ink; ctx.fillRect(x - 4, GROUND - 2, 8, 3);
      if (o.lit) {
        ctx.fillStyle = 'rgba(255,195,103,.28)'; ctx.fillRect(x - 9, y - 7, 18, 15);
        ctx.fillRect(x - 6, y - 10, 12, 21);
      }
      ctx.drawImage(image(o.lit ? 'beacon' : 'unlit'), x - 5, y - 7, 11, 16);
      if (ready) {
        ctx.fillStyle = mango; ctx.fillRect(x - 8, y - 4, 1, 4); ctx.fillRect(x - 11, y - 5, 1, 6);
      }
    }
  }

  function drawHUD() {
    // Keep the entire extra HUD in a single slim row, away from the combo
    // in the centre and the touch controls at the bottom (even at W=250).
    let x = 3;
    for (const kind in powers) {
      const left = toki[kind];
      if (!(left > 0)) continue;
      const p = powers[kind];
      ctx.fillStyle = ink; ctx.fillRect(x, 25, 30, 13);
      ctx.drawImage(image(kind), x + 1, 26, 10, 10);
      drawText(String(Math.ceil(left)), x + 13, 26, '#fff7df');
      ctx.fillStyle = '#5c4c6a'; ctx.fillRect(x + 12, 35, 16, 2);
      ctx.fillStyle = p.color; ctx.fillRect(x + 12, 35, Math.ceil(16 * left / p.seconds), 2);
      x += 32;
    }
    const e = !L.boss && !L.finished && currentEvent();
    if (!e) return;
    const label = e.won ? '¡LISTO!' : (e.kind === 'beacon' ? 'LADRÁ ' : 'SALTÁ ') + e.hits + '/' + e.goal;
    const w = 17 + textWidth(label), left = W - w - 3;
    const color = e.won ? mint : e.kind === 'beacon' ? mango : lilac;
    ctx.fillStyle = ink; ctx.fillRect(left, 25, w, 13);
    ctx.fillStyle = color; ctx.fillRect(left, 26, 2, 11);
    ctx.drawImage(image(e.kind), left + 4, 26, 9, 10);
    drawText(label, left + 15, 29, color);
  }

  return { startRoute, generateStop, dryStretch, tickPowers, collectPower, powerImage: image, attract, lightBeacon, touchWisp, drawTargets, drawHUD };
})();
