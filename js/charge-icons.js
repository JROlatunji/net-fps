// Small silhouettes with a second ink for details. Inline paths keep the
// meter independent of emoji fonts, downloads and the WebGL render loop.
import { guestRole } from './party.js';

const icons = {
  groom: ['#72edac', 'M12 1l3 3-5 5v2l-5 5-5-5 5-5h2Z',
    '#ffe690', 'M12 0l4 4-1 1-4-4ZM11 2l3 3-3 3-3-3ZM4 7l5 5-2 2-5-5Z'],
  bestman: ['#fff6cf', 'M3 1h10l-1 6-3 3v3l4 1v1H3v-1l4-1v-3L4 7Z',
    '#ffb831', 'M5 4h6l-.6 2.5L8 9 5.6 6.5Z'],
  manager: ['#9ce9ff', 'M8 0L15 3V8Q15 13 8 16Q1 13 1 8V3Z',
    '#132941', 'M8 3L12 4.7V8Q12 11 8 13Z'],
  crasher: ['#ffba47', 'M1 4h14v7h-4v4H1ZM11 6h2v3h-2Z',
    '#fff5d8', 'M1 6Q-1 2 3 2Q5-1 8 2Q13 1 11 6H7v2H5V6ZM3 9h1v4H3ZM7 9h1v4H7Z'],
  photo: ['#b3e3ff', 'M0 2h16v12H0ZM2 3h2v2H2ZM7 3h2v2H7ZM12 3h2v2h-2ZM2 11h2v2H2ZM7 11h2v2H7ZM12 11h2v2h-2Z',
    '#253154', 'M2 6h5v4H2ZM9 6h5v4H9Z'],
  caterer: ['#ffda30', 'M7 0h2l1 4h2v2H4V4h2ZM4 7h8l1 2v6H3V9Z',
    '#fff5af', 'M5 8h2v5H5Z'],
  dj: ['#db9eff', 'M0 6h2v4H0ZM3.5 3h2v10h-2ZM7 0h2v16H7ZM10.5 4h2v8h-2ZM14 6h2v4h-2Z',
    '#fff0ff', 'M3.5 3h2v2h-2ZM7 0h2v2H7ZM10.5 4h2v2h-2Z'],
  maid: ['#ff90b0', 'M5 5C3-1 13-1 11 5C17 3 17 13 11 11C13 17 3 17 5 11C-1 13-1 3 5 5Z',
    '#fff3aa', 'M5 8a3 3 0 1 0 6 0 3 3 0 1 0-6 0'],
  flower: ['#ffd9fa', 'M2 14C0 5 5 1 15 1C15 11 11 16 2 14Z',
    '#e77aac', 'M2 14L12 4 6 13Z'],
  ring: ['#ffcc39', 'M1 8a7 7 0 1 0 14 0A7 7 0 1 0 1 8M4 8a4 4 0 1 0 8 0A4 4 0 1 0 4 8',
    '#fffee1', 'M4 0l1.3 2.7L8 4 5.3 5.3 4 8 2.7 5.3 0 4l2.7-1.3Z'],
  bartender: ['#ffe7e9', 'M3 1h10Q16 9 9 10v3l4 1v1H3v-1l4-1v-3Q0 9 3 1Z',
    '#ed205b', 'M4 4h8C13 10 3 10 4 4Z'],
  ex: ['#a4baff', 'M8 0C7 4 2 6 2 10a6 6 0 0 0 12 0C14 6 9 4 8 0Z',
    '#fff', 'M4 10Q4 8 6 7Q5 11 8 14Q4 14 4 10Z'],
  mother: ['#ff5a3c', 'M8 0Q9 4 12 5Q12 3 11.5 2Q15 6 14 11Q13 16 8 16Q3 16 2 11Q1 7 5 4Q5 6 6 7Q8 4 8 0Z',
    '#ffd84a', 'M8 7Q11 10 11 12Q11 15 8 15Q5 15 5 12Q5 11 6 10Q7 11 7 11Q8 10 8 7Z'],
};

export function chargeIcon(role) {
  const [color, shape, accent, detail] = icons[guestRole(role)];
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('aria-hidden', 'true');
  for (const [fill, d] of [[color, shape], [accent, detail]]) {
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('fill', fill);
    path.setAttribute('fill-rule', 'evenodd');
    path.setAttribute('d', d);
    svg.append(path);
  }
  return svg;
}
