export type EchoEvent =
  | { type: 'wake' }
  | { type: 'utterance'; text: string }
  | { type: 'photo'; imageRef: string }; // one still, never a video stream

export interface DetectionBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PlateItem {
  name: string;
  grams: number;
  proteinG: number;
  box: DetectionBox;
}

export interface PlateAnalysis {
  items: PlateItem[];
  totalProteinG: number;
  rangeG: [number, number];
  confidence: 'low' | 'medium' | 'high';
  notes?: string;
}

export type PhoneAction =
  | { type: 'log'; category: 'run' | 'meal'; payload: Record<string, unknown> }
  | { type: 'reminder'; at: string; text: string };

export interface EchoAdapter {
  readonly kind: 'mock' | 'dash-actions';
  listen(): AsyncIterable<EchoEvent>;
  analysePlate(imageRef: string): Promise<PlateAnalysis>;
  speak(text: string): Promise<void>; // open-ear audio out
  perform(action: PhoneAction): Promise<{ ok: boolean }>; // action on the phone
}
