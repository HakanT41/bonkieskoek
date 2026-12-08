// Content from bonkieskoek.nl and instagram.com/bonkieskoek (Dec 2026).

export const site = {
  name: 'Bonkieskoek',
  tagline: 'voor als je een keer iets anders zoekt',
  announcement: 'Kerstbestellingen zijn geopend! Bestel uiterlijk 10 december voor 24, 25 of 26 december. Vol = vol!',
  announcementShort: 'Kerst: bestel vóór 10 december · vol = vol!',
  logo: '/img/logo.png',
  shopUrl: '/shop',
  email: 'info@bonkieskoek.nl',
  phone: '0648809986',
  phoneDisplay: '06 4880 9986',
  address: 'Vuurplaat 477, 3071AR Rotterdam',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vuurplaat+477+3071AR+Rotterdam',
  hours: [
    { days: 'Ma & Di', time: 'Gesloten' },
    { days: 'Wo – Za', time: '10.00 – 19.00' },
    { days: 'Zo', time: '12.00 – 18.00' },
  ],
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/bonkieskoek/' },
    { name: 'Facebook', url: 'https://www.facebook.com/Bonkieskoek/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@bonkieskoek' },
  ],
  instagram: { handle: '@bonkieskoek', url: 'https://www.instagram.com/bonkieskoek/', followers: '4.600+' },
};

const img = (n: number) => `/img/cakes/cake-${n}.jpg`;
const shop = (slug: string) => `/shop/${slug}`;

export type Option = { key: string; label: string; choices: string[] };
const sliced: Option = { key: 'snijoptie', label: 'Snijoptie', choices: ['Gesneden', 'Ongesneden'] };
const sprinkles: Option = { key: 'suikermuisjes', label: 'Suikermuisjes', choices: ['Apart verpakt', 'Op de cake'] };
const sizes = (small: number, large: number) => [
  { label: 'Klein', detail: '30 cm · 26 stukjes', price: small },
  { label: 'Groot', detail: '35 cm · 36 stukjes', price: large },
];

export const cakeSizes = 'Klein (30 cm, 26 stukjes) of groot (35 cm, 36 stukjes)';

export const cakes: { name: string; desc: string; price: string; img: string; slug: string; url: string; sizes: { label: string; detail: string; price: number }[]; options: Option[]; tag?: string }[] = [
  { name: 'Naturel Cake', desc: 'De cake waar het allemaal begon: luchtig en onweerstaanbaar lekker. Ideaal bij koffie of thee.', price: '€ 30 – € 35', img: img(702), slug: 'naturel-cake', url: shop('naturel-cake'), sizes: sizes(30, 35), options: [sliced, sprinkles] },
  { name: 'Kaneel Cake', desc: 'Niet weg te denken onder de Surinamers: luchtige cake met suikermuisjes en een vleugje kaneel.', price: '€ 30 – € 35', img: img(731), slug: 'kaneel-cake', url: shop('kaneel-cake'), sizes: sizes(30, 35), options: [sliced, sprinkles] },
  { name: 'Bonkieskoek Dubai Cake', desc: 'Knapperige pistachebodem, crunchy chocolade en een top van pistache en witte chocoladedrizzels.', price: '€ 55 – € 60', img: img(672), slug: 'bonkieskoek-dubai-cake', url: shop('bonkieskoek-dubai-cake'), sizes: sizes(55, 60), options: [], tag: 'Favoriet' },
  { name: 'Groovy Green Cake', desc: 'Voor pistacheliefhebbers: een monchou-laag met chocoladesnippers en pistachenoten.', price: '€ 40 – € 45', img: img(728), slug: 'groovy-green-cake', url: shop('groovy-green-cake'), sizes: sizes(40, 45), options: [] },
  { name: 'Red Coconut Cake', desc: 'Voor kokosliefhebbers: monchou rondom en geraspte kokos bovenop én in het midden.', price: '€ 40 – € 45', img: img(724), slug: 'red-coconut-cake', url: shop('red-coconut-cake'), sizes: sizes(40, 45), options: [] },
  { name: 'Mixed Flavors Cake', desc: 'Kun je niet kiezen? ¼ Naturel, ¼ Kaneel, ¼ Snowman en ¼ Groovy Green.', price: '€ 40', img: img(719), slug: 'mixed-flavors-cake', url: shop('mixed-flavors-cake'), sizes: [{ label: 'Groot', detail: '35 cm', price: 40 }], options: [] },
  { name: 'Mango Cake', desc: 'Luchtige naturel cake met lagen romige mango-room. Tropisch, niet te zoet, vol van smaak.', price: '€ 30 – € 35', img: img(663), slug: 'mango-cake', url: shop('mango-cake'), sizes: sizes(30, 35), options: [] },
  { name: 'Snowman Cake', desc: 'Knapperige chocoladecrunch, een top van witte chocolade en Oreo-kruimels.', price: '€ 35 – € 40', img: img(650), slug: 'snowman-cake', url: shop('snowman-cake'), sizes: sizes(35, 40), options: [sliced], tag: 'Feestdagen' },
  { name: 'Chocolate Cake', desc: 'Voor elke chocoholic: chocoladecrunch rondom, melkchocolade en Oreo-kruimels bovenop.', price: '€ 35 – € 40', img: img(644), slug: 'chocolate-cake', url: shop('chocolate-cake'), sizes: sizes(35, 40), options: [sliced] },
  { name: 'Bojo', desc: 'Smeuïge Surinaamse cake van geraspte cassave en kokosmelk, met een krokante bovenkant.', price: '€ 40 – € 45', img: img(734), slug: 'bojo', url: shop('bojo'), sizes: [{ label: 'Klein', detail: '30 cm', price: 40 }, { label: 'Groot', detail: '35 cm', price: 45 }], options: [], tag: 'Glutenvrij' },
];

export type MenuItem = { name: string; price: string; note?: string };
export const menu: { title: string; intro: string; items: MenuItem[] }[] = [
  {
    title: 'Cakes',
    intro: 'Fresh bakes, good coffee, made with love. Baked daily, enjoyed always.',
    items: [
      { name: 'Naturel cake', price: '5,50' },
      { name: 'Kaneel cake', price: '5,50' },
      { name: 'Mango cake', price: '6,50' },
      { name: 'Snowman cake', price: '6,50' },
      { name: 'Chocolate cake', price: '6,50' },
      { name: 'Red coconut cake', price: '6,50' },
      { name: 'Groovy green cake', price: '6,50' },
      { name: 'Bojo cake', price: '7,50' },
      { name: 'Dubai cake', price: '8,00' },
    ],
  },
  {
    title: 'Hot Drinks',
    intro: 'Baked with love, served with coffee. Bij alle opties met melk is er keuze uit haver-, kokos-, vanille- of koemelk.',
    items: [
      { name: 'Espresso', price: '3,00' },
      { name: 'Zwarte koffie', price: '3,50' },
      { name: 'Cappuccino', price: '3,75' },
      { name: 'Latte macchiato', price: '3,75' },
      { name: 'Flat white', price: '4,00' },
      { name: 'Thee', price: '3,50' },
    ],
  },
  {
    title: 'Cake Box',
    intro: 'Homemade with love.',
    items: [
      { name: 'Classic', price: '12,00' },
      { name: 'Choco', price: '13,50' },
      { name: 'Love', price: '13,50' },
    ],
  },
  {
    title: 'Cold Drinks',
    intro: 'Van frisdrank tot onze huisgemaakte matcha.',
    items: [
      { name: 'Chaudfontaine', price: '3,10', note: 'Keuze uit blauw of rood' },
      { name: 'Fuze Tea green', price: '3,10' },
      { name: 'Fernandes', price: '3,10', note: 'Keuze uit rood of groen' },
      { name: 'Cola', price: '3,10' },
      { name: 'Homemade dranken', price: '5,50', note: 'Keuze uit gemberbier, dawet of orgeade' },
      { name: 'IJskoffie', price: '6,00', note: 'Keuze uit vanille, witte chocolade, karamel en orgeade' },
      { name: 'Ube', price: '6,50', note: 'Keuze uit dawet of orgeade / foam +€1,-' },
      { name: 'Matcha', price: '8,50', note: 'Keuze uit dawet of orgeade / foam +€1,-' },
    ],
  },
];

const ig = (id: string, kind = 'reel') => `https://www.instagram.com/bonkieskoek/${kind}/${id}/`;

// "Nieuw bij Bonkieskoek" – taken from recent Instagram posts.
export const news = [
  {
    title: 'De Original Box',
    text: 'You asked, we listened! Drie geliefde klassiekers samen in één box: Naturel, Kaneel en Bojo. De perfecte combinatie van onze originele smaken.',
    img: '/img/photos/original-box.jpg',
    url: ig('DfXYrywMkBL'),
  },
  {
    title: 'Loyalty Card',
    text: 'Bij iedere bestelling in de winkel een stempel. Bij je 7e stempel 10% korting op je hele bestelling, bij je 10e een gratis cakepuntje of drankje naar keuze.',
    img: '/img/insta/bestelkaart.jpg',
    url: ig('DfsE0RmRvp5', 'p'),
  },
  {
    title: 'Warme Cinnamon Bun Drink',
    text: 'Cold days, warm drinks. Warme melk met de zoete, kruidige smaak van een cinnamon bun. Onze winter special, nu in de winkel.',
    img: '/img/insta/cinnamon-drink.jpg',
    url: ig('DgQIouGBFGd'),
  },
];

// Professional photos from the Bonkieskoek photo shoot; the grid links to the Instagram profile.
const igProfile = 'https://www.instagram.com/bonkieskoek/';
export const instaFeed = [
  { img: '/img/photos/punten.jpg', alt: 'Punten cake in alle smaken, één wordt opgepakt', url: igProfile },
  { img: '/img/photos/aansnijden.jpg', alt: 'Een naturel cake met sprinkles wordt aangesneden', url: igProfile },
  { img: '/img/photos/box-mix.jpg', alt: 'Een cake box met verschillende smaken', url: igProfile },
  { img: '/img/photos/mixed-flavors.jpg', alt: 'Mixed Flavors Cake van bovenaf', url: igProfile },
  { img: '/img/photos/box-chocolate.jpg', alt: 'Een cake box met chocolate cake', url: igProfile },
  { img: '/img/photos/groovy-green.jpg', alt: 'Een punt Groovy Green Cake', url: igProfile },
];

// Public Google Maps listing (checked 8 Dec 2026). Short excerpts only, as written by the reviewer.
export const google = {
  rating: '4,9',
  count: 39,
  url: 'https://www.google.com/maps/place/Bonkieskoek/@51.9046793,4.503122,17z/data=!4m8!3m7!1s0x47c43535abc4e0af:0xcdf9a92c9d473f17!8m2!3d51.9046793!4d4.503122!9m1!1b1',
  reviews: [
    { name: 'Saida', text: 'Superrrrrr lekkere, luchtige cake. … De Surinaamse stijl matcha is ook écht heerlijk.' },
    { name: 'Charissa L.', text: 'Wat waren ze heerlijk luchtig! … alles smaakte nog ontzettend vers.' },
    { name: 'Steef H.', text: 'Nice cake and coffee. New place in Zuid, would recommend. Super friendly staff too!!' },
    { name: 'Muge', text: '… very fresh and tasty. The employee was also very welcoming.' },
  ],
};

export const loyalty = { url: 'https://www.instagram.com/bonkieskoek/p/DfsE0RmRvp5/' };
export const wishPost = 'https://www.instagram.com/bonkieskoek/reel/DgpPD2IIdDx/';

// Christmas orders (Instagram, 27 Nov 2026).
export const xmas = {
  deadline: '2026-12-10T23:59:00+01:00',
  pickupDays: '24, 25 of 26 december',
};

// Ordering rules, mirrored from the current bonkieskoek.nl checkout (8 Dec 2026):
// pickup only, Mollie (iDEAL | Wero + card), closed Mon/Tue, 15-minute pickup slots.
export const ordering = {
  minDaysAhead: 2, // current site blocks today–11 Dec by hand; confirm with Bonkieskoek
  closedWeekdays: [1, 2], // Mon, Tue
  closedDates: ['2027-01-01'],
  slots: { weekday: ['11:00', '19:00'], sunday: ['12:00', '18:00'] }, // pickup window per day
  slotMinutes: 15,
  payment: ['iDEAL | Wero', 'Kaart'],
  termsUrl: 'https://www.bonkieskoek.nl/algemene-voorwarden/',
};
