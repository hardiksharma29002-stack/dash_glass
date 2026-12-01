/**
 * DashActionsAdapter (Stub — do not use until official Dash Actions docs arrive)
 *
 * Missing details required from https://www.dashglasses.com/pages/developers (or owner):
 * 1. Official Dash Actions npm package name and runtime environment.
 * 2. Authentication method / token exchange (must live on an owner-managed server, never in client JS).
 * 3. How a custom voice intent or skill is registered with "Hey Echo".
 * 4. How a single still camera frame is requested and returned (never a live video stream).
 * 5. How conversational audio replies are dispatched to the open-ear speakers.
 * 6. How companion phone actions (run logs, meal logs, local reminders) are invoked.
 */
import type { EchoAdapter, EchoEvent, PhoneAction, PlateAnalysis } from './types';

const NOT_PROVIDED_MSG = 'SDK docs not provided';

export class DashActionsAdapter implements EchoAdapter {
  readonly kind = 'dash-actions' as const;

  async *listen(): AsyncIterable<EchoEvent> {
    throw new Error(NOT_PROVIDED_MSG);
  }

  async analysePlate(_imageRef: string): Promise<PlateAnalysis> {
    throw new Error(NOT_PROVIDED_MSG);
  }

  async speak(_text: string): Promise<void> {
    throw new Error(NOT_PROVIDED_MSG);
  }

  async perform(_action: PhoneAction): Promise<{ ok: boolean }> {
    throw new Error(NOT_PROVIDED_MSG);
  }
}
