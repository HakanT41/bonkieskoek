// All content taken from bonkieskoek.nl (Dec 2026).
// Images are still hotlinked from the current site; move them into /public before launch.

export const site = {
  name: 'Bonkieskoek',
  tagline: 'voor als je een keer iets anders zoekt',
  announcement: 'Bestel jouw favoriete cake op tijd voor de feestdagen. Wees er snel bij, want vol = vol!',
  logo: 'https://www.bonkieskoek.nl/wp-content/uploads/elementor/thumbs/236CB36C-309A-4747-95E1-DC73646936D9-removebg-preview-rnsu75rp0prb6irsgcptrrx9yhm3fcmi7a352n1o8w.png',
  shopUrl: 'https://www.bonkieskoek.nl/shop/',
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
    { name: 'Instagram', url: 'https://www.instagram.com/bonkieskoek' },
    { name: 'Facebook', url: 'https://www.facebook.com/Bonkieskoek/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@bonkieskoek' },
  ],
};

const img = (n: number) => `https://www.bonkieskoek.nl/wp-content/uploads/2026/01/BonkiesCakes-${n}.jpg`;
const shop = (slug: string) => `https://www.bonkieskoek.nl/shop/eksi-kuku/${slug}/`;

export const cakes = [
  { name: 'Naturel Cake', price: '€ 30 – € 35', img: img(702), url: shop('naturel-cake') },
  { name: 'Kaneel Cake', price: '€ 30 – € 35', img: img(731), url: shop('kaneel-cake') },
  { name: 'Bonkieskoek Dubai Cake', price: '€ 55 – € 60', img: img(672), url: shop('bonkieskoek-dubai-cake'), tag: 'Favoriet' },
  { name: 'Groovy Green Cake', price: '€ 40 – € 45', img: img(728), url: shop('groovy-green-cake') },
  { name: 'Red Coconut Cake', price: '€ 40 – € 45', img: img(724), url: shop('red-coconut-cake') },
  { name: 'Mixed Flavors Cake', price: '€ 40', img: img(719), url: shop('mixed-flavors-cake') },
  { name: 'Mango Cake', price: '€ 30 – € 35', img: img(663), url: shop('mango-cake') },
  { name: 'Snowman Cake', price: '€ 35 – € 40', img: img(650), url: shop('snowman-cake'), tag: 'Feestdagen' },
  { name: 'Chocolate Cake', price: '€ 35 – € 40', img: img(644), url: shop('chocolate-cake') },
  { name: 'Bojo', price: '€ 40 – € 45', img: img(734), url: shop('bojo') },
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
