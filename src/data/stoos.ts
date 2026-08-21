import { assetUrl } from '../utils/assetUrl';

export type StoosIconKey =
  | 'calendar'
  | 'mountain'
  | 'train'
  | 'gauge'
  | 'sunrise'
  | 'coffee'
  | 'footprints'
  | 'chairlift'
  | 'luggage'
  | 'clock'
  | 'cloud'
  | 'shield';

export interface StoosQuickFact {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly icon: StoosIconKey;
}

export const stoosQuickFacts: readonly StoosQuickFact[] = [
  { label: 'Stay length', value: '1 night', detail: 'Recommended', icon: 'calendar' },
  { label: 'Elevation', value: '1,300–1,922 m', detail: 'Alpine ridge setting', icon: 'mountain' },
  { label: 'Key transport', value: 'Train + Funicular', detail: 'Scenic & car-free', icon: 'train' },
  { label: 'Effort level', value: 'Easy to Moderate', detail: 'Flexible for all travelers', icon: 'gauge' },
];

export interface StoosAttraction {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
  readonly icon: StoosIconKey;
}

export const stoosAttractions: readonly StoosAttraction[] = [
  {
    title: 'Stooshorn Sunrise',
    description: 'A short family walk from the village to catch first light over the alpine layers.',
    image: assetUrl('images/stoos/stooshorn.png'),
    alt: 'Wooden cross on the Stooshorn ridge at sunrise',
    icon: 'sunrise',
  },
  {
    title: 'Fronalpstock Ridge',
    description: 'Panoramic lake and mountain views, with a ridge walk that can stay as easy as needed.',
    image: assetUrl('images/stoos/fronalpstock.png'),
    alt: 'Green Fronalpstock ridge above Lake Lucerne',
    icon: 'mountain',
  },
  {
    title: 'Stoosbahn Funicular',
    description: 'The steep mountain railway that carries the group into Stoos from the valley connection.',
    image: assetUrl('images/stoos/stoosbahn.png'),
    alt: 'Red Stoosbahn funicular climbing an alpine slope',
    icon: 'train',
  },
  {
    title: 'Stoos–Fronalpstock Chairlift',
    description: 'Easy summit access for the family, followed by a shared panorama and descent together.',
    image: assetUrl('images/stoos/chairlift.png'),
    alt: 'Chairlift crossing green alpine slopes toward Fronalpstock',
    icon: 'chairlift',
  },
];

export interface StoosTimelineItem {
  readonly time: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly icon: StoosIconKey;
}

export const stoosTimeline: readonly StoosTimelineItem[] = [
  { time: '06:20–06:35', label: 'Sunrise together', title: 'Stooshorn viewpoint', description: 'Easy family walk for first light; verify the exact sunrise shortly before travel.', icon: 'sunrise' },
  { time: '07:30–08:00', label: 'Breakfast', title: 'Reset in Stoos', description: 'Return to the lodge, eat calmly, and prepare for the flexible summit plan.', icon: 'coffee' },
  { time: 'Around 08:00', label: 'Split plan', title: 'Hike or chairlift', description: 'Jesse may hike in daylight if conditions are good; the family takes the chairlift when operating.', icon: 'footprints' },
  { time: '10:00–10:45', label: 'Reunion', title: 'Meet at Fronalpstock', description: 'Enjoy the summit together, with a short easy walk, photographs, coffee, or an early lunch.', icon: 'chairlift' },
  { time: '12:00–13:00', label: 'Onward', title: 'Descend and transfer', description: 'Take the chairlift down, retrieve luggage, and continue toward Lucerne and Interlaken.', icon: 'train' },
];

export interface StoosLogisticsItem {
  readonly title: string;
  readonly detail: string;
  readonly href: string;
  readonly icon: StoosIconKey;
}

export const stoosGoogleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Stoos%2C%20Switzerland';

export const stoosLogistics: readonly StoosLogisticsItem[] = [
  { title: 'Open Stoos in Google Maps', detail: 'Stoos, Switzerland', href: stoosGoogleMapsUrl, icon: 'mountain' },
  { title: 'Stoos Lodge', detail: 'Confirmed · 2 rooms · SL-53554C-1233 / SL-ADB39F-1234', href: 'https://www.stoos.ch/en/service-providers/stoos-lodge', icon: 'calendar' },
  { title: 'Weather & webcams', detail: 'Check visibility, rain, and wind before sunrise', href: 'https://www.stoos.ch/en/pages/weather', icon: 'cloud' },
  { title: 'Lift operating information', detail: 'Confirm chairlift service before the split plan', href: 'https://www.stoos.ch/en/pages/operating-info', icon: 'chairlift' },
  { title: 'Onward: Interlaken–Jungfrau Region', detail: 'Stoos → Lucerne → Luzern–Interlaken Express', href: '#jungfrau', icon: 'train' },
];

export const stoosGoConditions = [
  'Trail reasonably dry and route clear',
  'Good visibility with acceptable wind',
  'No thunderstorms or meaningful rain forecast',
  'Jesse feels good and the schedule is holding',
] as const;

export const stoosAbortConditions = [
  'Fog, rain, or slippery trail',
  'Strong wind or uncertain route',
  'Fatigue or a badly slipping schedule',
] as const;
