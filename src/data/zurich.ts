import { assetUrl } from '../utils/assetUrl';

export type ZurichIconKey = 'calendar' | 'star' | 'train' | 'gauge' | 'landmark' | 'lake' | 'shopping' | 'food';

export interface ZurichQuickFact {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly icon: ZurichIconKey;
}

export const zurichQuickFacts: readonly ZurichQuickFact[] = [
  { label: 'Stay length', value: '2 nights', detail: 'Recommended', icon: 'calendar' },
  { label: 'Best for', value: 'Culture · Lakeside walks', detail: 'Food · Shopping', icon: 'star' },
  { label: 'Getting around', value: 'Tram · Train · Walkable', detail: 'ZVV tickets in app or machines', icon: 'train' },
  { label: 'Pace', value: 'Relaxed', detail: 'City & lake rhythm', icon: 'gauge' },
];

export const zurichAccommodation = {
  name: 'Executive 2BR flat in the city centre - Mainau 9',
  address: 'Mainaustrasse 43 Mainau 9, 8008 Zurich, Switzerland',
  coordinates: { latitude: 47.3612424, longitude: 8.5520585 },
} as const;

export const zurichGoogleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(zurichAccommodation.address)}`;

export interface ZurichMapPoi {
  readonly latitude: number;
  readonly longitude: number;
  readonly label: string;
  readonly mapLabel: string;
  readonly query: string;
  readonly tone: 'hotel' | 'sight' | 'lake';
  readonly googleMapsUrl: string;
}

const mapSearchUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const zurichMapPois: readonly ZurichMapPoi[] = [
  { latitude: 47.3701214, longitude: 8.5439115, label: 'Old Town · Grossmünster', mapLabel: 'Old Town', query: 'Grossmünster, Zürich, Switzerland', tone: 'sight', googleMapsUrl: mapSearchUrl('Grossmünster, Zürich, Switzerland') },
  { latitude: 47.3702241, longitude: 8.5479797, label: 'Kunsthaus Zürich', mapLabel: 'Kunsthaus', query: 'Kunsthaus Zürich, Switzerland', tone: 'sight', googleMapsUrl: mapSearchUrl('Kunsthaus Zürich, Switzerland') },
  { latitude: 47.3722577, longitude: 8.5384362, label: 'Bahnhofstrasse', mapLabel: 'Bahnhof', query: 'Bahnhofstrasse, Zürich, Switzerland', tone: 'sight', googleMapsUrl: mapSearchUrl('Bahnhofstrasse, Zürich, Switzerland') },
  { latitude: 47.3617596, longitude: 8.5470109, label: 'Seebad Utoquai', mapLabel: 'Seebad', query: 'Seebad Utoquai, Zürich, Switzerland', tone: 'lake', googleMapsUrl: mapSearchUrl('Seebad Utoquai, Zürich, Switzerland') },
  { latitude: zurichAccommodation.coordinates.latitude, longitude: zurichAccommodation.coordinates.longitude, label: 'Mainau 9', mapLabel: 'Hotel', query: zurichAccommodation.address, tone: 'hotel', googleMapsUrl: mapSearchUrl(zurichAccommodation.address) },
];

export interface ZurichAttraction {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
  readonly icon: ZurichIconKey;
}

export const zurichAttractions: readonly ZurichAttraction[] = [
  {
    title: 'Old Town (Altstadt)',
    description: 'Wander cobblestone lanes, find hidden courtyards, and visit the Grossmünster area.',
    image: assetUrl('images/zurich/old-town.webp'),
    alt: 'Cobblestone Zürich Old Town lane with a historic clock tower',
    icon: 'landmark',
  },
  {
    title: 'Lake Zürich & Seefeld',
    description: 'Lakeside promenades, boat cruises, and peaceful views of the Alps on clear days.',
    image: assetUrl('images/zurich/lake-seefeld.webp'),
    alt: 'Lake Zürich promenade with covered boats and distant Alpine hills',
    icon: 'lake',
  },
  {
    title: 'Bahnhofstrasse',
    description: 'An elegant shopping street, lined with cafés, trees, and historic façades.',
    image: assetUrl('images/zurich/bahnhofstrasse.webp'),
    alt: 'Tree-lined Bahnhofstrasse looking toward Lake Zürich',
    icon: 'shopping',
  },
  {
    title: 'Zürcher Geschnetzeltes',
    description: 'Make room for a traditional Zürich plate with rösti during the city day.',
    image: assetUrl('images/zurich/zurich-food.webp'),
    alt: 'Traditional Zürich veal and rösti served beside Lake Zürich',
    icon: 'food',
  },
];

export interface ZurichPlanItem {
  readonly day: string;
  readonly phase: string;
  readonly title: string;
  readonly description: string;
  readonly timing: string;
}

export const zurichPlan: readonly ZurichPlanItem[] = [
  {
    day: 'Day 1 - Sep 12 - Arrival',
    phase: 'Arrival',
    title: 'Arrive in Zürich',
    description: 'Check in, relax, and take an easy evening walk toward the Limmat or Seefeld.',
    timing: 'Afternoon / evening',
  },
  {
    day: 'Day 2 - Sep 13 - City & lake day',
    phase: 'Explore',
    title: 'City & Lake Day',
    description: 'Keep the day flexible for Old Town, the lakefront, cafés, shopping, and local food.',
    timing: 'Open day',
  },
  {
    day: 'Day 3 - Sep 14 - Onward to Stoos',
    phase: 'Onward',
    title: 'Depart toward Stoos',
    description: 'Sleep in, have breakfast, and aim to leave Zürich around 12:00–13:00.',
    timing: 'Target window',
  },
];

export interface ZurichPracticalTip {
  readonly title: string;
  readonly description: string;
}

export const zurichPracticalTips: readonly ZurichPracticalTip[] = [
  { title: 'Use ZVV for the full city day', description: 'Your Half Fare Card helps with eligible fares but is not an unlimited city pass. Buy a 24-hour Zürich zone 110 ticket in the ZVV app or at a machine; consider the Zürich Card only if museums or a short lake cruise make CHF 29 worthwhile.' },
  { title: 'Walk the lake-to-Old-Town loop', description: 'From Mainau 9, follow the Seefeld lakefront toward Grossmünster, the Limmat, and Bahnhofstrasse; the map radius is an approximate 30-minute walking area.' },
  { title: 'Make one Zürich food stop', description: 'Try Zürcher Geschnetzeltes with rösti, then leave room for a lakefront pause or a short cruise if the group still has energy.' },
];
