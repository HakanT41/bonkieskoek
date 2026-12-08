// Opening hours, read from content/settings/site.json (editable in /admin).
// Kept apart from site.ts so the browser scripts only ship this small file.
import settings from '../../content/settings/site.json';

export const dayNames = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];

type Day = { open: boolean; from: string; to: string };
const hours = settings.hours as Record<string, Day>;

// By JS weekday (0 = zondag): [from, to] or null when closed.
export const schedule: Record<number, [string, string] | null> = Object.fromEntries(
  dayNames.map((name, i) => {
    const h = hours[name];
    return [i, h?.open && h.from && h.to ? [h.from, h.to] : null];
  }),
);

const fmt = (t: string) => t.replace(':', '.');
const timeOf = (d: number) => (schedule[d] ? schedule[d]!.map(fmt).join(' – ') : 'Gesloten');

// Week list starting on Monday, for display.
export const week = [1, 2, 3, 4, 5, 6, 0].map((d) => ({
  day: d,
  name: dayNames[d][0].toUpperCase() + dayNames[d].slice(1),
  time: timeOf(d),
}));

// Compact version for the footer: days with the same hours grouped, e.g. "Wo – Za".
const short = ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'];
export const hoursSummary = week.reduce<{ first: number; last: number; time: string }[]>((acc, d) => {
  const prev = acc[acc.length - 1];
  if (prev && prev.time === d.time) prev.last = d.day;
  else acc.push({ first: d.day, last: d.day, time: d.time });
  return acc;
}, []).map((g) => {
  const span = ((g.last - g.first + 7) % 7) + 1;
  const days = span === 1 ? short[g.first] : span === 2 ? `${short[g.first]} & ${short[g.last]}` : `${short[g.first]} – ${short[g.last]}`;
  return { days, time: g.time };
});

export const whatsapp = settings.whatsapp;
