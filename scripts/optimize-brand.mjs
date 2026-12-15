import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const publicDir = "public";
const logoPath = join(publicDir, "logo.png");
const background = "#f9f5ff";

const { data, info } = await sharp(logoPath).ensureAlpha().raw()
  .toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const occupied = Array(width).fill(false);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    if (data[(y * width + x) * channels + 3] > 20) occupied[x] = true;
  }
}

// The first wide transparent gap separates the H mark from the wordmark.
const markStart = occupied.indexOf(true);
let markEnd = markStart;
let wordmarkStart = -1;
for (let x = markStart + 1; x < width; x++) {
  if (!occupied[x]) continue;
  if (x - markEnd > 40) {
    wordmarkStart = x;
    break;
  }
  markEnd = x;
}

if (wordmarkStart === -1) {
  throw new Error("Unable to separate the Harrier mark from the wordmark in public/logo.png");
}

const mark = await sharp(logoPath)
  .extract({ left: markStart, top: 0, width: markEnd - markStart + 1, height })
  .resize(height, height, { fit: "contain", background: "transparent" })
  .png()
  .toBuffer();

async function renderIcon(size, markScale) {
  const artwork = await sharp(mark).resize(Math.round(size * markScale)).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: artwork, gravity: "centre" }])
    .png()
    .toBuffer();
}

const faviconSizes = [16, 32, 48];
const faviconFrames = await Promise.all(faviconSizes.map((size) => renderIcon(size, 0.8)));
const [, favicon32] = faviconFrames;

// An ICO file has a directory pointing to each embedded PNG frame.
const icoHeader = Buffer.alloc(6 + 16 * faviconFrames.length);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(faviconFrames.length, 4);
let frameOffset = icoHeader.length;
for (const [index, frame] of faviconFrames.entries()) {
  const entry = 6 + index * 16;
  icoHeader[entry] = faviconSizes[index];
  icoHeader[entry + 1] = faviconSizes[index];
  icoHeader.writeUInt16LE(1, entry + 4);
  icoHeader.writeUInt16LE(32, entry + 6);
  icoHeader.writeUInt32LE(frame.length, entry + 8);
  icoHeader.writeUInt32LE(frameOffset, entry + 12);
  frameOffset += frame.length;
}

const icons = [
  ["apple-touch-icon.png", 180, 0.72],
  ["icon.png", 192, 0.72],
  ["icon-512.png", 512, 0.72],
  ["icon-512-maskable.png", 512, 0.54],
];
await Promise.all([
  writeFile(join(publicDir, "favicon.ico"), Buffer.concat([icoHeader, ...faviconFrames])),
  writeFile(join(publicDir, "favicon-32.png"), favicon32),
  writeFile(join(publicDir, "icon-mark.png"), mark),
  ...icons.map(async ([filename, size, markScale]) => {
    const image = await renderIcon(size, markScale);
    await writeFile(join(publicDir, filename), image);
  }),
]);

// Center the mark and wordmark so the brand survives square preview crops.
const shareWidth = 1200;
const shareHeight = 630;
const shareMarkSize = 174;
const shareWordmarkWidth = 530;
const [shareMark, shareWordmark] = await Promise.all([
  sharp(mark).resize(shareMarkSize).png().toBuffer(),
  sharp(logoPath)
    .extract({ left: wordmarkStart, top: 0, width: width - wordmarkStart, height })
    .resize({ width: shareWordmarkWidth })
    .png()
    .toBuffer(),
]);

const shareCard = sharp({
  create: { width: shareWidth, height: shareHeight, channels: 3, background },
}).composite([
  { input: shareMark, left: (shareWidth - shareMarkSize) / 2, top: 125 },
  { input: shareWordmark, left: (shareWidth - shareWordmarkWidth) / 2, top: 342 },
]);

await Promise.all([
  shareCard.clone().jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
    .toFile(join(publicDir, "harrier-transport-share.jpg")),
  shareCard.clone().png().toFile(join(publicDir, "og-image.png")),
]);

console.log("Generated Harrier favicons, home screen icons, and social preview images");
