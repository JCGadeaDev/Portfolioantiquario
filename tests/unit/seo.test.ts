import { describe, expect, it } from 'vitest';
import { structuredData } from '../../src/i18n/seo';
import { site } from '../../src/i18n/content';

type Node = Record<string, any>;
const graph = (page: Parameters<typeof structuredData>[1], base?: URL) =>
  structuredData('it', page, base)['@graph'] as Node[];
const domain = new URL('https://www.example.it');

describe('datos estructurados', () => {
  it('describen el estudio y a la persona, enlazados entre sí', () => {
    const nodes = graph('home', domain);
    const studio = nodes.find((n) => n['@type'] === 'ProfessionalService')!;
    const person = nodes.find((n) => n['@type'] === 'Person')!;
    expect(person.name).toBe('Julio Paniagua Marini');
    expect(person['@id']).toBe('https://www.example.it/#julio');
    expect(studio.employee).toEqual({ '@id': person['@id'] });
    expect(person.worksFor).toEqual({ '@id': studio['@id'] });
    expect(JSON.stringify(nodes)).not.toMatch(/giulio/i);
  });

  it('la ficha publica la dirección y los teléfonos del titular', () => {
    const studio = graph('home', domain).find((n) => n['@type'] === 'ProfessionalService')!;
    expect(studio.address.streetAddress).toBe('Viale dei Quattro Venti 204');
    expect(studio.address.postalCode).toBe('00152');
    expect(studio.telephone).toMatch(/^\+39/);
    expect(studio.email).toBe(site.email);
  });

  it('LinkedIn figura en sameAs', () => {
    const person = graph('home', domain).find((n) => n['@type'] === 'Person')!;
    expect(person.sameAs).toContain('https://www.linkedin.com/in/juliopaniaguamarini');
  });

  it('la foto del perfil apunta a un archivo que existe', () => {
    const person = graph('home', domain).find((n) => n['@type'] === 'Person')!;
    expect(person.image).toBe('https://www.example.it/opere/Julio1.webp');
  });

  it('el catálogo de servicios sale de la lista de servicios', () => {
    const studio = graph('home', domain).find((n) => n['@type'] === 'ProfessionalService')!;
    expect(studio.hasOfferCatalog.itemListElement).toHaveLength(4);
  });

  it('las migas de pan solo existen fuera de la portada y con dominio', () => {
    expect(graph('home', domain).some((n) => n['@type'] === 'BreadcrumbList')).toBe(false);
    const crumbs = graph('services', domain).find((n) => n['@type'] === 'BreadcrumbList')!;
    expect(crumbs.itemListElement.map((i: Node) => i.item)).toEqual([
      'https://www.example.it/',
      'https://www.example.it/servizi/',
    ]);
    expect(graph('services').some((n) => n['@type'] === 'BreadcrumbList')).toBe(false);
  });

  it('sin dominio no inventa direcciones absolutas', () => {
    const json = JSON.stringify(graph('about'));
    expect(json).not.toContain('http://');
    expect(json).not.toMatch(/"url":"https/);
  });
});
