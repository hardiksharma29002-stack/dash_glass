import { useCallback, useEffect, useRef, useState } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { COPY } from './data/copy';
import { Header } from './components/Header';
import { Slider } from './components/Slider';
import { PriceBlock } from './components/PriceBlock';
import { BuyButton } from './components/BuyButton';
import { TrustRow } from './components/TrustRow';
import { StickyBuyBar } from './components/StickyBuyBar';
import { DemoCheckoutSheet } from './components/DemoCheckoutSheet';
import { PainStatement } from './components/PainStatement';
import { Stage as ProteinDemo } from './components/ProteinDemo/Stage';
import { DayBeat } from './components/DayBeat';
import { FactTile } from './components/FactTile';
import { CompareTable } from './components/CompareTable';
import { FaqItem } from './components/FaqItem';
import { Footer } from './components/Footer';
import styles from './App.module.css';

export function App() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetTrigger, setSheetTrigger] = useState<HTMLElement | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const heroBuyRef = useRef<HTMLButtonElement | null>(null);
  const finalCtaRef = useRef<HTMLElement | null>(null);

  const openCheckout = useCallback((trigger: HTMLButtonElement) => {
    setSheetTrigger(trigger);
    setSheetOpen(true);
  }, []);

  const closeCheckout = useCallback(() => {
    setSheetOpen(false);
  }, []);

  useEffect(() => {
    const heroBtn = heroBuyRef.current;
    if (!heroBtn || typeof IntersectionObserver === 'undefined') return;

    let heroPassed = false;
    let finalVisible = false;

    const updateBar = () => {
      setShowStickyBar(heroPassed && !finalVisible);
    };

    const heroObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        heroPassed = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        updateBar();
      },
      { threshold: 0 }
    );

    heroObserver.observe(heroBtn);

    const finalEl = finalCtaRef.current;
    let finalObserver: IntersectionObserver | null = null;
    if (finalEl) {
      finalObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          finalVisible = entry.isIntersecting;
          updateBar();
        },
        { threshold: 0 }
      );
      finalObserver.observe(finalEl);
    }

    return () => {
      heroObserver.disconnect();
      finalObserver?.disconnect();
    };
  }, []);

  return (
    <ThemeProvider>
      <div id="top" className={styles.pageShell}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />

        <main id="main-content">
          {/* Section 1: Hero */}
          <section className="section section--hero" aria-labelledby="hero-heading">
            <div className={`container ${styles.heroGrid}`}>
              <Slider />

              <div className={styles.heroCopy}>
                <h1 id="hero-heading">{COPY.hero.h1}</h1>
                <p className={`${styles.heroLead} measure`}>{COPY.hero.line}</p>
                <PriceBlock />
                <div className={styles.heroActions}>
                  <BuyButton ref={heroBuyRef} label={COPY.hero.cta} onClick={openCheckout} />
                  <TrustRow items={COPY.hero.trustItems} />
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Problem */}
          <PainStatement />

          {/* Section 3: Protein demo */}
          <ProteinDemo />

          {/* Section 4: Your day, hands-free */}
          <DayBeat />

          {/* Section 5: Why Echo suits a run */}
          <FactTile />

          {/* Section 6: Compare and FAQ */}
          <section id="compare" className="section" aria-labelledby="compare-heading">
            <div className={`container ${styles.compareFaqGrid}`}>
              <CompareTable />
              <FaqItem />
            </div>
          </section>

          {/* Section 7: Final CTA */}
          <section
            id="final-cta"
            ref={finalCtaRef}
            className="section"
            aria-labelledby="final-cta-heading"
          >
            <div className="container">
              <div className={styles.finalCtaBox}>
                <h2 id="final-cta-heading">{COPY.finalCta.h2}</h2>
                <PriceBlock />
                <div className={styles.finalBuyWrap}>
                  <BuyButton label={COPY.finalCta.cta} onClick={openCheckout} />
                </div>
                <p className={styles.referralLine}>{COPY.finalCta.referral}</p>
                <TrustRow items={COPY.finalCta.trustStrip} />
              </div>
            </div>
          </section>
        </main>

        <Footer />

        <StickyBuyBar visible={showStickyBar} onBuyClick={openCheckout} />
        <DemoCheckoutSheet open={sheetOpen} onClose={closeCheckout} returnFocusTo={sheetTrigger} />
      </div>
    </ThemeProvider>
  );
}

export default App;
