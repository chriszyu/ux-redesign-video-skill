export const width = 1440;
export const height = 810;
export const duration = 22;
export const appWidth = 1120;
export const appHeight = 590;

const dark = '#17362e';
const ink = '#1f342d';
const line = '#b1bcb0';
const font = 'Arial, sans-serif';
const mono = 'Menlo, Consolas, monospace';
const phases = [
  { enter: 2.10, settle: 6.00, release: 7.45, clear: 8.00, label: 'Cards make room for a short description.' },
  { enter: 8.40, settle: 9.10, release: 11.75, clear: 12.25, label: 'Step numbers show the order of the workflow.' },
  { enter: 12.70, settle: 13.50, release: 17.35, clear: 18.00, label: 'Path labels explain why the workflow branches.' }
];

const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const rounded = value => Number(value.toFixed(3));
const mix = (from, to, progress) => rounded(from + (to - from) * progress);
const box = (x, y, width, height, rx, fill, stroke = 'none', extra = '') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const text = (x, y, value, size, fill = ink, weight = 400, extra = '') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" ${extra}>${escape(value)}</text>`;
const path = (d, stroke = line, width = 1.5, extra = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const group = (contents, opacity = 1, transform = '') =>
  `<g opacity="${rounded(opacity)}"${transform ? ` transform="${transform}"` : ''}>${contents}</g>`;
const smooth = (t, start, end) => {
  const p = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return p * p * (3 - 2 * p);
};
const guide = (t, phase) => smooth(t, phase.enter, phase.enter + .42) * (1 - smooth(t, phase.release, phase.clear));
const center = card => card.x + card.w / 2;
const bottom = card => card.y + card.h;

const icons = {
  trigger: 'M11 1L3 12h6l-1 8 9-12h-6l1-7',
  review: 'M5 3h11v16H5z M8 8l1 1 3-3 M8 14h5',
  ship: 'M3 12l15-8-5 15-3-6-7-1 M10 13l5-5',
  revise: 'M7 8H3V4 M3 8a7 7 0 1 1 1 8'
};

function cardFace(card, progress, details) {
  const { id, x, y, w, h, radius, title, action, description } = card;
  const textX = x + 63;
  const titleY = y + mix(action ? 32 : 44, 27, progress);
  const markY = y + mix(action ? 17 : 20, 14, progress);
  const actionOpacity = 1 - progress;
  const actionButton = action ? group(
    box(textX, titleY + 13, 78, 25, 6, '#eef2ea') +
    text(textX + 39, titleY + 30, action, 12, dark, 700, 'text-anchor="middle"'),
    actionOpacity
  ) : '';
  return `<g data-card="${id}">` +
    box(x, y, w, h, radius, '#fffefa', '#cbd6c8', 'data-role="surface"') +
    box(x + 16, markY, 34, 34, 8, '#e9f2e7') +
    group(path(icons[id], '#2c5f4e', 1.7), 1, `translate(${x + 23} ${markY + 7})`) +
    text(textX, titleY, title, 16, ink, 700, 'data-role="title"') +
    (description ? group(text(textX, y + 45, description, 12, '#4c6153', 400, 'data-role="description"'), details) : '') +
    actionButton.replace('<text ', '<text data-role="action" ') +
    `<text x="${x + w - 27}" y="${titleY}" font-size="16" font-weight="700" fill="#536759">···</text></g>`;
}

function appChrome() {
  const panel = box(0, 0, appWidth, appHeight, 16, '#f5f6ef');
  return `<defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="#dce4d8"/></pattern><clipPath id="viewport"><rect width="1120" height="590" rx="16"/></clipPath></defs>` +
    panel + box(0, 64, appWidth, appHeight - 64, 0, 'url(#dots)') +
    box(0, 0, appWidth, 65, 0, '#fffefa') + path('M0 64H1120', '#d8e1d6', 1) +
    box(20, 17, 31, 31, 9, dark) + path('M28 37l8-11h6l-8 11z', '#eff8dc', 1.7) +
    text(62, 39, 'Relay', 19, dark, 700) + path('M125 20V45', '#d8e1d6', 1) +
    text(146, 39, 'Release approval', 16, ink, 700) +
    box(294, 20, 51, 25, 12, '#eef2e9') + text(320, 37, 'Draft', 12, '#506953', 700, 'text-anchor="middle"') +
    box(960, 15, 137, 35, 8, dark) + text(1029, 37, 'Publish workflow', 13, '#fffefa', 700, 'text-anchor="middle"');
}

function links(cards) {
  const [trigger, review, left, right] = cards;
  const trunk = center(review);
  const forkY = (bottom(review) + left.y) / 2;
  return path(`M${center(trigger)} ${bottom(trigger)}V${review.y} M${trunk} ${bottom(review)}V${forkY} M${center(left)} ${left.y}V${forkY + 8}Q${center(left)} ${forkY} ${center(left) + 8} ${forkY}H${center(right) - 8}Q${center(right)} ${forkY} ${center(right)} ${forkY + 8}V${right.y}`, '#8ea897', 1.8);
}

function badge(number, card, offset = 0) {
  const x = card.x - 46 + offset;
  const y = card.y + 15;
  return box(x, y, 30, 30, 8, '#e1efdd', '#a8bea7') +
    text(x + 15, y + 20, number, 15, dark, 700, 'text-anchor="middle"');
}

function label(route, card, offset = 0) {
  const x = center(card) - route.w / 2;
  const y = card.y - 43 + offset;
  return `<g data-route="${card.id}">` +
    box(x, y, route.w, 25, 12, '#e0edde', '#a7bea7') +
    text(center(card), y + 17, route.title, 12, dark, 700, 'text-anchor="middle"') + '</g>';
}

function bracket(x, y, w, h) {
  const a = x - 5, b = y - 5, c = x + w + 5, d = y + h + 5;
  return path(`M${a} ${b + 9}v-9h9 M${c - 9} ${b}h9v9 M${c} ${d - 9}v9h-9 M${a + 9} ${d}h-9v-9`, '#3a7560', 1.35);
}

function app(cards, routes, motion, details, steps, branches, marks = '') {
  const badgeOffset = mix(-6, 0, steps);
  const labelOffset = mix(5, 0, branches);
  return `<g clip-path="url(#viewport)" font-family="${font}">` +
    appChrome() + links(cards) + cards.map(card => cardFace(card, motion, details)).join('') +
    (steps ? group(cards.slice(1).map((card, index) => badge(index + 1, card, badgeOffset)).join(''), steps) : '') +
    (branches ? group(routes.map((route, index) => label(route, cards[index + 2], labelOffset)).join(''), branches) : '') +
    marks + '</g>' + box(.5, .5, appWidth - 1, appHeight - 1, 16, 'none', '#c7d0c2');
}

export function sourceSvg(state, after) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${appWidth}" height="${appHeight}" viewBox="0 0 ${appWidth} ${appHeight}">${app(state.cards, state.routes, +after, +after, +after, +after)}</svg>`;
}

export function frameAt(seconds, model) {
  const t = Math.max(0, Math.min(duration, seconds));
  const [reflow, numbering, branching] = phases;
  const motion = smooth(t, reflow.enter, reflow.settle);
  const details = smooth(t, 4.5, 6.55);
  const steps = smooth(t, numbering.enter, numbering.settle);
  const branches = smooth(t, branching.enter, branching.settle);
  const cards = model.after.cards.map((target, index) => {
    const source = model.before.cards[index];
    return { ...target, action: source.action,
      x: mix(source.x, target.x, motion), y: mix(source.y, target.y, motion),
      w: mix(source.w, target.w, motion), h: mix(source.h, target.h, motion),
      radius: mix(source.radius, target.radius, motion) };
  });
  const guideCards = guide(t, reflow);
  const guideSteps = guide(t, numbering);
  const guidePaths = guide(t, branching);
  const [, review] = cards;
  const routes = model.after.routes;
  const badgeOffset = mix(-6, 0, steps);
  const routeOffset = mix(5, 0, branches);
  const measurement = `${Math.round(review.w)} × ${Math.round(review.h)} px  ·  R${Math.round(review.radius)}`;
  const marks =
    group(cards.map(card => bracket(card.x, card.y, card.w, card.h)).join('') +
      text(review.x + review.w + 19, review.y + 27, measurement, 13, dark, 400, `font-family="${mono}"`), guideCards) +
    group(cards.slice(1).map(card => bracket(card.x - 46 + badgeOffset, card.y + 15, 30, 30)).join('') +
      text(review.x - 66 + badgeOffset, review.y + 34, 'Step number', 15, dark, 700, 'text-anchor="end"'), guideSteps) +
    group(routes.map((route, i) => bracket(center(cards[i + 2]) - route.w / 2, cards[i + 2].y - 43 + routeOffset, route.w, 25)).join('') +
      text(center(cards[3]) + routes[1].w / 2 + 19, cards[3].y - 26 + routeOffset, 'Path label', 15, dark, 700), guidePaths);
  const active = phases.find(phase => t >= phase.enter && t < phase.clear);
  const caption = active?.label || (t < reflow.enter ? 'Before' : t >= branching.clear ? 'After' : '');
  const viewport = t === 0
    ? app(model.before.cards, [], 0, 0, 0, 0)
    : t >= branching.clear
      ? app(model.after.cards, routes, 1, 1, 1, 1)
      : app(cards, routes, motion, details, steps, branches, marks);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Release approval workflow redesign" font-family="${font}">` +
    box(0, 0, width, height, 0, '#eaece3') +
    text(160, 80, 'Workflow redesign', 34, dark, 700) +
    path('M160 98H1280', '#cad2c4', 1) +
    group(viewport, 1, 'translate(160 122)') +
    text(720, 763, caption, 20, dark, 400, 'text-anchor="middle"') + '</svg>';
}
