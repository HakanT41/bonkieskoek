// All editable content lives in /content as JSON and is edited through /admin (TinaCMS).
// This file turns it into the shapes the pages use.
import settings from '../../content/settings/site.json';
import home from '../../content/pages/home.json';
import menuData from '../../content/pages/menu.json';
import { schedule, hoursSummary } from './hours';

const ig = settings.socials.find((s) => s.name.toLowerCase() === 'instagram')?.url ?? 'https://www.instagram.com/bonkieskoek/';

export const site = {
  name: settings.name,
  tagline: settings.tagline,
  announcement: settings.announcement,
  announcementShort: settings.announcementShort,
  logo: '/img/logo.png',
  shopUrl: '/shop',
  email: settings.email,
  phone: settings.phone,
  phoneDisplay: settings.phoneDisplay,
  address: settings.address,
  mapsUrl: settings.mapsUrl,
  hours: hoursSummary,
  socials: settings.socials,
  instagram: { handle: '@' + ig.replace(/\/$/, '').split('/').pop(), url: ig, followers: settings.instagramFollowers },
};

export const colors = settings.colors;
export const homeText = home;

export type Option = { key: string; label: string; choices: string[] };
const sliced: Option = { key: 'snijoptie', label: 'Snijoptie', choices: ['Gesneden', 'Ongesneden'] };
const sprinkles: Option = { key: 'suikermuisjes', label: 'Suikermuisjes', choices: ['Apart verpakt', 'Op de cake'] };

const euro = (n: number) => (Number.isInteger(n) ? `€ ${n}` : `€ ${n.toFixed(2).replace('.', ',')}`);

type CakeFile = {
  name: string; order: number; available: boolean; heroSlide: boolean; tag: string; image: string;
  desc: string; about: string; storage: string; sizes: { label: string; detail: string; price: number }[];
  sliceOption: boolean; sprinklesOption: boolean;
};
const cakeFiles = import.meta.glob<CakeFile>('../../content/cakes/*.json', { eager: true, import: 'default' });

export const cakes = Object.entries(cakeFiles)
  .map(([path, c]) => {
    const slug = path.split('/').pop()!.replace(/\.json$/, '');
    const prices = c.sizes.map((s) => s.price);
    const lo = Math.min(...prices), hi = Math.max(...prices);
    return {
      name: c.name, slug, url: `/shop/${slug}`, img: c.image, desc: c.desc, about: c.about, storage: c.storage,
      tag: c.tag || undefined, order: c.order ?? 99, available: c.available !== false, heroSlide: !!c.heroSlide,
      sizes: c.sizes,
      price: lo === hi ? euro(lo) : `${euro(lo)} – ${euro(hi)}`,
      options: [c.sliceOption && sliced, c.sprinklesOption && sprinkles].filter(Boolean) as Option[],
    };
  })
  .filter((c) => c.available)
  .sort((a, b) => a.order - b.order);

export const cakeSizes = 'Klein (30 cm, 26 stukjes) of groot (35 cm, 36 stukjes)';

export type MenuItem = { name: string; price: string; note?: string };
export const menu: { title: string; intro: string; items: MenuItem[] }[] = menuData.sections.map((s) => ({
  title: s.title,
  intro: s.intro,
  items: s.items.map((i) => ({ name: i.name, price: Number(i.price).toFixed(2).replace('.', ','), note: i.note || undefined })),
}));

export const news = home.news;
export const instaFeed = home.instaFeed;
export const google = home.google;
export const loyalty = { url: home.loyaltyUrl };
export const wishPost = home.wishPost;

const xm = settings.christmas;
export const xmas = {
  show: xm.show && new Date() < new Date(xm.until),
  deadline: xm.deadline,
  deadlineText: xm.deadlineText,
  pickupDays: xm.pickupDays,
  eyebrow: xm.eyebrow,
  title: xm.title,
};

// Ordering rules for the checkout (pickup only). Closed weekdays follow the opening hours.
const amsDate = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? d : new Date(d).toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' }));
const o = settings.ordering;
export const ordering = {
  minDaysAhead: o.minDaysAhead,
  closedWeekdays: Object.entries(schedule).filter(([, v]) => !v).map(([d]) => Number(d)),
  closedDates: (o.closedDates ?? []).filter(Boolean).map(amsDate),
  slots: { weekday: [o.pickupFrom, o.pickupTo], sunday: [o.pickupSundayFrom, o.pickupSundayTo] },
  slotMinutes: o.slotMinutes,
  payment: ['iDEAL | Wero', 'Kaart'],
  termsUrl: 'https://www.bonkieskoek.nl/algemene-voorwarden/',
};
