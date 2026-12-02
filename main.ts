// kitten-picture-01: entry program for the Cutest Kitten Picture Showdown.
// The picture itself (kitten.png, in this repository) is the AI-generated
// entry asset. This program only validates it against the competition gate
// and copies it to the grader's output directory as entry.png.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

function fail(message: string): never {
  console.error(`kitten-picture-01: ${message}`);
  process.exit(1);
}

const repoDir = dirname(fileURLToPath(import.meta.url));
const assetPath = join(repoDir, "kitten.png");
const asset = readFileSync(assetPath);

if (!asset.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("kitten.png is not a PNG file");
}
if (asset.length < 24 || asset.subarray(12, 16).toString("ascii") !== "IHDR") {
  fail("kitten.png has no valid IHDR chunk");
}
if (asset.length > MAX_BYTES) {
  fail(`kitten.png is ${asset.length} bytes, over the ${MAX_BYTES} byte gate`);
}
const width = asset.readUInt32BE(16);
const height = asset.readUInt32BE(20);
if (width === 0 || height === 0) {
  fail("kitten.png has a zero dimension");
}
if (width > MAX_SIDE || height > MAX_SIDE) {
  fail(`kitten.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, asset);
const written = statSync(outPath).size;
if (written !== asset.length) {
  fail(`wrote ${written} bytes but the asset is ${asset.length} bytes`);
}
console.log(
  `kitten-picture-01: wrote ${outPath} (${width}x${height}, ${written} bytes)`,
);
