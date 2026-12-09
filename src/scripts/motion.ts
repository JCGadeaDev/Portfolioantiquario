/**
 * Movimiento del sitio (GSAP).
 *
 * Idea central: el relieve de la portada se descubre y una luz lo recorre,
 * como el examen a «luce radente» de un perito. Lo demás acompaña la
 * lectura: títulos que suben, filetes que se dibujan, cifras que cuentan.
 *
 * Reglas:
 *  - Sin JavaScript o con «reducir movimiento», todo el contenido es visible.
 *  - Solo se oculta con `opacity` (nunca `visibility`), para no romper el teclado.
 *  - GSAP no anima `transform` en elementos que ya tengan una transición CSS de transform.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'expo.out', duration: 0.9 });

const root = document.documentElement;
const $ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) =>
  ctx.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) =>
  Array.from(ctx.querySelectorAll<T>(sel));

/** Dispara una sola vez cuando el elemento asoma por abajo. */
const onEnter = (el: Element, run: () => void, start = 'top 86%') =>
  ScrollTrigger.create({ trigger: el, start, once: true, onEnter: run });

/* ------------------------------------------------------------------ */
/* Apertura: portada y páginas interiores                              */
/* ------------------------------------------------------------------ */
function intro() {
  // Si el seguro de Base.astro ya mostró el contenido, no volver a ocultarlo.
  if (!root.classList.contains('anim')) return;
  // Se quita la clase y se fijan los estados iniciales en el mismo fotograma.
  root.classList.remove('anim');

  const tl = gsap.timeline({ delay: 0.1 });
  const hero = $('.hero');

  if (hero) {
    const names = $$('.rise-line', hero);
    const split = SplitText.create(names, { type: 'chars', aria: 'none' });
    const frame = $('.frame', hero)!;

    tl.from($('.eyebrow', hero), { opacity: 0, x: -24 }, 0)
      .from(split.chars, { yPercent: 115, duration: 1, stagger: 0.028, onComplete: () => split.revert() }, 0.08)
      .from($('.tagline', hero), { opacity: 0, y: 24 }, 0.5)
      .from($('.buttons', hero), { opacity: 0, y: 24 }, 0.64)
      // El marco se cierra desde fuera
      .from(frame, { opacity: 0, duration: 0.5, ease: 'power1.out' }, 0.2)
      .fromTo(frame, { '--draw': 0 }, { '--draw': 1, duration: 1.4 }, 0.25)
      .from($$('.corner', frame), {
        x: (i) => (i % 2 ? 34 : -34),
        y: (i) => (i < 2 ? -34 : 34),
        opacity: 0,
        duration: 1.1,
        stagger: 0.05,
      }, 0.3);

    // En el móvil el relieve queda bajo el pliegue: se destapa al llegar a él, no a ciegas.
    const below = frame.getBoundingClientRect().top > window.innerHeight * 0.6;
    const art = below
      ? gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 62%', once: true } })
      : tl;
    const at = below ? 0 : 0.2;

    art
      .fromTo($('.photo', frame), { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath',
      }, at)
      .from($('.zoom', frame), { scale: 1.3, duration: 1.9 }, at + 0.25)
      .from($('figcaption', frame), { opacity: 0, y: 10 }, at + 0.95);

    // Una pasada de luz sobre el dorado (cuando está abajo, la luz la lleva el scroll)
    if (!below) {
      art
        .fromTo($('.light', frame),
          { '--lx': '-30%', '--ly': '20%', opacity: 1 },
          { '--lx': '130%', '--ly': '70%', duration: 1.8, ease: 'power2.inOut' }, 1.05)
        .to($('.light', frame), { opacity: 0, duration: 0.5, ease: 'power1.out' }, '>-0.4');
    }
    return;
  }

  const page = $('.page-intro');
  if (!page) return;
  const title = $('.title', page)!;
  const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'split-line', aria: 'none' });
  tl.from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.1, onComplete: () => split.revert() }, 0)
    .from($('.text', page), { opacity: 0, y: 24 }, 0.25);

  const buttons = $('.buttons', page);
  if (buttons) tl.from(buttons, { opacity: 0, y: 24 }, 0.38);

  const portrait = $('.portrait', page);
  if (portrait) {
    tl.from(portrait, { opacity: 0, duration: 0.6, ease: 'power1.out' }, 0.1)
      .fromTo($('.zoom', portrait), { clipPath: 'inset(0% 0% 100% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath',
      }, 0.15)
      .from($('img', portrait), { scale: 1.25, duration: 1.9, clearProps: 'transform' }, 0.35);
  }
}

/* ------------------------------------------------------------------ */
/* Títulos de sección: las líneas suben desde una máscara              */
/* ------------------------------------------------------------------ */
function headings() {
  $$('main h2').forEach((el) => {
    gsap.set(el, { opacity: 0 });
    onEnter(el, () => {
      gsap.set(el, { opacity: 1 });
      const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', aria: 'none' });
      gsap.from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.12, onComplete: () => split.revert() });
    });
  });
}

/* ------------------------------------------------------------------ */
/* Bloques que entran; los hermanos llegan escalonados                 */
/* ------------------------------------------------------------------ */
function reveals() {
  const items = $$('[data-reveal]').filter((el) => !el.matches('h2'));
  if (!items.length) return;

  gsap.set(items, { opacity: 0, y: (_i, el: Element) => (el.getAttribute('data-reveal') === 'fade' ? 0 : 36) });

  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, { opacity: 1, y: 0, duration: 1, stagger: 0.1, overwrite: 'auto' });
      batch.forEach((el, i) => {
        const delay = i * 0.1;
        // Un destello dorado recorre el filete superior de la fila
        if (el.matches('[data-rule]')) {
          gsap.timeline({ delay })
            .fromTo(el, { '--rule': 0, '--rule-o': 1 }, { '--rule': 1, duration: 1.1, ease: 'expo.inOut' })
            .to(el, { '--rule-o': 0, duration: 0.9, ease: 'power1.in' });
        }
        // Esquina dorada de las tarjetas
        if (el.matches('.specs .card')) {
          gsap.fromTo(el, { '--tick': 0 }, { '--tick': 0.5, delay: delay + 0.35, clearProps: '--tick' });
          gsap.from($('.num', el), { x: -18, opacity: 0, delay: delay + 0.2 });
        }
        const points = $$('[data-point]', el);
        if (points.length) gsap.from(points, { x: 28, opacity: 0, delay: delay + 0.15, stagger: 0.12 });
      });
    },
  });
}

/* ------------------------------------------------------------------ */
/* Cifras que cuentan                                                  */
/* ------------------------------------------------------------------ */
function counters() {
  $$('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const finalText = el.textContent ?? '';
    if (!target) return;
    onEnter(el, () => {
      el.style.display = 'inline-block';
      el.style.minWidth = `${el.offsetWidth}px`;
      const n = { v: 0 };
      gsap.to(n, {
        v: target,
        duration: 2,
        ease: 'power3.out',
        onUpdate: () => { el.textContent = String(Math.round(n.v)); },
        onComplete: () => { el.textContent = finalText; },
      });
    });
  });
}

/* ------------------------------------------------------------------ */
/* Trayectoria: el riel dorado avanza con la lectura                   */
/* ------------------------------------------------------------------ */
function timelines() {
  $$('.timeline .track').forEach((track) => {
    gsap.fromTo($('.rail span', track), { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: track, start: 'top 78%', end: 'bottom 78%', scrub: 0.4 },
    });
    $$('li', track).forEach((li) => {
      li.classList.add('is-pending');
      ScrollTrigger.create({
        trigger: li,
        start: 'top 78%',
        onEnter: () => li.classList.remove('is-pending'),
        onLeaveBack: () => li.classList.add('is-pending'),
      });
    });
  });
}

/* ------------------------------------------------------------------ */
/* Profundidad al hacer scroll (la composición inicial no cambia)      */
/* ------------------------------------------------------------------ */
function depth() {
  const img = $('.hero .photo img');
  if (img) {
    gsap.to(img, {
      scale: 1.14,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }
  const copy = $('.hero .copy');
  if (copy && window.matchMedia('(min-width: 900px)').matches) {
    gsap.to(copy, {
      y: -60,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }
}

/* ------------------------------------------------------------------ */
/* Puntero: luz sobre el relieve, inclinación y reflejo en tarjetas    */
/* ------------------------------------------------------------------ */
function pointer() {
  const cleanups: (() => void)[] = [];
  const listen = (el: Element, type: string, fn: (e: PointerEvent) => void) => {
    el.addEventListener(type, fn as EventListener);
    cleanups.push(() => el.removeEventListener(type, fn as EventListener));
  };
  const ratio = (e: PointerEvent, el: Element) => {
    const r = el.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  };
  const tilt = (el: Element, x: number, y: number, deg: number) =>
    gsap.to(el, {
      rotationY: (x - 0.5) * deg,
      rotationX: (0.5 - y) * deg,
      transformPerspective: 900,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    });

  const frame = $('.hero .frame');
  if (frame) {
    const light = $('.light', frame)!;
    const photo = $('.photo', frame)!;
    listen(frame, 'pointermove', (e) => {
      const p = ratio(e, photo);
      gsap.to(light, {
        '--lx': `${p.x * 100}%`, '--ly': `${p.y * 100}%`, opacity: 1,
        duration: 0.5, ease: 'power3.out', overwrite: 'auto',
      });
      const f = ratio(e, frame);
      tilt(frame, f.x, f.y, 8);
    });
    listen(frame, 'pointerleave', () => {
      gsap.to(light, { opacity: 0, duration: 0.6, ease: 'power1.out', overwrite: 'auto' });
      tilt(frame, 0.5, 0.5, 0);
    });
  }

  $$('.specs .card').forEach((card) => {
    listen(card, 'pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
    listen(card, 'pointerenter', () => gsap.to(card, { '--spot': '16%', duration: 0.5, ease: 'power1.out' }));
    listen(card, 'pointerleave', () => gsap.to(card, { '--spot': '0%', duration: 0.6, ease: 'power1.out' }));
  });

  return () => cleanups.forEach((fn) => fn());
}

/** En pantallas táctiles la luz recorre el relieve al desplazarse. */
function touchLight() {
  const frame = $('.hero .frame');
  if (!frame) return;
  const light = $('.light', frame)!;
  gsap.timeline({
    scrollTrigger: { trigger: frame, start: 'top 75%', end: 'bottom 20%', scrub: 0.6 },
  })
    .fromTo(light, { '--lx': '0%', '--ly': '15%' }, { '--lx': '100%', '--ly': '85%', ease: 'none', duration: 1 }, 0)
    .fromTo(light, { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.25, immediateRender: false }, 0)
    .to(light, { opacity: 0, ease: 'none', duration: 0.25 }, 0.75);
}

/* ------------------------------------------------------------------ */
/* Arranque                                                            */
/* ------------------------------------------------------------------ */
function start() {
  // Avance de lectura: informa de la posición, así que no depende de la preferencia de movimiento.
  const progress = $('[data-progress]');
  if (progress) {
    gsap.fromTo(progress, { scaleX: 0 }, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
  }

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    intro();
    headings();
    reveals();
    counters();
    timelines();
    depth();
  });
  mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', pointer);
  mm.add('(prefers-reduced-motion: no-preference) and (hover: none)', touchLight);

  root.classList.remove('anim');
}

// Se espera a las fuentes (como mucho 800 ms) para partir el texto con sus medidas reales.
Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(() => {
  start();
  document.fonts.ready.then(() => ScrollTrigger.refresh());
});
