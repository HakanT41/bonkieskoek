// Opening hours of the shop at the Vuurplaat, by JS weekday (0 = zondag).
// Kept apart from site.ts so the browser scripts only ship this small file.
export const schedule: Record<number, [string, string] | null> = {
  0: ['12:00', '18:00'],
  1: null,
  2: null,
  3: ['10:00', '19:00'],
  4: ['10:00', '19:00'],
  5: ['10:00', '19:00'],
  6: ['10:00', '19:00'],
};

export const dayNames = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];

// Week list starting on Monday, for display.
export const week = [1, 2, 3, 4, 5, 6, 0].map((d) => ({
  day: d,
  name: dayNames[d][0].toUpperCase() + dayNames[d].slice(1),
  time: schedule[d] ? schedule[d]!.map((t) => t.replace(':', '.')).join(' – ') : 'Gesloten',
}));

export const whatsapp = '31648809986';
