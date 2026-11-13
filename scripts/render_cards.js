const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const PORT = 9884;
const CHROME_PORT = 9463;
const userDataDir = path.join('/tmp', `chrome_render_${Date.now()}`);

const server = http.createServer((req, res) => {
  const safePath = path.normalize(decodeURIComponent(req.url.split('?')[0]));
  const fullPath = path.join(rootDir, safePath === '/' ? 'index.html' : safePath);
  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    const ext = path.extname(fullPath).toLowerCase();
    const mime = {
      '.html': 'text/html',
      '.css': 'text/css',
      '.js': 'application/javascript',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.svg': 'image/svg+xml'
    }[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mime });
    fs.createReadStream(fullPath).pipe(res);
  } else {
    res.writeHead(404);
    res.end();
  }
}).listen(PORT, async () => {
  console.log(`[Renderer] Local preview server started at :${PORT}`);
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless',
    `--remote-debugging-port=${CHROME_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--disable-gpu',
    'about:blank'
  ]);

  const cleanup = () => {
    try { chrome.kill(); } catch (e) {}
    try { server.close(); } catch (e) {}
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (e) {}
  };

  setTimeout(async () => {
    try {
      const resp = await fetch(`http://127.0.0.1:${CHROME_PORT}/json`);
      const tabs = await resp.json();
      const tab = tabs.find(t => t.type === 'page') || tabs[0];
      const ws = new WebSocket(tab.webSocketDebuggerUrl);

      let msgId = 1;
      const send = (method, params = {}) => new Promise((resolve, reject) => {
        const id = msgId++;
        const timer = setTimeout(() => reject(new Error(`Timeout on ${method}`)), 12000);
        const handler = (event) => {
          const d = JSON.parse(event.data);
          if (d.id === id) {
            clearTimeout(timer);
            ws.removeEventListener('message', handler);
            resolve(d.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });

      ws.onopen = async () => {
        await send('Page.enable');
        const exportDir = path.join(rootDir, 'export');
        fs.mkdirSync(exportDir, { recursive: true });

        for (let i = 0; i < 7; i++) {
          const url = `http://127.0.0.1:${PORT}/index.html?ratio=xhs&card=${i}&bare=1`;
          console.log(`[Renderer] Rendering Card 0${i + 1}...`);
          await send('Page.navigate', { url });
          await new Promise(r => setTimeout(r, 800));
          const shot = await send('Page.captureScreenshot', {
            format: 'png',
            clip: { x: 0, y: 0, width: 390, height: 520, scale: 3 }
          });
          const out = path.join(exportDir, `xhs_0${i + 1}.png`);
          fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
          const sz = (fs.statSync(out).size / 1024).toFixed(1);
          console.log(`[Renderer] Saved ${out} (${sz} KB)`);
        }
        console.log('[Renderer] All 7 cards rendered successfully!');
        cleanup();
        process.exit(0);
      };
    } catch (err) {
      console.error('[Renderer] Error:', err);
      cleanup();
      process.exit(1);
    }
  }, 1500);
});
