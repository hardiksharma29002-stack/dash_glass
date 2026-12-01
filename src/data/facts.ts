export interface FactEntry<T = string> {
  readonly value: T;
  readonly sourceUrl: string;
  readonly checkedOn: string;
  readonly note?: string;
}

const ECHO_URL = 'https://www.dashglasses.com/products/echo';
const CHECKED_ON = '2026-12-01';

export const PRODUCT_FACTS = {
  productName: {
    value: 'Dash Echo AI Camera Glasses',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  salePriceInr: {
    value: 14999,
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  } satisfies FactEntry<number>,
  regularPriceInr: {
    value: 24999,
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  } satisfies FactEntry<number>,
  discountPercent: {
    value: 40,
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  } satisfies FactEntry<number>,
  camera: {
    value: '8MP camera',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON,
    note: 'Uses 8MP camera per main.md truth table; avoids conflicting brand wording.'
  },
  assistant: {
    value: '“Hey Echo”',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  audio: {
    value: 'Open-ear, dual speakers, dual mics',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  range: {
    value: 'Bluetooth 5.4, 20 ft',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  battery: {
    value: 'Up to 8 hours',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON,
    note: 'Matches Echo spec & FAQ (8 hr over 10 hr meta claim).'
  },
  waterResistance: {
    value: 'Safe in sweat & rain',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON,
    note: 'Splash and sweat resistant. Do not submerge.'
  },
  frameWidthMm: {
    value: 138,
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  } satisfies FactEntry<number>,
  frameDimensions: {
    value: 'Wayfarer. 138 mm width, 18 mm bridge, 140 mm temple, 38 mm lens height',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  frameFit: {
    value: 'Fits medium to large faces best',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  prescription: {
    value: 'Supports prescription lenses, fitted with warranty intact',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  charging: {
    value: 'Magnetic fast charging cable in box',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  inTheBox: {
    value: 'Glasses, magnetic cable, cleaning cloth, guidebook',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  shippingSpeed: {
    value: 'Ships in 24 hrs',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  shippingCost: {
    value: 'Free shipping',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  replacement: {
    value: '7-day replacement',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  warranty: {
    value: '6-month warranty',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  paymentMethod: {
    value: 'COD available',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  referralOffer: {
    value: 'Refer a friend and you both get 15% off.',
    sourceUrl: ECHO_URL,
    checkedOn: CHECKED_ON
  },
  developersUrl: 'https://www.dashglasses.com/pages/developers',
  officialUrl: ECHO_URL,
  checkedOn: CHECKED_ON
} as const;

export const MARKET_FACTS = {
  indiaRacers: {
    value: 'About 2.5 million Indians race at least once a year.',
    sourceLabel: 'ThePrint / Mint (Procam International)',
    sourceUrl: 'https://theprint.in/',
    checkedOn: CHECKED_ON
  },
  competitorVanguard: {
    name: 'Oakley Meta Vanguard',
    launchPriceInr: 52300,
    launchedNote: 'at launch, February 2026',
    garminStravaSync: 'Yes',
    sourceUrl: 'https://www.business-standard.com/',
    checkedOn: CHECKED_ON
  }
} as const;

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
