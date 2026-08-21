import { ExternalLink } from 'lucide-react';
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { jungfrauBase, jungfrauGoogleMapsUrl, jungfrauMapPois } from '../data/jungfrau';
import styles from './JungfrauRegionalMap.module.css';

export function JungfrauRegionalMap() {
  const mapElement = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapElement.current) return;

    const base = [jungfrauBase.latitude, jungfrauBase.longitude] as L.LatLngExpression;
    const map = L.map(mapElement.current, { center: base, zoom: 10, scrollWheelZoom: false, zoomControl: true, attributionControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    const baseIcon = L.divIcon({ className: styles.baseMarker, iconSize: [28, 28], iconAnchor: [14, 14] });
    const baseMarker = L.marker(base, { icon: baseIcon, title: jungfrauBase.name, alt: jungfrauBase.name }).addTo(map);
    baseMarker.bindTooltip('Matten (base)', { permanent: true, direction: 'right', offset: [10, 0], className: styles.baseTooltip });
    baseMarker.on('click', () => window.open(jungfrauBase.googleMapsUrl, '_blank', 'noopener,noreferrer'));

    const bounds = L.latLngBounds([base]);
    jungfrauMapPois.forEach((poi) => {
      const position = [poi.latitude, poi.longitude] as L.LatLngExpression;
      bounds.extend(position);
      const icon = L.divIcon({ className: styles.poiMarker, iconSize: [22, 22], iconAnchor: [11, 11] });
      const marker = L.marker(position, { icon, title: poi.name, alt: poi.name }).addTo(map);
      marker.bindTooltip(poi.name, { permanent: true, direction: 'top', offset: [0, -8], className: styles.poiTooltip });
      marker.on('click', () => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(poi.query)}`, '_blank', 'noopener,noreferrer'));
    });

    map.fitBounds(bounds.pad(0.12));
    const refreshSize = window.setTimeout(() => map.invalidateSize(), 0);
    return () => { window.clearTimeout(refreshSize); map.remove(); };
  }, []);

  return (
    <div className={styles.mapShell}>
      <div ref={mapElement} className={styles.map} role="application" aria-label="Interactive Jungfrau region map showing Matten and nearby points of interest" />
      <div className={styles.mapActions}><a href={jungfrauGoogleMapsUrl} target="_blank" rel="noreferrer">Open this area in Google Maps <ExternalLink size={12} strokeWidth={2.2} aria-hidden="true" /></a></div>
      <div className={styles.poiLinks} aria-label="Jungfrau region points of interest">{jungfrauMapPois.map((poi) => <a key={poi.name} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(poi.query)}`} target="_blank" rel="noreferrer">{poi.name}</a>)}</div>
    </div>
  );
}
