import { TODAY, HIDE_DAYS, CONNECTIONS, MAX_CONNECTIONS_SHOWN } from '../data/sampleData.js';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

function addDays(isoDate, days) {
  const d = new Date(isoDate + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const HIDE_BEFORE = addDays(TODAY, -HIDE_DAYS);

const eventDay = (post) => (post.date ? post.date.slice(0, 10) : '');

/** The event has taken place. */
export const isPast = (post) => !!post.date && eventDay(post) < TODAY;

/** The event took place more than two weeks ago and is hidden from the map. */
export const isHidden = (post) => !!post.date && eventDay(post) < HIDE_BEFORE;

/** Shown on Nätverkskartan: approved and not an old event. */
export const isVisible = (post) => post.status === 'ok' && !isHidden(post);

/** "12 dec 2026 kl. 14:00–17:00" */
export function formatDate(post) {
  if (!post.date) return '';
  const [day, time] = post.date.split(' ');
  const [y, m, d] = day.split('-');
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y} kl. ${time}${post.end ? '–' + post.end : ''}`;
}

export function shorten(text, max = 90) {
  return text.length > max ? text.slice(0, max - 2) + '…' : text;
}

/** Posts this post collaborates with, at most eight, only visible ones. */
export function connectionsOf(postId, posts) {
  const ids = [];
  for (const [a, b] of CONNECTIONS) {
    if (a === postId && !ids.includes(b)) ids.push(b);
    if (b === postId && !ids.includes(a)) ids.push(a);
  }
  return ids
    .map((id) => posts.find((p) => p.id === id))
    .filter((p) => p && isVisible(p))
    .slice(0, MAX_CONNECTIONS_SHOWN);
}

export function statusOf(post) {
  if (post.status === 'pending') return { text: 'Väntar på godkännande', tone: 'wait' };
  if (post.status === 'returned') return { text: 'Skickad tillbaka: ' + (post.comment || 'se kommentar'), tone: 'wait' };
  if (isHidden(post)) return { text: 'Dold på nätverkskartan, eventet har varit', tone: 'off' };
  return { text: 'Publicerad', tone: 'ok' };
}

export function filterAndSort(posts, f) {
  const q = f.query.trim().toLowerCase();
  const res = posts.filter(
    (p) =>
      isVisible(p) &&
      (!f.type || p.type === f.type) &&
      (!f.orgType || p.orgType === f.orgType) &&
      (f.district === 'alla' || p.district === f.district) &&
      (!f.audiences.length || p.audiences.some((a) => f.audiences.includes(a))) &&
      (!f.org || p.org === f.org) &&
      (!q || `${p.name} ${p.description} ${p.org}`.toLowerCase().includes(q)),
  );
  return res.sort((a, b) => {
    if (f.sort === 'newest') return b.id - a.id;
    if (f.sort === 'date') {
      if (a.date && b.date) return a.date < b.date ? -1 : 1;
      if (a.date) return -1;
      if (b.date) return 1;
    }
    return a.name.localeCompare(b.name, 'sv');
  });
}
