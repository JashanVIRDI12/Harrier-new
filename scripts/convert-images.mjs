import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import { join, basename } from "path";

const PUBLIC = "assets/source-images";
const OUT = join("public", "images");

/** Source PNG → semantic output name */
const MAP = {
  "hf_20260717_180337_d64ecf38-df10-4251-b1a7-835ecdcc9bbb.png": "hero-fleet.webp",
  "hf_20260717_180502_8101230c-05c9-4f1e-84d4-72100c73c15d.png": "highway-motion.webp",
  "hf_20260717_181217_49fc0723-f258-4dab-a534-4b047ac43e64.png": "border-crossing.webp",
  "hf_20260717_181421_3a2179fb-0631-4eec-b598-dbc52b59171d.png": "highway-sunset.webp",
  "hf_20260717_181437_0347bd67-fbcc-41af-b6a0-3b36518b7288.png": "warehouse-loading.webp",
  "hf_20260717_181615_b99085a7-ecc2-4504-966b-91c85f1a3cff.png": "cold-chain.webp",
  "hf_20260717_181852_c1c8bc69-dc38-4c9e-a865-ef24f949e797.png": "border-flags.webp",
  "hf_20260717_181930_18a708cc-2d37-4756-8f9a-fec84bc3e2b3.png": "warehouse-interior.webp",
  "hf_20260717_182932_a87c9078-5321-4118-96a0-cd0221b50322.png": "safety-inspection.webp",
  "hf_20260717_183100_24accea9-092e-43de-8315-e936a9e1d804.png": "dock-night.webp",
  "hf_20260717_183256_20fc540b-395d-4af5-8e3f-3be8476d9ea1.png": "handshake.webp",
  "hf_20260717_183442_d310d525-e04c-43e4-a73b-89ead7df8e4f.png": "truck-detail.webp",
  "hf_20260717_183547_628936c1-7a93-4998-bca8-c723eb0f1961.png": "team.webp",
  "hf_20260717_183604_f37dcc2a-c4b5-4ebe-9c40-53cb3a511011.png": "mountain-convoy.webp",
  "hf_20260717_183731_f0b7e0a0-ebe2-4f49-8911-aed5fc2d7413.png": "city-night.webp",
  "hf_20260717_184123_0340a9ce-1675-4a9d-976d-485332ac380b.png": "snow-highway.webp",
};

await mkdir(OUT, { recursive: true });

const files = await readdir(PUBLIC);
let totalIn = 0;
let totalOut = 0;

for (const [srcName, outName] of Object.entries(MAP)) {
  if (!files.includes(srcName)) {
    console.warn(`Skip missing: ${srcName}`);
    continue;
  }

  const input = join(PUBLIC, srcName);
  const output = join(OUT, outName);
  const meta = await sharp(input).metadata();
  const maxWidth = outName.startsWith("hero") ? 1920 : 1400;

  await sharp(input)
    .resize({
      width: meta.width > maxWidth ? maxWidth : undefined,
      withoutEnlargement: true,
    })
    .webp({ quality: 78, effort: 6 })
    .toFile(output);

  const { size: inSize } = await import("fs/promises").then((fs) =>
    fs.stat(input),
  );
  const { size: outSize } = await import("fs/promises").then((fs) =>
    fs.stat(output),
  );
  totalIn += inSize;
  totalOut += outSize;
  console.log(
    `${basename(srcName)} → ${outName}  (${(inSize / 1024 / 1024).toFixed(1)} MB → ${(outSize / 1024).toFixed(0)} KB)`,
  );
}

console.log(
  `\nTotal: ${(totalIn / 1024 / 1024).toFixed(1)} MB → ${(totalOut / 1024 / 1024).toFixed(2)} MB`,
);
