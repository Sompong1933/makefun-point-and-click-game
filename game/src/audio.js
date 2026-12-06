// Emberwick Light — small sounds, made with the Web Audio oscillator:
// no audio files, no network, and nothing plays until the player acts.
let ctx = null;

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.12, when = 0) {
  try {
    const ac = audio();
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, ac.currentTime + when);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + when + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(ac.currentTime + when);
    osc.stop(ac.currentTime + when + dur + 0.05);
  } catch {
    // Silence is fine: a quiet game still plays.
  }
}

export function playPickup() {
  tone(660, 0.12, 'triangle', 0.12);
  tone(880, 0.18, 'triangle', 0.12, 0.09);
}

export function playUnlock() {
  tone(220, 0.08, 'square', 0.07);
  tone(330, 0.14, 'square', 0.07, 0.1);
}

export function playPour() {
  tone(180, 0.5, 'sawtooth', 0.03);
  tone(140, 0.5, 'sawtooth', 0.03, 0.15);
}

export function playStrike() {
  tone(1200, 0.06, 'sawtooth', 0.08);
  tone(900, 0.1, 'sawtooth', 0.06, 0.05);
}

export function playLit() {
  // A little rising arpeggio for the lamp catching.
  [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', 0.12, i * 0.11));
}

export function playMeow() {
  tone(740, 0.16, 'sine', 0.08);
  tone(880, 0.2, 'sine', 0.08, 0.12);
}
