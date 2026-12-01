import { useState } from 'react';
import { COPY } from '../data/copy';
import { EXTRA_ECHO_MEDIA, dashSrcSet } from '../data/media';
import styles from './FactTile.module.css';

const EXTRA_BY_KEY = {
  'col-01': EXTRA_ECHO_MEDIA.col1,
  'col-02': EXTRA_ECHO_MEDIA.col2,
  'col-03': EXTRA_ECHO_MEDIA.col3,
  'col-04': EXTRA_ECHO_MEDIA.col4
} as const;

function TileIcon({ id }: { id: string }) {
  if (id === 'rx') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <circle cx="7" cy="14" r="4" />
        <circle cx="17" cy="14" r="4" />
        <path d="M11 14h2M3 14l2-6h2M21 14l-2-6h-2" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8" />
    </svg>
  );
}

export function FactTile() {
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  return (
    <section id="why-echo" className="section" aria-labelledby="why-heading">
      <div className={`container ${styles.sectionInner}`}>
        <h2 id="why-heading">{COPY.whyEcho.h2}</h2>

        <div className={styles.grid}>
          {COPY.whyEcho.tiles.map((tile) => {
            const media = 'imageKey' in tile && tile.imageKey ? EXTRA_BY_KEY[tile.imageKey] : null;
            const showImage = media && !broken[tile.id];
            const isDarkImg = media && (media.key === 'col-02' || media.key === 'col-04');

            return (
              <article key={tile.id} className={styles.tile}>
                {media ? (
                  <div className={`${styles.mediaStage} ${isDarkImg ? styles.mediaStageDark : ''}`}>
                    {showImage ? (
                      <picture>
                        <source
                          type="image/avif"
                          srcSet={dashSrcSet(media.key, 'avif')}
                          sizes="(min-width: 960px) 320px, (min-width: 640px) 45vw, 92vw"
                        />
                        <source
                          type="image/webp"
                          srcSet={dashSrcSet(media.key, 'webp')}
                          sizes="(min-width: 960px) 320px, (min-width: 640px) 45vw, 92vw"
                        />
                        <img
                          src={`/images/dash/${media.key}-768.webp`}
                          alt={media.alt}
                          width={1024}
                          height={1024}
                          loading="lazy"
                          className={styles.tileImg}
                          onError={() => setBroken((prev) => ({ ...prev, [tile.id]: true }))}
                        />
                      </picture>
                    ) : (
                      <span className={styles.detail}>{media.alt}</span>
                    )}
                  </div>
                ) : (
                  <div className={styles.iconBox}>
                    <TileIcon id={tile.id} />
                  </div>
                )}

                <div className={styles.body}>
                  <h3>{tile.title}</h3>
                  <p className={styles.detail}>{tile.detail}</p>
                </div>

                <span className={styles.meta}>{tile.meta}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
