import sharp from "sharp";
import { copyFile, mkdir } from "fs/promises";
import { join } from "path";

const PUBLIC = "public";
const APP = join("src", "app");
await mkdir(PUBLIC, { recursive: true });
await mkdir(APP, { recursive: true });

const logoPath = join(PUBLIC, "logo.png");
const logo = sharp(logoPath);
const meta = await logo.metadata();
const width = meta.width ?? 1559;
const height = meta.height ?? 352;

// Detect content + split the H mark from the wordmark.
const { data, info } = await sharp(logoPath)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const channels = info.channels;

function isInk(i) {
  const a = data[i + 3];
  const sum = data[i] + data[i + 1] + data[i + 2];
  return a > 20 && sum > 40;
}

let minX = width;
let maxX = 0;
let minY = height;
let maxY = 0;
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const i = (y * width + x) * channels;
    if (!isInk(i)) continue;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
}

let iconEnd = minX;
let gap = 0;
let gapStart = null;
// Prefer the wide gap between the H mark and the wordmark (skip the
// mark's own diagonal cut, which is a short empty run).
const gaps = [];
for (let x = minX; x <= maxX; x++) {
  let colHas = false;
  for (let y = minY; y <= maxY; y++) {
    if (isInk((y * width + x) * channels)) {
      colHas = true;
      break;
    }
  }
  if (!colHas) {
    if (gapStart === null) gapStart = x;
    gap++;
  } else {
    if (gapStart !== null && gap >= 10) {
      gaps.push({ start: gapStart, end: x - 1, width: gap });
    }
    gap = 0;
    gapStart = null;
    iconEnd = x;
  }
}

const markGap = gaps.find((g) => g.width >= 40) ?? gaps[0];
if (markGap) {
  iconEnd = markGap.start - 1;
}

const pad = 8;
const markLeft = Math.max(0, minX - pad);
const markTop = Math.max(0, minY - pad);
const markRight = Math.min(width - 1, iconEnd + pad);
const markBottom = Math.min(height - 1, maxY + pad);
const markW = markRight - markLeft + 1;
const markH = markBottom - markTop + 1;
const side = Math.max(markW, markH);

const extracted = await sharp(logoPath)
  .extract({
    left: markLeft,
    top: markTop,
    width: markW,
    height: markH,
  })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

// Knock out near-black so favicons sit cleanly on any tab background.
for (let i = 0; i < extracted.data.length; i += 4) {
  if (
    extracted.data[i] < 28 &&
    extracted.data[i + 1] < 28 &&
    extracted.data[i + 2] < 28
  ) {
    extracted.data[i + 3] = 0;
  }
}

const markBuffer = await sharp(extracted.data, { raw: extracted.info })
  .resize(side, side, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer();

await sharp(markBuffer).toFile(join(PUBLIC, "icon-mark.png"));

async function squarePng(size, background) {
  return sharp(markBuffer)
    .resize(size, size, { fit: "contain", background })
    .png()
    .toBuffer();
}

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const purpleBg = { r: 61, g: 31, b: 92, alpha: 1 }; // --purple-dark

const favicon32 = await squarePng(32, transparent);
const favicon48 = await squarePng(48, transparent);
const icon192 = await squarePng(192, transparent);
const icon512 = await squarePng(512, transparent);
const apple180 = await sharp(markBuffer)
  .resize(148, 148, { fit: "contain", background: purpleBg })
  .extend({
    top: 16,
    bottom: 16,
    left: 16,
    right: 16,
    background: purpleBg,
  })
  .flatten({ background: purpleBg })
  .png()
  .toBuffer();

await sharp(favicon48).toFile(join(PUBLIC, "favicon.ico"));
await sharp(icon192).toFile(join(PUBLIC, "icon.png"));
await sharp(icon512).toFile(join(PUBLIC, "icon-512.png"));
await sharp(apple180).toFile(join(PUBLIC, "apple-touch-icon.png"));

// Next.js App Router file conventions
await sharp(favicon32).toFile(join(APP, "icon.png"));
await sharp(apple180).toFile(join(APP, "apple-icon.png"));

// Open Graph share image — full wordmark on brand purple
const ogLogo = await sharp(logoPath)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let i = 0; i < ogLogo.data.length; i += 4) {
  if (
    ogLogo.data[i] < 28 &&
    ogLogo.data[i + 1] < 28 &&
    ogLogo.data[i + 2] < 28
  ) {
    ogLogo.data[i + 3] = 0;
  }
}
const ogLogoSized = await sharp(ogLogo.data, { raw: ogLogo.info })
  .resize({ width: 900, fit: "inside" })
  .png()
  .toBuffer();
const ogLogoMeta = await sharp(ogLogoSized).metadata();
const ogW = 1200;
const ogH = 630;
const ogLeft = Math.round((ogW - (ogLogoMeta.width ?? 900)) / 2);
const ogTop = Math.round((ogH - (ogLogoMeta.height ?? 200)) / 2);

await sharp({
  create: {
    width: ogW,
    height: ogH,
    channels: 3,
    background: purpleBg,
  },
})
  .composite([{ input: ogLogoSized, left: ogLeft, top: ogTop }])
  .png()
  .toFile(join(PUBLIC, "og-image.png"));

await copyFile(join(PUBLIC, "og-image.png"), join(APP, "opengraph-image.png"));

const optimized = await sharp(logoPath)
  .png({ compressionLevel: 9, palette: false })
  .toBuffer();
await sharp(optimized).toFile(logoPath);

console.log("Generated Harrier mark favicons, app icons, and OG image");
console.log(`  mark crop: ${markW}x${markH} -> ${side}x${side}`);
