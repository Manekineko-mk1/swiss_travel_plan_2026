import { geoMercator, geoPath } from 'd3-geo';
import { TrainFront } from 'lucide-react';
import type { FeatureCollection } from 'geojson';
import neighborsJson from '../data/geo/europe-neighbors-50m.json';
import switzerlandJson from '../data/geo/switzerland-50m.json';
import { StationGlyph } from './MarkerGlyphs';
import styles from './SwitzerlandInset.module.css';

const switzerland = switzerlandJson as FeatureCollection;
const neighbors = neighborsJson as FeatureCollection;
const projection = geoMercator().center([8.2, 46.8]).scale(4000).translate([165, 154]);
const path = geoPath(projection);

export function SwitzerlandInset() {
  return (
    <div className={styles.frame}>
      <svg viewBox="0 0 330 300" role="img" aria-label="Swiss rail chapter from Zürich to Stoos to the Interlaken–Jungfrau Region and back to Zürich">
        <defs>
          <clipPath id="swiss-circle"><ellipse cx="165" cy="150" rx="158" ry="143" /></clipPath>
          <pattern id="swiss-contours" width="42" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-10)">
            <path d="M-10 23 Q10 8 24 20 T55 17" fill="none" stroke="var(--map-border)" strokeWidth=".8" opacity=".20" />
            <path d="M-12 29 Q8 16 27 26 T58 24" fill="none" stroke="white" strokeWidth="1" opacity=".24" />
          </pattern>
          <linearGradient id="swiss-land-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--swiss-inset-land)" />
            <stop offset=".55" stopColor="color-mix(in srgb, var(--swiss-inset-land) 88%, #d9e8d5)" />
            <stop offset="1" stopColor="color-mix(in srgb, var(--swiss-inset-land) 62%, #eef0ea)" />
          </linearGradient>
          <radialGradient id="swiss-alpine-wash" cx="76%" cy="82%" r="62%">
            <stop offset="0" stopColor="var(--swiss-alpine-highlight)" stopOpacity=".62" />
            <stop offset=".44" stopColor="#dfe6dc" stopOpacity=".28" />
            <stop offset="1" stopColor="#dfe6dc" stopOpacity="0" />
          </radialGradient>
          <marker id="arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rail-green)" />
          </marker>
        </defs>
        <g clipPath="url(#swiss-circle)">
          <rect width="330" height="300" fill="var(--swiss-inset-neighbor)" />
          <path d={path(neighbors) ?? ''} className={styles.neighbors} />
          <path d={path(switzerland) ?? ''} className={styles.switzerland} fill="url(#swiss-land-gradient)" />
          <rect width="330" height="300" fill="url(#swiss-contours)" />
          <rect width="330" height="300" fill="url(#swiss-alpine-wash)" />
          <path className={styles.railMain} d="M170 48 C163 82 135 102 137 128 C139 163 153 178 155 218" />
          <path className={styles.railReturn} d="M184 54 C250 82 252 170 174 208" markerEnd="url(#arrow-green)" />

          <g transform="translate(170 48)"><StationGlyph className={styles.station} size={20} /></g>
          <g transform="translate(137 128)"><StationGlyph className={styles.station} size={19} /></g>
          <g transform="translate(155 218)"><StationGlyph className={styles.station} size={19} /></g>

          <g className={styles.trainBadge} transform="translate(234 137)">
            <circle r="18" /><TrainFront x={-10} y={-10} width={20} height={20} strokeWidth={2.3} />
          </g>
          <text className={styles.label} x="170" y="28" textAnchor="middle">Zürich</text>
          <text className={styles.label} x="153" y="134">Stoos</text>
          <text className={styles.label} x="155" y="244" textAnchor="middle">Interlaken–</text>
          <text className={styles.label} x="155" y="261" textAnchor="middle">Jungfrau Region</text>
        </g>
      </svg>
    </div>
  );
}
