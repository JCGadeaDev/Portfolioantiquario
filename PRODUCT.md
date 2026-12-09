# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Heirs, private collectors and families facing a succession, division, sale or insurance of an art collection; lawyers, courts and judges who need a technical expert; professional clients (auction houses, dealers, restorers). They arrive with high stakes and a need for discretion, and in seconds they must judge whether this person is credible and how to reach them. Many are not art-market insiders, so the page has to be understandable at first glance.

## Product Purpose

The personal portfolio of Julio Paniagua Marini, antiques appraiser (perito antiquario) in Rome and court expert (CTU). It presents who Julio is, what can be asked of him (court appraisals, patrimonial valuation, purchase advice, inventories and archives), notable engagements, registrations and how to get in touch, with a downloadable CV. Success: a visitor understands who Julio is and trusts the practice within one screen, then asks for an opinion (a parere).

## Positioning

A named individual expert, not a firm, registered as technical expert with the civil and criminal courts of Rome and working as an appraiser since 1986.

## Operating Context

Rome, Italy. First contact is by email or phone, to arrange an appointment. The domain vocabulary is Italian: perizia, parere, valutazione patrimoniale, inventario, albo, CTU (Consulente Tecnico d'Ufficio).

## Capabilities and Constraints

- Multi-page static site in Astro 7 with Tailwind v4: `/`, `/chi-sono/`, `/servizi/`, `/incarichi/`, `/contatti/`.
- Italian only for now. English comes after the client approves the Italian site.
- Primary action: request an opinion ("Richiedi un parere") by email, with phone as secondary. Secondary action: download the CV (button on the home, discreet link in the footer; not repeated elsewhere).
- Request buttons lead to `/contatti/#richiesta`, a form that only composes an email (Gmail, Outlook, mail app or copy); nothing is sent or stored by the site. A server-side form or calendar booking is undecided.
- SEO: set `SITE_URL` (astro.config.mjs) to the final domain and `site.draft` to false at launch; structured data lives in `src/i18n/seo.ts`; `public/og.jpg` is a capture of the home hero; robots.txt keeps `/cv/` out of search.
- The client approved the original home composition. On 2026-12-08 the user asked for a shorter home: hero, specialities, figures, closing invitation. Content that has its own page is not repeated there.
- Facts on the site come only from the CV (December 2026) or the client's confirmation. Anything else is removed, not drafted.
- The client wants engagements published as the CV states them, not further anonymised.

## Brand Commitments

- Name on the site: Julio Paniagua Marini, "Perito Antiquario · Roma", lockup "Paniagua · Marini". The first name is **Julio** everywhere (site, CV, PEC); the owner confirmed it on 2026-12-09, so "Giulio" must not appear. Footer: "© 2027 … Tutti i diritti riservati." (`copyrightYear` in `content.ts`, fixed on purpose).
- The visual reference is binding: `03 — La Boutique@2x.png` (Downloads). Match its feeling, style, composition and level of detail.
- Palette and typefaces are already decided in `src/styles/global.css` (burgundy grounds, gold, cream; Gloock, Cormorant Garamond, Inter). Use them exactly; do not add colours.
- Owner's constraints: always high legibility, visual consistency and clear hierarchy; never overload the interface, add decorative elements with no function, use too many colours, or break the reference's established style.

## Evidence on Hand

- `public/cv/CV  PANIAGUA MARINI dicembre 2026.pdf` (linked from `site.cv`): the owner's CV (December 2026), the source of every fact on the site.
- Published contacts (confirmed by the client): Viale dei Quattro Venti 204, 00152 Roma; 06 53272770; 338 8263022; juliopm@galleriaverde.com; julio.paniagua.marini@pec.it.
- Registrations: civil court of Rome n° 3076 (2004), criminal court of Rome n° 664 (2008), Camera di Commercio di Roma n° 2654 (2025).
- `public/opere/Logo.webp` (hero emblem), `Julio1.webp` (Chi sono portrait), `Julio1-avatar.webp` (header avatar), `Logo-medallion.webp` (footer crop of the emblem).
- Absent: photographs of appraised works, VAT number (P.IVA), privacy and cookie notices, Instagram and Facebook addresses (LinkedIn is set; add the others in `site.social`, an icon shows only when its address is set), opening hours, testimonials. Do not fabricate them. Unused code and assets are deleted, not kept (owner's rule, 2026-12-09): the old Works, Quote and Contact sections, the language switch and the second studio photo were removed.

## Product Principles

1. Credibility before spectacle: every element earns trust or shows how to act.
2. Understandable at first glance by someone who is not an art-market insider.
3. One person's signature is the proof; the person is visible.
4. Discretion and calm: restrained, unhurried, never pushy.
5. Only verifiable facts are published.

## Accessibility & Inclusion

Large, clear letters and strong contrast on dark grounds are an explicit owner requirement. Fully responsive, with smooth mobile navigation. Italian only for now, with `lang="it"`.
