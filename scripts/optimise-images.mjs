import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { DASH_SOURCES, FOOD_SOURCES } from './fetch-images.mjs';

const ROOT = process.cwd();
const DASH_ORIG_DIR = path.join(ROOT, 'public', 'images', 'originals', 'dash');
const FOOD_ORIG_DIR = path.join(ROOT, 'public', 'images', 'originals', 'food');
const DASH_OUT_DIR = path.join(ROOT, 'public', 'images', 'dash');
const FOOD_OUT_DIR = path.join(ROOT, 'public', 'images', 'food');
const WIDTHS = [480, 768, 1024];

async function optimiseDashImages() {
  await fs.mkdir(DASH_OUT_DIR, { recursive: true });

  for (const item of DASH_SOURCES) {
    const srcPath = path.join(DASH_ORIG_DIR, `${item.key}.png`);
    if (item.kind === 'logo') {
      await sharp(srcPath).png({ compressionLevel: 9 }).toFile(path.join(DASH_OUT_DIR, `${item.key}.png`));
      await sharp(srcPath).webp({ quality: 90, lossless: false }).toFile(path.join(DASH_OUT_DIR, `${item.key}.webp`));
      await sharp(srcPath).avif({ quality: 75 }).toFile(path.join(DASH_OUT_DIR, `${item.key}.avif`));
      continue;
    }

    for (const width of WIDTHS) {
      await sharp(srcPath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join(DASH_OUT_DIR, `${item.key}-${width}.webp`));

      await sharp(srcPath)
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 62 })
        .toFile(path.join(DASH_OUT_DIR, `${item.key}-${width}.avif`));
    }
  }
}

async function optimiseFoodImages() {
  await fs.mkdir(FOOD_OUT_DIR, { recursive: true });

  // Plate A: crop cleanly to the single beige plate with poha (left) and boiled egg wedges (right) at exact 4:5 aspect.
  const plateASrc = path.join(FOOD_ORIG_DIR, 'plate-poha-two-eggs-source.jpg');
  const plateACrop = sharp(plateASrc)
    .rotate()
    .extract({ left: 160, top: 1140, width: 1200, height: 1500 });

  await plateACrop
    .clone()
    .resize(1600, 2000)
    .webp({ quality: 76 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-poha-eggs.webp'));

  await plateACrop
    .clone()
    .resize(1600, 2000)
    .avif({ quality: 54 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-poha-eggs.avif'));

  await plateACrop
    .clone()
    .resize(1024, 1280)
    .webp({ quality: 76 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-poha-eggs-1024.webp'));

  await plateACrop
    .clone()
    .resize(1024, 1280)
    .avif({ quality: 56 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-poha-eggs-1024.avif'));

  await plateACrop
    .clone()
    .resize(768, 960)
    .webp({ quality: 78 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-poha-eggs-768.webp'));

  await plateACrop
    .clone()
    .resize(768, 960)
    .avif({ quality: 60 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-poha-eggs-768.avif'));

  await plateACrop
    .clone()
    .resize(480, 600)
    .webp({ quality: 78 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-poha-eggs-480.webp'));

  await plateACrop
    .clone()
    .resize(480, 600)
    .avif({ quality: 60 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-poha-eggs-480.avif'));

  // Plate B (low-protein plate): cooked poha with peanuts and peas, cropped 4:5.
  const plateBSrc = path.join(FOOD_ORIG_DIR, 'plate-cooked-poha-source.jpg');
  const plateBMeta = await sharp(plateBSrc).metadata();
  const cropH = Math.min(plateBMeta.height ?? 2014, 2000);
  const cropW = Math.round((cropH * 4) / 5);
  const leftB = Math.max(0, Math.round(((plateBMeta.width ?? 3039) - cropW) / 2));
  const topB = Math.max(0, Math.round(((plateBMeta.height ?? 2014) - cropH) / 2));

  const plateBCrop = sharp(plateBSrc)
    .rotate()
    .extract({ left: leftB, top: topB, width: cropW, height: cropH });

  await plateBCrop
    .clone()
    .resize(1600, 2000)
    .webp({ quality: 74 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-plain-poha.webp'));

  await plateBCrop
    .clone()
    .resize(1600, 2000)
    .avif({ quality: 50 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-plain-poha.avif'));

  await plateBCrop
    .clone()
    .resize(1024, 1280)
    .webp({ quality: 74 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-plain-poha-1024.webp'));

  await plateBCrop
    .clone()
    .resize(1024, 1280)
    .avif({ quality: 52 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-plain-poha-1024.avif'));

  await plateBCrop
    .clone()
    .resize(768, 960)
    .webp({ quality: 78 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-plain-poha-768.webp'));

  await plateBCrop
    .clone()
    .resize(768, 960)
    .avif({ quality: 60 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-plain-poha-768.avif'));

  await plateBCrop
    .clone()
    .resize(480, 600)
    .webp({ quality: 78 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-plain-poha-480.webp'));

  await plateBCrop
    .clone()
    .resize(480, 600)
    .avif({ quality: 60 })
    .toFile(path.join(FOOD_OUT_DIR, 'plate-plain-poha-480.avif'));
}

async function writeCredits() {
  const dateFetched = new Date().toISOString().slice(0, 10);
  const lines = [
    '# Image & Data Credits',
    '',
    'All images are hosted locally in `public/images/` (originals are excluded from version control via `.gitignore`).',
    '',
    '## Dash Echo Product Imagery & Logos',
    '',
    'Owned by Dash Glasses (`https://www.dashglasses.com/products/echo`), used strictly for this educational product display assignment.',
    '',
    '| Key | Role | Source URL | Fetched On |',
    '|---|---|---|---|',
    ...DASH_SOURCES.map((item) => `| \`${item.key}\` | ${item.kind} | ${item.url} | ${dateFetched} |`),
    '',
    '## Food Photographs (Protein Demo)',
    '',
    '| File | Dish | Photographer | Source Page | Direct Image | Licence | Fetched On |',
    '|---|---|---|---|---|---|---|',
    ...FOOD_SOURCES.map((food) => {
      const target =
        food.key === 'plate-poha-two-eggs-source' ? 'plate-poha-eggs.webp' : 'plate-plain-poha.webp';
      const dish =
        food.key === 'plate-poha-two-eggs-source'
          ? 'Poha with boiled egg wedges (cropped to bottom plate, 4:5)'
          : 'Cooked poha with peanuts and green peas (cropped 4:5)';
      return `| \`${target}\` | ${dish} | ${food.author} | ${food.commonsPage} | ${food.url} | ${food.license} | ${dateFetched} |`;
    }),
    '',
    '## Nutrition & Market References',
    '',
    '- Boiled egg protein: USDA FoodData Central — *Egg, whole, cooked, hard-boiled* (12.58 g / 100 g, rounded to 12.6 g).',
    '- Rice flakes (poha) dry base: IFCT 2017 (NIN India) — *Rice flakes* (7.44 g / 100 g raw/dry; cooked absorbed hydration factor ~0.4x -> ~3.0 g / 100 g cooked poha with vegetables/peanuts).',
    '- India running race count (~2.5M annual race participants) & Tata Mumbai Marathon (65,000+): ThePrint / Mint coverage of Procam International.',
    '- Oakley Meta Vanguard India launch (Feb 2026, ₹52,300): Business Standard & The Hindu India launch coverage.',
    ''
  ];

  await fs.writeFile(path.join(ROOT, 'CREDITS.md'), lines.join('\n'), 'utf8');
}

async function main() {
  await optimiseDashImages();
  await optimiseFoodImages();
  await writeCredits();

  // Print size report for verification (especially slide-01 < 120 KB budget)
  const dashFiles = await fs.readdir(DASH_OUT_DIR);
  const foodFiles = await fs.readdir(FOOD_OUT_DIR);
  for (const f of [...dashFiles.filter((n) => n.startsWith('slide-01')), ...foodFiles]) {
    const dir = f.startsWith('plate-') ? FOOD_OUT_DIR : DASH_OUT_DIR;
    const stat = await fs.stat(path.join(dir, f));
    console.log(`${f}: ${Math.round(stat.size / 1024)} KB`);
  }
  console.log('Optimisation and CREDITS.md complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
