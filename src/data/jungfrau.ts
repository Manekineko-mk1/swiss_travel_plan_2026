import { assetUrl } from '../utils/assetUrl';

export type JungfrauIconKey =
  | 'calendar'
  | 'home'
  | 'star'
  | 'compass'
  | 'mountain'
  | 'water'
  | 'rail'
  | 'village'
  | 'lake'
  | 'ridge';

export interface JungfrauQuickFact {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly icon: JungfrauIconKey;
}

export const jungfrauQuickFacts: readonly JungfrauQuickFact[] = [
  { label: 'Stay length', value: '4 nights', detail: 'Recommended', icon: 'calendar' },
  { label: 'Base location', value: 'Matten', detail: 'Near Interlaken · central & well connected', icon: 'home' },
  { label: 'Signature experiences', value: 'High-alpine views', detail: 'Valleys, villages & lakes', icon: 'star' },
  { label: 'Planning style', value: 'Weather-flex mountain days', detail: 'Mix & match easily', icon: 'compass' },
];

export interface JungfrauHighlight {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
  readonly icon: JungfrauIconKey;
  readonly href: string;
}

const googleMapsSearch = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const jungfrauHighlights: readonly JungfrauHighlight[] = [
  { title: 'Jungfraujoch', description: 'Top of Europe — glaciers, snow & a once-in-a-trip alpine wonder.', image: assetUrl('images/jungfrau/jungfraujoch.webp'), alt: 'Jungfraujoch observatory above the clouds and snowy Swiss Alps', icon: 'mountain', href: googleMapsSearch('Jungfraujoch Switzerland') },
  { title: 'Lauterbrunnen', description: 'A dramatic glacial valley with waterfalls, meadows, and easy village walks.', image: assetUrl('images/jungfrau/lauterbrunnen.webp'), alt: 'Lauterbrunnen valley with cliffs, waterfall, and Swiss chalets', icon: 'village', href: googleMapsSearch('Lauterbrunnen Switzerland') },
  { title: 'Mürren & Grindelwald First', description: 'Charming villages and mountain viewpoints, scaled to the group’s energy.', image: assetUrl('images/jungfrau/murren-grindelwald.webp'), alt: 'Swiss alpine village and green slopes beneath snowy mountain peaks', icon: 'village', href: googleMapsSearch('Mürren Switzerland') },
  { title: 'Lake Brienz & Iseltwald', description: 'Turquoise lake and storybook lakeside village for a gentler scenic day.', image: assetUrl('images/jungfrau/lake-brienz-iseltwald.webp'), alt: 'Turquoise Lake Brienz with a wooden pier and alpine mountains', icon: 'lake', href: googleMapsSearch('Iseltwald Lake Brienz Switzerland') },
  { title: 'Schynige Platte', description: 'Classic ridge railway with panoramic views and an easy alpine flower walk.', image: assetUrl('images/jungfrau/schynige-platte.webp'), alt: 'Red mountain train crossing a green alpine ridge below snow peaks', icon: 'ridge', href: googleMapsSearch('Schynige Platte Switzerland') },
];

export interface JungfrauDestination {
  readonly name: string;
  readonly time: string;
  readonly query: string;
  readonly latitude: number;
  readonly longitude: number;
}

export const jungfrauDestinations: readonly JungfrauDestination[] = [
  { name: 'Grindelwald', time: '20 min', query: 'Grindelwald Switzerland', latitude: 46.6244, longitude: 8.0412 },
  { name: 'Lauterbrunnen', time: '25 min', query: 'Lauterbrunnen Switzerland', latitude: 46.5935, longitude: 7.9090 },
  { name: 'Wengen', time: '35 min', query: 'Wengen Switzerland', latitude: 46.6059, longitude: 7.9221 },
  { name: 'Brienz', time: '45 min', query: 'Brienz Switzerland', latitude: 46.7545, longitude: 8.0284 },
];

export const jungfrauMapPois = [
  ...jungfrauDestinations,
  { name: 'Schynige Platte', time: '35 min', query: 'Schynige Platte Switzerland', latitude: 46.6548, longitude: 7.8370 },
  { name: 'Iseltwald', time: '35 min', query: 'Iseltwald Switzerland', latitude: 46.7113, longitude: 7.7274 },
  { name: 'Jungfraujoch', time: '90 min', query: 'Jungfraujoch Switzerland', latitude: 46.5475, longitude: 7.9853 },
] as const;

export const jungfrauBase = {
  name: 'Matten bei Interlaken',
  latitude: 46.6785,
  longitude: 7.8682,
  googleMapsUrl: googleMapsSearch('Matten bei Interlaken Switzerland'),
} as const;

export interface JungfrauPlanItem {
  readonly day: string;
  readonly phase: string;
  readonly title: string;
  readonly description: string;
  readonly timing: string;
}

// Approved itinerary from source/switzerland_trip_master_plan_2026.md.
export const jungfrauApprovedPlan: readonly JungfrauPlanItem[] = [
  { day: 'Day 1 - Sep 15 - Arrival', phase: 'Arrival', title: 'Stoos → Lucerne → Matten', description: 'Start with Stooshorn sunrise and the split Fronalpstock plan, then take the scenic train, check in at Matten, and settle in.', timing: 'Afternoon / evening' },
  { day: 'Day 2 - Sep 16 - Weather-flex mountain day', phase: 'Weather-flex', title: 'Jungfraujoch Grand Loop', description: 'Use the clearest forecast for Wengen, Kleine Scheidegg, Jungfraujoch, and the Eiger Express return.', timing: 'Full day · clearest forecast' },
  { day: 'Day 3 - Sep 17 - Weather-flex mountain day', phase: 'Weather-flex', title: 'Lauterbrunnen, Mürren, or Grindelwald First', description: 'Choose the valley, village, or First option that best fits visibility, energy, and mountain conditions.', timing: 'Full day · weather-driven' },
  { day: 'Day 4 - Sep 18 - Preferred scenic day', phase: 'Preferred', title: 'Schynige Platte + Lake Brienz + Iseltwald', description: 'Ride the historic ridge railway, then continue toward Lake Brienz and Iseltwald for the preferred scenic finish.', timing: 'Full day · preferred plan' },
  { day: 'Day 5 - Sep 19 - Return / split', phase: 'Flight-driven', title: 'Matten → Zürich Airport', description: 'Leave with generous margin for LX324; Jesse and Mother return home while Sister and Husband continue to Italy.', timing: 'Flight-driven · LX324 15:35' },
];

export interface JungfrauPassOption {
  readonly title: string;
  readonly detail: string;
  readonly emphasis?: boolean;
}

export const jungfrauPassOptions: readonly JungfrauPassOption[] = [
  { title: 'No pass', detail: 'Maximum ticket friction across every mountain day.' },
  { title: 'Swiss Half Fare only', detail: 'Good value, but more individual regional purchases.' },
  { title: 'Half Fare + 4-Day Jungfrau Pass', detail: 'Recommended for Sep 15–18: flexible coverage with less ticket friction.', emphasis: true },
];

export const jungfrauRailExperiences = [
  { title: 'Luzern–Interlaken Express', detail: 'A scenic arrival through lakes and mountain passes.', icon: 'rail' as const },
  { title: 'Classic Jungfrau railway', detail: 'Wengen → Kleine Scheidegg → Jungfraujoch.', icon: 'mountain' as const },
  { title: 'Schynige Platte Railway', detail: 'A slower historic climb to a panoramic ridge.', icon: 'ridge' as const },
] as const;

export const jungfrauGoogleMapsUrl = jungfrauBase.googleMapsUrl;
