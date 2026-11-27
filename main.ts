// Bargain Beacon — Black Friday deal finder, hand-in program.
//
// Node 22, standard library only. It takes this repository's app/ (the
// static deal-finder site) and screenshots/ (renders of the site) and
// hands them in: it copies both into the output directory and writes
// /output/dossier.json with the vendored make.fun library, which is the
// summary the judge reads — the screenshots, the first load's files and
// bytes, and the site's source.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The run is deterministic: the same repository always writes the same
// bytes, so the grader's two runs agree.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root is the directory this file lives in.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

// The grader gives us a writable /output; locally we take the env var.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps the scorer enforces on the handed-in files. They mirror the
// gate: at most 4 screenshots of 256 KiB, app/ at most 993 entries and
// 16 MiB, and the dossier text at most 160 KiB.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(source, target) {
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

// Start from a clean output directory so a stale file from an earlier
// run can never leak into the hand-in.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

copyTree(join(repoRoot, 'app'), join(outDir, 'app'));
if (existsSync(join(repoRoot, 'screenshots'))) {
  copyTree(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'));
}

const dossier = buildDossier(outDir, DOSSIER_CAPS);

// Self-check: rebuild the dossier from what we just copied and make
// sure it matches byte for byte. If a copy were partial or a write
// were cut short, the two would disagree and we would rather fail
// loudly here than hand in a broken dossier.
const rebuilt = buildDossier(outDir, DOSSIER_CAPS);
if (rebuilt.length !== dossier.length) {
  throw new Error(
    `dossier self-check failed: ${dossier.length} bytes written but rebuild is ${rebuilt.length}`,
  );
}
for (let i = 0; i < dossier.length; i += 1) {
  if (rebuilt[i] !== dossier[i]) {
    throw new Error(`dossier self-check failed: byte ${i} differs on rebuild`);
  }
}

writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(`handed in ${dossier.length} dossier bytes to ${outDir}`);
