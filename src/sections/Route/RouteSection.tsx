import { ExternalLink, Plane, TrainFront } from 'lucide-react';
import { tripRouteBands, type TripRouteBand, type TripRouteStop } from '../../data/trip';
import styles from './RouteSection.module.css';

function StopLink({ stop }: { readonly stop: TripRouteStop }) {
  if (!stop.href || !stop.linkLabel) return null;
  return (
    <a href={stop.href}>
      {stop.linkLabel} <ExternalLink size={10} strokeWidth={2.1} aria-hidden="true" />
      <span className={styles.srOnly}>{`: ${stop.label}`}</span>
    </a>
  );
}

function RouteStop({ stop }: { readonly stop: TripRouteStop }) {
  return (
    <article className={styles.stop}>
      <div className={styles.stopNode} aria-hidden="true"><i /></div>
      <div className={styles.stopCopy}>
        <strong>{stop.label}</strong>{stop.sublabel && <span>{stop.sublabel}</span>}
        <StopLink stop={stop} />
        {stop.details?.map((detail) => <span className={styles.detail} key={detail}>{detail}</span>)}
        {stop.schedule && (
          <span className={styles.schedule}>
            {stop.schedule.map((item) => <span className={styles.meta} key={`${item.label}-${item.value}`}><small>{item.label}</small><b>{item.value}</b></span>)}
          </span>
        )}
      </div>
    </article>
  );
}

function Connector({ label, mode, direction }: { readonly label: string; readonly mode: TripRouteBand['mode']; readonly direction: 'outbound' | 'return' }) {
  const Icon = mode === 'rail' ? TrainFront : Plane;
  return (
    <div className={styles.connector} aria-hidden="true">
      {label && <span>{label}</span>}<i />
      <b className={`${styles.connectorIcon} ${styles[direction]}`}><Icon size={14} strokeWidth={2.2} /></b>
    </div>
  );
}

function RouteBand({ band }: { readonly band: TripRouteBand }) {
  const Icon = band.mode === 'rail' ? TrainFront : Plane;
  return (
    <div className={`${styles.band} ${styles[band.mode]} ${styles[band.id]}`}>
      <div className={styles.bandIntro}>
        <div className={styles.modeBadge}><Icon size={19} strokeWidth={2.2} aria-hidden="true" /></div>
        <div><span className={styles.eyebrow}>{band.eyebrow}</span></div>
      </div>
      <div className={`${styles.timeline} ${styles[`timeline${band.stops.length}`]}`}>
        {band.stops.map((stop, index) => (
          <div className={styles.timelinePart} key={stop.id}>
            <RouteStop stop={stop} />
            {index < band.stops.length - 1 && <Connector label={band.connectors[index] ?? ''} mode={band.mode} direction={band.id === 'return' ? 'return' : 'outbound'} />}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RouteSection() {
  return (
    <section id="route" className={styles.section} aria-labelledby="route-heading">
      <header className={styles.heading}><h2 id="route-heading">Trip Route</h2><p>A complete view of your journey</p></header>
      <div className={styles.routeCard}>{tripRouteBands.map((band) => <RouteBand key={band.id} band={band} />)}</div>
    </section>
  );
}
