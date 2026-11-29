// news-image-20261129 — entry program (Node 22, standard library only).
//
// The picture is entry.png in this folder: a newspaper front page for
// Sunday 29 November 2026. Its lead is Spain's snap general election;
// the page also carries the Saudi missile interceptions, Israel's
// rotation offer, Myanmar's airstrikes, the Philippines-China survey
// dispute, OpenAI's countersuit against Apple and Ukraine's drone war.
// A ticker at the foot of the page adds the DWP cyber attack, the
// Hormuz tanker fire and Japan's first rise in births in 11 years.
// This program copies that picture into the grader's output folder.
// Both grading runs therefore emit byte-identical output.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// MAKEFUN_OUTPUT_DIR only replaces /output outside the grader.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const picture = join(folder, "entry.png");
const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outFolder, "entry.png");

if (!existsSync(picture)) {
  console.error("entry.png not found beside main.ts in " + folder);
  process.exit(1);
}

const bytesIn = readFileSync(picture);
const pngHead = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const jpegHead = [0xff, 0xd8, 0xff];
const looksPng = pngHead.every((b, i) => bytesIn[i] === b);
const looksJpeg = jpegHead.every((b, i) => bytesIn[i] === b);
if (!looksPng && !looksJpeg) {
  console.error("entry.png is neither PNG nor JPEG (bad first bytes)");
  process.exit(1);
}
if (bytesIn.length > 1048576) {
  console.error("entry.png exceeds the 1 MiB limit: " + bytesIn.length);
  process.exit(1);
}

mkdirSync(outFolder, { recursive: true });
copyFileSync(picture, destination);
console.log("wrote " + destination + " (" + statSync(destination).size + " bytes)");
