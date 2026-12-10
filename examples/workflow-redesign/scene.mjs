export const width = 1920;
export const height = 1080;
export const duration = 14.8;
export const appWidth = 1120;
export const appHeight = 590;
export const baseScale = 1.28;

export function durationForMode(mode = 'minimal') {
  return mode === 'schematic' ? 17.6 : 14.8;
}

const dark = '#17362e';
const ink = '#1f342d';
const line = '#8ea897';
const red = '#C83E3B';
const sans = '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", "Segoe UI", sans-serif';
const mono = '"SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';

const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const rounded = value => Number(value.toFixed(3));
const clamp01 = v => Math.max(0, Math.min(1, v));
const mix = (from, to, progress) => rounded(from + (to - from) * progress);

const easeOutCubic = (t, start, dur) => {
  const x = clamp01((t - start) / dur);
  return 1 - Math.pow(1 - x, 3);
};

const easeInOutCubic = (t, start, dur) => {
  const x = clamp01((t - start) / dur);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

const easeInOutQuart = (t, start, dur) => {
  const x = clamp01((t - start) / dur);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

const spring = (t, start, dur = 0.85, overshoot = 0.04) => {
  const x = clamp01((t - start) / dur);
  if (x === 0 || x === 1) return x;
  const decay = Math.exp(-7.2 * x);
  const osc = Math.cos(x * Math.PI * (overshoot > 0 ? 2.05 : 1.0));
  return 1 - decay * (1 + (1 - x) * overshoot * 3.2) * osc;
};

const envelope = (t, inStart, inEnd, outStart, outEnd) =>
  easeOutCubic(t, inStart, inEnd - inStart) * (1 - easeInOutCubic(t, outStart, outEnd - outStart));

const box = (x, y, w, h, rx, fill, stroke = 'none', extra = '') =>
  `<rect x="${rounded(x)}" y="${rounded(y)}" width="${rounded(w)}" height="${rounded(h)}" rx="${rounded(rx)}" fill="${fill}" stroke="${stroke}" ${extra}/>`;

const text = (x, y, value, size, fill = ink, weight = 400, extra = '') =>
  `<text x="${rounded(x)}" y="${rounded(y)}" fill="${fill}" font-size="${size}" font-weight="${weight}" ${extra}>${escape(value)}</text>`;

const path = (d, stroke = line, strokeWidth = 1.6, extra = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;

const group = (contents, opacity = 1, transform = '') =>
  `<g opacity="${rounded(clamp01(opacity))}"${transform ? ` transform="${transform}"` : ''}>${contents}</g>`;

const center = card => card.x + card.w / 2;
const bottom = card => card.y + card.h;

const icons = {
  trigger: 'M11 1L3 12h6l-1 8 9-12h-6l1-7',
  review: 'M5 3h11v16H5z M8 8l1 1 3-3 M8 14h5',
  ship: 'M3 12l15-8-5 15-3-6-7-1 M10 13l5-5',
  revise: 'M7 8H3V4 M3 8a7 7 0 1 1 1 8'
};

function paletteFor(kind) {
  if (kind === 'schematic') {
    return {
      isSch: true,
      canvasBg: '#FAF7F0',
      dots: '#DDD7CA',
      headerBg: '#FAF7F0',
      headerBorder: '#C7C1B5',
      logoBg: '#FAF7F0',
      logoStroke: '#2A2D34',
      logoMark: '#2A2D34',
      title: '#2A2D34',
      sub: '#6F6A61',
      badgeBg: '#FAF7F0',
      badgeStroke: '#8F8A7F',
      badgeFg: '#4B4840',
      ctaBg: '#FAF7F0',
      ctaStroke: '#2A2D34',
      ctaFg: '#2A2D34',
      link: '#7A756B',
      cardBg: '#FAF7F0',
      cardBorder: '#57554E',
      iconBg: '#FAF7F0',
      iconStroke: '#57554E',
      iconFg: '#2A2D34',
      btnBg: '#FAF7F0',
      btnStroke: '#57554E',
      pillBg: '#FAF7F0',
      pillStroke: '#2A2D34'
    };
  }
  return {
    isSch: false,
    canvasBg: '#f5f6ef',
    dots: '#dce4d8',
    headerBg: '#fffefa',
    headerBorder: '#d8e1d6',
    logoBg: dark,
    logoStroke: 'none',
    logoMark: '#eff8dc',
    title: ink,
    sub: '#4c6153',
    badgeBg: '#eef2e9',
    badgeStroke: 'none',
    badgeFg: '#506953',
    ctaBg: dark,
    ctaStroke: 'none',
    ctaFg: '#fffefa',
    link: line,
    cardBg: '#fffefa',
    cardBorder: '#cbd6c8',
    iconBg: '#e9f2e7',
    iconStroke: 'none',
    iconFg: '#2c5f4e',
    btnBg: '#eef2ea',
    btnStroke: 'none',
    pillBg: '#e0edde',
    pillStroke: '#a7bea7'
  };
}

function cardFace(card, morphP, btnOutP, descInP, pal, opacity = 1) {
  const { id, x, y, w, h, radius, title, action, description } = card;
  const textX = x + 63;
  const titleY = y + mix(action ? 32 : 44, 27, morphP);
  const markY = y + mix(action ? 17 : 20, 14, morphP);
  const actionOpacity = clamp01(1 - btnOutP);
  const btnScale = mix(1, 0.88, btnOutP);
  const actionButton = action && actionOpacity > 0.005 ? group(
    box(textX, titleY + 13, 78, 25, 6, pal.btnBg, pal.btnStroke, pal.isSch ? 'stroke-width="1"' : '') +
    text(textX + 39, titleY + 30, action, 12, pal.title, 600, 'text-anchor="middle"'),
    actionOpacity,
    `translate(${rounded(textX * (1 - btnScale))} ${rounded((titleY + 13) * (1 - btnScale))}) scale(${rounded(btnScale)})`
  ) : '';

  const descY = y + mix(51, 45, descInP);
  const inner = `<g data-card="${id}">` +
    box(x, y, w, h, radius, pal.cardBg, pal.cardBorder, 'stroke-width="1.1" data-role="surface"') +
    box(x + 16, markY, 34, 34, 8, pal.iconBg, pal.iconStroke, pal.isSch ? 'stroke-width="0.9"' : '') +
    group(path(icons[id], pal.iconFg, 1.7), 1, `translate(${rounded(x + 23)} ${rounded(markY + 7)})`) +
    text(textX, titleY, title, 16, pal.title, 700, 'letter-spacing="-0.01em" data-role="title"') +
    (description && descInP > 0.005
      ? group(text(textX, descY, description, 12.2, pal.sub, 400, 'data-role="description"'), descInP)
      : '') +
    actionButton +
    `<text x="${rounded(x + w - 27)}" y="${rounded(titleY)}" font-size="16" font-weight="700" fill="${pal.sub}">···</text></g>`;
  return opacity < 0.999 ? group(inner, opacity) : inner;
}

function appChrome(pal, suffix, headerDim = 1) {
  const dotsId = `app-dots-${suffix}`;
  const clipId = `app-viewport-${suffix}`;
  const header = group(
    box(0, 0, appWidth, 65, 0, pal.headerBg) +
    path(`M0 64H${appWidth}`, pal.headerBorder, 1) +
    box(20, 17, 31, 31, 9, pal.logoBg, pal.logoStroke, pal.isSch ? 'stroke-width="1.1"' : '') +
    path('M28 37l8-11h6l-8 11z', pal.logoMark, 1.7) +
    text(62, 39, 'Relay', 19, pal.title, 700, 'letter-spacing="-0.02em"') +
    path('M125 20V45', pal.headerBorder, 1) +
    text(146, 39, 'Release approval', 16, pal.title, 600, 'letter-spacing="-0.01em"') +
    box(294, 20, 51, 25, 12, pal.badgeBg, pal.badgeStroke, pal.isSch ? 'stroke-width="0.9"' : '') +
    text(320, 37, 'Draft', 12, pal.badgeFg, 600, 'text-anchor="middle"') +
    box(960, 15, 137, 35, 8, pal.ctaBg, pal.ctaStroke, pal.isSch ? 'stroke-width="1.1"' : '') +
    text(1029, 37, 'Publish workflow', 13, pal.ctaFg, 600, 'text-anchor="middle"'),
    headerDim
  );
  return `<defs>` +
    `<pattern id="${dotsId}" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="${pal.dots}"/></pattern>` +
    `<clipPath id="${clipId}"><rect width="${appWidth}" height="${appHeight}" rx="16"/></clipPath>` +
    `</defs>` +
    box(0, 0, appWidth, appHeight, 16, pal.canvasBg) +
    box(0, 64, appWidth, appHeight - 64, 0, `url(#${dotsId})`, 'none', headerDim < 0.999 ? `opacity="${rounded(headerDim)}"` : '') +
    header;
}

function links(cards, pal, dimTop = 1, dimFork = 1) {
  const [trigger, review, left, right] = cards;
  const trunk = center(review);
  const forkY = (bottom(review) + left.y) / 2;
  const topSeg = group(
    path(`M${rounded(center(trigger))} ${rounded(bottom(trigger))}V${rounded(review.y)}`, pal.link, 1.75),
    dimTop
  );
  const forkSeg = group(
    path(
      `M${rounded(trunk)} ${rounded(bottom(review))}V${rounded(forkY)} ` +
      `M${rounded(center(left))} ${rounded(left.y)}V${rounded(forkY + 8)}` +
      `Q${rounded(center(left))} ${rounded(forkY)} ${rounded(center(left) + 8)} ${rounded(forkY)}` +
      `H${rounded(center(right) - 8)}` +
      `Q${rounded(center(right))} ${rounded(forkY)} ${rounded(center(right))} ${rounded(forkY + 8)}` +
      `V${rounded(right.y)}`,
      pal.link,
      1.75
    ),
    dimFork
  );
  return topSeg + forkSeg;
}

function stepBadge(number, card, p, pal, dim = 1) {
  if (p <= 0.005) return '';
  const cx = card.x - 31;
  const cy = card.y + 30;
  const scale = mix(0.76, 1, p);
  const dx = mix(-10, 0, p);
  return group(
    box(card.x - 46 + dx, card.y + 15, 30, 30, 8, pal.pillBg, pal.pillStroke, 'stroke-width="1"') +
    text(card.x - 31 + dx, card.y + 35, number, 14, pal.title, 700, 'text-anchor="middle"'),
    clamp01(p * 1.4) * dim,
    `translate(${rounded(cx * (1 - scale))} ${rounded(cy * (1 - scale))}) scale(${rounded(scale)})`
  );
}

function routePill(route, card, p, pal, dim = 1) {
  if (p <= 0.005) return '';
  const cx = center(card);
  const cy = card.y - 30.5;
  const scale = mix(0.84, 1, p);
  const dy = mix(6, 0, p);
  return group(
    `<g data-route="${card.id}">` +
    box(cx - route.w / 2, card.y - 43 + dy, route.w, 25, 12, pal.pillBg, pal.pillStroke, 'stroke-width="1"') +
    text(cx, card.y - 26 + dy, route.title, 12, pal.title, 600, 'text-anchor="middle"') +
    '</g>',
    clamp01(p * 1.4) * dim,
    `translate(${rounded(cx * (1 - scale))} ${rounded(cy * (1 - scale))}) scale(${rounded(scale)})`
  );
}

function cornerBrackets(x, y, w, h, color, pad = 4, arm = 7, strokeWidth = 1.2) {
  const x1 = rounded(x - pad), y1 = rounded(y - pad);
  const x2 = rounded(x + w + pad), y2 = rounded(y + h + pad);
  return path(
    `M${x1} ${y1 + arm}V${y1}H${x1 + arm} ` +
    `M${x2 - arm} ${y1}H${x2}V${y1 + arm} ` +
    `M${x2} ${y2 - arm}V${y2}H${x2 - arm} ` +
    `M${x1 + arm} ${y2}H${x1}V${y2 - arm}`,
    color,
    strokeWidth
  );
}

function cornerDots(x, y, w, h, color, r = 3.2) {
  return [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([px, py]) =>
    `<rect x="${rounded(px - r / 2)}" y="${rounded(py - r / 2)}" width="${r}" height="${r}" rx="0.8" fill="${color}"/>`
  ).join('');
}

function crosshair(cx, cy, color, r = 5.5) {
  return path(`M${rounded(cx - r)} ${rounded(cy)}H${rounded(cx + r)} M${rounded(cx)} ${rounded(cy - r)}V${rounded(cy + r)}`, color, 1);
}

function hGapTick(x1, x2, y, labelVal, color) {
  const mx = (x1 + x2) / 2;
  return path(`M${rounded(x1)} ${rounded(y - 3.5)}V${rounded(y + 3.5)} M${rounded(x1)} ${rounded(y)}H${rounded(x2)} M${rounded(x2)} ${rounded(y - 3.5)}V${rounded(y + 3.5)}`, color, 1) +
    text(mx, y + 12, labelVal, 9.5, color, 600, `text-anchor="middle" font-family="${mono}"`);
}

function vCaliperTick(x, y1, y2, labelVal, color) {
  const my = (y1 + y2) / 2;
  return path(`M${rounded(x - 3.5)} ${rounded(y1)}H${rounded(x + 3.5)} M${rounded(x)} ${rounded(y1)}V${rounded(y2)} M${rounded(x - 3.5)} ${rounded(y2)}H${rounded(x + 3.5)}`, color, 1) +
    text(x + 9, my + 3.5, labelVal, 10.5, color, 500, `font-family="${mono}"`);
}

function statusPill(cx, cy, isAfter, beforeTxt, afterTxt, swatches, theme, flipP, accentCol = null) {
  const isDark = theme === 'dark';
  const showAfter = isAfter;
  const label = showAfter ? afterTxt : beforeTxt;
  const tag = showAfter ? 'AFTER' : 'BEFORE';
  const dotCol = accentCol || (showAfter ? (isDark ? '#6EE7B7' : '#1F7A52') : red);
  const bg = isDark ? 'rgba(18, 28, 24, 0.92)' : 'rgba(255, 253, 249, 0.94)';
  const border = isDark ? 'rgba(182, 238, 212, 0.28)' : 'rgba(42, 45, 52, 0.18)';
  const fg = isDark ? '#E6F2EC' : '#2A2D34';
  const w = Math.max(220, label.length * 7.1 + (swatches ? 118 : 96));
  const x = cx - w / 2;
  const sy = flipP !== null && flipP !== undefined ? 1 - 0.14 * Math.sin(flipP * Math.PI) : 1;

  let sw = '';
  if (swatches && swatches.length) {
    sw = swatches.map((c, i) =>
      `<circle cx="${rounded(x + w - 16 - (swatches.length - 1 - i) * 14)}" cy="${rounded(cy + 14)}" r="4.5" fill="${c}" stroke="${border}" stroke-width="0.9"/>`
    ).join('');
  }

  return group(
    box(x, cy, w, 28, 14, bg, border, 'stroke-width="1"') +
    `<circle cx="${rounded(x + 15)}" cy="${rounded(cy + 14)}" r="3.6" fill="${dotCol}"/>` +
    text(x + 25, cy + 17.5, tag, 9.5, dotCol, 700, `font-family="${mono}" letter-spacing="0.06em"`) +
    path(`M${rounded(x + (showAfter ? 64 : 71))} ${rounded(cy + 7)}V${rounded(cy + 21)}`, border, 1) +
    text(x + (showAfter ? 74 : 81), cy + 17.8, label, 11.5, fg, 600) +
    sw,
    1,
    sy < 0.999 ? `translate(${rounded(cx * (1 - sy))} ${rounded((cy + 14) * (1 - sy))}) scale(1 ${rounded(sy)})` : ''
  );
}

function calloutBubble(x, y, w, h, tag, title, sub, targetX, targetY, anchorX, anchorY, theme, p) {
  if (p <= 0.005) return '';
  const isDark = theme === 'dark';
  const bg = isDark ? 'rgba(16, 28, 23, 0.92)' : 'rgba(255, 254, 250, 0.96)';
  const border = isDark ? 'rgba(126, 224, 179, 0.42)' : 'rgba(23, 54, 46, 0.26)';
  const accent = isDark ? '#7EE0B3' : '#1F6E50';
  const fg = isDark ? '#ECF6F1' : '#17362E';
  const muted = isDark ? '#A7C8B9' : '#4C6153';
  const dy = mix(8, 0, p);
  const ctrlX = (anchorX + targetX) / 2;
  const ctrlY = anchorY;

  return group(
    path(`M${rounded(anchorX)} ${rounded(anchorY + dy)}Q${rounded(ctrlX)} ${rounded(ctrlY + dy)} ${rounded(targetX)} ${rounded(targetY)}`, accent, 1.4, 'stroke-dasharray="3 3"') +
    `<circle cx="${rounded(targetX)}" cy="${rounded(targetY)}" r="3.5" fill="${accent}"/>` +
    box(x, y + dy, w, h, 10, bg, border, 'stroke-width="1.1"') +
    text(x + 14, y + 18 + dy, tag, 9.5, accent, 700, `font-family="${mono}" letter-spacing="0.05em"`) +
    text(x + 14, y + 35 + dy, title, 12.5, fg, 700) +
    text(x + 14, y + 51 + dy, sub, 11, muted, 400),
    clamp01(p * 1.45)
  );
}

function blueprintOverlay(t, cards, beforeCards, routes, theme, mode) {
  const outerAlpha = envelope(t, 1.70, 2.15, 11.65, 12.35);
  if (outerAlpha <= 0.005) return '';

  const isDark = theme !== 'light';
  const railColor = isDark ? 'rgba(182, 238, 212, 0.34)' : 'rgba(23, 54, 46, 0.24)';
  const accentColor = isDark ? 'rgba(126, 224, 179, 0.80)' : 'rgba(34, 98, 74, 0.78)';
  const faintColor = isDark ? 'rgba(182, 238, 212, 0.17)' : 'rgba(23, 54, 46, 0.13)';
  const ghostColor = isDark ? 'rgba(130, 165, 148, 0.34)' : 'rgba(44, 95, 78, 0.22)';
  const hudText = isDark ? 'rgba(198, 240, 220, 0.72)' : 'rgba(23, 54, 46, 0.62)';

  const bleed = 56;
  const outerHud = group(
    path(
      `M${-bleed} 0H${appWidth + bleed} M${-bleed} ${appHeight}H${appWidth + bleed} ` +
      `M0 ${-bleed}V${appHeight + bleed} M${appWidth} ${-bleed}V${appHeight + bleed}`,
      faintColor,
      1
    ) +
    box(0, 0, appWidth, appHeight, 16, 'none', railColor, 'stroke-width="1" stroke-dasharray="4 4"') +
    crosshair(0, 0, accentColor) +
    crosshair(appWidth, 0, accentColor) +
    crosshair(0, appHeight, accentColor) +
    crosshair(appWidth, appHeight, accentColor) +
    text(4, -12, `${appWidth} × ${appHeight}   t=${t.toFixed(2)}s`, 11, hudText, 500, `font-family="${mono}" letter-spacing="0.04em"`),
    outerAlpha
  );

  // Beat 1: Card reflow (1.70..5.70s)
  const beat1Alpha = envelope(t, 1.70, 2.10, 5.15, 5.70);
  const ghostAlpha = envelope(t, 2.15, 2.45, 4.30, 4.85);
  let beat1Hud = '';
  if (beat1Alpha > 0.005) {
    const [, review] = cards;
    const cardFrames = cards.map(c =>
      box(c.x, c.y, c.w, c.h, c.radius, 'none', accentColor, 'stroke-width="1" stroke-dasharray="3 3" opacity="0.48"') +
      cornerBrackets(c.x, c.y, c.w, c.h, accentColor, 4, 7, 1.15)
    ).join('');
    const ghosts = ghostAlpha > 0.005 ? group(
      beforeCards.map(b =>
        box(b.x, b.y, b.w, b.h, b.radius, 'none', ghostColor, 'stroke-width="1" stroke-dasharray="4 3"')
      ).join(''),
      ghostAlpha
    ) : '';
    const centerGuide = path(`M${center(review)} 78V${appHeight - 24}`, faintColor, 1, 'stroke-dasharray="3 4"');
    const dimTag = `${Math.round(review.w)}×${Math.round(review.h)}  R${Math.round(review.radius)}`;
    const caliper = vCaliperTick(review.x + review.w + 13, review.y, review.y + review.h, dimTag, accentColor);
    const callout = mode === 'annotated' ? (
      statusPill(560, -36, t >= 3.20, 'Heavy Execute buttons clutter cards', 'Compact cards with inline descriptions', null, theme, (t >= 3.15 && t <= 3.50) ? (t - 3.15) / 0.35 : null, isDark ? '#7EE0B3' : '#1F6E50') +
      calloutBubble(28, 152, 266, 62, '01 · CLEANER CARDS', 'Drop inline Execute CTA', 'Reveal plain-language step descriptions', cards[1].x - 4, cards[1].y + 38, 294, 183, theme, envelope(t, 1.95, 2.40, 5.10, 5.65))
    ) : '';
    beat1Hud = group(centerGuide + ghosts + cardFrames + caliper + callout, beat1Alpha);
  }

  // Beat 2: Step badges (5.70..9.00s)
  const beat2Alpha = envelope(t, 5.70, 6.10, 8.45, 9.00);
  let beat2Hud = '';
  if (beat2Alpha > 0.005) {
    const [, review, ship, revise] = cards;
    const railDraw = easeOutCubic(t, 5.70, 0.50);
    const yTop = review.y - 14;
    const yBot = mix(yTop, ship.y + 62, railDraw);
    const rail = path(`M${review.x - 31} ${yTop}V${yBot}`, accentColor, 1, 'stroke-dasharray="4 4" opacity="0.52"');
    const badgeAlpha = easeOutCubic(t, 6.18, 0.32);
    const badgeBoxes = badgeAlpha > 0.005 ? group(
      [review, ship, revise].map(c =>
        cornerBrackets(c.x - 46, c.y + 15, 30, 30, accentColor, 3.5, 5.5, 1.15)
      ).join('') +
      hGapTick(review.x - 16, review.x, review.y + 55, '16', accentColor),
      badgeAlpha
    ) : '';
    const callout = mode === 'annotated' ? (
      statusPill(560, -36, t >= 6.85, 'Unnumbered workflow sequence', 'Sequential 1–3 scan order in gutter', null, theme, (t >= 6.80 && t <= 7.15) ? (t - 6.80) / 0.35 : null, isDark ? '#7EE0B3' : '#1F6E50') +
      calloutBubble(28, 224, 246, 62, '02 · VISUAL ORDER', 'Left-gutter step badges', 'Anchor 1 → 2 / 3 reading progression', review.x - 50, review.y + 30, 274, 255, theme, envelope(t, 5.95, 6.40, 8.40, 8.95))
    ) : '';
    beat2Hud = group(rail + badgeBoxes + callout, beat2Alpha);
  }

  // Beat 3: Branch route pills (9.00..12.35s)
  const beat3Alpha = envelope(t, 9.00, 9.40, 11.70, 12.35);
  let beat3Hud = '';
  if (beat3Alpha > 0.005) {
    const [, review, ship, revise] = cards;
    const hDraw = easeOutCubic(t, 9.00, 0.50);
    const cxMid = center(review);
    const yMid = ship.y - 30.5;
    const xL = mix(cxMid, center(ship) - 70, hDraw);
    const xR = mix(cxMid, center(revise) + 84, hDraw);
    const hRail = path(`M${xL} ${yMid}H${xR}`, accentColor, 1, 'stroke-dasharray="4 4" opacity="0.52"');
    const pillAlpha = easeOutCubic(t, 9.48, 0.32);
    const pillBrackets = pillAlpha > 0.005 ? group(
      routes.map((route, i) => {
        const c = cards[i + 2];
        return cornerBrackets(center(c) - route.w / 2, c.y - 43, route.w, 25, accentColor, 3.5, 5.5, 1.15);
      }).join(''),
      pillAlpha
    ) : '';
    const callout = mode === 'annotated' ? (
      statusPill(560, -36, t >= 10.15, 'Silent binary branch split', 'Explicit Approved / Changes needed pills', null, theme, (t >= 10.10 && t <= 10.45) ? (t - 10.10) / 0.35 : null, isDark ? '#7EE0B3' : '#1F6E50') +
      calloutBubble(828, 224, 264, 62, '03 · BRANCH LABELS', 'Name parallel outcomes', 'Clarify Approved vs. Changes needed paths', center(revise) + 64, revise.y - 30, 828, 255, theme, envelope(t, 9.25, 9.70, 11.65, 12.25))
    ) : '';
    beat3Hud = group(hRail + pillBrackets + callout, beat3Alpha);
  }

  return outerHud + beat1Hud + beat2Hud + beat3Hud;
}

function schematicRedlineOverlay(t, cards, beforeCards, routes, theme) {
  const outerAlpha = envelope(t, 1.60, 2.05, 14.65, 15.20);
  if (outerAlpha <= 0.005) return '';

  const isDark = theme === 'dark';
  const dottedCol = isDark ? 'rgba(200, 110, 105, 0.40)' : 'rgba(130, 122, 108, 0.55)';
  const hudTxt = isDark ? 'rgba(225, 220, 212, 0.72)' : '#5A564E';
  const labelBg = isDark ? '#1D1B22' : '#FAF7F0';
  const bleed = 56;

  const outer = group(
    path(`M${-bleed} 0H${appWidth + bleed} M${-bleed} ${appHeight}H${appWidth + bleed} M0 ${-bleed}V${appHeight + bleed} M${appWidth} ${-bleed}V${appHeight + bleed}`, dottedCol, 1, 'stroke-dasharray="2 4"') +
    box(0, 0, appWidth, appHeight, 16, 'none', dottedCol, 'stroke-width="1" stroke-dasharray="3 4"') +
    cornerDots(0, 0, appWidth, appHeight, red, 4.5) +
    text(4, -12, `${appWidth} × ${appHeight}   SCHEMATIC   t=${t.toFixed(2)}s`, 11, hudTxt, 600, `font-family="${mono}" letter-spacing="0.04em"`),
    outerAlpha
  );

  // Beat 1: Card Geometry Reflow (2.95..7.05s)
  const b1 = envelope(t, 2.95, 3.35, 6.50, 7.05);
  const b1Hatch = envelope(t, 2.98, 3.35, 3.90, 4.35);
  const b1Ghosts = envelope(t, 3.45, 3.80, 5.75, 6.25);
  let beat1 = '';
  if (b1 > 0.005) {
    const [, review] = cards;
    const oldHatches = b1Hatch > 0.005 ? group(
      beforeCards.slice(0, 2).map(b =>
        box(b.x + 60, b.y + 42, 84, 29, 6, 'url(#redHatch)', red, 'stroke-width="1" stroke-dasharray="2 2"') +
        cornerDots(b.x, b.y, b.w, b.h, red, 3.6)
      ).join(''),
      b1Hatch
    ) : '';
    const ghosts = b1Ghosts > 0.005 ? group(
      beforeCards.map(b =>
        box(b.x, b.y, b.w, b.h, b.radius, 'none', red, 'stroke-width="1" stroke-dasharray="3 3" opacity="0.45"')
      ).join(''),
      b1Ghosts
    ) : '';
    const frames = cards.map(c =>
      box(c.x, c.y, c.w, c.h, c.radius, 'none', red, 'stroke-width="1.15" stroke-dasharray="3 3" opacity="0.65"') +
      cornerDots(c.x, c.y, c.w, c.h, red, 3.8)
    ).join('');
    const dimTag = `${Math.round(review.w)}×${Math.round(review.h)}  R${Math.round(review.radius)}`;
    const b1Flip = t >= 4.55;
    const b1FlipP = (t >= 4.50 && t <= 4.85) ? (t - 4.50) / 0.35 : null;
    beat1 = group(
      statusPill(560, -36, b1Flip, 'Inline Execute buttons inflate cards', 'Pruned CTAs · added descriptions', null, theme, b1FlipP, null) +
      path(`M${center(review)} 74V${appHeight - 20}`, dottedCol, 1, 'stroke-dasharray="2 4"') +
      oldHatches +
      ghosts +
      frames +
      vCaliperTick(review.x + review.w + 13, review.y, review.y + review.h, dimTag, red),
      b1
    );
  }

  // Beat 2: Left-Gutter Step Badges (7.05..10.35s)
  const b2 = envelope(t, 7.05, 7.45, 9.80, 10.35);
  let beat2 = '';
  if (b2 > 0.005) {
    const [, review, ship, revise] = cards;
    const railDraw = easeOutCubic(t, 7.05, 0.50);
    const hatchOp = envelope(t, 7.08, 7.45, 8.75, 9.20);
    const badgeAlpha = easeOutCubic(t, 7.55, 0.35);
    const b2Flip = t >= 8.20;
    const b2FlipP = (t >= 8.15 && t <= 8.50) ? (t - 8.15) / 0.35 : null;
    beat2 = group(
      statusPill(560, -36, b2Flip, 'No scan numbering on workflow steps', 'Left-gutter 16px metric with badges 1–3', null, theme, b2FlipP, null) +
      (hatchOp > 0.005 ? group(
        box(review.x - 50, review.y, 44, ship.y + 52 - review.y, 6, 'url(#redHatch)', red, 'stroke-width="1" stroke-dasharray="3 3"') +
        cornerDots(review.x - 50, review.y, 44, ship.y + 52 - review.y, red, 3.8),
        hatchOp
      ) : '') +
      path(`M${review.x - 31} ${review.y - 14}V${mix(review.y - 14, ship.y + 62, railDraw)}`, red, 1.15, 'stroke-dasharray="4 3"') +
      (badgeAlpha > 0.005 ? group(
        [review, ship, revise].map(c =>
          box(c.x - 46, c.y + 15, 30, 30, 8, 'none', red, 'stroke-width="1.2"') +
          cornerDots(c.x - 46, c.y + 15, 30, 30, red, 3.5)
        ).join('') +
        hGapTick(review.x - 16, review.x, review.y + 55, '16px', red),
        badgeAlpha
      ) : ''),
      b2
    );
  }

  // Beat 3: Branch Outcome Labels (10.35..13.65s)
  const b3 = envelope(t, 10.35, 10.75, 13.05, 13.65);
  let beat3 = '';
  if (b3 > 0.005) {
    const [, review, ship, revise] = cards;
    const hDraw = easeOutCubic(t, 10.35, 0.50);
    const cxMid = center(review);
    const yMid = ship.y - 30.5;
    const forkHatch = envelope(t, 10.38, 10.75, 11.15, 11.55);
    const pillAlpha = easeOutCubic(t, 10.85, 0.35);
    const b3Flip = t >= 11.55;
    const b3FlipP = (t >= 11.50 && t <= 11.85) ? (t - 11.50) / 0.35 : null;
    beat3 = group(
      statusPill(560, -36, b3Flip, 'Unlabeled binary fork connectors', 'Added Approved & Changes needed pills', null, theme, b3FlipP, null) +
      (forkHatch > 0.005 ? group(
        box(center(ship) - 70, ship.y - 49, center(revise) - center(ship) + 140, 38, 8, 'url(#redHatch)', red, 'stroke-width="1" stroke-dasharray="3 3"'),
        forkHatch
      ) : '') +
      path(`M${mix(cxMid, center(ship) - 70, hDraw)} ${yMid - 17}H${mix(cxMid, center(revise) + 84, hDraw)}`, red, 1.15, 'stroke-dasharray="4 3" opacity="0.65"') +
      (pillAlpha > 0.005 ? group(
        routes.map((route, i) => {
          const c = cards[i + 2];
          const px = center(c) - route.w / 2;
          const py = c.y - 43;
          return box(px, py, route.w, 25, 12, 'none', red, 'stroke-width="1.2"') +
            cornerDots(px, py, route.w, 25, red, 3.5);
        }).join('') +
        box(476, yMid - 46, 168, 22, 4, labelBg, red, 'stroke-width="1"') +
        text(560, yMid - 31, 'Explicit decision paths', 10, red, 600, 'text-anchor="middle"'),
        pillAlpha
      ) : ''),
      b3
    );
  }

  // Wipe 1 & Wipe 2 CAD scanner lines + palette reveal pill
  let wipe1Line = '';
  if (t >= 1.60 && t <= 3.05) {
    const wx = mix(0, appWidth, easeInOutQuart(t, 1.60, 1.35));
    const lop = envelope(t, 1.60, 1.72, 2.82, 3.05);
    wipe1Line = grpWipe(wx, lop);
  }

  let wipe2Line = '';
  if (t >= 13.65 && t <= 15.15) {
    const wx = mix(0, appWidth, easeInOutQuart(t, 13.65, 1.40));
    const lop = envelope(t, 13.65, 13.78, 14.92, 15.15);
    wipe2Line = grpWipe(wx, lop);
  }

  const w2PillOp = envelope(t, 13.70, 14.00, 14.85, 15.20);
  const wipe2Pill = w2PillOp > 0.005 ? group(
    statusPill(560, -36, true, '', 'Warm sage & forest emerald palette', ['#f5f6ef', '#e1efdd', '#17362e'], theme, null, null),
    w2PillOp
  ) : '';

  return outer + beat1 + beat2 + beat3 + wipe1Line + wipe2Line + wipe2Pill;
}

function grpWipe(wx, opacity) {
  return group(
    path(`M${rounded(wx)} -14V${appHeight + 14}`, red, 1.75) +
    `<circle cx="${rounded(wx)}" cy="-14" r="2.8" fill="${red}"/><circle cx="${rounded(wx)}" cy="${appHeight + 14}" r="2.8" fill="${red}"/>`,
    opacity
  );
}

function renderSceneLayer(pal, suffix, cards, btnOutP, descInP, stepPs, routePs, routes, dims) {
  return appChrome(pal, suffix, dims.header) +
    links(cards, pal, dims.topLink, dims.forkLink) +
    cards.map((c, i) => cardFace(c, c.p, btnOutP, descInP, pal, dims.cards[i])).join('') +
    cards.slice(1).map((c, i) => stepBadge(i + 1, c, stepPs[i], pal, dims.badges)).join('') +
    routes.map((r, i) => routePill(r, cards[i + 2], routePs[i], pal, dims.routes)).join('');
}

export function renderAppSvg(seconds, model, theme = 'dark', mode = 'minimal') {
  const activeMode = mode === 'annotated' || mode === 'schematic' ? mode : 'minimal';
  const totalDur = durationForMode(activeMode);
  const t = Math.max(0, Math.min(totalDur, seconds));
  const routes = model.after.routes;

  if (activeMode === 'schematic') {
    const cards = model.after.cards.map((target, index) => {
      const source = model.before.cards[index];
      const p = easeInOutQuart(t, 3.45 + index * 0.16, 1.85);
      return {
        ...target,
        action: source.action,
        p,
        x: mix(source.x, target.x, p),
        y: mix(source.y, target.y, p),
        w: mix(source.w, target.w, p),
        h: mix(source.h, target.h, p),
        radius: mix(source.radius, target.radius, p)
      };
    });

    const btnOutP = easeOutCubic(t, 3.35, 0.80);
    const descInP = easeOutCubic(t, 4.45, 0.90);
    const stepPs = [0, 1, 2].map(i => spring(t, 7.65 + i * 0.22, 0.85, 0.04));
    const routePs = [0, 1].map(i => spring(t, 10.95 + i * 0.24, 0.88, 0.04));

    // Spotlight dimming: soften inactive linework to 0.28 while spotlighting active beat elements
    const s1 = envelope(t, 2.95, 3.35, 6.65, 7.05);
    const s2 = envelope(t, 7.05, 7.45, 9.95, 10.35);
    const s3 = envelope(t, 10.35, 10.75, 13.25, 13.65);
    const anySpot = clamp01(s1 + s2 + s3);
    const base = 1 - 0.72 * anySpot;
    const dimsSch = {
      header: base,
      topLink: clamp01(base + 0.72 * s1 + 0.35 * s2),
      forkLink: clamp01(base + 0.72 * s1 + 0.72 * s3),
      cards: [
        clamp01(base + 0.72 * s1),
        clamp01(base + 0.72 * s1 + 0.55 * s2),
        clamp01(base + 0.72 * s1 + 0.55 * s2 + 0.65 * s3),
        clamp01(base + 0.72 * s1 + 0.55 * s2 + 0.65 * s3)
      ],
      badges: clamp01(base + 0.72 * s2),
      routes: clamp01(base + 0.72 * s3)
    };
    const fullDims = { header: 1, topLink: 1, forkLink: 1, cards: [1, 1, 1, 1], badges: 1, routes: 1 };

    const w1 = easeInOutQuart(t, 1.60, 1.35);
    const w2 = easeInOutQuart(t, 13.65, 1.40);
    const schLeft = t < 13.65 ? 0 : mix(0, appWidth, w2);
    const schRight = t < 2.95 ? mix(0, appWidth, w1) : appWidth;
    const schW = Math.max(0, schRight - schLeft);

    const palColor = paletteFor('color');
    const palSch = paletteFor('schematic');
    const isExactBefore = t <= 0.001;
    const isSettledAfter = t >= 15.20;
    const bezel = theme === 'dark' ? 'rgba(255, 255, 255, 0.14)' : 'rgba(43, 46, 53, 0.16)';

    const colorMarkup = renderSceneLayer(palColor, 'col', cards, btnOutP, descInP, stepPs, routePs, routes, fullDims);
    const schMarkup = schW > 0.5 ? renderSceneLayer(palSch, 'sch', cards, btnOutP, descInP, stepPs, routePs, routes, dimsSch) : '';
    const hud = isExactBefore || isSettledAfter ? '' : schematicRedlineOverlay(t, cards, model.before.cards, routes, theme);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${appWidth}" height="${appHeight}" viewBox="-80 -48 ${appWidth + 160} ${appHeight + 96}" overflow="visible" font-family='${sans}'>` +
      `<defs>` +
        `<clipPath id="sch-clip"><rect x="${rounded(schLeft)}" y="0" width="${rounded(schW)}" height="${appHeight}"/></clipPath>` +
        `<pattern id="redHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">` +
          `<line x1="0" y1="0" x2="0" y2="8" stroke="rgba(200, 62, 59, 0.24)" stroke-width="1.4"/>` +
        `</pattern>` +
      `</defs>` +
      `<g clip-path="url(#app-viewport-col)">` +
        colorMarkup +
        (schW > 0.5 ? `<g clip-path="url(#sch-clip)">${schMarkup}</g>` : '') +
      `</g>` +
      box(0.5, 0.5, appWidth - 1, appHeight - 1, 16, 'none', bezel, 'stroke-width="1"') +
      hud +
      `</svg>`;
  }

  // Modes 1 & 2: minimal & annotated (14.8s, slower 3-beat progression)
  const palColor = paletteFor('color');
  const cards = model.after.cards.map((target, index) => {
    const source = model.before.cards[index];
    const p = easeInOutQuart(t, 2.20 + index * 0.16, 1.85);
    return {
      ...target,
      action: source.action,
      p,
      x: mix(source.x, target.x, p),
      y: mix(source.y, target.y, p),
      w: mix(source.w, target.w, p),
      h: mix(source.h, target.h, p),
      radius: mix(source.radius, target.radius, p)
    };
  });

  const btnOutP = easeOutCubic(t, 2.15, 0.80);
  const descInP = easeOutCubic(t, 3.30, 0.90);
  const stepPs = [0, 1, 2].map(i => spring(t, 6.25 + i * 0.24, 0.85, 0.04));
  const routePs = [0, 1].map(i => spring(t, 9.55 + i * 0.25, 0.88, 0.04));

  const isExactBefore = t <= 0.001;
  const isSettledAfter = t >= 12.35;
  const fullDims = { header: 1, topLink: 1, forkLink: 1, cards: [1, 1, 1, 1], badges: 1, routes: 1 };

  const interior = isExactBefore
    ? appChrome(palColor, 'std', 1) + links(model.before.cards, palColor, 1, 1) + model.before.cards.map(c => cardFace(c, 0, 0, 0, palColor)).join('')
    : renderSceneLayer(palColor, 'std', cards, btnOutP, descInP, stepPs, routePs, routes, fullDims);

  const hud = isExactBefore || isSettledAfter ? '' : blueprintOverlay(t, cards, model.before.cards, routes, theme, activeMode);
  const bezel = theme === 'light' ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.13)';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${appWidth}" height="${appHeight}" viewBox="-80 -48 ${appWidth + 160} ${appHeight + 96}" overflow="visible" font-family='${sans}'>` +
    `<g clip-path="url(#app-viewport-std)">${interior}</g>` +
    box(0.5, 0.5, appWidth - 1, appHeight - 1, 16, 'none', bezel, 'stroke-width="1"') +
    hud +
    `</svg>`;
}

export function cameraTransformAt(seconds, mode = 'minimal') {
  const activeMode = mode === 'annotated' || mode === 'schematic' ? mode : 'minimal';
  const totalDur = durationForMode(activeMode);
  const t = Math.max(0, Math.min(totalDur, seconds));
  if (activeMode === 'schematic') {
    const zoomIn = easeInOutCubic(t, 2.85, 1.30);
    const zoomOut = easeInOutCubic(t, 13.65, 1.15);
    const forkDrift = easeInOutCubic(t, 10.35, 0.90);
    const zoom = 1 + 0.065 * zoomIn * (1 - zoomOut);
    const shiftY = (-8 * zoomIn - 8 * forkDrift) * (1 - zoomOut);
    return { scale: rounded(baseScale * zoom), shiftY: rounded(shiftY) };
  }
  const zoomIn = easeInOutCubic(t, 1.65, 1.35);
  const zoomOut = easeInOutCubic(t, 11.45, 0.95);
  const forkDrift = easeInOutCubic(t, 9.00, 0.90);
  const zoom = 1 + 0.07 * zoomIn * (1 - zoomOut);
  const shiftY = (-10 * zoomIn - 8 * forkDrift) * (1 - zoomOut);
  return { scale: rounded(baseScale * zoom), shiftY: rounded(shiftY) };
}

export function stageStyles() {
  return `
    :root {
      --bg-base: #0a0f0d;
      --bg-glow: #172721;
      --dot-color: rgba(190, 235, 214, 0.13);
      --win-shadow: 0 36px 96px rgba(0, 0, 0, 0.68), 0 12px 30px rgba(0, 0, 0, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.05);
      --ui-bg: rgba(14, 21, 18, 0.78);
      --ui-border: rgba(190, 235, 214, 0.16);
      --ui-text: #e6f2ec;
    }
    [data-theme="light"] {
      --bg-base: #f2f4f2;
      --bg-glow: #ffffff;
      --dot-color: rgba(23, 54, 46, 0.10);
      --win-shadow: 0 32px 84px rgba(15, 23, 42, 0.14), 0 8px 22px rgba(15, 23, 42, 0.07);
      --ui-bg: rgba(255, 255, 255, 0.88);
      --ui-border: rgba(23, 54, 46, 0.14);
      --ui-text: #17362e;
    }
    [data-theme="paper"] {
      --bg-base: #efece5;
      --bg-glow: #f9f7f1;
      --dot-color: rgba(43, 46, 53, 0.12);
      --win-shadow: 0 28px 72px rgba(34, 32, 26, 0.14), 0 8px 20px rgba(34, 32, 26, 0.08);
      --ui-bg: rgba(250, 248, 242, 0.90);
      --ui-border: rgba(43, 46, 53, 0.14);
      --ui-text: #2a2d34;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; }
    body {
      background: var(--bg-base);
      color: var(--ui-text);
      font-family: ${sans};
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    body.preview { padding: 20px; gap: 14px; }
    .stage {
      position: relative;
      width: ${width}px;
      height: ${height}px;
      background: radial-gradient(ellipse 68% 64% at 50% 48%, var(--bg-glow) 0%, var(--bg-base) 78%);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    body.preview .stage {
      width: min(100%, calc((100svh - 108px) * 16 / 9));
      height: auto;
      aspect-ratio: 16 / 9;
      border-radius: 14px;
      border: 1px solid var(--ui-border);
    }
    .stage::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image: radial-gradient(circle, var(--dot-color) 1.05px, transparent 1.05px);
      background-size: 24px 24px;
      mask-image: radial-gradient(ellipse 84% 82% at 50% 50%, #000 45%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 84% 82% at 50% 50%, #000 45%, transparent 100%);
      pointer-events: none;
    }
    .camera {
      position: relative;
      width: ${appWidth}px;
      height: ${appHeight}px;
      transform-origin: center center;
      will-change: transform;
    }
    .app-shadow {
      position: absolute;
      inset: 0;
      border-radius: 16px;
      box-shadow: var(--win-shadow);
      pointer-events: none;
    }
    .scene-host {
      position: absolute;
      left: -80px;
      top: -48px;
      width: ${appWidth + 160}px;
      height: ${appHeight + 96}px;
    }
    .scene-host svg { display: block; width: 100%; height: 100%; overflow: visible; }
    .controls {
      display: flex;
      align-items: center;
      gap: 12px;
      width: min(100%, calc((100svh - 108px) * 16 / 9));
      padding: 10px 14px;
      border-radius: 12px;
      background: var(--ui-bg);
      border: 1px solid var(--ui-border);
      backdrop-filter: blur(12px);
    }
    body.export .controls { display: none; }
    button {
      appearance: none;
      border: 1px solid var(--ui-border);
      background: transparent;
      color: var(--ui-text);
      font: 600 13px/1 ${sans};
      padding: 8px 13px;
      border-radius: 8px;
      cursor: pointer;
    }
    button:hover { background: rgba(127, 180, 155, 0.12); }
    input[type="range"] { flex: 1; min-width: 0; accent-color: #4ea882; cursor: pointer; }
    output { width: 64px; text-align: right; font: 500 12px/1 ${mono}; opacity: 0.85; }
  `;
}

export function sourceSvg(state, after) {
  const pal = paletteFor('color');
  const cards = state.cards;
  const routes = state.routes || [];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${appWidth}" height="${appHeight}" viewBox="0 0 ${appWidth} ${appHeight}">` +
    `<g clip-path="url(#app-viewport-src)" font-family='${sans}'>` +
    appChrome(pal, 'src', 1) + links(cards, pal, 1, 1) + cards.map(c => cardFace(c, +after, +after, +after, pal)).join('') +
    (after ? cards.slice(1).map((c, i) => stepBadge(i + 1, c, 1, pal)).join('') : '') +
    (after ? routes.map((r, i) => routePill(r, cards[i + 2], 1, pal)).join('') : '') +
    `</g>${box(0.5, 0.5, appWidth - 1, appHeight - 1, 16, 'none', '#c7d0c2')}</svg>`;
}
