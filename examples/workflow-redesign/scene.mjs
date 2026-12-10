export const width = 1920;
export const height = 1080;
export const duration = 12.0;
export const appWidth = 1120;
export const appHeight = 590;
export const baseScale = 1.28;

const dark = '#17362e';
const ink = '#1f342d';
const line = '#8ea897';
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

const spring = (t, start, dur = 0.68, overshoot = 0.04) => {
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

function cardFace(card, morphP, btnOutP, descInP) {
  const { id, x, y, w, h, radius, title, action, description } = card;
  const textX = x + 63;
  const titleY = y + mix(action ? 32 : 44, 27, morphP);
  const markY = y + mix(action ? 17 : 20, 14, morphP);
  const actionOpacity = clamp01(1 - btnOutP);
  const btnScale = mix(1, 0.88, btnOutP);
  const actionButton = action && actionOpacity > 0.005 ? group(
    box(textX, titleY + 13, 78, 25, 6, '#eef2ea') +
    text(textX + 39, titleY + 30, action, 12, dark, 600, 'text-anchor="middle"'),
    actionOpacity,
    `translate(${rounded(textX * (1 - btnScale))} ${rounded((titleY + 13) * (1 - btnScale))}) scale(${rounded(btnScale)})`
  ) : '';

  const descY = y + mix(51, 45, descInP);
  return `<g data-card="${id}">` +
    box(x, y, w, h, radius, '#fffefa', '#cbd6c8', 'stroke-width="1" data-role="surface"') +
    box(x + 16, markY, 34, 34, 8, '#e9f2e7') +
    group(path(icons[id], '#2c5f4e', 1.7), 1, `translate(${rounded(x + 23)} ${rounded(markY + 7)})`) +
    text(textX, titleY, title, 16, ink, 700, 'letter-spacing="-0.01em" data-role="title"') +
    (description && descInP > 0.005
      ? group(text(textX, descY, description, 12.2, '#4c6153', 400, 'data-role="description"'), descInP)
      : '') +
    actionButton +
    `<text x="${rounded(x + w - 27)}" y="${rounded(titleY)}" font-size="16" font-weight="700" fill="#536759">···</text></g>`;
}

function appChrome() {
  const panel = box(0, 0, appWidth, appHeight, 16, '#f5f6ef');
  return `<defs>` +
    `<pattern id="app-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="#dce4d8"/></pattern>` +
    `<clipPath id="app-viewport"><rect width="${appWidth}" height="${appHeight}" rx="16"/></clipPath>` +
    `</defs>` +
    panel +
    box(0, 64, appWidth, appHeight - 64, 0, 'url(#app-dots)') +
    box(0, 0, appWidth, 65, 0, '#fffefa') +
    path(`M0 64H${appWidth}`, '#d8e1d6', 1) +
    box(20, 17, 31, 31, 9, dark) +
    path('M28 37l8-11h6l-8 11z', '#eff8dc', 1.7) +
    text(62, 39, 'Relay', 19, dark, 700, 'letter-spacing="-0.02em"') +
    path('M125 20V45', '#d8e1d6', 1) +
    text(146, 39, 'Release approval', 16, ink, 600, 'letter-spacing="-0.01em"') +
    box(294, 20, 51, 25, 12, '#eef2e9') +
    text(320, 37, 'Draft', 12, '#506953', 600, 'text-anchor="middle"') +
    box(960, 15, 137, 35, 8, dark) +
    text(1029, 37, 'Publish workflow', 13, '#fffefa', 600, 'text-anchor="middle"');
}

function links(cards) {
  const [trigger, review, left, right] = cards;
  const trunk = center(review);
  const forkY = (bottom(review) + left.y) / 2;
  return path(
    `M${rounded(center(trigger))} ${rounded(bottom(trigger))}V${rounded(review.y)} ` +
    `M${rounded(trunk)} ${rounded(bottom(review))}V${rounded(forkY)} ` +
    `M${rounded(center(left))} ${rounded(left.y)}V${rounded(forkY + 8)}` +
    `Q${rounded(center(left))} ${rounded(forkY)} ${rounded(center(left) + 8)} ${rounded(forkY)}` +
    `H${rounded(center(right) - 8)}` +
    `Q${rounded(center(right))} ${rounded(forkY)} ${rounded(center(right))} ${rounded(forkY + 8)}` +
    `V${rounded(right.y)}`,
    line,
    1.75
  );
}

function stepBadge(number, card, p) {
  if (p <= 0.005) return '';
  const cx = card.x - 31;
  const cy = card.y + 30;
  const scale = mix(0.76, 1, p);
  const dx = mix(-10, 0, p);
  return group(
    box(card.x - 46 + dx, card.y + 15, 30, 30, 8, '#e1efdd', '#a8bea7', 'stroke-width="1"') +
    text(card.x - 31 + dx, card.y + 35, number, 14, dark, 700, 'text-anchor="middle"'),
    clamp01(p * 1.4),
    `translate(${rounded(cx * (1 - scale))} ${rounded(cy * (1 - scale))}) scale(${rounded(scale)})`
  );
}

function routePill(route, card, p) {
  if (p <= 0.005) return '';
  const cx = center(card);
  const cy = card.y - 30.5;
  const scale = mix(0.84, 1, p);
  const dy = mix(6, 0, p);
  return group(
    `<g data-route="${card.id}">` +
    box(cx - route.w / 2, card.y - 43 + dy, route.w, 25, 12, '#e0edde', '#a7bea7', 'stroke-width="1"') +
    text(cx, card.y - 26 + dy, route.title, 12, dark, 600, 'text-anchor="middle"') +
    '</g>',
    clamp01(p * 1.4),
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

function blueprintOverlay(t, cards, beforeCards, routes, theme) {
  const outerAlpha = envelope(t, 1.40, 1.75, 9.20, 9.85);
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

  // Beat 1: Card reflow Cue -> Morph (with Before-bounds ghost outlines) -> Absorb
  const beat1Alpha = envelope(t, 1.42, 1.72, 4.10, 4.55);
  const ghostAlpha = envelope(t, 1.75, 1.98, 3.25, 3.68);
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
    beat1Hud = group(centerGuide + ghosts + cardFrames + caliper, beat1Alpha);
  }

  // Beat 2: Step badge Cue (animated rail draw) -> Staggered Entrance -> Absorb
  const beat2Alpha = envelope(t, 4.55, 4.82, 6.70, 7.15);
  let beat2Hud = '';
  if (beat2Alpha > 0.005) {
    const [, review, ship, revise] = cards;
    const railDraw = easeOutCubic(t, 4.55, 0.40);
    const yTop = review.y - 14;
    const yBot = mix(yTop, ship.y + 62, railDraw);
    const rail = path(`M${review.x - 31} ${yTop}V${yBot}`, accentColor, 1, 'stroke-dasharray="4 4" opacity="0.52"');
    const badgeAlpha = easeOutCubic(t, 4.92, 0.25);
    const badgeBoxes = badgeAlpha > 0.005 ? group(
      [review, ship, revise].map(c =>
        cornerBrackets(c.x - 46, c.y + 15, 30, 30, accentColor, 3.5, 5.5, 1.15)
      ).join('') +
      hGapTick(review.x - 16, review.x, review.y + 55, '16', accentColor),
      badgeAlpha
    ) : '';
    beat2Hud = group(rail + badgeBoxes, beat2Alpha);
  }

  // Beat 3: Branch pills Cue (animated fork rail) -> Entrance -> Absorb
  const beat3Alpha = envelope(t, 7.15, 7.42, 9.18, 9.65);
  let beat3Hud = '';
  if (beat3Alpha > 0.005) {
    const [, review, ship, revise] = cards;
    const hDraw = easeOutCubic(t, 7.15, 0.40);
    const cxMid = center(review);
    const yMid = ship.y - 30.5;
    const xL = mix(cxMid, center(ship) - 70, hDraw);
    const xR = mix(cxMid, center(revise) + 84, hDraw);
    const hRail = path(`M${xL} ${yMid}H${xR}`, accentColor, 1, 'stroke-dasharray="4 4" opacity="0.52"');
    const pillAlpha = easeOutCubic(t, 7.52, 0.25);
    const pillBrackets = pillAlpha > 0.005 ? group(
      routes.map((route, i) => {
        const c = cards[i + 2];
        return cornerBrackets(center(c) - route.w / 2, c.y - 43, route.w, 25, accentColor, 3.5, 5.5, 1.15);
      }).join(''),
      pillAlpha
    ) : '';
    beat3Hud = group(hRail + pillBrackets, beat3Alpha);
  }

  return outerHud + beat1Hud + beat2Hud + beat3Hud;
}

export function renderAppSvg(seconds, model, theme = 'dark') {
  const t = Math.max(0, Math.min(duration, seconds));
  const cards = model.after.cards.map((target, index) => {
    const source = model.before.cards[index];
    const p = easeInOutQuart(t, 1.80 + index * 0.11, 1.40);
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

  const btnOutP = easeOutCubic(t, 1.75, 0.62);
  const descInP = easeOutCubic(t, 2.60, 0.75);
  const stepPs = [0, 1, 2].map(i => spring(t, 4.95 + i * 0.18, 0.68, 0.04));
  const routePs = [0, 1].map(i => spring(t, 7.55 + i * 0.20, 0.72, 0.04));
  const routes = model.after.routes;

  const isExactBefore = t <= 0.001;
  const isSettledAfter = t >= 9.85;

  const interior = isExactBefore
    ? appChrome() + links(model.before.cards) + model.before.cards.map(c => cardFace(c, 0, 0, 0)).join('')
    : appChrome() +
      links(cards) +
      cards.map(c => cardFace(c, c.p, btnOutP, descInP)).join('') +
      cards.slice(1).map((c, i) => stepBadge(i + 1, c, stepPs[i])).join('') +
      routes.map((r, i) => routePill(r, cards[i + 2], routePs[i])).join('');

  const hud = isExactBefore || isSettledAfter ? '' : blueprintOverlay(t, cards, model.before.cards, routes, theme);
  const bezel = theme === 'light' ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.13)';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${appWidth}" height="${appHeight}" viewBox="-80 -48 ${appWidth + 160} ${appHeight + 96}" overflow="visible" font-family='${sans}'>` +
    `<g clip-path="url(#app-viewport)">${interior}</g>` +
    box(0.5, 0.5, appWidth - 1, appHeight - 1, 16, 'none', bezel, 'stroke-width="1"') +
    hud +
    `</svg>`;
}

export function cameraTransformAt(seconds) {
  const t = Math.max(0, Math.min(duration, seconds));
  const zoomIn = easeInOutCubic(t, 1.35, 1.15);
  const zoomOut = easeInOutCubic(t, 9.05, 0.85);
  const forkDrift = easeInOutCubic(t, 7.10, 0.75);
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
  const cards = state.cards;
  const routes = state.routes || [];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${appWidth}" height="${appHeight}" viewBox="0 0 ${appWidth} ${appHeight}">` +
    `<g clip-path="url(#app-viewport)" font-family='${sans}'>` +
    appChrome() + links(cards) + cards.map(c => cardFace(c, +after, +after, +after)).join('') +
    (after ? cards.slice(1).map((c, i) => stepBadge(i + 1, c, 1)).join('') : '') +
    (after ? routes.map((r, i) => routePill(r, cards[i + 2], 1)).join('') : '') +
    `</g>${box(0.5, 0.5, appWidth - 1, appHeight - 1, 16, 'none', '#c7d0c2')}</svg>`;
}
