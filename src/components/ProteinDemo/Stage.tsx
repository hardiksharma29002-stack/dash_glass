import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { COPY } from '../../data/copy';
import { PLATES, computePlateAnalysis, formatEchoReply, type PlateSpec } from '../../data/nutrition';
import { defaultEchoAdapter } from '../../echo/mockAdapter';
import type { DetectionBox, PlateAnalysis } from '../../echo/types';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useTimeline, type DemoState } from '../../hooks/useTimeline';
import { Viewfinder } from './Viewfinder';
import { ReplyBubble } from './ReplyBubble';
import { Counter } from './Counter';
import { PhoneToast } from './PhoneToast';
import { Controls } from './Controls';
import styles from './Stage.module.css';

function announcementForPhase(
  phase: DemoState,
  analysis: PlateAnalysis,
  echoReply: string
): string {
  switch (phase) {
    case 'wake':
      return 'Echo is listening.';
    case 'listen':
      return `You asked: ${COPY.demo.userLine}`;
    case 'capture':
      return 'One still photo taken.';
    case 'analyse':
      return 'Scanning visible items on the plate.';
    case 'detect':
      return `Detected ${analysis.items.map((item) => `${item.name}, about ${item.grams} grams`).join(' and ')}.`;
    case 'answer':
      return `Estimated total: about ${analysis.totalProteinG} grams of protein, range ${analysis.rangeG[0]} to ${analysis.rangeG[1]} grams.`;
    case 'reply':
      return `Echo says: ${echoReply}`;
    case 'action':
    case 'done':
      return `Logged to breakfast: about ${analysis.totalProteinG} grams protein.`;
    case 'paused':
      return 'Demo paused.';
    default:
      return '';
  }
}

export function Stage() {
  const stageContainerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(stageContainerRef, {
    threshold: [0, 0.3, 0.6, 0.9]
  });

  const [plateId, setPlateId] = useState<PlateSpec['id']>('poha-eggs');
  const [boxOverrides, setBoxOverrides] = useState<Record<string, Record<string, DetectionBox>>>({});
  const [analysis, setAnalysis] = useState<PlateAnalysis>(() =>
    computePlateAnalysis(PLATES['poha-eggs'])
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  const debugMode = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('debug') === '1';
  }, []);

  const canSpeak = useMemo(() => {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }, []);

  const plate = PLATES[plateId];
  const timeline = useTimeline(reducedMotion);

  const hasAutoPlayedRef = useRef(false);
  const autoPausedRef = useRef(false);
  const performedActionForRunRef = useRef(false);
  const prefetchedPlatesRef = useRef<Record<string, boolean>>({});

  const prefetchAltPlate = useCallback(() => {
    const nextId: PlateSpec['id'] = plateId === 'poha-eggs' ? 'plain-poha' : 'poha-eggs';
    if (prefetchedPlatesRef.current[nextId]) return;
    prefetchedPlatesRef.current[nextId] = true;
    const target = PLATES[nextId].photo.replace('.webp', '-1024.webp');
    const img = new Image();
    img.src = target;
  }, [plateId]);

  useEffect(() => {
    let cancelled = false;
    const activeOverrides = boxOverrides[plateId];
    if (activeOverrides) {
      setAnalysis(computePlateAnalysis(plate, activeOverrides));
      return;
    }

    defaultEchoAdapter.analysePlate(plate.photo).then((result) => {
      if (!cancelled) {
        setAnalysis(result);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [plate, plateId, boxOverrides]);

  useEffect(() => {
    if (reducedMotion) return;
    if (inView.ratio >= 0.6 && !hasAutoPlayedRef.current && timeline.status === 'idle') {
      hasAutoPlayedRef.current = true;
      timeline.play();
    }
  }, [inView.ratio, reducedMotion, timeline]);

  useEffect(() => {
    if (reducedMotion) return;

    if (timeline.isRunning && inView.ratio < 0.3 && inView.ratio >= 0) {
      autoPausedRef.current = true;
      timeline.pause();
    } else if (
      timeline.status === 'paused' &&
      autoPausedRef.current &&
      inView.ratio >= 0.35 &&
      document.visibilityState === 'visible'
    ) {
      autoPausedRef.current = false;
      timeline.resume();
    }
  }, [inView.ratio, reducedMotion, timeline]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (reducedMotion) return;
      if (document.visibilityState === 'hidden' && timeline.isRunning) {
        autoPausedRef.current = true;
        timeline.pause();
      } else if (
        document.visibilityState === 'visible' &&
        timeline.status === 'paused' &&
        autoPausedRef.current &&
        inView.ratio >= 0.3
      ) {
        autoPausedRef.current = false;
        timeline.resume();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [inView.ratio, reducedMotion, timeline]);

  const effectivePhase: DemoState = reducedMotion
    ? 'done'
    : timeline.status === 'paused'
      ? timeline.phase
      : timeline.status;

  useEffect(() => {
    if (effectivePhase === 'wake') {
      performedActionForRunRef.current = false;
    }
    if ((effectivePhase === 'action' || effectivePhase === 'done') && !performedActionForRunRef.current) {
      performedActionForRunRef.current = true;
      void defaultEchoAdapter.perform({
        type: 'log',
        category: 'meal',
        payload: {
          plateId,
          totalProteinG: analysis.totalProteinG,
          rangeG: analysis.rangeG
        }
      });
    }
  }, [analysis.rangeG, analysis.totalProteinG, effectivePhase, plateId]);

  const echoReply = useMemo(
    () => formatEchoReply(plateId, analysis),
    [plateId, analysis]
  );

  const liveAnnouncement = useMemo(
    () => announcementForPhase(timeline.status, analysis, echoReply),
    [timeline.status, analysis, echoReply]
  );

  const handleListen = useCallback(async () => {
    if (!canSpeak) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    await defaultEchoAdapter.speak(echoReply);
    setIsSpeaking(false);
  }, [canSpeak, echoReply, isSpeaking]);

  const handleTogglePlate = useCallback(() => {
    if (canSpeak) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    const nextId: PlateSpec['id'] = plateId === 'poha-eggs' ? 'plain-poha' : 'poha-eggs';
    setPlateId(nextId);
    hasAutoPlayedRef.current = true;
    autoPausedRef.current = false;
    timeline.replay();
  }, [canSpeak, plateId, timeline]);

  const handleManualPause = useCallback(() => {
    autoPausedRef.current = false;
    timeline.pause();
  }, [timeline]);

  const handleManualReplay = useCallback(() => {
    autoPausedRef.current = false;
    timeline.replay();
  }, [timeline]);

  const nudgeBox = useCallback(
    (itemId: string, prop: keyof DetectionBox, delta: number) => {
      setBoxOverrides((prev) => {
        const currentForPlate = prev[plateId] ?? {};
        const fallback = plate.items.find((i) => i.id === itemId)?.box ?? { x: 0.1, y: 0.1, w: 0.3, h: 0.3 };
        const cur = currentForPlate[itemId] ?? fallback;
        const updatedBox: DetectionBox = {
          ...cur,
          [prop]: Number(Math.max(0, Math.min(1, cur[prop] + delta)).toFixed(2))
        };
        const nextPlateMap = { ...currentForPlate, [itemId]: updatedBox };
        const updatedAnalysis = computePlateAnalysis(plate, nextPlateMap);
        console.log('[Echo Debug Plate JSON]', JSON.stringify({ plateId, boxes: nextPlateMap, analysis: updatedAnalysis }, null, 2));
        return { ...prev, [plateId]: nextPlateMap };
      });
    },
    [plate, plateId]
  );

  const showToast = effectivePhase === 'action' || effectivePhase === 'done' || reducedMotion;

  const ioFlow = [
    { id: 'voice', label: '1. Voice in', active: ['wake', 'listen', 'capture', 'analyse', 'detect', 'answer', 'reply', 'action', 'done'].includes(effectivePhase) },
    { id: 'still', label: '2. 1 still frame', active: ['capture', 'analyse', 'detect', 'answer', 'reply', 'action', 'done'].includes(effectivePhase) },
    { id: 'audio', label: '3. Open-ear reply', active: ['reply', 'action', 'done'].includes(effectivePhase) },
    { id: 'phone', label: '4. Phone log', active: ['action', 'done'].includes(effectivePhase) }
  ];

  return (
    <section
      id="demo"
      ref={stageContainerRef}
      className={`section ${styles.sectionWrap}`}
      aria-labelledby="demo-heading"
    >
      <div className={`container ${styles.glowBg}`}>
        <div className={styles.containerInner}>
          <div className={`${styles.headerBlock} measure`}>
            <div className={styles.conceptBadgeRow}>
              <span className={styles.conceptBadge}>{COPY.demo.conceptLabel}</span>
              {debugMode && <span className={styles.mockBadge}>mock adapter</span>}
            </div>
            <h2 id="demo-heading">{COPY.demo.h2}</h2>
            <p className={styles.sub}>{COPY.demo.sub}</p>
          </div>

          <div className={styles.grid}>
            <Viewfinder
              plate={plate}
              analysis={analysis}
              phase={effectivePhase}
              elapsedMs={timeline.elapsedMs}
              reducedMotion={reducedMotion}
              debugMode={debugMode}
              caption={COPY.demo.idleCaption}
              chipLabel={COPY.demo.photoChip}
              onStartDemo={timeline.play}
            />

            <div className={styles.panel}>
              <ol className={styles.ioStrip} aria-label="Echo hardware flow">
                {ioFlow.map((step) => (
                  <li
                    key={step.id}
                    className={`${styles.ioStep} ${step.active ? styles.ioStepActive : ''}`}
                  >
                    <span className={styles.ioDot} aria-hidden="true" />
                    <span>{step.label}</span>
                  </li>
                ))}
              </ol>

              <ReplyBubble
                userLine={COPY.demo.userLine}
                echoReply={echoReply}
                phase={effectivePhase}
                elapsedMs={timeline.elapsedMs}
                reducedMotion={reducedMotion}
                liveAnnouncement={liveAnnouncement}
              />

              <Counter
                analysis={analysis}
                phase={effectivePhase}
                elapsedMs={timeline.elapsedMs}
                reducedMotion={reducedMotion}
              />

              <PhoneToast visible={showToast} totalProteinG={analysis.totalProteinG} />

              <Controls
                status={timeline.status}
                isRunning={timeline.isRunning}
                reducedMotion={reducedMotion}
                canSpeak={canSpeak}
                isSpeaking={isSpeaking}
                activePlateId={plateId}
                onPlay={timeline.play}
                onPause={handleManualPause}
                onResume={timeline.resume}
                onReplay={handleManualReplay}
                onListen={handleListen}
                onTogglePlate={handleTogglePlate}
                onPrefetchAltPlate={prefetchAltPlate}
              />

              {reducedMotion && (
                <ol className={styles.staticSteps}>
                  <li>Wake word heard and mic armed</li>
                  <li>Voice prompt: {COPY.demo.userLine}</li>
                  <li>One still photo captured (no live video)</li>
                  <li>
                    Items detected:{' '}
                    {analysis.items.map((item) => `${item.name} (~${item.grams} g)`).join(', ')}
                  </li>
                  <li>
                    Computed total: about {analysis.totalProteinG} g ({analysis.rangeG[0]} to{' '}
                    {analysis.rangeG[1]} g estimate)
                  </li>
                  <li>Phone logged meal automatically</li>
                </ol>
              )}

              <p className={styles.disclaimer}>{COPY.demo.disclaimer}</p>

              {debugMode && (
                <div className={styles.debugBox}>
                  <strong>Debug box calibration ({plateId})</strong>
                  {plate.items.map((ing, idx) => {
                    const current = analysis.items[idx]?.box ?? ing.box;
                    return (
                      <div key={ing.id} className={styles.debugItem}>
                        <span>
                          {ing.shortLabel}: x={current.x} y={current.y} w={current.w} h={current.h}
                        </span>
                        <div className={styles.debugControls}>
                          {(['x', 'y', 'w', 'h'] as const).map((prop) => (
                            <span key={prop} className={styles.debugControls}>
                              <button
                                type="button"
                                className={styles.nudgeBtn}
                                onClick={() => nudgeBox(ing.id, prop, -0.02)}
                              >
                                {prop}-
                              </button>
                              <button
                                type="button"
                                className={styles.nudgeBtn}
                                onClick={() => nudgeBox(ing.id, prop, 0.02)}
                              >
                                {prop}+
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
