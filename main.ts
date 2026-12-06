// EMBERWICK LIGHT — the hand-in program (Node 22, standard library only).
// It gathers the entry's own files into the output directory: the playable
// game under game/, the screenshots under screenshots/, and the dossier
// that vendor/makefun-game.ts builds from them. Run it twice and the
// dossier comes out byte for byte the same.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function countTree(dir) {
  let files = 0;
  let bytes = 0;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const info = statSync(full);
    if (info.isDirectory()) {
      const sub = countTree(full);
      files += sub.files;
      bytes += sub.bytes;
    } else {
      files += 1;
      bytes += info.size;
    }
  }
  return { files, bytes };
}

function main() {
  const gameDir = join(HERE, 'game');
  const shotsDir = join(HERE, 'screenshots');
  if (!existsSync(join(gameDir, 'index.html'))) {
    throw new Error('EMBERWICK LIGHT: game/index.html is missing');
  }
  const shots = readdirSync(shotsDir).filter((n) => !n.startsWith('.'));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`EMBERWICK LIGHT: need 3-4 screenshots, found ${shots.length}`);
  }
  mkdirSync(OUT, { recursive: true });
  cpSync(gameDir, join(OUT, 'game'), { recursive: true });
  cpSync(shotsDir, join(OUT, 'screenshots'), { recursive: true });

  const dossier = buildDossier(OUT, CAPS);
  writeFileSync(join(OUT, 'dossier.json'), dossier);

  const game = countTree(join(OUT, 'game'));
  console.log(
    `EMBERWICK LIGHT hand-in complete: ${game.files} game files (${game.bytes} bytes), ` +
    `${shots.length} screenshots, dossier.json ${dossier.length} bytes -> ${OUT}`,
  );
}

main();
