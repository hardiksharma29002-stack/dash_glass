import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { HERO_SLIDES, dashSrcSet } from '../data/media';
import { useReducedMotion } from '../hooks/useReducedMotion';
import styles from './Slider.module.css';

export function Slider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenSlides, setBrokenSlides] = useState<Record<string, boolean>>({});
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(HERO_SLIDES.length - 1, index));
      setActiveIndex(clamped);
      const track = trackRef.current;
      if (!track) return;
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    },
    [reducedMotion]
  );

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const track = trackRef.current;
      if (!track || track.clientWidth === 0) return;
      const next = Math.round(track.scrollLeft / track.clientWidth);
      const clamped = Math.max(0, Math.min(HERO_SLIDES.length - 1, next));
      setActiveIndex(clamped);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    }
  };

  return (
    <div className={styles.sliderRoot} onKeyDown={handleKeyDown}>
      <div className={styles.thumbRail} role="tablist" aria-label="Dash Echo gallery thumbnails">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View slide ${index + 1}: ${slide.caption}`}
              className={`${styles.thumbBtn} ${isActive ? styles.thumbBtnActive : ''}`}
              onClick={() => goToSlide(index)}
            >
              <img
                src={`/images/dash/${slide.key}-480.webp`}
                alt=""
                width={72}
                height={90}
                loading="eager"
                decoding="async"
                className={styles.thumbImg}
              />
            </button>
          );
        })}
      </div>

      <div className={styles.mainColumn}>
        <div
          className={styles.stageFrame}
          role="region"
          aria-roledescription="carousel"
          aria-label="Dash Echo product gallery"
        >
          <div
            ref={trackRef}
            className={styles.track}
            tabIndex={0}
            aria-label="Product gallery slides, use left and right arrow keys to navigate"
            onScroll={handleScroll}
          >
            {HERO_SLIDES.map((slide, index) => {
              const isBroken = Boolean(brokenSlides[slide.id]);
              return (
                <figure
                  key={slide.id}
                  className={`${styles.slide} ${slide.backdrop === 'dark' ? styles.slideDark : ''}`}
                  aria-label={`Slide ${index + 1} of ${HERO_SLIDES.length}`}
                >
                  <div className={styles.mediaWrap}>
                    {isBroken ? (
                      <p className={styles.imgFallback}>{slide.alt}</p>
                    ) : (
                      <picture>
                        <source
                          type="image/avif"
                          srcSet={dashSrcSet(slide.key, 'avif')}
                          sizes="(min-width: 768px) 480px, 72vw"
                        />
                        <source
                          type="image/webp"
                          srcSet={dashSrcSet(slide.key, 'webp')}
                          sizes="(min-width: 768px) 480px, 72vw"
                        />
                        <img
                          ref={
                            index === 0
                              ? (el) => {
                                  if (el) el.fetchPriority = 'high';
                                }
                              : undefined
                          }
                          src={`/images/dash/${slide.key}-1024.webp`}
                          alt={slide.alt}
                          width={1024}
                          height={1024}
                          loading="eager"
                          decoding={index === 0 ? 'sync' : 'async'}
                          className={styles.slideImg}
                          onLoad={(e) => {
                            e.currentTarget.decode?.().catch(() => {});
                          }}
                          onError={() => setBrokenSlides((prev) => ({ ...prev, [slide.id]: true }))}
                        />
                      </picture>
                    )}
                  </div>
                  <figcaption className={styles.slideCaption}>
                    <span>{slide.caption}</span>
                    <span>
                      {index + 1} / {HERO_SLIDES.length}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        <div className={styles.controlsRow}>
          <div className={styles.dots} aria-label="Slide selector">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  className={styles.dotBtn}
                  aria-label={`Go to slide ${index + 1} of ${HERO_SLIDES.length}: ${slide.caption}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => goToSlide(index)}
                >
                  <span className={styles.dotPill} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className={styles.navBtns}>
            <button
              type="button"
              className={styles.navBtn}
              aria-label="Previous slide"
              disabled={activeIndex === 0}
              onClick={() => goToSlide(activeIndex - 1)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className={styles.navBtn}
              aria-label="Next slide"
              disabled={activeIndex === HERO_SLIDES.length - 1}
              onClick={() => goToSlide(activeIndex + 1)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
