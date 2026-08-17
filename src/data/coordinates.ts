export interface GeoPoint {
  readonly label: string;
  readonly sublabel?: string;
  readonly latitude: number;
  readonly longitude: number;
}

/** World-map context stops for the outbound/return flight graphic. */
export const worldLocations = {
  montreal: {
    label: 'Montréal',
    sublabel: 'Canada',
    latitude: 45.5017,
    longitude: -73.5673,
  },
  londonHeathrow: {
    label: 'London Heathrow',
    sublabel: 'United Kingdom',
    latitude: 51.47,
    longitude: -0.4543,
  },
  zurichAirport: {
    label: 'Zürich Airport',
    sublabel: 'Switzerland',
    latitude: 47.4647,
    longitude: 8.5492,
  },
} as const satisfies Record<string, GeoPoint>;

/** Swiss Rail Chapter stops for the Switzerland inset and the shared rail strip. */
export const swissRailStops = {
  zurich: {
    label: 'Zürich',
    latitude: 47.3769,
    longitude: 8.5417,
  },
  stoos: {
    label: 'Stoos',
    latitude: 46.9919,
    longitude: 8.6706,
  },
  interlakenJungfrau: {
    label: 'Interlaken–Jungfrau Region',
    latitude: 46.6863,
    longitude: 7.8632,
  },
} as const satisfies Record<string, GeoPoint>;
