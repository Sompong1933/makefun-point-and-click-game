// Emberwick Light — the game's state: what Mara carries, what is open,
// what the lamp has had, and what Pip the cat remembers.
export const ITEMS = {
  key:     { id: 'key',     name: 'Brass Key',  glyph: '\u{1F511}' },
  oil:     { id: 'oil',     name: 'Oil Can',    glyph: '\u{1F6E2}' },
  matches: { id: 'matches', name: 'Matches',    glyph: '\u{1F525}' },
};

export function freshState() {
  return {
    // satchel contents, in the order they were picked up
    satchel: [],
    // which satchel item is selected for use (null = none)
    selected: null,
    // puzzle progress
    drawerOpen: false,
    lampOiled: false,
    lampLit: false,
    // the cat's memory: how many times Mara has petted him
    catPets: 0,
    // whether the victory card is showing
    won: false,
    // last hotspot the player used (for the dialogue follow-ups)
    lastUsed: null,
  };
}

// A shot preset rebuilds a state as if the player had played that far.
// The screenshots are real renders of the game in these states.
export function stateForShot(shot) {
  const s = freshState();
  if (shot === 'collect') {
    s.satchel = ['key', 'oil'];
  } else if (shot === 'drawer') {
    s.satchel = ['key', 'matches'];
    s.drawerOpen = true;
  } else if (shot === 'lit') {
    s.satchel = ['key', 'oil', 'matches'];
    s.drawerOpen = true;
    s.lampOiled = true;
    s.lampLit = true;
    s.won = true;
  }
  return s;
}

export function hasItem(state, id) {
  return state.satchel.includes(id);
}

export function takeItem(state, id) {
  if (!hasItem(state, id)) state.satchel.push(id);
}

export function removeItem(state, id) {
  state.satchel = state.satchel.filter((x) => x !== id);
  if (state.selected === id) state.selected = null;
}
