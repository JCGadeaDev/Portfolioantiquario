import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import {
  content,
  copyrightYear,
  mailto,
  requestHref,
  routes,
  site,
  slugify,
  type PageKey,
} from '../../src/i18n/content';

const t = content.it;
const pages = Object.keys(routes.it) as PageKey[];

describe('identidad', () => {
  it('el nombre es Julio, nunca Giulio', () => {
    expect(site.name).toBe('Julio Paniagua Marini');
    expect(site.nameLines.join(' ')).toBe(site.name);
    expect(JSON.stringify(content)).not.toMatch(/giulio/i);
  });

  it('ningún archivo de src/ menciona Giulio', () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const file = path.join(dir, name);
        if (statSync(file).isDirectory()) walk(file);
        else if (/giulio/i.test(readFileSync(file, 'utf8'))) offenders.push(file);
      }
    };
    walk('src');
    expect(offenders).toEqual([]);
  });

  it('los datos de contacto tienen forma válida', () => {
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
    expect(site.pec).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
    expect(site.mobile.href).toMatch(/^tel:\+39\d{9,10}$/);
    expect(site.landline.href).toMatch(/^tel:\+39\d{9,11}$/);
    // El texto visible y el enlace de cada teléfono dicen lo mismo
    expect(site.mobile.href.replace(/\D/g, '').slice(2)).toBe(site.mobile.display.replace(/\D/g, ''));
    expect(site.landline.href.replace(/\D/g, '').slice(2)).toBe(site.landline.display.replace(/\D/g, ''));
  });
});

describe('pie de página', () => {
  it('lleva el copyright de 2027 y los derechos reservados', () => {
    expect(copyrightYear).toBe(2027);
    expect(t.footer.copy).toContain('© 2027');
    expect(t.footer.copy).toContain(site.name);
    expect(t.footer.rights).toBe('Tutti i diritti riservati.');
  });
});

describe('perfiles', () => {
  it('LinkedIn apunta al perfil, sin parámetros de seguimiento', () => {
    const linkedin = site.social.find((s) => s.icon === 'linkedin');
    expect(linkedin?.href).toBe('https://www.linkedin.com/in/juliopaniaguamarini');
  });

  it('todo perfil con dirección es https y no lleva utm', () => {
    for (const profile of site.social.filter((s) => s.href)) {
      expect(profile.href).toMatch(/^https:\/\//);
      expect(profile.href).not.toMatch(/utm_/);
    }
  });
});

describe('páginas y SEO', () => {
  it('las rutas son únicas y terminan en barra', () => {
    const urls = pages.map((p) => routes.it[p]);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) expect(url).toMatch(/^\/([a-z-]+\/)?$/);
  });

  it('cada página tiene título y descripción con longitud útil para buscadores', () => {
    const titles = pages.map((p) => t.meta[p].title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const page of pages) {
      const { title, description } = t.meta[page];
      expect(title.length, `título de ${page}`).toBeLessThanOrEqual(60);
      expect(description.length, `descripción de ${page}`).toBeGreaterThanOrEqual(70);
      expect(description.length, `descripción de ${page}`).toBeLessThanOrEqual(160);
    }
  });

  it('la navegación enlaza exactamente las páginas existentes', () => {
    expect(t.nav.map((n) => n.page).sort()).toEqual([...pages].sort());
  });
});

describe('servicios', () => {
  const titles = t.services.items.map((i) => i.title);

  it('la portada y la página de servicios nombran los mismos servicios', () => {
    expect(t.specialities.items.map((i) => i.title)).toEqual(titles);
  });

  it('cada servicio tiene un identificador único para preseleccionarlo en el formulario', () => {
    const slugs = titles.map(slugify);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const title of titles) {
      expect(requestHref('it', title)).toBe(`/contatti/?servizio=${slugify(title)}#richiesta`);
    }
  });
});

describe('slugify', () => {
  it('quita acentos, apóstrofos y signos', () => {
    expect(slugify('Consulenza all’Acquisto')).toBe('consulenza-all-acquisto');
    expect(slugify('Perizie per il Tribunale')).toBe('perizie-per-il-tribunale');
    expect(slugify('  —Èl Àtelier!  ')).toBe('el-atelier');
  });
});

describe('enlaces de petición', () => {
  it('requestHref sin servicio lleva solo al ancla del formulario', () => {
    expect(requestHref('it')).toBe('/contatti/#richiesta');
  });

  it('mailto codifica asunto y cuerpo', () => {
    const href = mailto('Richiesta di parere — Inventari', 'Riga uno\nRiga due & più');
    expect(href.startsWith(`mailto:${site.email}?subject=`)).toBe(true);
    expect(href).toContain('&body=Riga%20uno%0ARiga%20due%20%26%20pi%C3%B9');
    expect(href).not.toMatch(/\s/);
  });

  it('mailto sin cuerpo no deja un &body vacío', () => {
    expect(mailto('Hola')).not.toContain('body');
  });
});
