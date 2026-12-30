/**
 * Turns a portrait shot against a plain grey wall into the dot grid the site draws.
 *
 *   sips -s format bmp photo.jpg --out photo.bmp
 *   node scripts/generate-portrait.mjs photo.bmp
 *
 * The photo must be square; crop it with `sips -c SIDE SIDE --cropOffset Y X`.
 *
 * Output: src/data/portrait.json, a hexagonal grid with one character per dot.
 * "." is the wall; "a" (black) to "p" (white) is brightness.
 */
import { readFileSync, writeFileSync } from "node:fs";

const COLUMNS = 96;
const LEVELS = 16;
/** Clothes sit below this share of the height. Pale ones are toned down so the face stands out. */
const CLOTHES_FROM = 0.55;

const file = readFileSync(process.argv[2]);
const start = file.readUInt32LE(10);
const width = file.readInt32LE(18);
const rawHeight = file.readInt32LE(22);
const height = Math.abs(rawHeight);
const bytes = file.readUInt16LE(28) / 8;
const stride = Math.ceil((width * bytes) / 4) * 4;

const pixel = (x, y) => {
  const row = rawHeight > 0 ? height - 1 - y : y;
  const at = start + row * stride + x * bytes;
  return [file[at + 2], file[at + 1], file[at]];
};
const saturation = (rgb) => 1 - Math.min(...rgb) / Math.max(1, ...rgb);

// The wall is every mid grey that connects to the top or the sides.
const looksLikeWall = (rgb) => {
  const max = Math.max(...rgb);
  return max > 88 && max < 208 && max - Math.min(...rgb) < 16;
};
const isWall = new Uint8Array(width * height);
const queue = [];
const visit = (x, y) => {
  if (x < 0 || y < 0 || x >= width || y >= height || isWall[y * width + x]) return;
  if (!looksLikeWall(pixel(x, y))) return;
  isWall[y * width + x] = 1;
  queue.push([x, y]);
};
for (let x = 0; x < width; x++) visit(x, 0);
for (let y = 0; y < height * CLOTHES_FROM; y++) {
  visit(0, y);
  visit(width - 1, y);
}
while (queue.length) {
  const [x, y] = queue.pop();
  visit(x + 1, y);
  visit(x - 1, y);
  visit(x, y + 1);
  visit(x, y - 1);
}

const step = width / COLUMNS;
const rowStep = step * Math.sqrt(3) * 0.5;
const cells = [];
for (let row = 0; (row + 0.5) * rowStep < height; row++) {
  const line = [];
  for (let col = 0; col < COLUMNS; col++) {
    const cx = (col + 0.5 + (row % 2) * 0.5) * step;
    const cy = (row + 0.5) * rowStep;
    const sum = [0, 0, 0];
    let wall = 0;
    let n = 0;
    for (let y = Math.floor(cy - step / 2); y < cy + step / 2; y++) {
      for (let x = Math.floor(cx - step / 2); x < cx + step / 2; x++) {
        if (x < 0 || y < 0 || x >= width || y >= height) continue;
        n++;
        if (isWall[y * width + x]) wall++;
        else pixel(x, y).forEach((v, c) => (sum[c] += v));
      }
    }
    if (n === 0 || wall / n > 0.5) {
      line.push(null);
      continue;
    }
    const rgb = sum.map((v) => v / (n - wall));
    line.push({
      light: (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255,
      clothes: cy > height * CLOTHES_FROM && saturation(rgb) < 0.36,
      hair: cy < height * CLOTHES_FROM && saturation(rgb) < 0.24,
    });
  }
  cells.push(line);
}

// Stretch the face to the full range so the darkest curls and brightest skin both read.
const values = cells
  .flat()
  .filter((cell) => cell && !cell.clothes)
  .map(({ light }) => light)
  .sort((a, b) => a - b);
const low = values[Math.floor(values.length * 0.02)];
const high = values[Math.floor(values.length * 0.985)];
const rows = cells.map((line) =>
  line
    .map((cell) => {
      if (!cell) return ".";
      let level = Math.min(1, Math.max(0, (cell.light - low) / (high - low)));
      if (cell.clothes) level = 0.01 + 0.3 * cell.light ** 2;
      // Skin gets more contrast and hair less, so its curls catch some light.
      else level **= cell.hair ? 0.8 : 1.35;
      return String.fromCharCode(97 + Math.min(LEVELS - 1, Math.floor(level * LEVELS)));
    })
    .join(""),
);

const out = new URL("../src/data/portrait.json", import.meta.url);
writeFileSync(out, `${JSON.stringify({ columns: COLUMNS, rows }, null, 1)}\n`);
console.log(`${rows.length} rows, ${rows.join("").replaceAll(".", "").length} dots`);
