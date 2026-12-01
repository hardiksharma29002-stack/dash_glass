import type { DetectionBox, PlateAnalysis, PlateItem } from '../echo/types';

export interface NutritionIngredient {
  readonly id: string;
  readonly name: string;
  readonly shortLabel: string;
  readonly grams: number;
  readonly proteinPer100g: number;
  readonly source: string;
  readonly box: DetectionBox;
}

export interface PlateSpec {
  readonly id: 'poha-eggs' | 'plain-poha';
  readonly title: string;
  readonly photo: string;
  readonly thumb: string;
  readonly alt: string;
  readonly items: readonly NutritionIngredient[];
  readonly rangePct: number;
  readonly confidence: 'low' | 'medium' | 'high';
  readonly notes: string;
}

export const PLATES: Record<PlateSpec['id'], PlateSpec> = {
  'poha-eggs': {
    id: 'poha-eggs',
    title: 'Poha with boiled eggs',
    photo: '/images/food/plate-poha-eggs.webp',
    thumb: '/images/food/plate-poha-eggs-480.webp',
    alt: 'Top-down photo of a beige plate holding yellow cooked poha on the left and six quartered boiled egg wedges dusted with mild red spice on the right.',
    items: [
      {
        id: 'poha',
        name: 'Poha (cooked, with onions & herbs)',
        shortLabel: 'Poha',
        grams: 200,
        proteinPer100g: 3.0,
        source: 'IFCT 2017 (NIN India): rice flakes raw 7.44 g / 100 g, hydrated cooked ~2.5x weight (~3.0 g / 100 g)',
        box: { x: 0.15, y: 0.15, w: 0.34, h: 0.57 }
      },
      {
        id: 'boiled-eggs',
        name: 'Boiled egg (6 wedges)',
        shortLabel: 'Boiled eggs',
        grams: 95,
        proteinPer100g: 12.58,
        source: 'USDA FoodData Central: Egg, whole, cooked, hard-boiled (12.58 g / 100 g)',
        box: { x: 0.51, y: 0.17, w: 0.27, h: 0.55 }
      }
    ],
    rangePct: 15,
    confidence: 'medium',
    notes: 'Visible portion estimate. Hidden cooking oil or egg size changes the final count.'
  },
  'plain-poha': {
    id: 'plain-poha',
    title: 'Cooked poha (low protein)',
    photo: '/images/food/plate-plain-poha.webp',
    thumb: '/images/food/plate-plain-poha-480.webp',
    alt: 'Close-up photo of cooked yellow poha with green peas and roasted peanuts in a bowl.',
    items: [
      {
        id: 'cooked-poha',
        name: 'Cooked poha (with green peas)',
        shortLabel: 'Cooked poha',
        grams: 165,
        proteinPer100g: 3.0,
        source: 'IFCT 2017 (NIN India): rice flakes hydrated cooked (~3.0 g / 100 g)',
        box: { x: 0.12, y: 0.12, w: 0.76, h: 0.52 }
      },
      {
        id: 'peanuts',
        name: 'Roasted peanuts (visible garnish)',
        shortLabel: 'Peanuts',
        grams: 4,
        proteinPer100g: 25.8,
        source: 'USDA FoodData Central: Peanuts, all types, dry-roasted (25.8 g / 100 g)',
        box: { x: 0.23, y: 0.52, w: 0.2, h: 0.22 }
      }
    ],
    rangePct: 15,
    confidence: 'medium',
    notes: 'Grain-based breakfast without eggs or dairy stays lower in protein.'
  }
};

export function computePlateAnalysis(
  plate: PlateSpec,
  overrideBoxes?: Record<string, DetectionBox>
): PlateAnalysis {
  const items: PlateItem[] = plate.items.map((ing) => ({
    name: ing.name,
    grams: ing.grams,
    proteinG: Number(((ing.grams * ing.proteinPer100g) / 100).toFixed(1)),
    box: overrideBoxes?.[ing.id] ?? ing.box
  }));

  const exactTotal = items.reduce((sum, item) => sum + item.proteinG, 0);
  const roundedTotal = Math.round(exactTotal);
  const factor = plate.rangePct / 100;
  const minG = Math.max(1, Math.round(exactTotal * (1 - factor)));
  const maxG = Math.max(minG + 1, Math.round(exactTotal * (1 + factor)));

  return {
    items,
    totalProteinG: roundedTotal,
    rangeG: [minG, maxG],
    confidence: plate.confidence,
    notes: plate.notes
  };
}

export function formatEchoReply(plateId: PlateSpec['id'], analysis: PlateAnalysis): string {
  if (plateId === 'poha-eggs') {
    return `About ${analysis.totalProteinG} grams of protein, mostly from the boiled eggs. That’s an estimate.`;
  }
  return `About ${analysis.totalProteinG} grams of protein, mostly from the poha and a few peanuts. That’s an estimate.`;
}
