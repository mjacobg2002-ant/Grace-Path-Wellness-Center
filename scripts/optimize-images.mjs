/**
 * Converts the source photos in assets-src/images into self-hosted, resized
 * AVIF / WebP / JPEG files in public/images. Run with `npm run images`
 * whenever a source photo changes; the outputs are committed.
 *
 * PHOTO CREDITS (Unsplash License, https://unsplash.com/license — free to use,
 * no attribution required; credited here as good practice):
 *   hero-lounge.jpg  https://unsplash.com/photos/photo-1629292116668-921112f088db
 *   group-room.jpg   https://unsplash.com/photos/photo-1686100511314-7d4a52987f2f
 *   quiet-window.jpg https://unsplash.com/photos/photo-1632230587069-71e426dbdeaf
 * None show people. The demo's former IOP photo (photo-1581982231900-6a1a46b744c9)
 * was dropped: it showed a real person's name and a hospital's signage.
 */
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets-src/images';
const OUT = 'public/images';
const WIDTHS = [640, 1280, 1920];

await mkdir(OUT, { recursive: true });
for (const file of await readdir(SRC)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const name = path.parse(file).name;
  for (const w of WIDTHS) {
    const base = sharp(path.join(SRC, file)).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 50, effort: 6 }).toFile(`${OUT}/${name}-${w}.avif`);
    await base.clone().webp({ quality: 70 }).toFile(`${OUT}/${name}-${w}.webp`);
    await base.clone().jpeg({ quality: 72, progressive: true, mozjpeg: true }).toFile(`${OUT}/${name}-${w}.jpg`);
  }
  const meta = await sharp(path.join(SRC, file)).metadata();
  console.log(`${name}: ${meta.width}x${meta.height}`);
}
