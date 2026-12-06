// Emberwick Light — boot and wiring: paints the scene, builds the
// hotspots, keeps the dialogue, satchel and lamp in step with the state,
// and answers the keyboard. A ?shot= preset jumps to a story beat so the
// screenshots are true renders of the game in that state.
import { freshState, stateForShot, ITEMS } from './state.js';
import { paintScene } from './scene.js';
import { buildHotspots, useHotspot, hotspotOrder } from './hotspots.js';
import { lineFor, openingLineForShot } from './dialogue.js';
import { renderInventory } from './inventory.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot') || 'start';
const state = stateForShot(shot);

const svg = document.getElementById('scene');
const parts = paintScene(svg);
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const slotsEl = document.getElementById('slots');
const beamEl = document.getElementById('beam');
const victoryEl = document.getElementById('victory');
const objectiveEl = document.getElementById('objective');

function say(speaker, line) {
  speakerEl.textContent = speaker;
  lineEl.textContent = line;
}

// Show or hide scene art to match the state: taken things leave the wall,
// the drawer opens, oil sheens the lens, the flame and beam come alive.
function syncScene() {
  parts.keyG.style.opacity = state.satchel.includes('key') ? 0 : 1;
  parts.oilG.style.opacity = state.satchel.includes('oil') ? 0 : 1;
  parts.matchesG.style.opacity = state.drawerOpen && !state.satchel.includes('matches') ? 1 : 0;
  parts.sheen.style.opacity = state.lampOiled ? 0.55 : 0;
  document.getElementById('lamp-flame').classList.toggle('lit', state.lampLit);
  document.getElementById('lamp-glow').classList.toggle('lit', state.lampLit);
  beamEl.classList.toggle('on', state.lampLit);
  victoryEl.hidden = !state.won;
  objectiveEl.textContent = state.lampLit
    ? 'The light is back — the Silver Gull is safe. Thank you for keeping the watch.'
    : state.lampOiled
      ? 'The lamp is oiled. Strike a match and give the night its light back.'
      : 'The lamp is out, and a ship is coming through the storm. Light the lamp.';
  // Done hotspots dim their rings so the eye goes to what is left.
  for (const [id, el] of hotspotEls) {
    const done = (id === 'key' && state.satchel.includes('key'))
      || (id === 'oil' && state.satchel.includes('oil'))
      || (id === 'drawer' && state.drawerOpen && state.satchel.includes('matches'))
      || (id === 'lamp' && state.lampLit);
    el.classList.toggle('done', done);
  }
}

function renderAll() {
  syncScene();
  renderInventory(slotsEl, state, onSelectItem);
}

function onSelectItem(id) {
  state.selected = state.selected === id ? null : id;
  if (state.selected) {
    const [speaker, line] = lineFor(state, 'select-' + id);
    say(speaker, line);
  }
  renderAll();
}

function onUseHotspot(id) {
  const [speaker, line] = useHotspot(state, id, parts);
  say(speaker, line);
  renderAll();
}

const hotspotEls = buildHotspots(svg, onUseHotspot);

// Keyboard: Tab cycles the hotspots, Enter uses the focused one,
// 1-3 picks a satchel item, Escape puts the item back.
let kbIndex = -1;
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const order = hotspotOrder();
    kbIndex = (kbIndex + (e.shiftKey ? order.length - 1 : 1)) % order.length;
    for (const el of hotspotEls.values()) el.classList.remove('kb-focus');
    const el = hotspotEls.get(order[kbIndex]);
    el.classList.add('kb-focus');
    el.focus();
  } else if (e.key >= '1' && e.key <= '3') {
    const id = state.satchel[Number(e.key) - 1];
    if (id) onSelectItem(id);
  } else if (e.key === 'Escape') {
    state.selected = null;
    renderAll();
  }
});

document.getElementById('again').addEventListener('click', () => {
  Object.assign(state, freshState());
  say(...lineFor(state, 'start'));
  renderAll();
});

// Opening line: the shot presets open mid-story, so they say their own line.
const [speaker, line] = openingLineForShot(shot);
say(speaker, line);
renderAll();

// Tell the screenshot tool the scene is painted and settled.
requestAnimationFrame(() => {
  setTimeout(() => { window.__shotReady = true; }, 350);
});
