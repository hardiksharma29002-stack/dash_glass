import fs from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';

const schema = JSON.parse(await fs.readFile('echo-app/schemas/plate_analysis.json', 'utf8'));
const ajv = new Ajv2020({ allErrors: true });
const validate = ajv.compile(schema);

// Validate representative PlateAnalysis structures matching nutrition.ts computations
const plateAOutput = {
  items: [
    { name: 'Poha (cooked, with onions & herbs)', grams: 200, proteinG: 6.0, box: { x: 0.16, y: 0.14, w: 0.4, h: 0.58 } },
    { name: 'Boiled egg (6 wedges)', grams: 95, proteinG: 12.0, box: { x: 0.48, y: 0.16, w: 0.3, h: 0.56 } }
  ],
  totalProteinG: 18,
  rangeG: [15, 21],
  confidence: 'medium',
  notes: 'Visible portion estimate.'
};

const plateBOutput = {
  items: [
    { name: 'Cooked poha (with green peas)', grams: 165, proteinG: 5.0, box: { x: 0.12, y: 0.12, w: 0.76, h: 0.52 } },
    { name: 'Roasted peanuts (visible garnish)', grams: 4, proteinG: 1.0, box: { x: 0.23, y: 0.52, w: 0.2, h: 0.22 } }
  ],
  totalProteinG: 6,
  rangeG: [5, 7],
  confidence: 'medium',
  notes: 'Low-protein meal.'
};

for (const [label, payload] of [['plateA', plateAOutput], ['plateB', plateBOutput]]) {
  const ok = validate(payload);
  if (!ok) {
    console.error(`${label} failed schema:`, validate.errors);
    process.exit(1);
  }
  console.log(`${label} schema validation passed (totalProteinG=${payload.totalProteinG})`);
}
