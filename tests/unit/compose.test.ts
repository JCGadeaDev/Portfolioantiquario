import { describe, expect, it } from 'vitest';
import { composeBody, composeLinks } from '../../src/scripts/compose';
import { content } from '../../src/i18n/content';

const f = content.it.contactPage.form;
const base = { message: '', name: '', phone: '', template: f.template, photos: f.photos, phonePrefix: f.phonePrefix };

describe('composeBody', () => {
  it('sin descripción propone el guion y recuerda adjuntar fotos', () => {
    const body = composeBody(base);
    expect(body).toBe(`${f.template}\n\n${f.photos}`);
  });

  it('con descripción usa lo escrito y no el guion', () => {
    const body = composeBody({ ...base, message: 'Dipinto olio su tela, XVII secolo' });
    expect(body.startsWith('Dipinto olio su tela, XVII secolo')).toBe(true);
    expect(body).not.toContain(f.template);
  });

  it('firma con nombre y teléfono, en ese orden y al final', () => {
    const body = composeBody({ ...base, name: 'Maria Rossi', phone: '333 1234567' });
    expect(body.endsWith(`Maria Rossi\n${f.phonePrefix} 333 1234567`)).toBe(true);
  });

  it('el teléfono solo, sin nombre, no deja líneas vacías', () => {
    const body = composeBody({ ...base, phone: '333 1234567' });
    expect(body.endsWith(`${f.phonePrefix} 333 1234567`)).toBe(true);
    expect(body).not.toMatch(/\n\n\n/);
  });
});

describe('composeLinks', () => {
  const links = composeLinks('a@b.it', 'Richiesta di parere — Inventari', 'Riga 1\nRiga 2 & più');

  it('Gmail y Outlook llevan destinatario, asunto y cuerpo codificados', () => {
    for (const href of [links.gmail, links.outlook]) {
      expect(href).toContain(encodeURIComponent('a@b.it'));
      expect(href).toContain(encodeURIComponent('Richiesta di parere — Inventari'));
      expect(href).toContain(encodeURIComponent('Riga 1\nRiga 2 & più'));
      expect(href).not.toMatch(/\s/);
    }
    expect(links.gmail.startsWith('https://mail.google.com/')).toBe(true);
    expect(links.outlook.startsWith('https://outlook.live.com/')).toBe(true);
  });

  it('el enlace mailto usa saltos de línea CRLF, como piden los clientes de correo', () => {
    expect(links.app.startsWith('mailto:a@b.it?subject=')).toBe(true);
    expect(links.app).toContain('Riga%201%0D%0ARiga%202');
  });
});
