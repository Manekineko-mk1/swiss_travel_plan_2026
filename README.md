# Swiss Journey

A polished, read-only family travel microsite for a September 2026 journey through Switzerland:

**Montréal → London Heathrow → Zürich → Stoos → Interlaken–Jungfrau Region → Zürich → London Heathrow → Montréal**

The site presents the agreed family itinerary as a premium single-page experience with custom geographic graphics, responsive layouts, and real light and dark themes. It has no backend, CMS, authentication, or editing interface.

## Live site

**[Open Swiss Journey](https://manekineko-mk1.github.io/swiss_travel_plan_2026/)**

The production site is hosted on GitHub Pages. Pushes to `main` automatically run linting, build the Vite application, and deploy the generated `dist/` directory through GitHub Actions.

## Current status

- Phase 1 — Overview: approved and complete
- Phase 2 — Route: approved and complete
- Phase 3 — Zürich: approved and complete
- Phase 4 — Stoos: approved and complete
- Phase 5 — Interlaken–Jungfrau Region: first implementation pass; pending visual review
- GitHub Pages: live with automatic deployment

See the [implementation tracker](docs/IMPLEMENTATION_TRACKER.md) for the detailed phase checklist.

## Technology

- React 19, TypeScript, and Vite 8
- CSS Modules plus global design tokens, typography, and themes
- Custom React SVG graphics and `d3-geo`
- Local Natural Earth-derived geographic assets
- Leaflet with OpenStreetMap tiles for interactive city maps
- Self-hosted Inter and Lora fonts
- Playwright visual regression tests
- GitHub Actions and GitHub Pages

Core itinerary content and geographic assets are local. Interactive city maps use OpenStreetMap tiles with attribution, while Google Maps URLs provide optional app/browser handoffs without requiring a Google API key.

## Local development

Requirements:

- Node.js 24 recommended
- npm

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173/`.

## Commands

```bash
npm run dev          # Start the Vite development server
npm run lint         # Run Oxlint
npm run build        # Type-check and create the production dist/ build
npm run preview      # Preview the production build locally
npm run test:visual  # Run Playwright visual and interaction tests
```

If Playwright's Chromium browser is not installed yet:

```bash
npx playwright install chromium
```

## Project structure

```text
src/
├── app/             Application shell
├── components/      Shared interface components
├── data/            Typed trip and geographic data
├── graphics/        Custom SVG and d3-geo graphics
├── sections/        Overview, Route, and destination sections
└── styles/          Global tokens, typography, and themes

source/              Master travel plan and factual source of truth
ui/                  Approved visual acceptance references
tests/visual/        Playwright tests, baselines, and review captures
docs/                Product, technical, and implementation documentation
.github/workflows/   GitHub Pages deployment automation
```

## Source-of-truth hierarchy

1. [Master travel plan](source/switzerland_trip_master_plan_2026.md) — trip facts, dates, bookings, and itinerary decisions
2. [Approved UI references](ui/) — visual acceptance targets
3. [Product and engineering brief](docs/prompt.md) — locked implementation and content rules
4. [Implementation plan](docs/IMPLEMENTATION_PLAN.md) and [tracker](docs/IMPLEMENTATION_TRACKER.md) — execution state and decisions

Open itinerary details remain explicitly marked as not finalized rather than being presented as confirmed.

## Deployment

The workflow at [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) runs automatically on pushes to `main` and can also be started manually from the repository's **Actions** tab.

The Vite production base is `/swiss_travel_plan_2026/`, matching the GitHub Pages repository subpath.

## Visual workflow

Each major section follows the same review loop:

1. Implement against the approved PNG.
2. Capture fixed-viewport Playwright screenshots.
3. Compare composition, typography, spacing, artwork, and responsive behavior.
4. Iterate until the section belongs to the approved visual system.
5. Stop at the section review gate before starting the next destination.
