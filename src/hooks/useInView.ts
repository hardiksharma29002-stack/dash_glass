import { useEffect, useState, type RefObject } from 'react';

export interface InViewOptions {
  threshold?: number | number[];
  rootMargin?: string;
}

export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  options: InViewOptions = {}
): { isIntersecting: boolean; ratio: number } {
  const [state, setState] = useState({ isIntersecting: false, ratio: 0 });
  const thresholdKey = Array.isArray(options.threshold)
    ? options.threshold.join(',')
    : String(options.threshold ?? 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setState({ isIntersecting: true, ratio: 1 });
      return;
    }

    const parsedThreshold = thresholdKey.includes(',')
      ? thresholdKey.split(',').map(Number)
      : Number(thresholdKey);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setState({
          isIntersecting: entry.isIntersecting,
          ratio: entry.intersectionRatio
        });
      },
      {
        threshold: parsedThreshold,
        rootMargin: options.rootMargin ?? '0px'
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, thresholdKey, options.rootMargin]);

  return state;
}
