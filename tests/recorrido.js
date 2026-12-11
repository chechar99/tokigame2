'use strict';

(() => {
  const report = document.createElement('pre');
  report.id = 'result';
  document.body.append(report);
  const lines = [];
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const test = (name, fn) => { fn(); lines.push('OK · ' + name); };
  const dt = 1 / 60;
  const tick = () => {
    Game.t += dt; Game.stateT += dt;
    update(dt); Input.endFrame();
  };
  const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code, cancelable: true }));
  const flat = () => {
    L.objects = []; L.plats = []; L.gaps = []; L.shots = [];
    L.nextGen = L.nextDeco = Infinity;
    setState('play');
  };
  try {
    assert(!window.testError, window.testError);
    Math.random = mulberry32(20261211);
    test('Portada: jugar, volver a la intro, continuar y reiniciar sin borrar por accidente', () => {
      key('keydown','Enter'); tick(); key('keyup','Enter');
      assert(Game.state === 'levelIntro' && L.theme === TRAIL[0], 'La portada no inició una partida');
      startLevel(2); Title.start();
      key('keydown','KeyI'); tick(); key('keyup','KeyI');
      assert(Game.state === 'intro', 'No abrió la historia');
      key('keydown','Escape'); tick(); key('keyup','Escape');
      assert(Game.state === 'title', 'No volvió a la portada');
      key('keydown','KeyN'); tick(); key('keyup','KeyN');
      assert(Title.confirming && trailSaveInfo().stage === 3, 'La primera pulsación borró el progreso');
      key('keydown','Escape'); tick(); key('keyup','Escape');
      key('keydown','Enter'); tick(); key('keyup','Enter');
      assert(Game.state === 'levelIntro' && L.theme === TRAIL[2], 'Continuar no volvió a la etapa correcta');
      Title.start();
      for (let i=0;i<2;i++) { key('keydown','KeyN'); tick(); key('keyup','KeyN'); }
      assert(Game.state === 'levelIntro' && L.theme === TRAIL[0], 'No reinició tras confirmar');
    });
    test('Portada y siete destinos: dibujo a los anchos mínimo y máximo', () => {
      for (const width of [250, 420]) {
        canvas.width = W = width;
        setState('boot'); render();
        for (let i = 0; i < TRAIL.length; i++) {
          startLevel(i);
          assert(L.theme === TRAIL[i] && L.def.music && ART.bg[L.theme], `Etapa incompleta: ${i}`);
          Game.stateT = 1; render();
          for (const [pattern] of WEIGHTS[L.theme]) {
            L.objects = []; L.plats = []; L.gaps = [];
            PAT[pattern](toki.x + 70, 0.8);
            drawWorld();
          }
          startBoss(); drawWorld();
        }
      }
      resize();
    });
    test('Teclado: salto, salto doble, ladrido y pausa sin consumo de tiempo', () => {
      newGame(); flat();
      key('keydown', 'Space'); tick();
      assert(toki.jumps === 1 && toki.vy < 0, 'No saltó con espacio');
      key('keyup', 'Space'); key('keydown', 'Space'); tick();
      assert(toki.jumps === 2, 'No hizo doble salto');
      key('keyup', 'Space'); key('keydown', 'KeyX'); tick(); key('keyup', 'KeyX');
      assert(toki.barkT > 0, 'No ladró');
      key('keydown', 'KeyP'); tick(); key('keyup', 'KeyP');
      const before = [toki.x, toki.y, toki.barkT].join();
      for (let i = 0; i < 80; i++) tick();
      assert(Game.state === 'paused' && before === [toki.x, toki.y, toki.barkT].join(), 'La pausa avanzó el mundo');
      key('keydown', 'Escape'); tick(); key('keyup', 'Escape');
      assert(Game.state === 'play', 'No volvió de la pausa');
    });
    test('Toques: dos controles simultáneos y soltar fuera del canvas', () => {
      newGame(); flat();
      const r = canvas.getBoundingClientRect();
      const down = (id, x) => canvas.dispatchEvent(new PointerEvent('pointerdown', {
        pointerId: id, pointerType: 'touch', clientX: r.left + r.width * x, clientY: r.top + r.height * .8, cancelable: true,
      }));
      down(1, .84); down(2, .15); tick();
      assert(toki.jumps === 1 && toki.barkT > 0, 'Un toque anuló al otro');
      window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 2 }));
      assert(Input.jumpHeld, 'Soltar el ladrido cortó el salto');
      window.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 1 }));
      assert(!Input.jumpHeld, 'El salto quedó apretado');
    });
    test('Hallazgos y desafíos: imán, tres faros, dos arcos de luces y salto triple', () => {
      newGame(); setState('play');
      for (let i = 0; i < 300 && toki.x < 260; i++) tick();
      assert(toki.magnet > 0 && Game.sogas >= 5, 'El imán no atrajo las sogas del arco');
      const secs = toki.magnet;
      pauseGame(); tick();
      assert(toki.magnet === secs, 'El imán se gastó en pausa');
      resumeGame();
      const lights = L.events[0];
      assert(lights.kind === 'beacon', 'Faltó la primera hilera de faros');
      for (let i = 0; i < 600 && toki.x <= lights.end + 1; i++) {
        Input.barkPressed = toki.barkCd <= 0; tick();
      }
      assert(lights.won && L.eventsWon === 1, 'No se pudieron encender los faros o se premió dos veces');
      startLevel(1); setState('play');
      const wisps = L.events[0];
      assert(wisps.kind === 'wisp', 'Faltaron los arcos de luces');
      for (let i = 0; i < 400 && toki.x < wisps.arcs[0] - 10; i++) tick();
      assert(toki.feather > 0, 'No se pudo encontrar la pluma');
      for (let i = 0; i < 400 && toki.x <= wisps.end + 2; i++) {
        Input.jumpHeld = true;
        Input.jumpPressed = toki.onGround && wisps.arcs.some(x => Math.abs(x - toki.x) < 2);
        tick();
      }
      assert(wisps.won && L.eventsWon === 1, 'Los arcos no se pudieron completar con saltos normales');
      flat();
      for (let i = 0; i < 120 && !toki.onGround; i++) tick();
      for (let i = 0; i < 3; i++) { Input.jumpPressed = true; Input.jumpHeld = true; tick(); }
      assert(toki.jumps === 3, 'La pluma no habilitó el salto triple');
      retryLevel();
      assert(!toki.feather && !L.eventsWon, 'El reintento dejó poderes o premios de la partida anterior');
      Input.jumpHeld = false;
    });
    test('Circo: cañón en movimiento, cuerda atravesable y rebote sin mantener salto', () => {
      newGame(); flat();
      PAT.cannon(50); tick();
      assert(L.shots.length === 1 && L.shots[0].t > 0 && L.shots[0].vx < 0, 'Disparo inmóvil o en sentido contrario');
      L.objects = []; L.shots = [];
      PAT.tightrope(toki.x + 11);
      const start = toki.x;
      for (let i = 0; i < 18; i++) tick();
      assert(toki.x > start + 18, 'La cuerda invisible bloqueó el avance por abajo');
      flat();
      const p = addPlat('trampoline', toki.x, 38, 8);
      toki.y = p.top - 0.1; toki.vy = 120; toki.onGround = false;
      tick();
      for (let i = 0; i < 12; i++) tick();
      assert(toki.y < p.top - 35, 'El trampolín cortó el rebote sin botón apretado');
    });
    test('Persistencia: datos viejos, corruptos, etapa pendiente y meta sin duplicar premio', () => {
      localStorage.setItem(TRAIL_KEY, '{"index":-1}');
      assert(readTrail() === null, 'Aceptó un guardado incompleto');
      localStorage.setItem(TRAIL_KEY, '{');
      assert(readTrail() === null, 'Aceptó JSON corrupto');
      startLevel(1);
      Game.score = 950; Game.sogas = 12; Game.hearts = 4;
      levelComplete(); levelComplete();
      assert(trailSaveInfo().stage === 3 && Game.score === 1450, 'No registró la siguiente etapa o duplicó el bonus');
      trailStamp = readTrail(); resumeTrail();
      assert(L.theme === TRAIL[2] && Game.score === 1450 && Game.sogas === 12 && Game.hearts === 4, 'No restauró el inventario');
      startLevel(TRAIL.length - 1); levelComplete(); trailStamp = readTrail(); resumeTrail();
      assert(Game.state === 'victory' && trailSaveInfo().name === 'CASA', 'Faltó la llegada a casa');
      Game.stateT = 3; Input.action = true; tick();
      assert(L.loop === 1 && L.theme === TRAIL[0], 'No inició la vuelta extra');
    });
    test('Campaña: siete trayectos y tres jefes con los mismos saltos y ladridos del jugador', () => {
      newGame();
      for (let index = 0; index < TRAIL.length; index++) {
        if (index) { Game.stateT = 3; Input.action = true; tick(); }
        assert(L.theme === TRAIL[index], 'La ruta saltó una etapa');
        let attempts = 0;
        const label = () => `${L.theme}, x=${Math.round(toki.x)}, jefe=${L.boss?.hp ?? '-'}, estado=${Game.state}`;
        for (let frame = 0; frame < 60 * 200; frame++) {
          if (Game.state === 'levelDone') break;
          if (Game.state === 'gameover') {
            assert(++attempts <= 3, 'No se pudo completar ' + label());
            Game.stateT = 2; Input.action = true; tick(); continue;
          }
          Input.barkPressed = toki.barkCd <= 0;
          const a = toki.x, near = (x, right, dist) => right >= a - 5 && x <= a + dist;
          const obstacle = L.gaps.some(g => near(g.x0, g.x1, 25)) ||
            L.plats.some(p => near(p.x, p.x + p.w, 26)) ||
            L.objects.some(o => ['puddle','sprinkler','fountain','tub','cannon'].includes(o.type) && near(o.x, o.x + o.w, 26));
          Input.jumpPressed = toki.onGround && (L.boss ? L.boss.state === 'dash' : obstacle);
          Input.jumpHeld = true;
          tick();
        }
        assert(Game.state === 'levelDone', 'Se trabó el recorrido: ' + label());
        Game.stateT = 3; render();
      }
      Game.stateT = 3; Input.action = true; tick();
      assert(Game.state === 'victory', 'No se llegó a casa al final de las siete etapas');
    });
    assert(!window.testError, window.testError);
    report.dataset.ok = 'true';
  } catch (error) {
    lines.push('ERROR · ' + error.stack);
    report.dataset.ok = 'false';
  } finally { Sound.stop(); report.textContent = lines.join('\n'); }
})();
