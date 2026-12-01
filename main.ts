// The Castaway Survivor — submission entrypoint for the make.fun bounty.
// It runs on plain Node 22 with no installed packages: it mirrors this
// repo's playable game and its screenshots into an output folder, then
// asks the kit's vendored dossier builder to describe that output. Two
// runs back to back must write byte-identical bytes, and the program
// never reaches the network — it only reads local files. Try it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import { type DossierCaps } from './vendor/makefun-game.ts';

// Folder holding this file, and the folder the entry is written to.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

fs.mkdirSync(outDir, { recursive: true });
fs.cpSync(path.join(repoRoot, 'game'), path.join(outDir, 'game'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'screenshots'), { recursive: true });
if (fs.existsSync(path.join(repoRoot, 'screenshots'))) {
  fs.cpSync(path.join(repoRoot, 'screenshots'), path.join(outDir, 'screenshots'), { recursive: true });
}

// The scorer's limits for this bounty, from the competition kit: how big
// the game files and the dossier may be, and how many screenshots fit.
const dossierCaps: DossierCaps = {
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
};

try {
  fs.writeFileSync(path.join(outDir, 'dossier.json'), buildDossier(outDir, dossierCaps));
  console.log('wrote dossier.json into ' + outDir);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('dossier refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
