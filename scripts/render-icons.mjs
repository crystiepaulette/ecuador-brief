import { copyFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const paper = '#F6F3EE';

const jobs = [
  ['design/icon.svg', 'public/icons/icon-512.png', 512],
  ['design/icon.svg', 'public/icons/icon-192.png', 192],
  ['design/icon.svg', 'public/icons/apple-touch-icon.png', 180],
  ['design/icon.svg', 'public/favicon-32.png', 32],
  ['design/icon-maskable.svg', 'public/icons/icon-maskable-512.png', 512],
];

await mkdir('public/icons', { recursive: true });
await copyFile('design/icon.svg', 'public/favicon.svg');

for (const [src, dest, size] of jobs) {
  await sharp(src, { density: 384 })
    .resize(size, size, { fit: 'fill' })
    .flatten({ background: paper })
    .png({ compressionLevel: 9 })
    .toFile(dest);
}

await sharp('design/og.svg', { density: 192 })
  .resize(1200, 630, { fit: 'fill' })
  .flatten({ background: paper })
  .png({ compressionLevel: 9 })
  .toFile('public/og.png');

const favicon32 = await sharp('public/favicon-32.png').png().toBuffer();
await sharp(favicon32).toFile('public/favicon.ico');
