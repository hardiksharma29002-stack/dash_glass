export interface DashImageAsset {
  readonly id: string;
  readonly key: string;
  readonly alt: string;
  readonly caption: string;
  readonly backdrop: 'light' | 'dark';
}

export const HERO_SLIDES: readonly DashImageAsset[] = [
  {
    id: 'slide-1',
    key: 'slide-01',
    alt: 'Macro close-up of glossy black Dash Echo frame corner camera lens against a dark backdrop with three floating photo frames.',
    caption: 'Dash Echo on your next run.',
    backdrop: 'dark'
  },
  {
    id: 'slide-2',
    key: 'slide-02',
    alt: 'Three-quarter studio view of glossy black Wayfarer Dash Echo glasses on a warm surface showing both corner camera housings and the Dash Glasses temple mark.',
    caption: 'Open-ear, so traffic stays audible.',
    backdrop: 'light'
  },
  {
    id: 'slide-3',
    key: 'slide-03',
    alt: 'Close-up of the integrated camera lens on the glossy black Dash Echo frame corner with caption Integrated Camera, 1080p, Hands-free.',
    caption: 'An 8MP camera for a quick plate photo.',
    backdrop: 'light'
  },
  {
    id: 'slide-4',
    key: 'slide-04',
    alt: 'Side profile of Dash Echo glasses showing the Dash Glasses temple mark, metal hinge, and inner-temple magnetic charging port.',
    caption: 'Say “Hey Echo” and keep running.',
    backdrop: 'light'
  },
  {
    id: 'slide-5',
    key: 'slide-05',
    alt: 'Three-quarter angle of glossy black Dash Echo glasses on a neutral studio surface with caption Wear it everywhere, Glossy black, All day.',
    caption: 'Safe in sweat and rain.',
    backdrop: 'light'
  },
  {
    id: 'slide-6',
    key: 'slide-06',
    alt: 'Dash Echo glasses resting on a dark textured case with glowing amber audio waveform bars behind them and caption Listen, Capture, Move.',
    caption: 'Up to 8 hours between charges.',
    backdrop: 'dark'
  },
  {
    id: 'slide-7',
    key: 'slide-07',
    alt: 'First-person point of view looking through the black Dash Echo Wayfarer lens frame indoors with a REC badge.',
    caption: 'Wayfarer frame, prescription ready.',
    backdrop: 'dark'
  }
];

export const EXTRA_ECHO_MEDIA = {
  col1: {
    key: 'col-01',
    alt: 'Three-quarter studio view of Dash Echo V3 Camera Glasses on a light backdrop.'
  },
  col2: {
    key: 'col-02',
    alt: 'Front view of glossy black Dash Echo glasses on a dark studio backdrop showing the integrated camera.'
  },
  col3: {
    key: 'col-03',
    alt: 'Side view of Dash Echo V3 glasses showing the sculpted black temple.'
  },
  col4: {
    key: 'col-04',
    alt: 'Angled top view of Dash Echo glasses on a dark surface highlighting the flush camera housing.'
  }
} as const;

export function dashSrcSet(key: string, format: 'avif' | 'webp'): string {
  return [480, 768, 1024]
    .map((w) => `/images/dash/${key}-${w}.${format} ${w}w`)
    .join(', ');
}
