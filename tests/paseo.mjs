// Ejecuta la versión que se publica, con Canvas real y un perfil descartable.
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const root = new URL('../', import.meta.url);
const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  try {
    if (path === '/') {
      const html = await readFile(new URL('index.html', root), 'utf8');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(html.replace('<head>', `<head><script>
        window.requestAnimationFrame = () => 0;
        window.onerror = message => { window.testError = String(message); };
      </script>`).replace('</body>', '<script src="/tests/recorrido.js"></script></body>'));
    } else if (/^\/(?:js\/[\w-]+\.js|tests\/recorrido\.js|style\.css|manifest\.json)$/.test(path)) {
      res.setHeader('Content-Type', path.endsWith('.js') ? 'text/javascript; charset=utf-8' :
        path.endsWith('.css') ? 'text/css' : 'application/json');
      res.end(await readFile(new URL(path.slice(1), root)));
    } else {
      res.writeHead(404).end();
    }
  } catch { res.writeHead(500).end(); }
});
const profile = await mkdtemp(join(tmpdir(), 'toki-prueba-'));
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { stdout } = await promisify(execFile)(process.env.CHROME_BIN || 'google-chrome', [
    '--headless', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run',
    ...(process.env.CHROME_NO_SANDBOX === '1' ? ['--no-sandbox'] : []),
    `--user-data-dir=${profile}`, '--window-size=1280,720', '--dump-dom',
    `http://127.0.0.1:${server.address().port}/`,
  ], { timeout: 60000, maxBuffer: 2 * 1024 * 1024 });
  const result = /<pre id="result" data-ok="(true|false)">([\s\S]*?)<\/pre>/.exec(stdout);
  if (!result) throw new Error('El navegador no terminó las pruebas.');
  console.log(result[2].replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&'));
  if (result[1] !== 'true') process.exitCode = 1;
} finally {
  server.close();
  await rm(profile, { recursive: true, force: true });
}
