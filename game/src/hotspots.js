// Emberwick Light — the hotspots: what can be clicked, what it does,
// and what Mara (or Pip) says about it. The puzzle runs in order:
// key -> drawer -> matches -> oil -> lamp -> light.
import { hasItem, takeItem } from './state.js';
import { lineFor, catLine } from './dialogue.js';
import { playPickup, playUnlock, playPour, playStrike, playLit, playMeow } from './audio.js';

const NS = 'http://www.w3.org/2000/svg';

// Hotspot geometry in the scene's 1280x560 coordinates.
export const HOTSPOTS = [
  { id: 'key',     label: 'Brass Key',  cx: 340, cy: 155, r: 46 },
  { id: 'oil',     label: 'Oil Can',    cx: 458, cy: 165, r: 50 },
  { id: 'drawer',  label: 'Desk Drawer', cx: 460, cy: 431, r: 52 },
  { id: 'lamp',    label: 'The Great Lamp', cx: 940, cy: 310, r: 108 },
  { id: 'cat',     label: 'Pip the Cat', cx: 1000, cy: 460, r: 62 },
];

function ring(svg, hs, onClick) {
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'hotspot');
  g.setAttribute('data-hotspot', hs.id);
  g.setAttribute('tabindex', '0');
  g.setAttribute('role', 'button');
  g.setAttribute('aria-label', hs.label);
  const circle = document.createElementNS(NS, 'circle');
  circle.setAttribute('cx', hs.cx);
  circle.setAttribute('cy', hs.cy);
  circle.setAttribute('r', hs.r);
  circle.setAttribute('class', 'ring');
  const tag = document.createElement('text');
  tag.setAttribute('x', hs.cx);
  tag.setAttribute('y', hs.cy - hs.r - 8);
  tag.setAttribute('text-anchor', 'middle');
  tag.setAttribute('class', 'tag');
  tag.textContent = hs.label;
  // An invisible fat hit-area so small hotspots are easy to click.
  const hit = document.createElementNS(NS, 'circle');
  hit.setAttribute('cx', hs.cx);
  hit.setAttribute('cy', hs.cy);
  hit.setAttribute('r', hs.r + 6);
  hit.setAttribute('fill', 'transparent');
  g.append(hit, circle, tag);
  g.addEventListener('click', onClick);
  g.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); }
  });
  svg.appendChild(g);
  return g;
}

// Build the hotspot rings on the scene and return a map id -> element.
export function buildHotspots(svg, onUse) {
  const map = new Map();
  for (const hs of HOTSPOTS) {
    map.set(hs.id, ring(svg, hs, () => onUse(hs.id)));
  }
  return map;
}

// One use of a hotspot. Returns the dialogue [speaker, line] to show.
export function useHotspot(state, id, parts) {
  state.lastUsed = id;
  switch (id) {
    case 'key': {
      if (hasItem(state, 'key')) return lineFor(state, 'take-key');
      takeItem(state, 'key');
      playPickup();
      parts.keyG.style.opacity = 0;
      return lineFor(state, 'take-key');
    }
    case 'oil': {
      if (hasItem(state, 'oil')) return lineFor(state, 'take-oil');
      takeItem(state, 'oil');
      playPickup();
      parts.oilG.style.opacity = 0;
      return lineFor(state, 'take-oil');
    }
    case 'drawer': {
      if (state.drawerOpen) {
        if (hasItem(state, 'matches')) return lineFor(state, 'drawer-state');
        takeItem(state, 'matches');
        playPickup();
        parts.matchesG.style.opacity = 0;
        return lineFor(state, 'take-matches');
      }
      if (!hasItem(state, 'key')) return lineFor(state, 'drawer-locked');
      state.drawerOpen = true;
      playUnlock();
      parts.matchesG.style.opacity = 1;
      return lineFor(state, 'drawer-open');
    }
    case 'lamp': {
      if (state.lampLit) return lineFor(state, 'lamp-already-lit');
      // Using a selected satchel item on the lamp is the point-and-click way.
      if (state.selected === 'oil' && !state.lampOiled) {
        state.lampOiled = true;
        playPour();
        parts.sheen.style.opacity = 0.55;
        return lineFor(state, 'lamp-oiled');
      }
      if (state.selected === 'matches' && state.lampOiled) {
        state.lampLit = true;
        state.won = true;
        playStrike();
        setTimeout(playLit, 250);
        return lineFor(state, 'lamp-lit');
      }
      if (state.selected) return lineFor(state, 'use-wrong');
      if (!state.lampOiled) return lineFor(state, 'lamp-dry');
      return lineFor(state, 'lamp-no-flame');
    }
    case 'cat': {
      playMeow();
      const line = catLine(state);
      state.catPets += 1;
      return line;
    }
    default:
      return lineFor(state, 'start');
  }
}

// Keyboard order: Tab walks this list.
export function hotspotOrder() {
  return HOTSPOTS.map((h) => h.id);
}
