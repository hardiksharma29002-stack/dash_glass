import type { PlateItem } from '../../echo/types';
import styles from './DetectionPin.module.css';

interface DetectionPinProps {
  items: PlateItem[];
  visible: boolean;
  debugMode: boolean;
}

export function DetectionPin({ items, visible, debugMode }: DetectionPinProps) {
  if (!visible) return null;

  return (
    <div className={styles.overlay} aria-hidden="true">
      {items.map((item) => {
        const placeTagBelow = item.box.y < 0.22;
        return (
          <div
            key={item.name}
            className={`${styles.box} ${debugMode ? styles.boxDebug : ''}`}
            style={{
              left: `${item.box.x * 100}%`,
              top: `${item.box.y * 100}%`,
              width: `${item.box.w * 100}%`,
              height: `${item.box.h * 100}%`
            }}
          >
            <span className={`${styles.pinTag} ${placeTagBelow ? styles.pinTagBottom : ''}`}>
              <span className={styles.pinDot} />
              <span>
                {item.name.split('(')[0].trim()}, about {item.grams} g
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
