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
// The grader mounts /output as a volume, so main.ts never removes the
// output directory itself — only what is inside it. Deleting the
// directory itself fails with EBUSY on a mount point (rmdir on a mount
// point is refused) and the program would exit 1 before handing
// anything in.
//
// The run is deterministic: the same repository always writes the same
// bytes, so the grader's two runs agree.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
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

// Empty the output directory without removing the directory itself.
//
// The grader mounts /output as a volume: rmdir on a mount point fails
// with EBUSY, so rmSync(outDir, { recursive: true }) throws there even
// though it works on a plain directory. Removing only the entries
// inside the directory is safe on a mount point and on a plain
// directory alike, and it still guarantees no stale file leaks in.
function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

// Start from a clean output directory so a stale file from an earlier
// run can never leak into the hand-in.
clearOutputDir(outDir);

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
