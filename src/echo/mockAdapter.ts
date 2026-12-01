import { PLATES, computePlateAnalysis, type PlateSpec } from '../data/nutrition';
import type { EchoAdapter, EchoEvent, PhoneAction, PlateAnalysis } from './types';

function findPlateByImageRef(imageRef: string): PlateSpec {
  const match = Object.values(PLATES).find(
    (plate) => plate.id === imageRef || plate.photo === imageRef
  );
  return match ?? PLATES['poha-eggs'];
}

export class MockEchoAdapter implements EchoAdapter {
  readonly kind = 'mock' as const;

  async *listen(): AsyncIterable<EchoEvent> {
    yield { type: 'wake' };
    yield { type: 'utterance', text: 'Hey Echo, tell me the protein in this.' };
    yield { type: 'photo', imageRef: PLATES['poha-eggs'].photo };
  }

  async analysePlate(imageRef: string): Promise<PlateAnalysis> {
    const plate = findPlateByImageRef(imageRef);
    return computePlateAnalysis(plate);
  }

  async speak(text: string): Promise<void> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    await new Promise<void>((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-IN';
      utterance.rate = 1.02;
      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      synth.speak(utterance);
    });
  }

  async perform(_action: PhoneAction): Promise<{ ok: boolean }> {
    return { ok: true };
  }
}

export const defaultEchoAdapter: EchoAdapter = new MockEchoAdapter();
