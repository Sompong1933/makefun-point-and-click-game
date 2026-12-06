// Emberwick Light — the painted scene: one SVG of the lamp room at dusk.
// Sky, storm sea, the great Fresnel lens, Mara the keeper, and Pip the cat.
// Everything here is drawn by hand in SVG; no image files, no network.
const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, parent = null) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
}

// A soft, painterly blob: several overlapping ellipses of near colours.
function blob(parent, cx, cy, rx, ry, colors) {
  colors.forEach(([c, o, dx, dy, r]) => {
    el('ellipse', { cx: cx + dx, cy: cy + dy, rx: rx * r, ry: ry * r, fill: c, opacity: o }, parent);
  });
}

export function paintScene(svg) {
  // ---- defs: dusk sky, sea, wood, brass, glass ----
  const defs = el('defs', {}, svg);
  const sky = el('linearGradient', { id: 'sky', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#1b2145' }, sky);
  el('stop', { offset: '55%', 'stop-color': '#4a3560' }, sky);
  el('stop', { offset: '82%', 'stop-color': '#b25a3a' }, sky);
  el('stop', { offset: '100%', 'stop-color': '#e08a4a' }, sky);
  const sea = el('linearGradient', { id: 'sea', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#274b5e' }, sea);
  el('stop', { offset: '100%', 'stop-color': '#0e2434' }, sea);
  const wood = el('linearGradient', { id: 'wood', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#7a5a34' }, wood);
  el('stop', { offset: '100%', 'stop-color': '#4a3419' }, wood);
  const brass = el('linearGradient', { id: 'brass', x1: '0', y1: '0', x2: '1', y2: '1' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#ffe1a0' }, brass);
  el('stop', { offset: '50%', 'stop-color': '#c9973f' }, brass);
  el('stop', { offset: '100%', 'stop-color': '#7a5a1d' }, brass);
  const glass = el('radialGradient', { id: 'glass', cx: '.5', cy: '.4', r: '.7' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#9fb8c8' }, glass);
  el('stop', { offset: '60%', 'stop-color': '#4a6a80' }, glass);
  el('stop', { offset: '100%', 'stop-color': '#22384a' }, glass);
  const glow = el('radialGradient', { id: 'glow', cx: '.5', cy: '.5', r: '.5' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#ffe9a8', 'stop-opacity': '.95' }, glow);
  el('stop', { offset: '45%', 'stop-color': '#ffb84d', 'stop-opacity': '.55' }, glow);
  el('stop', { offset: '100%', 'stop-color': '#ff9a2a', 'stop-opacity': '0' }, glow);

  // ---- room walls and floor ----
  el('rect', { x: 0, y: 0, width: 1280, height: 560, fill: '#2c2118' }, svg);
  el('rect', { x: 0, y: 0, width: 1280, height: 60, fill: '#241a12' }, svg);
  el('rect', { x: 0, y: 500, width: 1280, height: 60, fill: '#3a2a18' }, svg);
  for (let x = 0; x < 1280; x += 90) {
    el('line', { x1: x, y1: 500, x2: x, y2: 560, stroke: '#2c1f10', 'stroke-width': 2 }, svg);
  }

  // ---- arched window: the storm outside ----
  const win = el('g', {}, svg);
  el('path', { d: 'M60 500 L60 180 Q60 90 170 90 Q280 90 280 180 L280 500 Z', fill: 'url(#sky)', stroke: '#120d08', 'stroke-width': 10 }, win);
  // moon and stars
  el('circle', { cx: 225, cy: 140, r: 22, fill: '#f4ead0', opacity: .9 }, win);
  el('circle', { cx: 217, cy: 134, r: 5, fill: '#d8c9a4', opacity: .8 }, win);
  el('circle', { cx: 232, cy: 148, r: 4, fill: '#d8c9a4', opacity: .8 }, win);
  [[100, 130], [150, 105], [250, 115], [120, 200], [200, 180], [90, 260]].forEach(([x, y]) => {
    el('circle', { cx: x, cy: y, r: 2.4, fill: '#fff8dd' }, win);
  });
  // the sea through the window, with the ship
  el('path', { d: 'M60 330 Q170 300 280 330 L280 500 L60 500 Z', fill: 'url(#sea)' }, win);
  const seaLines = el('g', { class: 'sea-line' }, win);
  [[350, 90, 250], [380, 130, 210], [415, 100, 240], [450, 150, 190]].forEach(([y, x1, x2]) => {
    el('path', { d: `M${x1} ${y} Q170 ${y - 8} ${x2} ${y}`, fill: 'none', stroke: '#7fb2c8', 'stroke-width': 3, opacity: .6 }, seaLines);
  });
  // the Silver Gull, far out, riding the swell
  const ship = el('g', { transform: 'translate(150 372)' }, win);
  el('path', { d: 'M-28 0 L28 0 L20 12 L-20 12 Z', fill: '#1a1210' }, ship);
  el('rect', { x: -3, y: -22, width: 5, height: 22, fill: '#1a1210' }, ship);
  el('circle', { cx: 0, cy: -26, r: 4, fill: '#ffd97a' }, ship);
  el('circle', { cx: -14, cy: -4, r: 2.5, fill: '#ffd97a' }, ship);
  el('circle', { cx: 12, cy: -4, r: 2.5, fill: '#ffd97a' }, ship);
  // rain on the glass
  const rain = el('g', {}, win);
  [[95, 130], [130, 110], [165, 150], [200, 120], [235, 160], [255, 200], [110, 240], [180, 260]].forEach(([x, y], i) => {
    el('line', { x1: x, y1: y, x2: x - 6, y2: y + 22, class: 'rain', style: `animation-delay: ${i * 0.13}s` }, rain);
  });
  // window frame bars
  el('line', { x1: 170, y1: 90, x2: 170, y2: 500, stroke: '#120d08', 'stroke-width': 8 }, win);
  el('line', { x1: 60, y1: 300, x2: 280, y2: 300, stroke: '#120d08', 'stroke-width': 8 }, win);

  // ---- a framed chart of the coast, and a wall sconce, to warm the wall ----
  const chart = el('g', { transform: 'translate(600 92)' }, svg);
  el('rect', { x: 0, y: 0, width: 150, height: 96, fill: '#e8d9b0', stroke: '#3a2a18', 'stroke-width': 6 }, chart);
  el('path', { d: 'M10 70 Q40 50 70 62 T140 54 L140 86 L10 86 Z', fill: '#7fa8b8', stroke: '#4a6a80', 'stroke-width': 2 }, chart);
  el('path', { d: 'M20 30 L20 62 M20 34 L44 44 L20 52 M20 34 L44 44', fill: 'none', stroke: '#2c1f10', 'stroke-width': 2 }, chart);
  el('circle', { cx: 118, cy: 28, r: 10, fill: 'none', stroke: '#a33b2e', 'stroke-width': 2 }, chart);
  el('text', { x: 75, y: 18, 'text-anchor': 'middle', 'font-size': 11, fill: '#2c1f10', 'font-family': 'Georgia, serif', 'font-style': 'italic' }, chart).textContent = 'Emberwick Coast';
  const sconce = el('g', { transform: 'translate(1180 110)' }, svg);
  el('rect', { x: -8, y: 0, width: 16, height: 44, fill: '#2c1f10' }, sconce);
  el('rect', { x: -4, y: -22, width: 8, height: 24, fill: '#e8d9b0' }, sconce);
  el('path', { d: 'M0 -34 C6 -24 5 -14 0 -10 C-5 -14 -6 -24 0 -34 Z', fill: '#ffcf6e' }, sconce);
  el('circle', { cx: 0, cy: -18, r: 16, fill: '#ffcf6e', opacity: .18 }, sconce);

  // ---- wall hook with the brass key ----
  el('path', { d: 'M330 120 q10 0 10 12', fill: 'none', stroke: '#c9973f', 'stroke-width': 5 }, svg);
  const keyG = el('g', { id: 'art-key', transform: 'translate(340 132)' }, svg);
  el('circle', { cx: 0, cy: 0, r: 11, fill: 'none', stroke: 'url(#brass)', 'stroke-width': 6 }, keyG);
  el('line', { x1: 0, y1: 10, x2: 0, y2: 44, stroke: 'url(#brass)', 'stroke-width': 6 }, keyG);
  el('line', { x1: 0, y1: 34, x2: 12, y2: 34, stroke: 'url(#brass)', 'stroke-width': 5 }, keyG);
  el('line', { x1: 0, y1: 44, x2: 10, y2: 44, stroke: 'url(#brass)', 'stroke-width': 5 }, keyG);

  // ---- shelf with the oil can ----
  el('rect', { x: 380, y: 210, width: 170, height: 12, fill: 'url(#wood)', stroke: '#120d08', 'stroke-width': 2 }, svg);
  const oilG = el('g', { id: 'art-oil', transform: 'translate(430 130)' }, svg);
  el('path', { d: 'M0 80 L0 30 Q0 18 14 18 L34 18 Q48 18 48 30 L48 80 Z', fill: '#8a6a2a', stroke: '#2c1f10', 'stroke-width': 3 }, oilG);
  el('path', { d: 'M48 34 L74 8 L80 14 L56 40 Z', fill: '#6e541f', stroke: '#2c1f10', 'stroke-width': 3 }, oilG);
  el('rect', { x: 16, y: 8, width: 16, height: 12, fill: '#5c4718', stroke: '#2c1f10', 'stroke-width': 2 }, oilG);
  el('circle', { cx: 24, cy: 50, r: 9, fill: '#3a2c0e', stroke: '#c9973f', 'stroke-width': 2 }, oilG);

  // ---- desk with the drawer ----
  el('rect', { x: 330, y: 380, width: 260, height: 16, fill: 'url(#wood)', stroke: '#120d08', 'stroke-width': 2 }, svg);
  el('rect', { x: 350, y: 396, width: 14, height: 104, fill: '#3a2a18' }, svg);
  el('rect', { x: 556, y: 396, width: 14, height: 104, fill: '#3a2a18' }, svg);
  const drawerG = el('g', { id: 'art-drawer' }, svg);
  el('rect', { x: 380, y: 402, width: 160, height: 58, fill: '#6b4c26', stroke: '#120d08', 'stroke-width': 3 }, drawerG);
  el('rect', { x: 446, y: 426, width: 28, height: 10, rx: 5, fill: 'url(#brass)', stroke: '#2c1f10', 'stroke-width': 2 }, drawerG);
  el('circle', { cx: 530, cy: 431, r: 5, fill: '#2c1f10' }, drawerG);
  // matches peek out once the drawer is open
  const matchesG = el('g', { id: 'art-matches', transform: 'translate(400 408)', opacity: 0 }, svg);
  el('rect', { x: 0, y: 0, width: 60, height: 34, rx: 4, fill: '#a33b2e', stroke: '#2c1f10', 'stroke-width': 2 }, matchesG);
  el('rect', { x: 0, y: 0, width: 60, height: 10, rx: 4, fill: '#d8c9a4' }, matchesG);
  for (let i = 0; i < 4; i++) {
    el('line', { x1: 10 + i * 13, y1: 16, x2: 10 + i * 13, y2: 30, stroke: '#e8d9b0', 'stroke-width': 4 }, matchesG);
    el('circle', { cx: 10 + i * 13, cy: 14, r: 3, fill: '#e05a2a' }, matchesG);
  }

  // ---- Pip the cat, asleep on the desk ----
  const cat = el('g', { id: 'art-cat', transform: 'translate(960 430)' }, svg);
  blob(cat, 40, 30, 46, 24, [['#c97b2e', 1, 0, 0, 1], ['#e09a4a', .8, -8, -6, .7], ['#8a4d16', .7, 10, 8, .6]]);
  el('circle', { cx: 78, cy: 14, r: 20, fill: '#c97b2e' }, cat);
  el('path', { d: 'M64 0 L60 -16 L74 -6 Z M86 0 L92 -16 L98 -4 Z', fill: '#c97b2e', stroke: '#7a4410', 'stroke-width': 2 }, cat);
  el('path', { d: 'M70 12 q4 3 8 0 M84 12 q4 3 8 0', fill: 'none', stroke: '#2c1f10', 'stroke-width': 2 }, cat);
  el('circle', { cx: 74, cy: 8, r: 2, fill: '#2c1f10' }, cat);
  el('circle', { cx: 88, cy: 8, r: 2, fill: '#2c1f10' }, cat);
  el('path', { d: 'M-6 40 Q-40 46 -30 18', fill: 'none', stroke: '#c97b2e', 'stroke-width': 12, 'stroke-linecap': 'round', class: 'cat-tail' }, cat);

  // ---- Mara the keeper, by the lamp ----
  const mara = el('g', { id: 'art-mara', transform: 'translate(620 190)' }, svg);
  // teal cloak, painted in overlapping strokes
  el('path', { d: 'M60 300 L20 150 Q18 120 40 105 L58 60 L66 40 L74 60 L92 105 Q114 120 112 150 L132 300 Z', fill: '#2e6b6a', stroke: '#123a39', 'stroke-width': 3 }, mara);
  el('path', { d: 'M60 300 L34 160 Q60 140 96 160 L104 300 Z', fill: '#3a8a86', opacity: .7 }, mara);
  // amber scarf
  el('path', { d: 'M52 78 Q66 66 82 78 L78 96 Q66 88 56 96 Z', fill: '#e09a2a', stroke: '#7a4d12', 'stroke-width': 2 }, mara);
  // hood and face
  el('circle', { cx: 66, cy: 48, r: 26, fill: '#2e6b6a', stroke: '#123a39', 'stroke-width': 3 }, mara);
  el('circle', { cx: 66, cy: 52, r: 17, fill: '#e8c39a' }, mara);
  el('circle', { cx: 60, cy: 50, r: 2, fill: '#201408' }, mara);
  el('circle', { cx: 73, cy: 50, r: 2, fill: '#201408' }, mara);
  el('path', { d: 'M60 60 q6 4 12 0', fill: 'none', stroke: '#7a4d12', 'stroke-width': 2 }, mara);
  // her small hand lantern, warm
  const lan = el('g', { transform: 'translate(118 210)' }, mara);
  el('rect', { x: -10, y: -16, width: 20, height: 30, rx: 4, fill: '#ffd97a', stroke: '#2c1f10', 'stroke-width': 2 }, lan);
  el('circle', { cx: 0, cy: -1, r: 7, fill: '#fff3c4' }, lan);
  el('rect', { x: -12, y: -20, width: 24, height: 5, rx: 2, fill: '#2c1f10' }, lan);
  // arm reaching to the lantern
  el('path', { d: 'M96 130 Q118 170 116 200', fill: 'none', stroke: '#2e6b6a', 'stroke-width': 14, 'stroke-linecap': 'round' }, mara);

  // ---- the great Fresnel lens on its pedestal ----
  const lamp = el('g', { id: 'art-lamp', transform: 'translate(830 120)' }, svg);
  el('circle', { cx: 110, cy: 330, r: 150, fill: 'url(#glow)', class: 'lamp-glow', id: 'lamp-glow' }, lamp);
  el('rect', { x: 40, y: 330, width: 140, height: 50, fill: '#3a2a18', stroke: '#120d08', 'stroke-width': 3 }, lamp);
  el('rect', { x: 95, y: 280, width: 30, height: 52, fill: 'url(#brass)', stroke: '#2c1f10', 'stroke-width': 2 }, lamp);
  // the glass: stacked lens rings
  el('circle', { cx: 110, cy: 190, r: 92, fill: 'url(#glass)', stroke: '#120d08', 'stroke-width': 6 }, lamp);
  for (let r = 74; r >= 20; r -= 18) {
    el('circle', { cx: 110, cy: 190, r, fill: 'none', stroke: '#9fb8c8', 'stroke-width': 3, opacity: .55 }, lamp);
  }
  el('line', { x1: 110, y1: 98, x2: 110, y2: 282, stroke: '#9fb8c8', 'stroke-width': 3, opacity: .55 }, lamp);
  el('line', { x1: 18, y1: 190, x2: 202, y2: 190, stroke: '#9fb8c8', 'stroke-width': 3, opacity: .55 }, lamp);
  // the wick and flame: the translate lives on the outer group so the
  // flicker animation on the inner group never moves the flame itself
  el('rect', { x: 104, y: 210, width: 12, height: 26, fill: '#2c1f10' }, lamp);
  const flameWrap = el('g', { transform: 'translate(110 196)' }, lamp);
  const flame = el('g', { id: 'lamp-flame', class: 'flame' }, flameWrap);
  el('path', { d: 'M0 -26 C12 -10 10 8 0 14 C-10 8 -12 -10 0 -26 Z', fill: '#ffcf6e', stroke: '#e07a1a', 'stroke-width': 2 }, flame);
  el('path', { d: 'M0 -12 C6 -4 5 6 0 9 C-5 6 -6 -4 0 -12 Z', fill: '#fff3c4' }, flame);
  // brass cap
  el('path', { d: 'M60 108 Q110 70 160 108 L160 118 L60 118 Z', fill: 'url(#brass)', stroke: '#2c1f10', 'stroke-width': 3 }, lamp);

  // oil sheen on the lens once oiled
  const sheen = el('ellipse', { id: 'lamp-sheen', cx: 940, cy: 280, rx: 60, ry: 34, fill: '#8a6a2a', opacity: 0, transform: 'rotate(-18 940 280)' }, svg);

  return { keyG, oilG, drawerG, matchesG, cat, mara, lamp, sheen };
}
