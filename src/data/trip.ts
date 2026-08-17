export type LegTone = 'flight' | 'rail';

export interface OverviewLeg {
  readonly tone: LegTone;
  readonly eyebrow: string;
  readonly route: string;
  readonly description: string;
  /** Scheduled elapsed journey time across the confirmed flight connections. */
  readonly duration: string;
}

export const overviewLegs: readonly OverviewLeg[] = [
  {
    tone: 'flight',
    eyebrow: 'Outbound Flight',
    route: 'Montréal → London Heathrow → Zürich Airport',
    description: 'International flights',
    duration: '~10h 50m',
  },
  {
    tone: 'rail',
    eyebrow: 'Swiss Rail Chapter',
    route: 'Zürich → Stoos → Interlaken–Jungfrau Region → Zürich',
    description: 'Scenic rail journey',
    duration: '~5h 30m',
  },
  {
    tone: 'flight',
    eyebrow: 'Return Flight',
    route: 'Zürich Airport → London Heathrow → Montréal',
    description: 'International flights',
    duration: '~10h 40m',
  },
];

export type RouteMode = 'flight' | 'rail';

export interface TripRouteStop {
  readonly id: string;
  readonly label: string;
  readonly sublabel: string;
  readonly details?: readonly string[];
  readonly schedule?: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  readonly href?: string;
  readonly linkLabel?: string;
}

export interface TripRouteBand {
  readonly id: 'outbound' | 'rail' | 'return';
  readonly mode: RouteMode;
  readonly eyebrow: string;
  readonly connectors: readonly string[];
  readonly stops: readonly TripRouteStop[];
}

export const tripRouteBands: readonly TripRouteBand[] = [
  {
    id: 'outbound',
    mode: 'flight',
    eyebrow: 'Outbound Flight',
    connectors: ['', ''],
    stops: [
      {
        id: 'montreal-outbound', label: 'Montréal', sublabel: '',
        details: ['BA 94 · Booking XLOJZZ'],
        schedule: [{ label: 'Depart Sep 11', value: '22:00' }],
      },
      {
        id: 'heathrow-outbound', label: 'London Heathrow', sublabel: '',
        details: ['LX319 · X5GSZO / X5LKPK'],
        schedule: [
          { label: 'Arrive Sep 12', value: '09:40' },
          { label: 'Depart', value: '12:10' },
        ],
      },
      {
        id: 'zurich-outbound', label: 'Zürich Airport', sublabel: '',
        details: ['LX319'],
        schedule: [{ label: 'Arrive Sep 12', value: '14:50' }],
      },
    ],
  },
  {
    id: 'rail', mode: 'rail', eyebrow: 'Swiss Rail Chapter',
    connectors: ['', '', ''],
    stops: [
      { id: 'zurich-rail', label: 'Zürich', sublabel: '2 nights', href: '#zurich', linkLabel: 'Jump to section' },
      { id: 'stoos-rail', label: 'Stoos', sublabel: '1 night', href: '#stoos', linkLabel: 'Jump to section' },
      { id: 'jungfrau-rail', label: 'Interlaken–Jungfrau Region', sublabel: '4 nights', href: '#jungfrau', linkLabel: 'Jump to section' },
      { id: 'zurich-return-rail', label: 'Zürich', sublabel: 'Return / airport', href: '#zurich', linkLabel: 'Jump to section' },
    ],
  },
  {
    id: 'return', mode: 'flight', eyebrow: 'Return Flight',
    connectors: ['', ''],
    stops: [
      {
        id: 'zurich-return', label: 'Zürich Airport', sublabel: '',
        details: ['LX324 · X5GSZO / X5LKPK'],
        schedule: [{ label: 'Depart Sep 19', value: '15:35' }],
      },
      {
        id: 'heathrow-return', label: 'London Heathrow', sublabel: '',
        details: ['BA 95 · Booking XLOJZZ'],
        schedule: [
          { label: 'Arrive', value: '16:25' },
          { label: 'Depart', value: '18:05' },
        ],
      },
      {
        id: 'montreal-return', label: 'Montréal', sublabel: '',
        details: ['BA 95'],
        schedule: [{ label: 'Arrive Sep 19', value: '20:15' }],
      },
    ],
  },
];
