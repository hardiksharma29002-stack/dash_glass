import { useCallback, useEffect, useReducer, useRef } from 'react';

export type DemoState =
  | 'idle'
  | 'wake'
  | 'listen'
  | 'capture'
  | 'analyse'
  | 'detect'
  | 'answer'
  | 'reply'
  | 'action'
  | 'done'
  | 'paused';

export type TimelineActivePhase = Exclude<DemoState, 'idle' | 'paused'>;

export interface TimelineSegment {
  readonly state: TimelineActivePhase;
  readonly startMs: number;
  readonly endMs: number;
}

export const DEMO_DURATION_MS = 8000;

export const TIMELINE_SEGMENTS: readonly TimelineSegment[] = [
  { state: 'wake', startMs: 0, endMs: 600 },
  { state: 'listen', startMs: 600, endMs: 2200 },
  { state: 'capture', startMs: 2200, endMs: 2600 },
  { state: 'analyse', startMs: 2600, endMs: 3600 },
  { state: 'detect', startMs: 3600, endMs: 4600 },
  { state: 'answer', startMs: 4600, endMs: 5600 },
  { state: 'reply', startMs: 5600, endMs: 7200 },
  { state: 'action', startMs: 7200, endMs: 8000 }
];

export function phaseAtTime(elapsedMs: number): TimelineActivePhase {
  if (elapsedMs >= DEMO_DURATION_MS) return 'done';
  for (const seg of TIMELINE_SEGMENTS) {
    if (elapsedMs >= seg.startMs && elapsedMs < seg.endMs) {
      return seg.state;
    }
  }
  return 'wake';
}

export type DemoEvent =
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'REPLAY' }
  | { type: 'SKIP_TO_END' }
  | { type: 'TICK'; elapsedMs: number };

interface MachineState {
  status: DemoState;
  phase: DemoState;
  elapsedMs: number;
}

function reducer(state: MachineState, event: DemoEvent): MachineState {
  switch (event.type) {
    case 'PLAY': {
      if (state.status !== 'idle' && state.status !== 'done') return state;
      return { status: 'wake', phase: 'wake', elapsedMs: 0 };
    }
    case 'PAUSE': {
      if (
        state.status === 'idle' ||
        state.status === 'done' ||
        state.status === 'paused'
      ) {
        return state;
      }
      return { ...state, status: 'paused', phase: state.status };
    }
    case 'RESUME': {
      if (state.status !== 'paused') return state;
      const resumedPhase = phaseAtTime(state.elapsedMs);
      return { status: resumedPhase, phase: resumedPhase, elapsedMs: state.elapsedMs };
    }
    case 'REPLAY': {
      return { status: 'wake', phase: 'wake', elapsedMs: 0 };
    }
    case 'SKIP_TO_END': {
      return { status: 'done', phase: 'done', elapsedMs: DEMO_DURATION_MS };
    }
    case 'TICK': {
      if (state.status === 'idle' || state.status === 'paused' || state.status === 'done') {
        return state;
      }
      const nextElapsed = Math.min(DEMO_DURATION_MS, Math.max(0, event.elapsedMs));
      const nextPhase = phaseAtTime(nextElapsed);
      return {
        status: nextPhase,
        phase: nextPhase,
        elapsedMs: nextElapsed
      };
    }
  }
}

export function useTimeline(reducedMotion: boolean) {
  const [machine, dispatch] = useReducer(
    reducer,
    reducedMotion,
    (isReduced): MachineState =>
      isReduced
        ? { status: 'done', phase: 'done', elapsedMs: DEMO_DURATION_MS }
        : { status: 'idle', phase: 'idle', elapsedMs: 0 }
  );

  const rafRef = useRef<number | null>(null);
  const startTimestampRef = useRef<number>(0);
  const baseElapsedRef = useRef<number>(0);
  const elapsedRef = useRef<number>(machine.elapsedMs);
  elapsedRef.current = machine.elapsedMs;

  const isRunning =
    machine.status !== 'idle' &&
    machine.status !== 'paused' &&
    machine.status !== 'done';

  useEffect(() => {
    if (reducedMotion) {
      dispatch({ type: 'SKIP_TO_END' });
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (!isRunning) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    baseElapsedRef.current = elapsedRef.current;
    startTimestampRef.current = performance.now();

    const step = (now: number) => {
      const nextElapsed = baseElapsedRef.current + (now - startTimestampRef.current);
      dispatch({ type: 'TICK', elapsedMs: nextElapsed });
      if (nextElapsed < DEMO_DURATION_MS) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isRunning]);

  const play = useCallback(() => {
    if (reducedMotion) {
      dispatch({ type: 'SKIP_TO_END' });
      return;
    }
    dispatch({ type: 'PLAY' });
  }, [reducedMotion]);

  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), []);
  const resume = useCallback(() => {
    if (reducedMotion) {
      dispatch({ type: 'SKIP_TO_END' });
      return;
    }
    dispatch({ type: 'RESUME' });
  }, [reducedMotion]);

  const replay = useCallback(() => {
    if (reducedMotion) {
      dispatch({ type: 'SKIP_TO_END' });
      return;
    }
    dispatch({ type: 'REPLAY' });
  }, [reducedMotion]);

  const skipToEnd = useCallback(() => dispatch({ type: 'SKIP_TO_END' }), []);

  return {
    status: machine.status,
    phase: machine.phase,
    elapsedMs: machine.elapsedMs,
    isRunning,
    play,
    pause,
    resume,
    replay,
    skipToEnd
  };
}
