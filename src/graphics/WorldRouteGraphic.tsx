import { geoMercator, geoPath } from 'd3-geo';
import { Plane } from 'lucide-react';
import type { FeatureCollection } from 'geojson';
import { worldLocations } from '../data/coordinates';
import worldLandJson from '../data/geo/world-land-110m.json';
import { pointOnQuadratic, type Point } from './geo-utils';
import { PinGlyph } from './MarkerGlyphs';
import styles from './WorldRouteGraphic.module.css';

const worldLand = worldLandJson as FeatureCollection;
const northAmericaProjection = geoMercator()
  .center([-74, 47])
  .scale(420)
  .translate([132, 155])
  .clipExtent([[0, 0], [350, 315]]);
const europeProjection = geoMercator()
  .center([4, 48])
  .scale(860)
  .translate([582, 201])
  .clipExtent([[350, 0], [770, 315]]);
const northAmericaPath = geoPath(northAmericaProjection);
const europePath = geoPath(europeProjection);

const montreal = northAmericaProjection([worldLocations.montreal.longitude, worldLocations.montreal.latitude]) as Point;
const london = europeProjection([worldLocations.londonHeathrow.longitude, worldLocations.londonHeathrow.latitude]) as Point;
const zurich = europeProjection([worldLocations.zurichAirport.longitude, worldLocations.zurichAirport.latitude]) as Point;

const locations = [
  { id: 'montreal', point: montreal, label: worldLocations.montreal.label, sublabel: worldLocations.montreal.sublabel, x: 0, y: 38, anchor: 'middle' as const },
  { id: 'london', point: london, label: worldLocations.londonHeathrow.label, sublabel: worldLocations.londonHeathrow.sublabel, x: 0, y: 42, anchor: 'middle' as const },
  { id: 'zurich', point: zurich, label: worldLocations.zurichAirport.label, sublabel: worldLocations.zurichAirport.sublabel, x: 0, y: 42, anchor: 'middle' as const },
];

const outboundMontrealStart: Point = [montreal[0] + 11, montreal[1] - 7];
const outboundLondonEnd: Point = [london[0] - 24, london[1] - 2];
const outboundLondonStart: Point = [london[0] + 12, london[1] + 4];
const outboundZurichEnd: Point = [zurich[0], zurich[1] - 32];
const outboundAtlanticControl: Point = [330, 73];
const outboundEuropeControl: Point = [625, 113];

const returnZurichStart: Point = [zurich[0] - 17, zurich[1] + 8];
const returnLondonEnd: Point = [london[0] + 15, london[1] + 18];
const returnLondonStart: Point = [london[0] - 12, london[1] + 23];
const returnMontrealEnd: Point = [montreal[0] + 16, montreal[1] + 16];
const returnEuropeControl: Point = [606, 242];
const returnAtlanticControl: Point = [326, 282];

const outboundPlaneOne = pointOnQuadratic(outboundMontrealStart, outboundAtlanticControl, outboundLondonEnd, 0.55);
const outboundPlaneTwo = pointOnQuadratic(outboundLondonStart, outboundEuropeControl, outboundZurichEnd, 0.52);
const returnPlaneEurope = pointOnQuadratic(returnZurichStart, returnEuropeControl, returnLondonEnd, 0.48);
const returnPlane = pointOnQuadratic(returnLondonStart, returnAtlanticControl, returnMontrealEnd, 0.53);

export function WorldRouteGraphic() {
  return (
    <svg className={styles.map} viewBox="0 0 1080 315" preserveAspectRatio="xMidYMid slice" aria-label="Flights from Montréal through London Heathrow to Zürich Airport and back">
      <defs>
        <linearGradient id="world-ocean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--map-ocean-start)" />
          <stop offset="1" stopColor="var(--map-ocean-end)" />
        </linearGradient>
        <pattern id="world-speckle" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="5" r=".65" fill="var(--map-border)" opacity=".18" />
          <circle cx="16" cy="14" r=".45" fill="var(--map-border)" opacity=".15" />
        </pattern>
        <pattern id="world-contours" width="76" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
          <path d="M-12 31 Q9 12 31 27 T88 22" fill="none" stroke="var(--map-border)" strokeWidth=".65" opacity=".18" />
          <path d="M-18 42 Q8 24 36 39 T94 34" fill="none" stroke="white" strokeWidth=".8" opacity=".22" />
        </pattern>
        <clipPath id="world-land-clip">
          <path d={northAmericaPath(worldLand) ?? ''} />
          <path d={europePath(worldLand) ?? ''} />
        </clipPath>
        <filter id="world-relief" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".012 .035" numOctaves="3" seed="18" />
          <feColorMatrix values=".42 0 0 0 .45  0 .48 0 0 .49  0 0 .36 0 .35  0 0 0 .18 0" />
          <feGaussianBlur stdDeviation=".45" />
        </filter>
        <filter id="land-soft"><feGaussianBlur stdDeviation=".25" /></filter>
        <marker id="arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--flight-blue)" />
        </marker>
      </defs>
      <rect width="1080" height="315" rx="22" fill="url(#world-ocean)" />
      <path d={northAmericaPath(worldLand) ?? ''} className={styles.landShadow} transform="translate(0 2)" filter="url(#land-soft)" />
      <path d={europePath(worldLand) ?? ''} className={styles.landShadow} transform="translate(0 2)" filter="url(#land-soft)" />
      <path d={northAmericaPath(worldLand) ?? ''} className={styles.land} />
      <path d={europePath(worldLand) ?? ''} className={styles.land} />
      <path d={northAmericaPath(worldLand) ?? ''} fill="url(#world-speckle)" opacity=".8" />
      <path d={europePath(worldLand) ?? ''} fill="url(#world-speckle)" opacity=".8" />
      <rect width="820" height="315" clipPath="url(#world-land-clip)" filter="url(#world-relief)" opacity=".34" />
      <rect width="820" height="315" clipPath="url(#world-land-clip)" fill="url(#world-contours)" opacity=".7" />
      <path
        className={styles.outbound}
        d={`M${outboundMontrealStart[0]} ${outboundMontrealStart[1]} Q${outboundAtlanticControl[0]} ${outboundAtlanticControl[1]} ${outboundLondonEnd[0]} ${outboundLondonEnd[1]}`}
        markerEnd="url(#arrow-blue)"
      />
      <path
        className={styles.outbound}
        d={`M${outboundLondonStart[0]} ${outboundLondonStart[1]} Q${outboundEuropeControl[0]} ${outboundEuropeControl[1]} ${outboundZurichEnd[0]} ${outboundZurichEnd[1]}`}
        markerEnd="url(#arrow-blue)"
      />
      <path
        className={styles.return}
        d={`M${returnZurichStart[0]} ${returnZurichStart[1]} Q${returnEuropeControl[0]} ${returnEuropeControl[1]} ${returnLondonEnd[0]} ${returnLondonEnd[1]}`}
        markerEnd="url(#arrow-blue)"
      />
      <path
        className={styles.return}
        d={`M${returnLondonStart[0]} ${returnLondonStart[1]} Q${returnAtlanticControl[0]} ${returnAtlanticControl[1]} ${returnMontrealEnd[0]} ${returnMontrealEnd[1]}`}
        markerEnd="url(#arrow-blue)"
      />

      <g className={styles.planeBadge} transform={`translate(${outboundPlaneOne.point[0]} ${outboundPlaneOne.point[1]})`}>
        <circle r="17" />
        <g transform={`rotate(${outboundPlaneOne.angle + 45})`}><Plane size={19} x={-9.5} y={-9.5} fill="currentColor" /></g>
      </g>
      <g className={styles.planeBadge} transform={`translate(${outboundPlaneTwo.point[0]} ${outboundPlaneTwo.point[1]})`}>
        <circle r="17" />
        <g transform={`rotate(${outboundPlaneTwo.angle + 45})`}><Plane size={18} x={-9} y={-9} fill="currentColor" /></g>
      </g>
      <g className={styles.planeBadge} transform={`translate(${returnPlaneEurope.point[0]} ${returnPlaneEurope.point[1]})`}>
        <circle r="17" />
        <g transform={`rotate(${returnPlaneEurope.angle + 45})`}><Plane size={18} x={-9} y={-9} fill="currentColor" /></g>
      </g>
      <g className={styles.planeBadge} transform={`translate(${returnPlane.point[0]} ${returnPlane.point[1]})`}>
        <circle r="17" />
        <g transform={`rotate(${returnPlane.angle + 45})`}><Plane size={19} x={-9.5} y={-9.5} fill="currentColor" /></g>
      </g>

      {locations.map((location) => (
        <g key={location.id} className={`${styles.location} ${styles[location.id]}`} transform={`translate(${location.point[0]} ${location.point[1]})`}>
          <PinGlyph className={styles.pin} size={19} />
          <text className={styles.label} textAnchor={location.anchor} x={location.x} y={location.y}>{location.label}</text>
          <text className={styles.sublabel} textAnchor={location.anchor} x={location.x} y={location.y + 15}>{location.sublabel}</text>
        </g>
      ))}
    </svg>
  );
}
