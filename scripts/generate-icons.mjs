/**
 * Generates the favicon set, web manifest icons and the default Open Graph
 * image (1200×630) from site.ts. Outputs are committed to public/.
 * Run with `npm run icons` after changing the name or brand colors.
 *
 * PLACEHOLDER MARK: no logo has been provided yet (site.logo.isPlaceholder).
 * The mark below is a simple abstract "path" shape on navy. Replace
 * public/favicon.svg with the real logo and re-run this script.
 */
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { site } from '../src/content/site.ts';

const NAVY = '#1F2A37';
const IVORY = '#F6F3EF';
const SAGE = '#A8B5A6';

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="${NAVY}"/>
  <path d="M18 50 C 22 36, 42 36, 46 22" fill="none" stroke="${SAGE}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="46" cy="18" r="5" fill="${IVORY}"/>
</svg>
`;
await writeFile('public/favicon.svg', mark);
const svg = Buffer.from(mark);
await sharp(svg, { density: 300 }).resize(32, 32).png().toFile('public/favicon-32x32.png');
await sharp(svg, { density: 300 }).resize(180, 180).flatten({ background: NAVY }).png().toFile('public/apple-touch-icon.png');
await sharp(svg, { density: 300 }).resize(192, 192).png().toFile('public/icon-192.png');
await sharp(svg, { density: 300 }).resize(512, 512).png().toFile('public/icon-512.png');

await writeFile(
  'public/site.webmanifest',
  JSON.stringify(
    {
      name: site.name,
      short_name: site.shortName,
      start_url: '/',
      display: 'browser',
      background_color: IVORY,
      theme_color: NAVY,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  ) + '\n',
);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${NAVY}"/>
  <rect x="80" y="250" width="64" height="2" fill="${SAGE}"/>
  <text x="80" y="220" font-family="Georgia, 'Times New Roman', serif" font-size="76" fill="${IVORY}">${esc(site.name)}</text>
  <text x="80" y="320" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="${SAGE}">Adult Mental Health Intensive Outpatient Program</text>
  <text x="80" y="372" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${IVORY}" fill-opacity="0.85">${esc(site.address.city)}, ${esc(site.address.regionName)} · Serving ${esc(site.serviceArea.region)}</text>
  <g transform="translate(1000 430) scale(2.5)">${mark.replace(/<\/?svg[^>]*>/g, '')}</g>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 85 }).toFile('public/og-default.jpg');
console.log('icons and og image written');
