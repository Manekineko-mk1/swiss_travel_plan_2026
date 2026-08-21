import { ExternalLink } from 'lucide-react';
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { zurichAccommodation, zurichGoogleMapsUrl, zurichMapPois } from '../data/zurich';
import styles from './ZurichOrientationMap.module.css';

const walkingRadiusMinutes = 30;
const walkingRadiusMetres = walkingRadiusMinutes * 80;

const tooltipPlacement: Record<string, Pick<L.TooltipOptions, 'direction' | 'offset'>> = {
  'Old Town': { direction: 'top', offset: [0, -8] },
  Kunsthaus: { direction: 'right', offset: [8, 0] },
  Bahnhof: { direction: 'left', offset: [-8, 0] },
  Seebad: { direction: 'left', offset: [-8, 0] },
  Hotel: { direction: 'right', offset: [8, 0] },
};

export function ZurichOrientationMap() {
  const mapElement = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapElement.current) return;

    const hotel = [zurichAccommodation.coordinates.latitude, zurichAccommodation.coordinates.longitude] as L.LatLngExpression;
    const map = L.map(mapElement.current, {
      center: hotel,
      zoom: 14,
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    const walkingRadius = L.circle(hotel, {
      radius: walkingRadiusMetres,
      color: '#2f6fea',
      weight: 1.5,
      dashArray: '5 5',
      fillColor: '#2f6fea',
      fillOpacity: 0.08,
    }).addTo(map).bindTooltip(`≈ ${walkingRadiusMinutes} min walk`, {
      permanent: true,
      direction: 'top',
      className: styles.radiusTooltip,
      offset: [0, -4],
    });

    const bounds = L.latLngBounds(zurichMapPois.map((poi) => [poi.latitude, poi.longitude] as L.LatLngTuple));
    bounds.extend(walkingRadius.getBounds());
    map.fitBounds(bounds.pad(0.08));

    zurichMapPois.forEach((poi) => {
      const icon = L.divIcon({
        className: `${styles.poiMarker} ${styles[`${poi.tone}Marker`]}`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      const marker = L.marker([poi.latitude, poi.longitude], { icon, title: poi.mapLabel, alt: poi.label }).addTo(map);
      marker.bindTooltip(poi.mapLabel, {
        permanent: true,
        ...tooltipPlacement[poi.mapLabel],
        className: styles.poiTooltip,
      });
      marker.on('click', () => window.open(poi.googleMapsUrl, '_blank', 'noopener,noreferrer'));
    });

    const refreshSize = window.setTimeout(() => map.invalidateSize(), 0);
    return () => {
      window.clearTimeout(refreshSize);
      map.remove();
    };
  }, []);

  return (
    <div className={styles.mapShell}>
      <div ref={mapElement} className={styles.map} role="application" aria-label="Interactive Zürich map showing the hotel and nearby points of interest" />
      <div className={styles.mapActions}>
        <a href={zurichGoogleMapsUrl} target="_blank" rel="noreferrer">
          Open this area in Google Maps <ExternalLink size={12} strokeWidth={2.2} aria-hidden="true" />
        </a>
      </div>
      <div className={styles.poiLinks} aria-label="Zürich points of interest">
        {zurichMapPois.map((poi) => (
          <a key={poi.label} href={poi.googleMapsUrl} target="_blank" rel="noreferrer">{poi.label}</a>
        ))}
      </div>
    </div>
  );
}
