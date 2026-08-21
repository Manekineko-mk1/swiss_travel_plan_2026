# Swiss Journey — Implementation Tracker

Quick-glance execution tracker derived from [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md). This file answers "where are we right now?" at a glance; `docs/IMPLEMENTATION_PLAN.md` holds the full reasoning, architecture decisions, and problems/decisions log. Update both together.

## Legend

| | |
|---|---|
| ✅ | Done |
| 🔄 | In progress |
| ⬜ | Not started |
| ⏭️ | Deferred to a later phase on purpose |
| ⚠️ | Deviation from the plan / needs a decision |
| 🛑 | Blocked |

---

## Phase-at-a-glance

| Phase | Scope | Status |
|---|---|---|
| 0 | Repository bootstrap | ✅ |
| 1 | Design foundation + **Overview** fidelity proof | ✅ Approved August 16, 2026 |
| 2 | Route | ✅ Approved August 17, 2026 |
| 3 | Zürich | ✅ Approved |
| 4 | Stoos | ✅ Approved |
| 5 | Interlaken–Jungfrau Region | 🔄 In progress |
| 6 | Whole-page integration | ⏭️ |
| 7 | Dark theme | ⏭️ |
| 8 | Deployment | ⏭️ |

**Current milestone:** Interlaken–Jungfrau Region first visual pass (`ui/03_interlaken_jungfrau_approved.png`).

**Scope guardrail:** Phases 1–4 are approved. Complete and review Interlaken–Jungfrau Region before whole-page integration.

---

## Visual review order (from `docs/prompt.md` §22 / plan §10)

1. ✅ Overview
2. ✅ Route
3. ✅ Zürich
4. ✅ Stoos — approved
5. 🔄 Interlaken–Jungfrau Region — first implementation pass
6. ⬜ Mobile pass
7. ⬜ Dark-theme pass

---

## Phase 0 — Repository bootstrap ✅

- ✅ Git repository initialized (already present — "Initial project handoff" commit)
- ✅ Initialize Vite React + TypeScript app
- ✅ Install minimum dependencies
- ✅ Add GitHub Pages-safe Vite config
- ✅ Create the folder structure required for Overview (`src/app`, `components`, `sections`, `graphics`, `data`, `styles`, `tests/visual`)
- ✅ Place/confirm source + UI reference files stay put (`source/`, `ui/`)
- ✅ Establish lightweight Oxlint configuration
- ✅ Confirm clean `npm run build`

**Exit criteria:** minimal static React app builds; reference files organized correctly.

---

## Phase 1 — Design foundation + Overview fidelity proof ✅

- ✅ Create global design tokens (`tokens.css`)
- ✅ Create typography foundation (self-hosted Lora + Inter)
- ✅ Create Light/Dark theme mechanism (`data-theme`, `localStorage` persistence, system-preference default)
- ✅ Create minimal header shell (logo, wordmark, subtitle, theme toggle)
- ✅ Create Overview layout (heading + subtitle + map + Switzerland inset + footer strip)
- ✅ Local geographic assets prepared (Natural Earth via `world-atlas` → committed static GeoJSON)
- ✅ Build `WorldRouteGraphic` (pale world/Europe crop, vector geographic texture)
- ✅ Add outbound + return Bézier flight paths (dashed, directionally correct)
- ✅ Add location + airplane markers (Montréal, London Heathrow, Zürich Airport)
- ✅ Build `SwitzerlandInset` (separate composition: circular crop, border, shadow)
- ✅ Add Swiss rail route + station nodes (Zürich → Stoos → Interlaken–Jungfrau Region → Zürich)
- ✅ Build the three Overview footer summary blocks
- ✅ Capture and tune desktop screenshot at 1120 × 870
- ✅ Compare against `ui/00_overview_approved.png` (top portion)
- ✅ Iterate through three visual passes until the composition belongs to the same product
- ✅ Add Playwright desktop, mobile, and dark visual baselines plus theme-persistence coverage

**Exit criteria:** Overview proves the architecture/CSS/SVG/asset strategy can reach the approved level of polish. **Met and approved August 16, 2026.**

**Post-approval polish:** ✅ Completed the measured map-atmosphere, inset-elevation, typography, route, marker, surface, mobile-crop, and dark-theme tightening pass from `docs/overview_page_tighten_refactor.md`.

---

## Phase 2 — Route ✅

- ✅ Outbound flight band
- ✅ Swiss Rail Chapter band
- ✅ Return flight band
- ✅ Internal anchor destinations prepared (`Jump to section ↗`)
- ✅ Airport map links reviewed and removed as unnecessary
- ✅ Directionally correct flight icons
- ✅ Desktop comparison vs. `ui/00_overview_approved.png` (bottom "Trip Route" portion)
- ✅ Responsive pass with vertical mobile timelines
- ✅ Desktop/mobile/dark Playwright baselines and internal-link coverage
- ✅ User visual approval — August 17, 2026

**Implementation note:** Confirmed BA 94, LX319, LX324, and BA 95 schedules and booking references are recorded in the master plan and Route data. The completed polish passes removed miniature flight maps, redundant descriptions, country labels, and airport links; enlarged the typography; aligned the shared first/middle/final flight columns; split flight lines cleanly around centered plane badges; and adopted the approved continuous-line/station-node rail treatment with icons positioned over their labels.

**Exit criteria:** Three polished route bands, confirmed flight details, internal chapter links, responsive vertical timelines, dark-theme treatment, and committed visual baselines. **Met and approved August 17, 2026.**

---

## Phase 3 — Zürich ✅

- ✅ Zürich hero with local editorial waterfront asset
- ✅ Quick facts
- ✅ Shared rail strip with internal anchors
- ✅ Concrete attraction cards (Old Town, Lake Zürich & Seefeld, Bahnhofstrasse, Zürcher Geschnetzeltes)
- ✅ Read-only 2-day sample plan
- ✅ `Not finalized yet` treatment where schedule is open
- ✅ Desktop comparison vs. `ui/01_zurich_approved.png`
- ✅ Responsive desktop/mobile composition and dark-theme baseline
- ✅ Zürich refinement pass: confirmed Mainau 9 accommodation, practical transport/food guidance, and approximate 30-minute hotel walking radius
- ✅ Real Leaflet/OpenStreetMap map with geocoded hotel and point-of-interest coordinates
- ✅ Google Maps handoffs for the hotel area and named points of interest
- ✅ User visual approval — August 21, 2026

**Exit criteria:** Dedicated Zürich chapter, approved visual composition, refined real-data map, practical guidance, and responsive/dark-theme coverage. **Met and approved August 21, 2026.**

---

## Phase 4 — Stoos ✅ Approved

- ✅ Sunrise hero
- ✅ Quick facts
- ✅ Shared rail strip
- ✅ Concrete attraction cards (Stooshorn Sunrise, Fronalpstock Ridge, Stoosbahn Funicular, Stoos–Fronalpstock Chairlift)
- ✅ Split-group / read-only day plan (Jesse solo hike option vs. family chairlift)
- ✅ Timing-window language (targets, not fake precision)
- ✅ Desktop/mobile/dark Playwright baselines
- ✅ Desktop comparison vs. `ui/02_stoos_approved.png`
- ✅ Responsive pass
- ✅ User visual approval — August 21, 2026

---

## Phase 5 — Interlaken–Jungfrau Region 🔄 In progress

- ✅ Dramatic alpine hero with local generated image
- ✅ Quick facts (base: Matten bei Interlaken)
- ✅ Shared rail strip with Interlaken highlighted
- ✅ Concrete highlight gallery (Jungfraujoch, Lauterbrunnen, Mürren & Grindelwald First, Lake Brienz & Iseltwald, Schynige Platte)
- ✅ Master-plan-driven Jungfrau Region itinerary with dated Sep 15–19 milestones
- ✅ Real Leaflet/OpenStreetMap regional map with clickable Matten and attraction markers
- ✅ Regional orientation map moved before the single dated itinerary for clearer planning
- ✅ Rail-pass / three-railway-experiences summary
- 🔄 Desktop comparison vs. `ui/03_interlaken_jungfrau_approved.png`
- ✅ Responsive and dark-theme first pass
- ⬜ User visual approval

---

## Phase 6 — Whole-page integration ⏭️

- ⬜ Section transitions
- ⬜ Sticky navigation behavior
- ⬜ Scroll-margin / anchor behavior
- ⬜ Consistent spacing between chapters
- ⬜ Lazy loading (below-the-fold imagery)
- ⬜ Accessibility review
- ⬜ Performance review

---

## Phase 7 — Dark theme ⏭️

- ⬜ Review every surface
- ⬜ Image-overlay adjustments
- ⬜ SVG colors (map/route/markers tuned, not `filter: invert()`)
- ⬜ Link/focus contrast
- ⬜ Screenshot baselines

---

## Phase 8 — Deployment ⏭️

- ✅ Production build currently passes
- ✅ GitHub Actions workflow (`.github/workflows/deploy-pages.yml`)
- ✅ Vite `base` configured for `/swiss_travel_plan_2026/`
- ✅ GitHub Pages enabled with **GitHub Actions** as the publishing source
- ✅ Live repository subpath verified at `https://manekineko-mk1.github.io/swiss_travel_plan_2026/`
- ⬜ Final external-link check
- ⬜ Final mobile check

---

## Open deviations / decisions log

_(Mirrors `docs/IMPLEMENTATION_PLAN.md` §15. Add an entry here whenever an implementation choice knowingly departs from the mock or the plan, with a one-line reason.)_

- Vector-led texture replaces the optional raster-relief layer for this milestone; it remains fully local and themeable and passed the visual review loop.
- In-app browser runtime was unavailable; repository Playwright Chromium supplied the required repeatable screenshot workflow.
