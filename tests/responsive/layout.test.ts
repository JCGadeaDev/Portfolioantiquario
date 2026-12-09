/**
 * Comprobaciones de diseño adaptable en un navegador real, desde un móvil plegado (280 px)
 * hasta un monitor QHD (2560 px). Requieren `dist/` (pnpm build) y Chrome o Edge instalado.
 * Se ejecutan con `pnpm test:responsive` (tardan unos dos minutos).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { routes } from '../../src/i18n/content';
import { TestBrowser, type Viewport } from './browser';

const dist = path.resolve('dist');
if (!existsSync(path.join(dist, 'index.html'))) {
  throw new Error('No hay dist/: ejecute `pnpm build` antes de estas pruebas.');
}

const screens: (Viewport & { name: string })[] = [
  { name: 'Galaxy Fold plegado', width: 280, height: 653, touch: true },
  { name: 'iPhone SE', width: 320, height: 568, touch: true },
  { name: 'Android pequeño', width: 360, height: 740, touch: true },
  { name: 'iPhone 14', width: 390, height: 844, touch: true },
  { name: 'iPhone Pro Max', width: 430, height: 932, touch: true },
  { name: 'móvil apaisado', width: 667, height: 375, touch: true },
  { name: 'iPad vertical', width: 768, height: 1024, touch: true },
  { name: 'iPad apaisado', width: 1024, height: 768, touch: true },
  { name: 'portátil 1280×720', width: 1280, height: 720, touch: false },
  { name: 'portátil HD', width: 1366, height: 768, touch: false },
  { name: 'Full HD', width: 1920, height: 1080, touch: false },
  { name: 'QHD', width: 2560, height: 1440, touch: false },
];
const pages = Object.values(routes.it);

/** Mide la página abierta: desborde, choque de la cabecera, letra pequeña y botones pequeños. */
const probe = `(() => {
  const vw = innerWidth;
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const name = (el) => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/)[0] : '');
  const touch = matchMedia('(hover: none)').matches;

  const small = [];
  for (const el of document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary')) {
    if (!visible(el) || el.closest('[inert]')) continue;
    if (getComputedStyle(el).display === 'inline' && el.closest('p, li, dd')) continue;
    const r = el.getBoundingClientRect();
    const min = touch ? 44 : 32;
    if (r.width < min - 0.5 || r.height < min - 0.5) small.push(name(el) + ' ' + Math.round(r.width) + '×' + Math.round(r.height) + ' «' + (el.getAttribute('aria-label') || el.textContent.trim()).slice(0, 20) + '»');
  }

  const tiny = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!n.nodeValue.trim() || !el || !visible(el) || el.closest('[inert], script, style, .sr-only')) continue;
    const size = parseFloat(getComputedStyle(el).fontSize);
    if (size < 14) tiny.push(name(el) + ' ' + size + 'px «' + n.nodeValue.trim().slice(0, 20) + '»');
  }

  // Borde derecho del texto real (no de la caja): un texto sin salto de línea puede sobresalir de su caja
  const right = (sel) => {
    const e = document.querySelector(sel);
    if (!e || !visible(e)) return 0;
    const range = document.createRange();
    range.selectNodeContents(e);
    return range.getBoundingClientRect().right;
  };
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.primary ul');
  const next = burger && visible(burger) ? burger.getBoundingClientRect().left : nav && visible(nav) ? nav.getBoundingClientRect().left : null;
  const cta = document.querySelector('.cta');
  const buttons = document.querySelector('.hero .buttons');

  return {
    overflow: document.documentElement.scrollWidth - vw,
    brandGap: next == null ? null : Math.round(next - Math.max(right('.brand-name'), right('.brand-role'))),
    ctaCut: cta && visible(cta) ? Math.round(cta.getBoundingClientRect().right - vw) : 0,
    heroButtonsBottom: buttons ? Math.round(buttons.getBoundingClientRect().bottom) : null,
    small: [...new Set(small)],
    tiny: [...new Set(tiny)],
  };
})()`;

interface Probe {
  overflow: number;
  brandGap: number | null;
  ctaCut: number;
  heroButtonsBottom: number | null;
  small: string[];
  tiny: string[];
}

const browser = new TestBrowser();
beforeAll(() => browser.start(dist), 60_000);
afterAll(() => browser.stop(), 30_000);

describe.each(screens)('$name ($width×$height)', (screen) => {
  it.each(pages)('%s se adapta', async (url) => {
    await browser.open(url, screen);
    const m = await browser.evaluate<Probe>(probe);

    expect(m.overflow, 'desborde horizontal (px)').toBeLessThanOrEqual(0);
    if (m.brandGap !== null) expect(m.brandGap, 'espacio entre la marca y el menú (px)').toBeGreaterThanOrEqual(6);
    expect(m.ctaCut, 'el botón de la cabecera se sale de la pantalla (px)').toBeLessThanOrEqual(0);
    expect(m.tiny, 'texto por debajo de 14 px').toEqual([]);
    expect(m.small, screen.touch ? 'botones menores de 44 px' : 'botones menores de 32 px').toEqual([]);

    // En un portátil los botones de la portada quedan a la vista sin desplazarse
    if (url === '/' && !screen.touch && screen.width >= 1280 && m.heroButtonsBottom !== null) {
      expect(m.heroButtonsBottom, 'botones de la portada bajo el pliegue (px)').toBeLessThanOrEqual(screen.height);
    }
  }, 30_000);
});
