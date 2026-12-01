import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DASH_ORIG_DIR = path.join(ROOT, 'public', 'images', 'originals', 'dash');
const FOOD_ORIG_DIR = path.join(ROOT, 'public', 'images', 'originals', 'food');

export const DASH_SOURCES = [
  {
    key: 'slide-01',
    kind: 'gallery',
    url: 'https://www.dashglasses.com/cdn/shop/files/slot-01-3d-hero_a0bcb046-7764-4149-9ff3-c2922f5b4811.png?v=1778218045&width=1024'
  },
  {
    key: 'slide-02',
    kind: 'gallery',
    url: 'https://www.dashglasses.com/cdn/shop/files/slot-01.png?v=1778175411&width=1024'
  },
  {
    key: 'slide-03',
    kind: 'gallery',
    url: 'https://www.dashglasses.com/cdn/shop/files/slot-02_c6f47576-fb28-458c-9e2f-80834d17136a.png?v=1778175411&width=1024'
  },
  {
    key: 'slide-04',
    kind: 'gallery',
    url: 'https://www.dashglasses.com/cdn/shop/files/slot-03_c94d65a3-1134-445c-b594-b901290d9fe0.png?v=1778175411&width=1024'
  },
  {
    key: 'slide-05',
    kind: 'gallery',
    url: 'https://www.dashglasses.com/cdn/shop/files/slot-04_cef3f928-6f45-42de-81da-2854e041779c.png?v=1778175411&width=1024'
  },
  {
    key: 'slide-06',
    kind: 'gallery',
    url: 'https://www.dashglasses.com/cdn/shop/files/slot-05_c3736535-b009-433d-be8b-0df84ae8f15f.png?v=1778175411&width=1024'
  },
  {
    key: 'slide-07',
    kind: 'gallery',
    url: 'https://www.dashglasses.com/cdn/shop/files/slot-06_9bd1acc4-61b1-46a9-ae7c-bc0029f06017.png?v=1778175411&width=1024'
  },
  {
    key: 'col-01',
    kind: 'extra',
    url: 'https://www.dashglasses.com/cdn/shop/files/col1_e176877c-dac0-44ea-b865-8d734e83ebac.png?v=1778175439&width=1024'
  },
  {
    key: 'col-02',
    kind: 'extra',
    url: 'https://www.dashglasses.com/cdn/shop/files/col2_87637c49-b9f2-4056-ae41-cbf6fbd17ee6.png?v=1778175438&width=1024'
  },
  {
    key: 'col-03',
    kind: 'extra',
    url: 'https://www.dashglasses.com/cdn/shop/files/col3_67807e13-bc29-4200-b3b5-29d5c1aa86cd.png?v=1778175438&width=1024'
  },
  {
    key: 'col-04',
    kind: 'extra',
    url: 'https://www.dashglasses.com/cdn/shop/files/col4_090e4e88-8396-49d8-a50d-c9dc227d0c48.png?v=1778175439&width=1024'
  },
  {
    key: 'logo-f1',
    kind: 'logo',
    url: 'https://www.dashglasses.com/cdn/shop/files/f1_crop.png?v=1742111964'
  },
  {
    key: 'logo-f2',
    kind: 'logo',
    url: 'https://www.dashglasses.com/cdn/shop/files/f2_crop_no_bg.png?v=1746440842'
  }
];

export const FOOD_SOURCES = [
  {
    key: 'plate-poha-two-eggs-source',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Poha_with_boiled_eggs_and_milk_tea_and_black_coffee.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Poha_with_boiled_eggs_and_milk_tea_and_black_coffee.jpg',
    author: 'Cloud2225 (Wikimedia Commons)',
    license: 'CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0)'
  },
  {
    key: 'plate-cooked-poha-source',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Cooked_Poha.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Cooked_Poha.jpg',
    author: 'Scott Dexter (ampersandyslexia)',
    license: 'CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0)'
  }
];

async function downloadFile(url, destPath) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'DashEchoRunnersAssignment/1.0 (+https://github.com/dash-echo-demo)'
    }
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} fetching ${url}`);
  }
  const arrayBuffer = await response.arrayBuffer();
  await fs.writeFile(destPath, Buffer.from(arrayBuffer));
  return arrayBuffer.byteLength;
}

async function main() {
  await fs.mkdir(DASH_ORIG_DIR, { recursive: true });
  await fs.mkdir(FOOD_ORIG_DIR, { recursive: true });

  const dateFetched = new Date().toISOString().slice(0, 10);
  const results = [];

  for (const item of DASH_SOURCES) {
    const dest = path.join(DASH_ORIG_DIR, `${item.key}.png`);
    const bytes = await downloadFile(item.url, dest);
    console.log(`Downloaded ${item.key}.png (${Math.round(bytes / 1024)} KB)`);
    results.push({ ...item, dest, bytes });
  }

  for (const food of FOOD_SOURCES) {
    const ext = path.extname(new URL(food.url).pathname) || '.jpg';
    const dest = path.join(FOOD_ORIG_DIR, `${food.key}${ext.toLowerCase()}`);
    const bytes = await downloadFile(food.url, dest);
    console.log(`Downloaded ${food.key}${ext.toLowerCase()} (${Math.round(bytes / 1024)} KB)`);
    results.push({ ...food, dest, bytes });
  }

  await fs.writeFile(
    path.join(ROOT, 'public', 'images', 'originals', 'manifest.json'),
    JSON.stringify({ dateFetched, results }, null, 2),
    'utf8'
  );
  console.log('Fetch complete.');
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('fetch-images.mjs')) {
  main().catch((err) => {
    console.error('Fetch failed:', err.message);
    process.exit(1);
  });
}
