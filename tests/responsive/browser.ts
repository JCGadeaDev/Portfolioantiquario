/**
 * Navegador de prueba para los tests responsive: sirve `dist/` y lo abre en Chrome o Edge
 * por el protocolo de depuración. No necesita dependencias; solo un Chrome instalado
 * (o la variable CHROME_PATH).
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain',
};

export interface Viewport {
  width: number;
  height: number;
  /** Teléfono o tableta: emula pantalla táctil sin ratón. */
  touch: boolean;
}

export class TestBrowser {
  private server!: Server;
  private proc!: ChildProcess;
  private ws!: WebSocket;
  private profile = '';
  private id = 0;
  private pending = new Map<number, (message: any) => void>();
  base = '';

  /** Abre el servidor de `dist/` y el navegador. */
  async start(dist: string) {
    const chrome = candidates.find((c) => c && existsSync(c));
    if (!chrome) {
      throw new Error('No se encontró Chrome ni Edge. Instálelo o indique su ruta en la variable CHROME_PATH.');
    }

    this.server = createServer((req, res) => {
      const url = decodeURIComponent((req.url ?? '/').split(/[?#]/)[0]);
      let file = path.join(dist, url);
      if (!file.startsWith(dist)) return void res.writeHead(403).end();
      if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
      if (!existsSync(file)) return void res.writeHead(404).end();
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
      res.end(readFileSync(file));
    });
    await new Promise<void>((resolve) => this.server.listen(0, '127.0.0.1', resolve));
    this.base = `http://127.0.0.1:${(this.server.address() as AddressInfo).port}`;

    const port = 9500 + Math.floor(Math.random() * 400);
    this.profile = mkdtempSync(path.join(tmpdir(), 'portafolio-responsive-'));
    this.proc = spawn(chrome, [
      '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${this.profile}`,
      '--no-first-run', '--disable-extensions', '--disable-gpu', 'about:blank',
    ], { stdio: 'ignore' });

    let target: { webSocketDebuggerUrl: string } | undefined;
    for (let i = 0; i < 60 && !target; i++) {
      try {
        const list = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()) as any[];
        target = list.find((t) => t.type === 'page');
      } catch {
        /* el navegador aún arranca */
      }
      if (!target) await new Promise((r) => setTimeout(r, 250));
    }
    if (!target) throw new Error('El navegador no respondió.');

    this.ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve) => (this.ws.onopen = resolve));
    this.ws.onmessage = (event) => {
      const message = JSON.parse(String(event.data));
      if (message.id && this.pending.has(message.id)) {
        this.pending.get(message.id)!(message);
        this.pending.delete(message.id);
      }
    };
    await this.send('Page.enable');
    await this.send('Runtime.enable');
  }

  send(method: string, params: object = {}) {
    return new Promise<any>((resolve) => {
      const id = ++this.id;
      this.pending.set(id, resolve);
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  /** Abre una página con el tamaño de pantalla indicado y espera a que acabe la entrada animada. */
  async open(url: string, { width, height, touch }: Viewport) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width, height, deviceScaleFactor: touch ? 2 : 1, mobile: touch,
    });
    await this.send('Emulation.setTouchEmulationEnabled', { enabled: touch });
    await this.send('Page.navigate', { url: this.base + url });
    await new Promise((r) => setTimeout(r, 1900));
  }

  /** Ejecuta una expresión en la página y devuelve su valor. */
  async evaluate<T>(expression: string): Promise<T> {
    const response = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (response.result.exceptionDetails) throw new Error(JSON.stringify(response.result.exceptionDetails));
    return response.result.result.value as T;
  }

  async stop() {
    try { this.ws?.close(); } catch { /* ya cerrado */ }
    this.proc?.kill();
    await new Promise<void>((resolve) => (this.server ? this.server.close(() => resolve()) : resolve()));
    // Chrome tarda un instante en soltar el perfil temporal
    await new Promise((r) => setTimeout(r, 500));
    if (this.profile) rmSync(this.profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  }
}
