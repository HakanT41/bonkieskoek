import { defineConfig } from 'tinacms';

// Bonkieskoek admin (/admin). Every save becomes a commit in the GitHub repo;
// Netlify rebuilds the site and the change is live about a minute later.

const branch = process.env.TINA_BRANCH || process.env.HEAD || process.env.BRANCH || 'main';

const image = (name: string, label: string, description?: string) =>
  ({ type: 'image', name, label, description }) as const;
const text = (name: string, label: string, description?: string, required = false) =>
  ({ type: 'string', name, label, description, required }) as const;
const longText = (name: string, label: string, description?: string) =>
  ({ type: 'string', name, label, description, ui: { component: 'textarea' } }) as const;
const time = (name: string, label: string) =>
  ({ type: 'string', name, label, description: 'Bijv. 10:00', ui: { validate: (v?: string) => (v && !/^\d{2}:\d{2}$/.test(v) ? 'Gebruik uu:mm, bijv. 10:00' : undefined) } }) as const;
const color = (name: string, label: string, description?: string) =>
  ({ type: 'string', name, label, description, ui: { component: 'color', colorFormat: 'hex' } }) as const;

const day = (name: string, label: string) => ({
  type: 'object' as const, name, label,
  fields: [
    { type: 'boolean' as const, name: 'open', label: 'Open op deze dag' },
    time('from', 'Open vanaf'),
    time('to', 'Open tot'),
  ],
});

const single = { allowedActions: { create: false, delete: false } };

export default defineConfig({
  branch,
  clientId: process.env.TINA_CLIENT_ID ?? process.env.PUBLIC_TINA_CLIENT_ID ?? null,
  token: process.env.TINA_TOKEN ?? null,
  build: { outputFolder: 'admin', publicFolder: 'public' },
  media: { tina: { mediaRoot: 'img', publicFolder: 'public' } },
  schema: {
    collections: [
      {
        name: 'settings',
        label: 'Instellingen & kleuren',
        path: 'content/settings',
        format: 'json',
        match: { include: 'site' },
        ui: single,
        fields: [
          {
            type: 'object', name: 'colors', label: 'Kleuren van de website',
            description: 'Wordt overal op de site gebruikt. Let op dat tekst goed leesbaar blijft.',
            fields: [
              color('red', 'Hoofdkleur (rood)', 'Knoppen, titels, balken'),
              color('redDark', 'Hoofdkleur donker', 'Knoppen als je eroverheen beweegt'),
              color('cream', 'Crème', 'Achtergrond van blokken'),
              color('creamDeep', 'Crème donker', 'Lijntjes en randen'),
              color('paper', 'Achtergrond', 'Achtergrond van de pagina'),
              color('ink', 'Tekstkleur'),
              color('inkSoft', 'Tekstkleur zacht', 'Kleinere teksten'),
            ],
          },
          text('announcement', 'Mededeling bovenaan (computer)', 'De rode balk bovenaan elke pagina'),
          text('announcementShort', 'Mededeling bovenaan (telefoon)', 'Korte versie voor kleine schermen'),
          {
            type: 'object', name: 'hours', label: 'Openingstijden',
            description: 'Bepaalt ook het bordje "Nu open / Gesloten" en op welke dagen klanten kunnen ophalen.',
            fields: [
              day('maandag', 'Maandag'), day('dinsdag', 'Dinsdag'), day('woensdag', 'Woensdag'),
              day('donderdag', 'Donderdag'), day('vrijdag', 'Vrijdag'), day('zaterdag', 'Zaterdag'), day('zondag', 'Zondag'),
            ],
          },
          {
            type: 'object', name: 'christmas', label: 'Kerstblok op de homepagina',
            fields: [
              { type: 'boolean', name: 'show', label: 'Kerstblok tonen' },
              { type: 'datetime', name: 'until', label: 'Tonen tot', description: 'Daarna verdwijnt het blok vanzelf' },
              { type: 'datetime', name: 'deadline', label: 'Bestellen kan tot', description: 'Voor de aftelklok', ui: { timeFormat: 'HH:mm' } },
              text('deadlineText', 'Uiterste besteldatum in de tekst', 'Bijv. 10 december'),
              text('pickupDays', 'Ophaaldagen', 'Bijv. 24, 25 of 26 december'),
              text('eyebrow', 'Kleine kop'),
              text('title', 'Titel'),
            ],
          },
          {
            type: 'object', name: 'ordering', label: 'Online bestellen',
            fields: [
              { type: 'number', name: 'minDaysAhead', label: 'Minimaal aantal dagen vooruit bestellen' },
              time('pickupFrom', 'Ophalen vanaf (wo–za)'),
              time('pickupTo', 'Ophalen tot (wo–za)'),
              time('pickupSundayFrom', 'Ophalen vanaf (zondag)'),
              time('pickupSundayTo', 'Ophalen tot (zondag)'),
              { type: 'number', name: 'slotMinutes', label: 'Tijdvakken van (minuten)' },
              {
                type: 'string', name: 'closedDates', label: 'Extra gesloten dagen', list: true,
                description: 'Bijv. feestdagen of vakantie: op deze dagen kan niemand ophalen. Schrijf als jaar-maand-dag, bijv. 2027-01-01',
                ui: { validate: (v?: string[]) => (v ?? []).some((d) => d && !/^\d{4}-\d{2}-\d{2}$/.test(d)) ? 'Gebruik jaar-maand-dag, bijv. 2027-01-01' : undefined },
              },
            ],
          },
          text('name', 'Naam', undefined, true),
          text('tagline', 'Slogan'),
          text('email', 'E-mailadres'),
          text('phone', 'Telefoon (voor de link)', 'Zonder spaties, bijv. 0648809986'),
          text('phoneDisplay', 'Telefoon (zoals getoond)', 'Bijv. 06 4880 9986'),
          text('whatsapp', 'WhatsApp-nummer', 'Internationaal zonder +, bijv. 31648809986'),
          text('address', 'Adres'),
          text('mapsUrl', 'Google Maps-link'),
          text('instagramFollowers', 'Aantal Instagram-volgers', 'Bijv. 4.600+'),
          {
            type: 'object', name: 'socials', label: 'Social media', list: true,
            ui: { itemProps: (i: { name?: string }) => ({ label: i?.name }) },
            fields: [text('name', 'Naam'), text('url', 'Link')],
          },
        ],
      },
      {
        name: 'cakes',
        label: 'Cakes (webshop)',
        path: 'content/cakes',
        format: 'json',
        ui: {
          filename: {
            description: 'Wordt het webadres: /shop/naam-van-de-cake',
            slugify: (v: { name?: string }) => (v?.name ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          },
        },
        defaultItem: () => ({
          available: true, heroSlide: false, order: 20, tag: '', sliceOption: false, sprinklesOption: false,
          sizes: [{ label: 'Klein', detail: '30 cm · 26 stukjes', price: 30 }, { label: 'Groot', detail: '35 cm · 36 stukjes', price: 35 }],
        }),
        fields: [
          { type: 'string', name: 'name', label: 'Naam', isTitle: true, required: true },
          image('image', 'Foto', 'Liefst staand (4:5), minstens 1000 px breed'),
          {
            type: 'object', name: 'sizes', label: 'Formaten & prijzen', list: true,
            ui: { itemProps: (i: { label?: string; price?: number }) => ({ label: `${i?.label ?? ''} · € ${i?.price ?? ''}` }) },
            fields: [
              text('label', 'Formaat', 'Bijv. Klein of Groot'),
              text('detail', 'Omschrijving formaat', 'Bijv. 30 cm · 26 stukjes'),
              { type: 'number', name: 'price', label: 'Prijs in euro', description: 'Bijv. 35 of 37.5' },
            ],
          },
          longText('desc', 'Korte beschrijving', 'Op de kaartjes in de shop en op de homepagina'),
          longText('about', 'Lange beschrijving', 'Op de productpagina'),
          longText('storage', 'Bewaren & houdbaarheid'),
          { type: 'boolean', name: 'available', label: 'Te koop in de webshop', description: 'Uitzetten om de cake tijdelijk te verbergen' },
          { type: 'boolean', name: 'heroSlide', label: 'Tonen in de grote foto bovenaan de homepagina' },
          { type: 'number', name: 'order', label: 'Volgorde', description: 'Lager nummer = eerder in de lijst' },
          text('tag', 'Label op de foto', 'Bijv. Favoriet, Nieuw of Glutenvrij. Leeg laten voor geen label.'),
          { type: 'boolean', name: 'sliceOption', label: 'Klant kan kiezen: gesneden of ongesneden' },
          { type: 'boolean', name: 'sprinklesOption', label: 'Klant kan kiezen: suikermuisjes apart of op de cake' },
        ],
      },
      {
        name: 'menu',
        label: 'Menu in de winkel',
        path: 'content/pages',
        format: 'json',
        match: { include: 'menu' },
        ui: single,
        fields: [
          {
            type: 'object', name: 'sections', label: 'Onderdelen', list: true,
            ui: { itemProps: (i: { title?: string }) => ({ label: i?.title }) },
            fields: [
              text('title', 'Titel', 'Bijv. Hot Drinks'),
              longText('intro', 'Korte tekst eronder'),
              {
                type: 'object', name: 'items', label: 'Producten', list: true,
                ui: { itemProps: (i: { name?: string; price?: number }) => ({ label: `${i?.name ?? ''} · € ${i?.price ?? ''}` }) },
                fields: [
                  text('name', 'Naam'),
                  { type: 'number', name: 'price', label: 'Prijs in euro', description: 'Bijv. 3.75' },
                  text('note', 'Extra info', 'Bijv. Keuze uit dawet of orgeade'),
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'home',
        label: 'Homepagina',
        path: 'content/pages',
        format: 'json',
        match: { include: 'home' },
        ui: single,
        fields: [
          text('heroEyebrow', 'Bovenaan: kleine tekst'),
          text('heroTitle', 'Bovenaan: grote titel'),
          text('heroSubtitle', 'Bovenaan: ondertitel'),
          longText('heroText', 'Bovenaan: tekst'),
          image('storyPhoto', 'Ons verhaal: foto', 'Staand werkt het best'),
          text('storyPhotoAlt', 'Ons verhaal: wat staat er op de foto?', 'Voor zoekmachines en blinden'),
          text('storyTitle', 'Ons verhaal: titel'),
          longText('storyText', 'Ons verhaal: tekst', 'Lege regel = nieuwe alinea. **Zo** maak je iets dikgedrukt.'),
          {
            type: 'object', name: 'news', label: 'Nieuw bij Bonkieskoek', list: true,
            ui: { itemProps: (i: { title?: string }) => ({ label: i?.title }) },
            fields: [text('title', 'Titel'), longText('text', 'Tekst'), image('img', 'Foto'), text('url', 'Link (bijv. Instagram-post)')],
          },
          image('visitPhoto', 'Bezoek onze zaak: foto'),
          text('visitPhotoAlt', 'Bezoek onze zaak: wat staat er op de foto?'),
          {
            type: 'object', name: 'instaFeed', label: 'Foto\'s bij "Volg ons op Instagram"', list: true,
            description: 'Zes vierkante foto\'s werkt het mooist',
            ui: { itemProps: (i: { alt?: string }) => ({ label: i?.alt }) },
            fields: [image('img', 'Foto'), text('alt', 'Wat staat er op de foto?'), text('url', 'Link')],
          },
          {
            type: 'object', name: 'google', label: 'Google-reviews',
            fields: [
              text('rating', 'Gemiddelde score', 'Bijv. 4,9'),
              { type: 'number', name: 'count', label: 'Aantal reviews' },
              text('url', 'Link naar de reviews'),
              {
                type: 'object', name: 'reviews', label: 'Reviews', list: true,
                ui: { itemProps: (i: { name?: string }) => ({ label: i?.name }) },
                fields: [text('name', 'Naam'), longText('text', 'Review')],
              },
            ],
          },
          text('loyaltyUrl', 'Link bij de spaarkaart'),
          text('wishPost', 'Link bij "Welke lekkernij mis jij?"'),
        ],
      },
    ],
  },
});
