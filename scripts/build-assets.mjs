// Builds optimised, metadata-free images for the site.
//   npm run assets
// Inputs : resources/profile.png (private, not committed), public/favicon.svg, official badge URLs
// Outputs: public/images/*, public/badges/*, public/*.png icons
import sharp from 'sharp';
import { mkdir, access } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const out = (p) => path.join(root, 'public', p);

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

// 1. Portrait — WebP variants. sharp drops EXIF/XMP/C2PA metadata unless told to keep it.
const photo = path.join(root, 'resources', 'profile.png');
if (await exists(photo)) {
  await mkdir(out('images'), { recursive: true });
  for (const w of [420, 640, 1040]) {
    const info = await sharp(photo).resize({ width: w }).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(out(`images/nawel-dorrije-${w}.webp`));
    console.log(`portrait ${w}w → ${(info.size / 1024).toFixed(1)} KB`);
  }
} else {
  console.warn('resources/profile.png not found — portrait variants skipped (existing files kept).');
}

// 2. Favicons from the ND logo.
const svg = out('favicon.svg');
await sharp(svg, { density: 300 }).resize(32, 32).png().toFile(out('favicon-32.png'));
await sharp(svg, { density: 300 }).resize(180, 180).png().toFile(out('apple-touch-icon.png'));
await sharp(svg, { density: 300 }).resize(512, 512).png().toFile(out('icon-512.png'));
console.log('favicons ✓');

// 3. Official credential visuals (Credly badge images and the Udemy certificate image).
const visuals = {
  'aws-cloud-operations': 'https://images.credly.com/images/07e7ba52-aea4-431f-ba2d-a4113efd1d5a/blob',
  'aws-cloud-security-foundations': 'https://images.credly.com/images/7f7ea828-a10d-44f8-8baa-58a9c1af7671/blob',
  'cisco-learn-a-thon-2026': 'https://images.credly.com/images/7bf55491-f0df-488f-84bf-4d51ada45316/blob',
  'udemy-react': 'https://udemy-certificate.s3.amazonaws.com/image/UC-b659008b-ad11-49bc-94bb-97a28b082bc8.jpg',
};
await mkdir(out('badges'), { recursive: true });
for (const [name, url] of Object.entries(visuals)) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    // The Udemy certificate is a full page: keep the official header (logo) as the thumbnail.
    const img = name === 'udemy-react'
      ? sharp(buf).extract({ left: 60, top: 50, width: 340, height: 170 }).resize(240, 240, { fit: 'contain', background: '#ffffff' })
      : sharp(buf).resize({ width: 240 });
    await img.webp({ quality: 85 }).toFile(out(`badges/${name}.webp`));
    console.log(`badge ${name} ✓`);
  } catch (err) {
    console.warn(`badge ${name} skipped: ${err.message}`);
  }
}

