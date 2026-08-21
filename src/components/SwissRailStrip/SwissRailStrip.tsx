import { TrainFront } from 'lucide-react';
import styles from './SwissRailStrip.module.css';

const stops = [
  { label: 'Zürich', detail: 'Current stop', href: '#zurich', current: true },
  { label: 'Stoos', detail: 'Next stop', href: '#stoos', current: false },
  { label: 'Interlaken–Jungfrau Region', detail: 'Later chapter', href: '#jungfrau', current: false },
  { label: 'Zürich', detail: 'Return', href: '#zurich', current: false },
] as const;

export function SwissRailStrip() {
  return (
    <section className={styles.strip} aria-labelledby="zurich-rail-heading">
      <div className={styles.title}><TrainFront size={19} strokeWidth={2.3} /><h2 id="zurich-rail-heading">Swiss Rail Chapter</h2></div>
      <div className={styles.track}>
        {stops.map((stop, index) => (
          <div className={styles.stop} key={`${stop.label}-${index}`}>
            <span className={`${styles.node} ${stop.current ? styles.current : ''}`} aria-hidden="true"><TrainFront size={14} strokeWidth={2.2} /></span>
            {index < stops.length - 1 && <span className={styles.connector} aria-hidden="true" />}
            <a href={stop.href}>{stop.label}</a>
            <small>{stop.detail}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
