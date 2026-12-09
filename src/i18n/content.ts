/**
 * Contenuti del sito.
 *
 * Per ora solo italiano: l'inglese si aggiunge dopo l'approvazione del
 * cliente (nuovo dizionario con il tipo `Content`, nuove voci in `Lang`,
 * `routes` e `content`, pagine sotto /en/).
 *
 * REGOLA: fatti, cifre, credenziali e incarichi provengono solo dal
 * curriculum del titolare (dicembre 2026). Non aggiungere nulla che non
 * sia lì o confermato da lui.
 */

export type Lang = 'it';

export type PageKey = 'home' | 'about' | 'services' | 'engagements' | 'contact';

export const routes: Record<Lang, Record<PageKey, string>> = {
  it: {
    home: '/',
    about: '/chi-sono/',
    services: '/servizi/',
    engagements: '/incarichi/',
    contact: '/contatti/',
  },
};

/** Primo incarico da perito nel curriculum (Galleria La Chimera). */
const firstYear = 1986;
const yearsActive = new Date().getFullYear() - firstYear;

/** Anno del copyright nel piè di pagina: fisso per scelta del titolare (non si calcola). */
export const copyrightYear = 2027;

/** Dati di contatto e identità. */
export const site = {
  /**
   * true = sito in revisione: le pagine escono con noindex.
   * Impostare a false solo dopo l'approvazione del cliente.
   */
  draft: true,
  name: 'Julio Paniagua Marini',
  nameLines: ['Julio', 'Paniagua', 'Marini'],
  email: 'juliopm@galleriaverde.com',
  pec: 'julio.paniagua.marini@pec.it',
  mobile: { display: '338 8263022', href: 'tel:+393388263022' },
  landline: { display: '06 53272770', href: 'tel:+390653272770' },
  address: ['Viale dei Quattro Venti 204', '00152 Roma · Italia'],
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=Viale+dei+Quattro+Venti+204%2C+00152+Roma',
  cv: encodeURI('/cv/CV  PANIAGUA MARINI dicembre 2026.pdf'),
  /**
   * Perfiles públicos del titular. Pegar la dirección completa en `href`:
   * el icono aparece solo si la tiene (pie, contactos y datos para buscadores).
   */
  social: [
    { icon: 'linkedin' as const, label: 'LinkedIn', href: 'https://www.linkedin.com/in/juliopaniaguamarini' },
    { icon: 'instagram' as const, label: 'Instagram', href: '' },
    { icon: 'facebook' as const, label: 'Facebook', href: '' },
  ],
};

/** Texto a identificador para URL: «Consulenza all’Acquisto» → consulenza-all-acquisto */
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Enlace al formulario de petición, con el servicio ya elegido. */
export const requestHref = (lang: Lang, service?: string) =>
  `${routes[lang].contact}${service ? `?servizio=${slugify(service)}` : ''}#richiesta`;

/** Enlace mailto con asunto (y cuerpo opcional), para que cada petición llegue clasificada. */
export const mailto = (subject: string, body?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : '');

/**
 * Nombre de cada servicio: una sola fuente para la portada, la página de servicios y el
 * selector del formulario (su identificador de URL sale de aquí, ver `requestHref`).
 */
const serviceTitles = [
  'Perizie per il Tribunale',
  'Valutazione Patrimoniale',
  'Consulenza all’Acquisto',
  'Inventari e Archivi',
] as const;

/** Un icono por especialidad, en el mismo orden que las listas de servicios. */
export const serviceIcons = ['scales', 'gem', 'search', 'archive'] as const;

const it = {
  meta: {
    home: {
      title: 'Perito antiquario a Roma — Julio Paniagua Marini',
      description:
        'Perito antiquario a Roma e CTU del Tribunale. Perizie, valutazioni e inventari di dipinti, sculture, mobili antichi, argenti e gioielli.',
    },
    about: {
      title: 'Julio Paniagua Marini, perito antiquario e CTU a Roma',
      description:
        'Perito antiquario a Roma dal 1986 e CTU del Tribunale: percorso, formazione, albi e iscrizioni di Julio Paniagua Marini.',
    },
    services: {
      title: 'Perizie e valutazioni d’arte a Roma — Paniagua Marini',
      description:
        'Perizie per il Tribunale, valutazioni per successioni e assicurazioni, consulenza all’acquisto, inventari e archivi. Perito d’arte a Roma.',
    },
    engagements: {
      title: 'Incarichi di perizia d’arte — Paniagua Marini, Roma',
      description:
        'Perizie e inventari d’arte per il Tribunale di Roma, banche, enti e privati: gli incarichi di rilievo di Julio Paniagua Marini.',
    },
    contact: {
      title: 'Contatti — Perito antiquario a Roma · Paniagua Marini',
      description:
        'Richiedete una perizia o un parere a Roma: telefono, email, PEC e indirizzo in Viale dei Quattro Venti 204.',
    },
  },

  ui: {
    skip: 'Vai al contenuto',
    menuOpen: 'Apri il menu',
    menuClose: 'Chiudi il menu',
    backToTop: 'Torna su',
    mainNav: 'Navigazione principale',
    footerNav: 'Navigazione a piè di pagina',
    cv: 'Scarica il CV',
    cvFooter: 'CV',
    cvFull: 'Scarica il CV (PDF)',
    socialNav: 'Contatti rapidi e profili',
    writeEmail: 'Scrivi un’email',
    pec: 'PEC',
    request: 'Richiedi un parere',
  },

  brand: { names: 'Paniagua · Marini', role: 'Perito Antiquario · Roma' },

  nav: [
    { page: 'home' as PageKey, label: 'Atelier' },
    { page: 'about' as PageKey, label: 'Chi sono' },
    { page: 'services' as PageKey, label: 'Servizi' },
    { page: 'engagements' as PageKey, label: 'Incarichi' },
    { page: 'contact' as PageKey, label: 'Contatti' },
  ],

  cta: 'Riservato · Prenota',

  /* ---------------------------------------------------------------- */
  /* Home                                                              */
  /* ---------------------------------------------------------------- */
  hero: {
    eyebrow: `Studio riservato · dal ${firstYear}`,
    tagline:
      'Perizie, valutazioni e consulenza al collezionismo di alto profilo. Mobili, dipinti antichi e arti decorative — con la discrezione che la vostra collezione richiede.',
    caption: 'Antichità e Belle Arti · Roma',
    imgAlt: 'Emblema dello studio: rilievo dorato a foglia raffigurante un profilo femminile alato',
  },

  specialities: {
    id: 'specialita',
    eyebrow: 'Le nostre specialità',
    title: { before: 'Quattro ', accent: 'arti', after: ', un metodo.' },
    intro:
      'Ogni perizia è firmata di persona, riservata, e redatta con la precisione che le opere di valore richiedono.',
    more: 'Richiedi',
    all: 'Tutti i servizi',
    items: [
      {
        n: 'I.',
        title: serviceTitles[0],
        text: 'Incarichi di CTU per il Tribunale Civile e Penale di Roma: autenticità e valore di mercato.',
      },
      {
        n: 'II.',
        title: serviceTitles[1],
        text: 'Stime per successioni e a fini assicurativi, per banche, enti e privati.',
      },
      {
        n: 'III.',
        title: serviceTitles[2],
        text: 'Perizie per chi acquista: autenticità e valore prima della decisione.',
      },
      {
        n: 'IV.',
        title: serviceTitles[3],
        text: 'Redazione di inventari patrimoniali e cura di archivi privati.',
      },
    ],
  },

  statsLabel: 'In numeri',
  stats: [
    { value: String(yearsActive), count: yearsActive, label: 'Anni di attività', italic: false },
    { value: '800+', count: 800, label: 'Opere in un solo inventario', italic: false },
    { value: 'XV–XX', count: undefined, label: 'Secoli di competenza', italic: false },
    { value: 'CTU', count: undefined, label: 'Tribunale di Roma', italic: true },
  ],

  footer: {
    copy: `© ${copyrightYear} Julio Paniagua Marini — Perito Antiquario · Roma`,
    rights: 'Tutti i diritti riservati.',
  },

  /* ---------------------------------------------------------------- */
  /* Fascia di chiusura delle pagine interne                           */
  /* ---------------------------------------------------------------- */
  closing: {
    title: { before: 'Un ', accent: 'parere', after: ' riservato.' },
    text: 'Scrivete o telefonate: ogni richiesta è trattata con la massima riservatezza.',
  },

  /* ---------------------------------------------------------------- */
  /* Chi sono                                                          */
  /* ---------------------------------------------------------------- */
  about: {
    title: { before: 'Chi ', accent: 'sono', after: '' },
    lead: `Julio Paniagua Marini è perito antiquario a Roma. Dal ${firstYear} studia e valuta dipinti, sculture, mobili antichi e arti decorative; dal 2004 è iscritto come perito e consulente tecnico presso il Tribunale di Roma.`,
    portraitAlt: 'Ritratto di Julio Paniagua Marini',
    careerTitle: { before: 'Il ', accent: 'percorso', after: '' },
    career: [
      {
        years: '2005 – oggi',
        title: 'Perito e CTU del Tribunale di Roma',
        place: 'Roma',
        text: [
          'Perizie su incarico del Tribunale Civile e, dal 2008, del Tribunale Penale di Roma.',
          'Perizie in favore di banche, enti e privati, per acquisti, successioni e a fini assicurativi.',
        ],
      },
      {
        years: '1992 – 2005',
        title: 'GalleriaVerde',
        place: 'Via di Monserrato 40, Roma',
        text: [
          'Contitolare e direttore della galleria di antiquariato e arte, specializzata in mobili, dipinti, sculture, tappeti, vetri e altri oggetti dal XV al XX secolo: acquisizione, studio, perizia, restauro e vendita dei beni.',
          'Con GalleriaVerde Servizi, all’attività di perito si affiancano la consulenza e la compravendita di beni antiquari.',
          'Fondatore e presidente, fino al 2008, dell’Associazione “Via di Monserrato”, che promuove eventi culturali e artistici legati alle attività della via.',
        ],
      },
      {
        years: '1986 – 1991',
        title: 'Galleria La Chimera',
        place: 'Roma e Milano',
        text: [
          'Direttore della sede di Roma, in Via Giulia 122/124, e periodicamente presso la sede di Milano, in Via Cerva 8: studio e perizia dei beni acquisiti e di beni facenti parte di assi ereditari, comunioni matrimoniali e patrimoni indivisi.',
          'Partecipazione a mostre d’antiquariato a Firenze, Milano, Montecarlo, Napoli, Roma e Viterbo.',
        ],
      },
    ],
    studyTitle: { before: 'La ', accent: 'formazione', after: '' },
    study: [
      {
        years: '1983 – 1985',
        title: 'Istituto per l’Arte e il Restauro',
        place: 'Palazzo Spinelli, Firenze',
        text: [
          'Corso biennale di antiquariato riconosciuto dalla Regione Toscana: diploma in antiquariato e qualifica di Operatore nell’antiquariato.',
          'Storia delle arti maggiori (scultura, pittura, architettura) e minori (mobile, vetro, argenti, oreficeria, tappeti, ceramiche, porcellana, tessuti), mercato antiquario, perizie ed elementi di diritto.',
        ],
      },
      {
        years: '1983',
        title: 'Liceo Scientifico Giordano Bruno',
        place: 'Albenga (SV)',
        text: ['Maturità scientifica.'],
      },
    ],
    registersTitle: { before: 'Albi e ', accent: 'iscrizioni', after: '' },
    registers: [
      {
        year: '2025',
        body: 'Camera di Commercio di Roma',
        detail: 'Ruolo dei Periti ed Esperti, categoria XXIV – Antichità e Belle Arti',
        number: '2654',
      },
      {
        year: 'Dal 2008',
        body: 'Tribunale penale di Roma',
        detail: 'Perito e consulente tecnico di antiquariato',
        number: '664',
      },
      {
        year: 'Dal 2004',
        body: 'Tribunale civile di Roma',
        detail: 'Perito e consulente tecnico di antiquariato',
        number: '3076',
      },
      {
        year: '1991',
        body: 'Camera di Commercio di Savona',
        detail: 'Iscrizione alla SOA, Sezione Speciale Opere d’Arte (legge 20 novembre 1971, n. 1062)',
        number: undefined as string | undefined,
      },
      {
        year: '1985',
        body: 'Regione Toscana',
        detail:
          'Attestato di qualifica professionale “Operatore nell’Antiquariato” (delibera n° 1856 dell’11/08/84)',
        number: undefined as string | undefined,
      },
    ],
    numberPrefix: 'n°',
    languagesTitle: { before: 'Le ', accent: 'lingue', after: '' },
    languages: [
      { name: 'Spagnolo', level: 'Ottimo, scritto e orale' },
      { name: 'Inglese', level: 'Buono orale, scolastico scritto' },
      { name: 'Francese', level: 'Buono orale, scolastico scritto' },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Servizi                                                           */
  /* ---------------------------------------------------------------- */
  services: {
    title: { before: 'I ', accent: 'servizi', after: '' },
    lead: 'Perizie e valutazioni per il Tribunale, per banche ed enti e per i privati: chi eredita, divide, assicura o acquista.',
    more: 'Richiedi',
    exampleLabel: 'Dal curriculum',
    items: [
      {
        title: serviceTitles[0],
        text: 'Incarichi di consulenza tecnica (CTU) per il Tribunale Civile e Penale di Roma.',
        points: [
          'Relazioni d’autenticità e di valore di mercato',
          'Procedimenti dell’Ufficio Successioni e del Giudice Tutelare',
          'Opere sottoposte a sequestro e a misure di prevenzione',
        ],
        example: 'La perizia del patrimonio di un noto editore romano, disposta a seguito di interdizione.',
      },
      {
        title: serviceTitles[1],
        text: 'Stime per successioni e a fini assicurativi, per banche, enti e privati.',
        points: [
          'Beni compresi in assi ereditari',
          'Comunioni matrimoniali e patrimoni indivisi',
          'Collezioni di banche ed enti',
        ],
        example: 'La collezione d’arte di Dexia Crediop: ottantacinque opere dal XVI al XX secolo.',
      },
      {
        title: serviceTitles[2],
        text: 'Perizie per chi acquista: autenticità e valore di mercato prima della decisione.',
        points: [
          'Dipinti, sculture e mobili antichi',
          'Argenti, gioielli e suppellettili artistiche',
          'Per banche, enti e privati',
        ],
        example: 'L’acquisto per l’ABI di due opere di Pietro da Cortona.',
      },
      {
        title: serviceTitles[3],
        text: 'Inventari patrimoniali, anche di grandi dimensioni, e cura di archivi privati.',
        points: [
          'Inventari in ambito successorio',
          'Archivi di fotografie, schizzi, manoscritti e lettere',
          'Incarico di curatore d’archivio',
        ],
        example: 'Un inventario successorio di più di 800 opere per una storica famiglia aristocratica romana.',
      },
    ],
    fieldsTitle: { before: 'Gli ', accent: 'ambiti', after: '' },
    fieldsIntro: 'Le voci di iscrizione come perito e consulente tecnico del Tribunale di Roma.',
    fields: [
      'Pittura antica e moderna',
      'Scultura antica e moderna',
      'Mobili antichi',
      'Suppellettili artistiche',
      'Argenti',
      'Gioielli',
    ],
    otherLabel: 'Studio ed esperienza anche in',
    other: 'Tappeti, vetri, ceramiche, porcellane, tessuti e monete.',
  },

  /* ---------------------------------------------------------------- */
  /* Incarichi                                                         */
  /* ---------------------------------------------------------------- */
  engagements: {
    title: { before: 'Incarichi di ', accent: 'rilievo', after: '' },
    lead: 'Dal curriculum, le perizie di maggior rilievo per l’importanza delle collezioni.',
    groups: [
      {
        id: 'tribunale',
        title: 'Per il Tribunale di Roma',
        items: [
          {
            title: 'Famiglia F*, Casal Palocco',
            text: 'Relazione d’autenticità e relativo valore di mercato di alcune opere d’arte oggetto di sequestro anticipato presso l’abitazione della famiglia.',
            place: 'Roma',
          },
          {
            title: 'Gioielli in misura di prevenzione',
            text: 'Relazione d’autenticità e relativo valore di mercato, nonché vendita dei gioielli oggetto di misura di prevenzione a carico dei sig.ri F* G* e D* A*.',
            place: 'Roma',
          },
          {
            title: 'Tutela di un noto editore romano',
            text: 'A seguito della pronuncia di interdizione è stata disposta anche la perizia del patrimonio dell’editore.',
            place: 'Roma, Porto S. Stefano (GR), Udine',
          },
          {
            title: 'Successione contessa Mirella della Porta',
            place: 'Catania',
          },
          {
            title: 'Successione marchese L*',
            place: 'Civitavecchia',
          },
          {
            title: 'Sequestro giudiziario Telecom',
            text: 'Sequestro giudiziario promosso da Telecom contro un soggetto terzo.',
            place: 'Roma',
          },
          {
            title: 'Misure di prevenzione antimafia',
            text: 'Sequestro anticipato nel procedimento promosso dal Tribunale penale a carico di un esponente della banda della Magliana.',
            place: 'Roma',
          },
          {
            title: 'Successione eredi Filadelfo Simi',
            text: 'Eredi del pittore e scultore Filadelfo Simi (1849 – 1923).',
            place: 'Firenze',
          },
        ],
      },
      {
        id: 'privati',
        title: 'Per banche, enti e privati',
        items: [
          {
            title: 'Una storica famiglia aristocratica romana',
            text: 'Inventario patrimoniale in ambito successorio: mobili, sculture antiche e d’arte moderna, argenti moderni e antichi, monete, gioielli e dipinti antichi, prevalentemente del XVI e XVII secolo, a olio su tela, su tavola e su supporti lapidei.',
            place: 'Roma',
            figure: { before: 'più di', value: '800', after: 'opere' },
          },
          {
            title: 'Un noto presentatore televisivo',
            text: 'Inventario patrimoniale in ambito successorio: mobili, sculture, dipinti antichi, sculture d’arte moderna, argenti moderni e antichi, monete e gioielli.',
            place: 'Roma e Sicilia',
            figure: { before: 'quasi', value: '700', after: 'opere' },
          },
          {
            title: 'Archivio degli eredi Michetti',
            text: 'Archivio privato degli eredi del pittore e fotografo Francesco Paolo Michetti (1851 – 1929): fotografie, schizzi, manoscritti e lettere del poeta Gabriele D’Annunzio. Assunto anche l’incarico di curatore dell’Archivio.',
            place: 'Roma',
          },
          {
            title: 'ABI – Associazione Bancaria Italiana',
            text: 'Acquisto di due importanti opere di Pietro da Cortona provenienti dalla collezione dei principi Altieri.',
            place: 'Roma',
          },
          {
            title: 'Dexia Crediop s.p.a.',
            text: 'La collezione d’arte dell’istituto bancario: opere pittoriche, scultoree e grafiche, dal XVI al XX secolo.',
            place: 'Roma',
            figure: { before: '', value: '85', after: 'opere' },
          },
          {
            title: 'Collezione del Sig. M*',
            text: 'Collezione di arte moderna e contemporanea.',
            place: 'Roma',
          },
          {
            title: 'Opera Pia dei Bresciani',
            place: 'Roma',
          },
          {
            title: 'Collezione marchesi L*',
            place: 'Palazzo Ruspoli, Roma',
          },
        ],
      },
    ] as {
      id: string;
      title: string;
      items: {
        title: string;
        text?: string;
        place: string;
        figure?: { before: string; value: string; after: string };
      }[];
    }[],
  },

  /* ---------------------------------------------------------------- */
  /* Contatti                                                          */
  /* ---------------------------------------------------------------- */
  contactPage: {
    /** Oggetto delle email di richiesta. */
    subject: 'Richiesta di parere',
    title: { before: 'Richiedi un ', accent: 'parere', after: '' },
    lead: 'Scrivete o telefonate per fissare un appuntamento. Ogni richiesta è trattata con la massima riservatezza.',
    channelsTitle: 'Recapiti',
    labels: {
      mobile: 'Cellulare',
      landline: 'Telefono',
      email: 'Email',
      pec: 'PEC',
      address: 'Indirizzo',
      map: 'Apri la mappa',
    },
    copy: 'Copia',
    copied: 'Copiato',
    form: {
      title: 'Preparate la richiesta',
      service: 'Di cosa avete bisogno',
      name: 'Nome e cognome',
      phone: 'Telefono (facoltativo)',
      message: 'Descrizione',
      hint: 'Tipo di opera, misure, provenienza e scopo.',
      send: 'Inviate con',
      gmail: 'Gmail',
      gmailFull: 'Apri in Gmail',
      outlook: 'Outlook',
      outlookFull: 'Apri in Outlook',
      app: 'Posta',
      appFull: 'Apri nell’app di posta',
      copyText: 'Copia',
      copyFull: 'Copia il testo',
      copied: 'Testo copiato: incollatelo in una nuova email.',
      copyFailed: 'Copia non riuscita. Scrivete a',
      appHint: 'Se non si apre nulla, usate Gmail, Outlook o «Copia».',
      note: 'Nessun dato viene inviato o conservato dal sito. Allegate le foto nell’email.',
      template: 'Tipo di opera o di bene:\nMisure e tecnica:\nProvenienza e documenti:\nScopo della perizia:',
      photos: '(Allegare alcune fotografie.)',
      phonePrefix: 'Tel.',
    },
  },
};

export type Content = typeof it;

export const content: Record<Lang, Content> = { it };
