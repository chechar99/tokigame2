# Toki · Atlas de Córdoba

Un juego de plataformas de **Club de Paseo**. Toki corre sola; vos elegís cuándo saltar, qué camino tomar y a qué ladrarle. Salí de las sierras, sellá siete postales y volvé a tu casa en Barrio Docta. Pixel art y música generados en el navegador, sin descargas externas ni compilación.

[Jugar en GitHub Pages](https://chechar99.github.io/tokigame2/)

## El paseo

Sierras de Córdoba → Salinas Grandes → Atardecer en el Río → Observatorio Bosque Alegre → Parque de Noche → Circo en Córdoba → Barrio Docta.

- **Buscá los objetos:** el imán atrae sogas cercanas durante 9 segundos, la pluma permite un tercer salto durante 11 y el paraguas te protege del agua durante 9. El hueso recupera un corazón. No hace falta un botón extra: se activan al tocarlos.
- **Seguí las señales:** ladrale a tres de los cuatro faros, o saltá desde las marcas para atrapar cuatro luces en dos arcos. Cada desafío logrado suma 300 puntos. Si se te pasa uno, la carrera sigue.
- **Enfrentá al jefe:** ladrá cerca de los animales para que te ayuden contra el Pelado, saltá sobre el ataque del Gato Gigante y devolvele al Payaso sus pelotas con un ladrido.
- **Volvé cuando quieras:** el juego guarda en este navegador la etapa pendiente con tus puntos, sogas y corazones. No guarda la posición dentro de la etapa. Al llegar a casa se habilita otra vuelta más rápida.

## Controles

| Acción | Teclado | Pantalla táctil (horizontal) |
|---|---|---|
| Saltar | Espacio, ↑, W o Z | Mitad derecha |
| Salto doble | Soltá y volvé a saltar en el aire | Tocá otra vez en el aire |
| Ladrar | X, C, B, Shift o → | Mitad izquierda |
| Pausar / seguir | P o Esc | Botón de pausa / toque |
| Silenciar | M | Parlante |

Mantené el salto para llegar más alto. Podés ladrar mientras saltás.

## Jugar en local

Abrí `index.html` directamente en el navegador o serví la carpeta:

```bash
cd tokigame2
python3 -m http.server 8080
```

Luego entrá a [http://localhost:8080](http://localhost:8080).

## Desarrollo y pruebas

`js/game.js` contiene la física, los jefes y el generador de obstáculos; `js/destinos.js` registra los dos destinos nuevos, `js/hallazgos.js` sus desafíos y poderes, y `js/ruta.js` el orden del viaje y el guardado. La portada y las postales se dibujan en `js/postal.js`.

Con Node.js y Chrome instalados, ejecutá `node tests/paseo.mjs`. La prueba levanta un servidor local temporal y juega en un perfil descartable: no toca partidas guardadas. Si Chrome está en otra ruta, usá `CHROME_BIN=/ruta/a/chrome node tests/paseo.mjs`.

El workflow de GitHub Pages publica los archivos estáticos cuando se actualiza `main`.
