// Eight Windows hand-in program (Node 22, standard library only).
// Copies this repository's game/ and screenshots/ into the output
// directory and writes dossier.json there with the vendored make.fun
// library, so the judge reads exactly the files that were submitted.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps: dossier text, screenshot count and size, and the
// game tree's entry count, byte total and path length.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(output, { recursive: true });
cpSync(join(root, "game"), join(output, "game"), { recursive: true });
mkdirSync(join(output, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(output, "screenshots"), { recursive: true });
}

try {
  const dossier = buildDossier(output, caps);
  writeFileSync(join(output, "dossier.json"), dossier);
  console.log(`Eight Windows: game, screenshots and dossier.json (${dossier.length} bytes) written to ${output}`);
} catch (error) {
  console.error(`Eight Windows: dossier refused — ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
