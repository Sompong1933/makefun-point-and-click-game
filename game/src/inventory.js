// Emberwick Light — the satchel strip: three slots, click to pick an item
// up for use, click again to put it back. The strip always shows, even empty.
import { ITEMS } from './state.js';

const SLOTS = 3;

export function renderInventory(slotsEl, state, onSelect) {
  slotsEl.innerHTML = '';
  for (let i = 0; i < SLOTS; i++) {
    const id = state.satchel[i];
    const slot = document.createElement('div');
    slot.className = 'slot' + (id ? '' : ' empty') + (id && state.selected === id ? ' selected' : '');
    slot.setAttribute('role', 'option');
    if (id) {
      const item = ITEMS[id];
      slot.setAttribute('aria-selected', state.selected === id ? 'true' : 'false');
      slot.title = `${item.name} — click to use`;
      const glyph = document.createElement('span');
      glyph.className = 'glyph';
      glyph.textContent = item.glyph;
      const name = document.createElement('span');
      name.textContent = item.name;
      slot.append(glyph, name);
      slot.addEventListener('click', () => onSelect(id));
    } else {
      slot.title = 'Empty pocket';
      const dash = document.createElement('span');
      dash.className = 'glyph';
      dash.textContent = '·';
      slot.append(dash);
    }
    slotsEl.appendChild(slot);
  }
}
