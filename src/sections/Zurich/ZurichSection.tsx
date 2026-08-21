import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Gauge,
  Landmark,
  MapPin,
  ShoppingBag,
  Star,
  TrainFront,
  Utensils,
  Waves,
} from 'lucide-react';
import { SwissRailStrip } from '../../components/SwissRailStrip/SwissRailStrip';
import { ZurichOrientationMap } from '../../graphics/ZurichOrientationMap';
import { zurichAccommodation, zurichAttractions, zurichPlan, zurichPracticalTips, zurichQuickFacts, type ZurichIconKey } from '../../data/zurich';
import { assetUrl } from '../../utils/assetUrl';
import styles from './ZurichSection.module.css';

const icons: Record<ZurichIconKey, typeof CalendarDays> = {
  calendar: CalendarDays,
  star: Star,
  train: TrainFront,
  gauge: Gauge,
  landmark: Landmark,
  lake: Waves,
  shopping: ShoppingBag,
  food: Utensils,
};

export function ZurichSection() {
  return (
    <section id="zurich" className={styles.section} aria-labelledby="zurich-heading">
      <nav className={styles.breadcrumb} aria-label="Section breadcrumb">
        <a href="#overview">Swiss Journey</a><span>/</span><a href="#route">Swiss Rail Chapter</a><span>/</span><strong aria-current="page">Zürich</strong>
      </nav>

      <header className={styles.hero}>
        <img src={assetUrl('images/zurich/hero.webp')} alt="Zürich waterfront, historic churches, and Lake Zürich in morning light" />
        <div className={styles.heroOverlay} />
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>City chapter · Sep 12–14</p>
          <h2 id="zurich-heading">Zürich</h2>
          <p className={styles.heroMeta}>2 nights <span>·</span> city arrival and lakefront start</p>
          <p className={styles.heroDescription}>Switzerland’s gateway city blends medieval charm with modern culture along the Limmat and Lake Zürich.</p>
          <span className={styles.readOnly}><CheckCircle2 size={14} /> Read-only travel guide</span>
        </div>
      </header>

      <div className={styles.facts}>
        {zurichQuickFacts.map((fact) => {
          const Icon = icons[fact.icon];
          return <article className={styles.fact} key={fact.label}><span className={styles.factIcon}><Icon size={20} strokeWidth={2.1} /></span><div><small>{fact.label}</small><strong>{fact.value}</strong><span>{fact.detail}</span></div></article>;
        })}
      </div>

      <SwissRailStrip />

      <section className={styles.attractions} aria-labelledby="zurich-experiences-heading">
        <div className={styles.sectionHeading}><div><p className={styles.kicker}>A gentle first city day</p><h3 id="zurich-experiences-heading">What to experience in Zürich</h3></div><span className={styles.sectionNote}>Concrete ideas · no booking pressure</span></div>
        <div className={styles.attractionGrid}>
          {zurichAttractions.map((attraction) => {
            return <article className={styles.attraction} key={attraction.title}><div className={styles.attractionImage}><img loading="lazy" src={attraction.image} alt={attraction.alt} /></div><div className={styles.attractionCopy}><h4>{attraction.title}</h4><p>{attraction.description}</p></div></article>;
          })}
        </div>
      </section>

      <div className={styles.lowerGrid}>
        <section className={styles.planPanel} aria-labelledby="zurich-plan-heading">
          <div className={styles.panelHeading}><div><p className={styles.kicker}>Read-only sample</p><h3 id="zurich-plan-heading">Recommended plan</h3></div><span className={styles.status}>Not finalized yet</span></div>
          <div className={styles.planList}>
            {zurichPlan.map((item, index) => <article className={styles.planItem} key={item.day}><div className={styles.planMarker}><span>{index + 1}</span>{index < zurichPlan.length - 1 && <i />}</div><div className={styles.planCopy}><div className={styles.planMeta}><b>{item.day}</b><span>{item.phase}</span></div><h4>{item.title}</h4><p>{item.description}</p><small><Clock3 size={12} /> {item.timing}</small></div></article>)}
          </div>
          <div className={styles.planFoot}><MapPin size={15} /> Timing stays flexible around energy, weather, and the actual accommodation checkout.</div>
        </section>

        <aside className={styles.orientationPanel} aria-labelledby="zurich-orientation-heading">
          <div className={styles.panelHeading}><div><p className={styles.kicker}>City orientation</p><h3 id="zurich-orientation-heading">Explore Zürich</h3></div></div>
          <ZurichOrientationMap />
          <div className={styles.logistics}>
            <div><span><MapPin size={17} /></span><p><strong>{zurichAccommodation.name}</strong><small>{zurichAccommodation.address}</small></p></div>
            <div><span><TrainFront size={17} /></span><p><strong>Onward connection</strong><small>Zürich HB → Schwyz → Stoosbahn.</small></p></div>
            <div><span><Landmark size={17} /></span><p><strong>Seefeld base</strong><small>Lake walks and easy city access.</small></p></div>
          </div>
        </aside>
      </div>

      <section className={styles.practical} aria-labelledby="zurich-practical-heading">
        <div className={styles.practicalTitle}><p className={styles.kicker}>Three essentials</p><h3 id="zurich-practical-heading">Practical Zürich</h3><p>Short-stay guidance for transport, walking, and one memorable meal.</p></div>
        <div className={styles.tipList}>{zurichPracticalTips.map((tip) => <div className={styles.tip} key={tip.title}><CheckCircle2 size={17} /><p><strong>{tip.title}</strong><span>{tip.description}</span></p></div>)}</div>
      </section>
    </section>
  );
}
