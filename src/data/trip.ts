export type LegTone = 'flight' | 'rail';

export interface OverviewLeg {
  readonly tone: LegTone;
  readonly eyebrow: string;
  readonly route: string;
  readonly description: string;
  /** Illustrative total-journey estimate (door-to-door incl. connections), not a confirmed
   * schedule time — the LHR–ZRH and return flights are still TBD in the master plan. */
  readonly duration: string;
}

export const overviewLegs: readonly OverviewLeg[] = [
  {
    tone: 'flight',
    eyebrow: 'Outbound Flight',
    route: 'Montréal → London Heathrow → Zürich Airport',
    description: 'International flights',
    duration: '~12h 30m',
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
    duration: '~12h 30m',
  },
];
