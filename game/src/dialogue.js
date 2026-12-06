// Emberwick Light — every line anyone says, and what Pip remembers.
// Mara speaks plainly; Pip answers in chirps that change with what happened.
export function lineFor(state, event) {
  switch (event) {
    case 'start':
      return ['Mara', 'Rain on the glass, dark in the lamp room, and a ship out there somewhere. The lamp has to burn tonight.'];
    case 'take-key':
      return ['Mara', 'The brass key, cold as the sea. The desk drawer has sulked locked for a week — this should sweeten it.'];
    case 'take-oil':
      return ['Mara', 'The oil can, still half full. A lamp with no oil is just a very tall paperweight.'];
    case 'drawer-locked':
      return ['Mara', 'Locked tight. The key on the wall hook would fit this — if I had it in hand.'];
    case 'drawer-open':
      return ['Mara', 'There — the drawer gives up its matches. Dry ones, for once. The storm can keep its rain.'];
    case 'take-matches':
      return ['Mara', 'Matches in the satchel. Now the lamp needs oil first, then a flame — in that order, unless I fancy a singed eyebrow.'];
    case 'lamp-dry':
      return ['Mara', 'The great lens sits dark and dry as bone. It needs oil before it will take a flame.'];
    case 'lamp-oiled':
      return ['Mara', 'Oil in the reservoir, glistening on the glass. One match, and the dark gets an argument.'];
    case 'lamp-no-flame':
      return ['Mara', 'Oiled and waiting — but a lamp is not lit by wishing. I need the matches from the drawer.'];
    case 'lamp-lit':
      return ['Mara', 'There she burns! The beam is out over the water — the Silver Gull will see us now.'];
    case 'lamp-already-lit':
      return ['Mara', 'She burns steady and gold. Let the storm do its worst; Emberwick is awake.'];
    case 'cat-first':
      return ['Pip', 'Mrrp? Pip blinks one slow eye open, unimpressed, then curls tighter. Cats do not do storms.'];
    case 'cat-again':
      return ['Pip', 'Mrrp. Pip has decided your boots are his now. He remembers the last keeper too — she also smelled of oil and rain.'];
    case 'cat-lit':
      return ['Pip', 'Prrrr. Pip purrs at the lamplight like a small engine, and for once he looks almost proud of you.'];
    case 'use-wrong':
      return ['Mara', 'That will not help here. The lamp wants oil, then a flame — everything in its proper order.'];
    case 'select-key':
      return ['Mara', 'Brass key in hand. Something locked is somewhere nearby, feeling nervous.'];
    case 'select-oil':
      return ['Mara', 'Oil can in hand. The lamp is the thirsty one.'];
    case 'select-matches':
      return ['Mara', 'A match between my fingers. One strike, one flame — if the lamp is oiled first.'];
    case 'collect':
      return ['Mara', 'Key in one pocket, oil in the other. The drawer still hides the matches — and the lamp still waits.'];
    case 'drawer-state':
      return ['Mara', 'Drawer open, matches in the satchel. Oil the lamp, then strike the match.'];
    default:
      return ['Mara', 'The storm presses on the glass. Best get on with it.'];
  }
}

// The cover-shot line: key and oil already in the satchel.
export function openingLineForShot(shot) {
  if (shot === 'collect') return lineFor({}, 'collect');
  if (shot === 'drawer') return lineFor({}, 'drawer-state');
  if (shot === 'lit') return lineFor({}, 'lamp-lit');
  return lineFor({}, 'start');
}

export function speakerName(state, event) {
  return lineFor(state, event)[0];
}

export function hasItemLine(state, id) {
  return lineFor(state, 'take-' + id);
}

export function catLine(state) {
  if (state.lampLit) return lineFor(state, 'cat-lit');
  if (state.catPets === 0) return lineFor(state, 'cat-first');
  return lineFor(state, 'cat-again');
}
