/**
 * Interacción del sitio: menú móvil, formulario de petición y copiar correo.
 * Las animaciones viven en motion.ts.
 */
import { composeBody, composeLinks } from './compose';

/* ------------------------------------------------------------------ */
/* Menú móvil                                                          */
/* ------------------------------------------------------------------ */
function initMenu() {
  const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!button || !menu) return;

  const root = document.documentElement;
  const desktop = window.matchMedia('(min-width: 1280px)');

  const focusables = () =>
    [button, ...menu.querySelectorAll<HTMLElement>('a[href], button')].filter(
      (el) => !el.hasAttribute('inert'),
    );

  const setOpen = (open: boolean, returnFocus = true) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute(
      'aria-label',
      (open ? button.dataset.labelClose : button.dataset.labelOpen) ?? '',
    );
    menu.toggleAttribute('data-open', open);
    menu.toggleAttribute('inert', !open);
    root.classList.toggle('menu-open', open);
    if (open) menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    else if (returnFocus) button.focus({ preventScroll: true });
  };

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));

  menu.querySelectorAll('[data-menu-link]').forEach((link) =>
    link.addEventListener('click', () => setOpen(false, false)),
  );

  document.addEventListener('keydown', (event) => {
    if (button.getAttribute('aria-expanded') !== 'true') return;
    if (event.key === 'Escape') {
      setOpen(false);
    } else if (event.key === 'Tab') {
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false, false);
  });
}

/* ------------------------------------------------------------------ */
/* Copiar al portapapeles                                              */
/* ------------------------------------------------------------------ */
function copyText(text: string): Promise<boolean> {
  // Respaldo para navegadores o direcciones sin acceso al portapapeles (http en red local)
  const fallback = () => {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;opacity:0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  };
  return navigator.clipboard
    ? navigator.clipboard.writeText(text).then(() => true, fallback)
    : Promise.resolve(fallback());
}

function initCopyButtons() {
  const status = document.querySelector<HTMLElement>('[data-copy-status]');
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    let timer = 0;
    button.hidden = false;
    button.addEventListener('click', async () => {
      if (!(await copyText(button.dataset.copy!))) return;
      button.classList.add('is-copied');
      if (status) status.textContent = button.dataset.copied!;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.classList.remove('is-copied');
        if (status) status.textContent = '';
      }, 2000);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Formulario de petición: prepara el correo, no envía ni guarda nada  */
/* ------------------------------------------------------------------ */
function initRequest() {
  const form = document.querySelector<HTMLFormElement>('[data-request]');
  if (!form) return;
  const data = form.dataset as Record<string, string>;
  const select = form.elements.namedItem('servizio') as HTMLSelectElement;
  const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const send = form.querySelector<HTMLElement>('.send')!;
  const copy = form.querySelector<HTMLButtonElement>('[data-send-copy]')!;

  const wanted = new URLSearchParams(location.search).get('servizio');
  if (wanted && Array.from(select.options).some((o) => o.value === wanted)) select.value = wanted;

  const draft = () => ({
    subject: select.value ? `${data.subject} — ${select.selectedOptions[0].text}` : data.subject,
    body: composeBody({
      message: value('messaggio'),
      name: value('nome'),
      phone: value('telefono'),
      template: data.template,
      photos: data.photos,
      phonePrefix: data.phonePrefix,
    }),
  });

  const update = () => {
    const { subject, body } = draft();
    const links = composeLinks(data.to, subject, body);
    form.querySelectorAll<HTMLAnchorElement>('a[data-send]').forEach((a) => {
      a.href = links[a.dataset.send as keyof typeof links];
    });
    status.textContent = '';
  };
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => event.preventDefault());
  update();

  const app = form.querySelector<HTMLAnchorElement>('[data-send="app"]')!;
  app.addEventListener('click', () => (status.textContent = data.appHint));

  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const { subject, body } = draft();
    const ok = await copyText(`${data.to}\n${subject}\n\n${body}`);
    status.textContent = ok ? data.copied : `${data.failed} ${data.to}`;
  });

  // En el teléfono la app de correo es lo más cómodo: pasa a ser la opción principal.
  if (window.matchMedia('(hover: none)').matches) {
    send.querySelector('.btn--gold')?.classList.replace('btn--gold', 'btn--line');
    app.classList.replace('btn--line', 'btn--gold');
    send.prepend(app);
  }
}

initMenu();
initCopyButtons();
initRequest();
