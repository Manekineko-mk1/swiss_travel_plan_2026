import { Clock3, Plane, TrainFront } from 'lucide-react';
import { overviewLegs } from '../../data/trip';
import { SwitzerlandInset } from '../../graphics/SwitzerlandInset';
import { WorldRouteGraphic } from '../../graphics/WorldRouteGraphic';
import styles from './OverviewSection.module.css';

export function OverviewSection() {
  return (
    <section id="overview" className={styles.section} aria-labelledby="overview-heading">
      <div className={styles.heading}>
        <h1 id="overview-heading">Trip Route Overview</h1>
        <p>Flights take you there, trains take you deeper.</p>
      </div>

      <div className={styles.illustration}>
        <WorldRouteGraphic />
        <div className={styles.inset}><SwitzerlandInset /></div>
      </div>

      <div className={styles.summaryPanel}>
        <div className={styles.legGrid}>
          {overviewLegs.map((leg) => {
            const Icon = leg.tone === 'rail' ? TrainFront : Plane;
            return (
              <article key={leg.eyebrow} className={`${styles.leg} ${styles[leg.tone]}`}>
                <div className={styles.iconBadge}><Icon size={22} strokeWidth={2.4} /></div>
                <div className={styles.legCopy}>
                  <span className={styles.eyebrow}>{leg.eyebrow}</span>
                  <strong>{leg.route}</strong>
                  <span>{leg.description}</span>
                  <span className={styles.duration}><Clock3 size={13} /> {leg.duration}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
