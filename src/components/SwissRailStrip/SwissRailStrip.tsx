import { TrainFront } from 'lucide-react';
import styles from './SwissRailStrip.module.css';

export type RailChapter = 'zurich' | 'stoos' | 'jungfrau';

export interface SwissRailStripProps {
  readonly current?: RailChapter;
}

const stops = [
  { label: 'Zürich', href: '#zurich' },
  { label: 'Stoos', href: '#stoos' },
  { label: 'Interlaken–Jungfrau Region', href: '#jungfrau' },
  { label: 'Zürich', href: '#zurich' },
] as const;

const detailsByChapter: Record<RailChapter, readonly string[]> = {
  zurich: ['Current stop', 'Next stop', 'Later chapter', 'Return'],
  stoos: ['Day 1', 'Day 2 · 1 night', 'Day 3–4', 'Day 5'],
  jungfrau: ['Previous stop', 'Previous chapter', 'Current stop · 4 nights', 'Return'],
};

export function SwissRailStrip({ current = 'zurich' }: SwissRailStripProps) {
  const currentIndex = current === 'zurich' ? 0 : current === 'stoos' ? 1 : 2;
  const details = detailsByChapter[current];

  return (
    <section className={styles.strip} aria-labelledby={`${current}-rail-heading`}>
      <div className={styles.title}><TrainFront size={19} strokeWidth={2.3} /><h2 id={`${current}-rail-heading`}>Swiss Rail Chapter</h2></div>
      <div className={styles.track}>
        {stops.map((stop, index) => (
          <div className={styles.stop} key={`${stop.label}-${index}`}>
            <span className={`${styles.node} ${index === currentIndex ? styles.current : ''}`} aria-hidden="true"><TrainFront size={14} strokeWidth={2.2} /></span>
            {index < stops.length - 1 && <span className={`${styles.connector} ${index < currentIndex ? styles.past : ''}`} aria-hidden="true" />}
            <a href={stop.href}>{stop.label}</a>
            <small>{details[index]}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
