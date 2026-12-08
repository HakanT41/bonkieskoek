import { schedule, dayNames } from '../data/hours';

const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const fmt = (t: string) => t.replace(':', '.');

// Current weekday and minute of the day in Rotterdam, whatever the visitor's timezone.
function nowInRotterdam() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (k: string) => parts.find((p) => p.type === k)!.value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, min: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function openStatus() {
  const { day, min } = nowInRotterdam();
  const today = schedule[day];
  if (today && min >= toMin(today[0]) && min < toMin(today[1])) {
    return { open: true, day, label: 'Nu open', sub: `tot ${fmt(today[1])} uur` };
  }
  if (today && min < toMin(today[0])) {
    return { open: false, day, label: 'Nog dicht', sub: `vandaag open om ${fmt(today[0])}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const next = schedule[d];
    if (next) return { open: false, day, label: 'Gesloten', sub: `${i === 1 ? 'morgen' : dayNames[d]} open om ${fmt(next[0])}` };
  }
  return { open: false, day, label: 'Gesloten', sub: '' };
}

export function paintOpenStatus() {
  const st = openStatus();
  document.querySelectorAll<HTMLElement>('[data-open-sign]').forEach((el) => {
    el.dataset.state = st.open ? 'open' : 'closed';
    el.querySelector('[data-open-label]')!.textContent = st.label;
    el.querySelector('[data-open-sub]')!.textContent = st.sub;
  });
  document.querySelectorAll<HTMLElement>('[data-day]').forEach((li) =>
    li.classList.toggle('today', Number(li.dataset.day) === st.day),
  );
}
