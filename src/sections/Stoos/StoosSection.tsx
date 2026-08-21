import {
  AlertTriangle,
  ArrowRight,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  CloudSun,
  Coffee,
  ExternalLink,
  Footprints,
  Gauge,
  Luggage,
  MapPin,
  Mountain,
  ShieldCheck,
  Sunrise,
  TrainFront,
  CableCar,
} from 'lucide-react';
import { SwissRailStrip } from '../../components/SwissRailStrip/SwissRailStrip';
import {
  stoosAbortConditions,
  stoosAttractions,
  stoosGoConditions,
  stoosLogistics,
  stoosQuickFacts,
  stoosTimeline,
  type StoosIconKey,
} from '../../data/stoos';
import { assetUrl } from '../../utils/assetUrl';
import styles from './StoosSection.module.css';

const icons: Record<StoosIconKey, typeof CalendarDays> = {
  calendar: CalendarDays,
  mountain: Mountain,
  train: TrainFront,
  gauge: Gauge,
  sunrise: Sunrise,
  coffee: Coffee,
  footprints: Footprints,
  chairlift: CableCar,
  luggage: Luggage,
  clock: Gauge,
  cloud: CloudSun,
  shield: ShieldCheck,
};

export function StoosSection() {
  return (
    <section id="stoos" className={styles.section} aria-labelledby="stoos-heading">
      <nav className={styles.breadcrumb} aria-label="Section breadcrumb">
        <a href="#overview">Swiss Journey</a><span>/</span><a href="#route">Swiss Rail Chapter</a><span>/</span><strong aria-current="page">Stoos</strong>
      </nav>

      <header className={styles.hero}>
        <img src={assetUrl('images/stoos/hero-sunrise.png')} alt="Sunrise over the Fronalpstock ridge and Swiss Alps above Stoos" />
        <div className={styles.heroOverlay} />
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Mountain chapter · Sep 14–15</p>
          <h2 id="stoos-heading">Stoos</h2>
          <p className={styles.heroMeta}>1 night <span>·</span> sunrise, ridge views, and a relaxed alpine stop</p>
          <a className={styles.heroBadge} href="#stoos-rail-heading"><TrainFront size={14} /> Swiss Rail Chapter</a>
        </div>
      </header>

      <div className={styles.facts}>
        {stoosQuickFacts.map((fact) => {
          const Icon = icons[fact.icon];
          return <article className={styles.fact} key={fact.label}><span className={styles.factIcon}><Icon size={20} strokeWidth={2.1} /></span><div><small>{fact.label}</small><strong>{fact.value}</strong><span>{fact.detail}</span></div></article>;
        })}
      </div>

      <SwissRailStrip current="stoos" />

      <section className={styles.attractions} aria-labelledby="stoos-experiences-heading">
        <div className={styles.sectionHeading}><div><p className={styles.kicker}>Mountain moments</p><h3 id="stoos-experiences-heading">What makes Stoos special</h3></div><span className={styles.sectionNote}>Scenic, flexible, and family-aware</span></div>
        <div className={styles.attractionGrid}>
          {stoosAttractions.map((attraction) => {
            const Icon = icons[attraction.icon];
            return <article className={styles.attraction} key={attraction.title}><div className={styles.attractionImage}><img loading="lazy" src={attraction.image} alt={attraction.alt} /><span><Icon size={16} strokeWidth={2.2} /></span></div><div className={styles.attractionCopy}><h4>{attraction.title}</h4><p>{attraction.description}</p></div></article>;
          })}
        </div>
      </section>

      <div className={styles.lowerGrid}>
        <section className={styles.timelinePanel} aria-labelledby="stoos-plan-heading">
          <div className={styles.panelHeading}><div><p className={styles.kicker}>Read-only day flow</p><h3 id="stoos-plan-heading">Your mountain day in Stoos</h3></div><span className={styles.status}>Flexible target</span></div>
          <div className={styles.timeline}>
            {stoosTimeline.map((item, index) => {
              const Icon = icons[item.icon];
              return <article className={styles.timelineItem} key={item.label}><div className={styles.timelineNode}><Icon size={19} strokeWidth={2.1} />{index < stoosTimeline.length - 1 && <i aria-hidden="true" />}</div><small>{item.time}</small><strong>{item.label}</strong><h4>{item.title}</h4><p>{item.description}</p></article>;
            })}
          </div>
          <div className={styles.splitPlan} aria-label="Split-group plan">
            <div className={styles.splitHeading}><span><ArrowRight size={14} /> After breakfast</span><small>Choose the safer, happier option</small></div>
            <div className={styles.splitTracks}>
              <div className={styles.trackJesse}><span><Footprints size={16} /></span><p><strong>Jesse</strong><small>Optional daylight hike toward Fronalpstock, only if conditions are good.</small></p></div>
              <div className={styles.trackFamily}><span><CableCar size={16} /></span><p><strong>Family</strong><small>Chairlift to the summit when operating; no hike required.</small></p></div>
            </div>
            <div className={styles.reunion}><MapPin size={15} /><strong>Meet together at Fronalpstock</strong><span>Then descend by chairlift as a group.</span></div>
          </div>
        </section>

        <aside className={styles.logisticsPanel} aria-labelledby="stoos-logistics-heading">
          <div className={styles.panelHeading}><div><p className={styles.kicker}>Operations & next steps</p><h3 id="stoos-logistics-heading">Logistics for Stoos</h3></div></div>
          <div className={styles.logisticsList}>
            {stoosLogistics.map((item) => {
              const Icon = icons[item.icon];
              const external = item.href.startsWith('http');
              return <a className={styles.logisticsItem} key={item.title} href={item.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}><span><Icon size={17} /></span><p><strong>{item.title}</strong><small>{item.detail}</small></p>{external ? <ExternalLink size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}</a>;
            })}
          </div>
        </aside>
      </div>

      <section className={styles.flexibility} aria-labelledby="stoos-flexibility-heading">
        <div className={styles.flexibilityTitle}><span className={styles.flexibilityIcon}><ShieldCheck size={23} /></span><div><p className={styles.kicker}>Weather-aware planning</p><h3 id="stoos-flexibility-heading">Keep the mountain day flexible</h3><p>Go higher when the mountain says yes; use the chairlift without guilt when it says not today.</p></div></div>
        <div className={styles.conditionColumn}><h4><CheckCircle2 size={16} /> Go if</h4>{stoosGoConditions.map((condition) => <span key={condition}>{condition}</span>)}</div>
        <div className={styles.conditionColumn}><h4><AlertTriangle size={16} /> Use chairlift / abort if</h4>{stoosAbortConditions.map((condition) => <span key={condition}>{condition}</span>)}</div>
        <div className={styles.flexibilityFooter}><BedDouble size={16} /> Leave room for breakfast, luggage, and the 14:06 scenic-train preference—with 15:06 / 16:06 fallbacks.</div>
      </section>
    </section>
  );
}
