import {
  ArrowRight,
  CableCar,
  CalendarDays,
  CheckCircle2,
  Compass,
  ExternalLink,
  Home,
  Info,
  MapPin,
  Mountain,
  Star,
  Ticket,
  TrainFront,
  Waves,
} from 'lucide-react';
import { SwissRailStrip } from '../../components/SwissRailStrip/SwissRailStrip';
import { JungfrauRegionalMap } from '../../graphics/JungfrauRegionalMap';
import {
  jungfrauGoogleMapsUrl,
  jungfrauHighlights,
  jungfrauPassOptions,
  jungfrauApprovedPlan,
  jungfrauQuickFacts,
  jungfrauRailExperiences,
  type JungfrauIconKey,
} from '../../data/jungfrau';
import { assetUrl } from '../../utils/assetUrl';
import styles from './JungfrauSection.module.css';

const icons: Record<JungfrauIconKey, typeof CalendarDays> = {
  calendar: CalendarDays,
  home: Home,
  star: Star,
  compass: Compass,
  mountain: Mountain,
  water: Waves,
  rail: TrainFront,
  village: Home,
  lake: Waves,
  ridge: CableCar,
};

export function JungfrauSection() {
  return (
    <section id="jungfrau" className={styles.section} aria-labelledby="jungfrau-heading">
      <nav className={styles.breadcrumb} aria-label="Section breadcrumb">
        <a href="#overview">Swiss Journey</a><span>/</span><a href="#route">Swiss Rail Chapter</a><span>/</span><strong aria-current="page">Interlaken–Jungfrau Region</strong>
      </nav>

      <header className={styles.hero}>
        <img src={assetUrl('images/jungfrau/hero.webp')} alt="Interlaken–Jungfrau valley, alpine lake, snowy peaks, and red Swiss mountain train" />
        <div className={styles.heroOverlay} />
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Mountain chapter · Sep 15–19</p>
          <h2 id="jungfrau-heading">Interlaken–Jungfrau<br />Region</h2>
          <p className={styles.heroMeta}>4 nights <span>·</span> base in Matten with weather-flex mountain days</p>
          <a className={styles.heroLink} href={jungfrauGoogleMapsUrl} target="_blank" rel="noreferrer"><MapPin size={15} /> Open in Google Maps <ExternalLink size={12} /></a>
        </div>
      </header>

      <div className={styles.facts}>
        {jungfrauQuickFacts.map((fact) => {
          const Icon = icons[fact.icon];
          return <article className={styles.fact} key={fact.label}><span className={styles.factIcon}><Icon size={21} strokeWidth={2.1} /></span><div><small>{fact.label}</small><strong>{fact.value}</strong><span>{fact.detail}</span></div></article>;
        })}
      </div>

      <SwissRailStrip current="jungfrau" />

      <section className={styles.highlights} aria-labelledby="jungfrau-highlights-heading">
        <div className={styles.sectionHeading}><div><p className={styles.kicker}>A weather-flex region</p><h3 id="jungfrau-highlights-heading">Top highlights</h3></div><span className={styles.sectionNote}>Choose the day that fits the forecast</span></div>
        <div className={styles.highlightGrid}>
          {jungfrauHighlights.map((highlight) => {
            const Icon = icons[highlight.icon];
            return <a className={styles.highlight} key={highlight.title} href={highlight.href} target="_blank" rel="noreferrer"><div className={styles.highlightImage}><img loading="lazy" src={highlight.image} alt={highlight.alt} /><span><Icon size={16} strokeWidth={2.2} /></span></div><div className={styles.highlightCopy}><h4>{highlight.title}</h4><p>{highlight.description}</p><ExternalLink className={styles.highlightLink} size={12} aria-hidden="true" /></div></a>;
          })}
        </div>
      </section>

      <section className={styles.mapPanel} aria-labelledby="jungfrau-map-heading">
        <div className={styles.panelHeading}><div><p className={styles.kicker}>Regional orientation</p><h3 id="jungfrau-map-heading">Explore the Jungfrau Region</h3></div></div>
        <JungfrauRegionalMap />
      </section>

      <section className={styles.planPanel} aria-labelledby="jungfrau-plan-heading">
        <div className={styles.panelHeading}><div><p className={styles.kicker}>Four nights in Matten</p><h3 id="jungfrau-plan-heading">Jungfrau Region Itinerary</h3></div><span className={styles.status}>Weather-flex plan</span></div>
        <div className={styles.planList}>
          {jungfrauApprovedPlan.map((item, index) => <article className={styles.planItem} key={item.day}><div className={styles.planMarker}><span>{index + 1}</span>{index < jungfrauApprovedPlan.length - 1 && <i />}</div><div className={styles.planCopy}><div className={styles.planMeta}><b>{item.day}</b></div><h4>{item.title}</h4><p>{item.description}</p><small><CalendarDays size={12} /> {item.timing}</small></div></article>)}
        </div>
        <div className={styles.planFoot}><Info size={15} /> Keep Sep 16–17 swappable around mountain visibility, energy, and the Jungfraujoch reservation window.</div>
      </section>

      <section className={styles.passPanel} aria-labelledby="jungfrau-pass-heading">
        <div className={styles.passIntro}><p className={styles.kicker}>A simpler four-day block</p><h3 id="jungfrau-pass-heading">Planning Notes &amp; Pass Strategy</h3><p>The Jungfrau Travel Pass covers included regional trains, buses, boats, and many mountain excursions.</p><div className={styles.passRecommendation}><Ticket size={18} /><div><strong>Recommended</strong><b>Half Fare Card + 4-Day Jungfrau Travel Pass</b><span>Best for flexible weather swaps and less ticket friction.</span></div></div></div>
        <div className={styles.passOptions}>{jungfrauPassOptions.map((option) => <div className={`${styles.passOption} ${option.emphasis ? styles.passOptionEmphasis : ''}`} key={option.title}><span>{option.emphasis ? <CheckCircle2 size={16} /> : <Info size={16} />}</span><div><strong>{option.title}</strong><p>{option.detail}</p></div></div>)}</div>
        <div className={styles.railExperiences}><h4>Three railway experiences</h4>{jungfrauRailExperiences.map((experience) => { const Icon = icons[experience.icon]; return <div key={experience.title}><Icon size={16} /><p><strong>{experience.title}</strong><span>{experience.detail}</span></p><ArrowRight size={13} /></div>; })}</div>
      </section>
    </section>
  );
}
