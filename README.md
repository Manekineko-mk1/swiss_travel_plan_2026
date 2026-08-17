# Swiss Journey

A read-only family travel microsite for the September 2026 Switzerland trip — Montréal → Zürich → Stoos → Interlaken–Jungfrau Region, with a Sep 19 split (home to Montréal / onward to Italy).

Single scrolling page, premium travel-app feel, real Light/Dark themes, deployed as a static site on GitHub Pages. No backend, no CMS, no fake editing — this is a presentation of a plan the family already made.

## Stack

- React + TypeScript + Vite
- CSS Modules for components, global CSS for design tokens/typography/themes
- Custom SVG + [`d3-geo`](https://github.com/d3/d3-geo) for the map/route graphics (no Leaflet, no Mapbox, no runtime map API)
- Local geographic assets (Natural Earth land/boundary data, committed as static GeoJSON — no network dependency at runtime)
- [Playwright](https://playwright.dev/) for screenshot-based visual review and regression

## Getting started

```bash
npm install
npm run dev          # local dev server
npm run build         # production build to dist/
npm run preview       # preview the production build
npm run test:visual   # Playwright screenshot comparison against ui/*_approved.png
```

## Project documents

| File | Purpose |
|---|---|
| [`docs/`](docs/) | Documentation index |
| [`docs/prompt.md`](docs/prompt.md) | Product + engineering brief — the locked spec for the whole site |
| [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) | Architecture decisions, phases, problems/decisions log |
| [`docs/IMPLEMENTATION_TRACKER.md`](docs/IMPLEMENTATION_TRACKER.md) | At-a-glance progress tracker (mirrors the plan's phases) |
| [`docs/overview_page_technical_analysis.md`](docs/overview_page_technical_analysis.md) | Technical recipe for the Overview map/graphics |
| [`source/switzerland_trip_master_plan_2026.md`](source/switzerland_trip_master_plan_2026.md) | Source of truth for trip facts, dates, and itinerary decisions |
| [`ui/*_approved.png`](ui) | Approved visual references — the acceptance target for each section |

## Source of truth hierarchy

1. **Trip facts** — `source/switzerland_trip_master_plan_2026.md`
2. **Visual design** — the approved PNGs in `ui/`
3. **Product/engineering rules** — `docs/prompt.md` (supersedes small mock details)
4. **Execution state** — `docs/IMPLEMENTATION_PLAN.md` / `docs/IMPLEMENTATION_TRACKER.md`

## Status

Phase 1 (Overview) is approved and complete. Phase 2 (Route) is the next milestone.

Build order is Overview → Route → Zürich → Stoos → Interlaken–Jungfrau → whole-page integration → dark theme → deployment, with a visual screenshot review gate between each section. See [`docs/IMPLEMENTATION_TRACKER.md`](docs/IMPLEMENTATION_TRACKER.md) for current progress.
