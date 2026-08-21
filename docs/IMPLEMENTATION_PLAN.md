# Swiss Journey — Implementation Plan

## Project status

- **Status:** Phase 5 — Interlaken–Jungfrau Region in progress
- **Current milestone:** Interlaken–Jungfrau Region first visual pass
- **Deployment target:** GitHub Pages / static hosting
- **Application type:** Single-page, read-only travel microsite
- **Previous vanilla/self-contained HTML implementation:** Rejected as the production architecture

The earlier static HTML experiments are intentionally not part of this implementation baseline. Their product lessons remain useful, but their architecture and simplified visual treatment must not anchor the new build.

---

# 1. Locked product decisions

## Master page structure

1. Overview
2. Route
3. Zürich
4. Stoos
5. Interlaken–Jungfrau Region

## Product direction

- one master scrolling page
- read-only family presentation
- premium travel microsite / app feel
- unified global shell and design system
- one shared Swiss Rail Chapter strip across all geographic sections
- Zürich, Stoos, and Jungfrau keep distinct compositions and personalities
- concrete attraction / food / transport content only
- uncertain timing clearly marked as `Not finalized yet`
- no fake editing or planning tools

## Explicitly out of scope

- user editing
- saved-trip state
- editable notes
- Customize controls
- drag/drop itinerary building
- live embedded route APIs
- backend services
- CMS
- authentication

---

# 2. Source hierarchy

## Trip truth
`source/switzerland_trip_master_plan_2026.md`

Controls factual travel content and decisions.

## Visual truth
- `ui/00_overview_approved.png`
- `ui/01_zurich_approved.png`
- `ui/02_stoos_approved.png`
- `ui/03_interlaken_jungfrau_approved.png`

Controls visual direction.

## Product / engineering rules
`docs/prompt.md`

Controls the implementation constraints and known corrections to the mock content.

---

# 3. Architecture decision

## Final choice

**React + TypeScript + Vite static SPA-style site with anchor navigation.**

### Supporting stack

- CSS Modules for component-local styling
- global CSS for tokens / typography / themes / resets
- custom SVG React components for map / route artwork
- local optimized imagery
- Playwright screenshot workflow
- GitHub Actions deployment to GitHub Pages

## Why this architecture

The project does not need server-side rendering, routing, a backend, or application-heavy state. It does need a strong component model, fast visual iteration, a proper asset pipeline, and maintainable high-fidelity CSS/SVG work.

React + Vite gives us those benefits while still producing a simple static `dist/` deployment.

## Why not the previous self-contained HTML approach

The previous approach optimized for minimum setup and one-file deployment. That created avoidable friction for:

- reusable components
- visual iteration
- asset management
- per-section styling
- responsive tuning
- theme architecture
- screenshot testing
- long-term maintainability

The browser still renders HTML/CSS/SVG, so plain HTML was technically capable of matching the mock. The problem was the development architecture, not HTML as a platform.

## Why not Angular

Angular would work, but the project does not need its larger application architecture. React is lighter for this highly visual, mostly read-only experience.

## Why not Next.js

No SSR, API routes, server actions, or dynamic server rendering are required. Vite produces the static output we need with less complexity.

## Why not a heavy component library

The approved UI has a bespoke visual language. A generic design system would add styling constraints and increase the risk of drifting toward an enterprise-dashboard look.

---

# 4. Component architecture

## Application shell

- `App`
- `Header`
- `ThemeToggle`
- optional `SectionNav`

## Shared UI primitives

- `SwissRailStrip`
- `AttractionCard`
- `QuickFact`
- `StatusBadge`
- `ExternalLink`
- small icon wrapper / icon primitives if useful

## Major sections

- `TripOverview`
- `TripRoute`
- `ZurichSection`
- `StoosSection`
- `JungfrauSection`

Keep these section compositions separate rather than forcing them into a generic destination template.

## Custom graphics

- `WorldRouteGraphic`
- `SwitzerlandInsetGraphic`
- `RailRouteGraphic` where needed

Use SVG for diagrams where fidelity depends on exact geometry.

---

# 5. Data architecture

Create typed local data modules rather than hard-coding itinerary facts throughout JSX.

Suggested modules:

- `data/trip.ts`
- `data/zurich.ts`
- `data/stoos.ts`
- `data/jungfrau.ts`

Model only what the UI needs. Do not create a generic CMS schema.

Useful types may include:

- route stop
- route leg
- quick fact
- attraction
- plan item
- status / certainty level
- external link

The Markdown master plan remains the editorial source of truth.

---

# 6. Styling strategy

## Global files

- `tokens.css`
- `global.css`
- `typography.css`
- `themes.css`

## Tokens should cover

- type scale
- content width
- spacing scale
- surface colors
- text colors
- border colors
- radii
- shadows
- flight blue family
- rail green family
- Zürich accent family
- Stoos accent family
- Jungfrau accent family
- transition timing
- focus ring

## Component styling

Use CSS Modules for section/component-specific layout.

Do not build an overly abstract utility framework.

## Theme strategy

- Light / Dark class or `data-theme` at the document root
- persist explicit user choice in `localStorage`
- default to system preference when no saved choice exists
- theme text/surfaces/borders/graphics deliberately
- use image overlays where necessary rather than blindly dimming every photo

---

# 7. Asset strategy

## Approved references

Keep the four approved PNGs in `ui/` for comparison only. Do not ship them as page screenshots.

## Photography

Create a curated local asset pipeline for:

### Zürich
- city / lake hero
- Old Town
- Lake Zürich / Seefeld
- Bahnhofstrasse
- Zürich food

### Stoos
- sunrise / mountain hero
- Stooshorn
- Fronalpstock
- Stoosbahn
- chairlift

### Jungfrau
- large alpine / rail hero
- Jungfraujoch
- Lauterbrunnen
- Mürren
- Grindelwald First
- Lake Brienz / Iseltwald
- Schynige Platte

For each important image, record:
- source / license status if applicable
- intended card / hero
- focal point
- desktop crop
- mobile crop
- alt text

Prefer local optimized WebP/AVIF outputs for production.

## Custom SVG assets

The following should be treated as bespoke graphics rather than ordinary card CSS:

1. Overview pale world / Europe geography
2. outbound / return curved flight paths
3. location pins / directional plane treatment
4. Switzerland circular inset
5. Swiss rail route inside the inset
6. any decorative route micro-map whose fidelity depends on geometry

SVG may be authored as `.svg` assets or React SVG components depending on responsiveness and theming needs.

---

# 8. Responsive strategy

## Desktop

Use the approved mocks as the primary composition references.

Reference dimensions:
- Overview: 1120 × 870
- area pages: 1122 × 1402

Do not literally fix the app to those dimensions. Use them to judge proportions and hierarchy.

## Tablet

- reduce multi-column density
- preserve hero impact
- allow route graphics to simplify without losing meaning
- keep rail strip readable

## Mobile

- stack hero content intentionally
- use 1-column or selective 2-column card grids
- convert route bands to vertical / scrollable forms where needed
- avoid tiny map labels
- preserve comfortable touch targets
- keep narrative order obvious

Mobile is a redesign pass, not a scaled desktop screenshot.

---

# 9. Accessibility strategy

- semantic page landmarks
- heading hierarchy
- meaningful image alt text
- keyboard focus visibility
- accessible theme contrast
- no color-only meaning
- correct button/link semantics
- reduced-motion support
- internal anchor focus behavior

No accessibility feature should visually force the page into a generic component-library style.

---

# 10. Visual acceptance workflow

This is a core engineering workflow, not optional QA.

For every major section:

1. implement
2. render at a reference-like viewport
3. capture with Playwright
4. compare with the approved mock
5. inspect:
   - overall silhouette
   - spacing rhythm
   - type scale
   - hero crop
   - card proportions
   - borders
   - shadows
   - icon sizing
   - SVG geometry
   - information density
6. adjust
7. repeat
8. record deviations that are intentional
9. only then move forward

## Review order

1. Overview
2. Route
3. Zürich
4. Stoos
5. Interlaken–Jungfrau Region
6. mobile pass
7. dark-theme pass

## Acceptance principle

The test is not only whether the correct information exists.

The first-glance question is:
> Does this feel like the approved mock?

---

# 11. Testing strategy

## Minimum

- `npm run build`
- TypeScript compile / Vite build
- Playwright smoke test for page load
- key internal anchor navigation
- theme toggle persistence
- external-link attributes
- screenshot tests for key sections / viewports

## Suggested visual baselines

- desktop reference-width screenshot per major section
- 390px mobile screenshot per major section
- selected dark-theme screenshots

Do not overbuild unit tests for static presentation logic.

---

# 12. Deployment strategy

Use GitHub Actions to:

1. checkout repository
2. set up Node
3. install dependencies with `npm ci`
4. run build
5. optionally run smoke tests
6. publish `dist/` to GitHub Pages

Configure Vite `base` for the repository subpath.

No runtime server is required.

---

# 13. Implementation phases

## Phase 0 — Repository bootstrap

- [x] initialize Git repository
- [x] initialize Vite React + TypeScript app
- [x] install minimum dependencies
- [x] add GitHub Pages-safe Vite config
- [x] create target folder structure needed for Overview
- [x] place source / UI reference files
- [x] establish lightweight linting with Oxlint
- [x] confirm clean `npm run build`

### Exit criteria
A minimal static React app builds successfully and the source/reference files are organized correctly.

---

## Phase 1 — Design foundation + Overview fidelity proof

- [x] create global tokens
- [x] create typography foundation
- [x] create Light / Dark theme mechanism
- [x] create minimal header shell
- [x] create Overview layout
- [x] create world / Europe route graphic
- [x] create Switzerland inset graphic
- [x] create overview leg summary strip
- [x] capture desktop screenshot
- [x] compare to `00_overview_approved.png`
- [x] iterate until visually convincing

### Exit criteria
The Overview proves that the architecture, CSS, SVG, and asset strategy can reach the approved level of polish.

**Review gate cleared:** Overview approved on August 16, 2026. Phase 2 subsequently completed and was approved on August 17, 2026.

---

## Phase 2 — Route

- [x] outbound flight band
- [x] Swiss Rail Chapter band
- [x] return flight band
- [x] internal anchor destinations prepared for the future area sections
- [x] airport map links reviewed and removed as unnecessary
- [x] directionally correct flight icons
- [x] desktop comparison
- [x] responsive pass

### Review gate

**Review gate cleared:** Route approved on August 17, 2026. Phase 3 began on August 21, 2026.

---

## Phase 3 — Zürich

- [x] Zürich hero with local editorial waterfront asset
- [x] quick facts
- [x] shared rail strip with internal anchors
- [x] concrete attraction cards (Old Town, Lake Zürich & Seefeld, Bahnhofstrasse, Zürcher Geschnetzeltes)
- [x] read-only 2-day sample plan and onward morning
- [x] `Not finalized yet` treatment for open timing
- [x] desktop comparison against `ui/01_zurich_approved.png`
- [x] responsive desktop/mobile composition and dark-theme baseline
- [ ] visual review approval

---

## Phase 4 — Stoos

- [x] sunrise hero
- [x] quick facts
- [x] shared rail strip
- [x] concrete attraction cards
- [x] split-group / read-only day plan
- [x] timing-window language
- [x] desktop comparison
- [x] responsive pass
- [x] user visual approval — August 21, 2026

---

## Phase 5 — Interlaken–Jungfrau Region

- [x] dramatic alpine hero
- [x] quick facts
- [x] shared rail strip
- [x] concrete highlights
- [x] master-plan-driven dated itinerary with weather-flex mountain days
- [x] real regional map with clickable Matten and attraction markers
- [x] Regional orientation before the single Jungfrau Region Itinerary
- [x] pass / rail-experience summary
- [ ] desktop comparison against `ui/03_interlaken_jungfrau_approved.png`
- [x] responsive and dark-theme first pass
- [ ] user visual approval

---

## Phase 6 — Whole-page integration

- [ ] section transitions
- [ ] sticky navigation behavior
- [ ] scroll-margin / anchor behavior
- [ ] consistent spacing between chapters
- [ ] lazy loading
- [ ] accessibility review
- [ ] performance review

---

## Phase 7 — Dark theme

- [ ] review every surface
- [ ] image-overlay adjustments
- [ ] SVG colors
- [ ] link/focus contrast
- [ ] screenshot baselines

---

## Phase 8 — Deployment

- [x] production build currently passes
- [x] GitHub Actions build/deploy workflow
- [x] Vite Pages base path for the repository subpath
- [x] GitHub Pages enabled with **GitHub Actions** as the source
- [x] live repository subpath verified at `https://manekineko-mk1.github.io/swiss_travel_plan_2026/`
- [ ] final external-link check
- [ ] final mobile check

---

# 14. Current progress

## Completed before handoff

- [x] master travel-plan source prepared
- [x] approved visual references prepared
- [x] page order locked
- [x] read-only content direction locked
- [x] concrete attraction-content rule locked
- [x] unified rail-strip rule locked
- [x] React + TypeScript + Vite production architecture selected
- [x] static GitHub Pages deployment selected
- [x] custom SVG / asset-pipeline requirement identified
- [x] Playwright visual-comparison workflow selected

## Completed in Overview implementation

- [x] React 19 + TypeScript + Vite 8 application shell
- [x] GitHub Pages repository base path
- [x] local Natural Earth-derived world and Switzerland GeoJSON assets
- [x] `d3-geo` world and Swiss projections rendered through owned SVG markup
- [x] art-directed outbound/return flight paths, location pins, plane markers, rail path, and station nodes
- [x] approved-reference-like header, map/inset overlap, and three-leg summary cards
- [x] local Inter/Lora typography, theme tokens, persisted Light/Dark selection, and reduced-motion foundation
- [x] responsive mobile re-composition rather than a scaled desktop map
- [x] Playwright desktop, mobile, dark-theme, and persistence coverage with committed baselines
- [x] clean `npm run build`, `npm run lint`, and Playwright test run

## Not carried forward

The following old assumptions are deliberately removed:

- single self-contained production HTML file
- embedded all-in-one CSS/JS architecture
- `no framework` as a project requirement
- `no build tooling` as a project requirement
- first HTML build as the active implementation baseline
- simplified route artwork as an acceptable production endpoint

---

# 15. Problems / decisions log

## Decision: static site remains correct

Changing to React does **not** require a backend. Vite still produces static assets for GitHub Pages.

## Decision: visual fidelity requires a stronger development loop

The mock quality depends on iterative CSS/SVG/image work. The project therefore prioritizes screenshot comparison and a persistent local dev environment over minimum-file-count simplicity.

## Decision: reuse primitives, not entire destinations

The rail strip and small UI primitives should be reusable. Zürich, Stoos, and Jungfrau should remain separate compositions to protect their distinct visual identities.

## Decision: vector-led geographic texture for the Overview proof

The current Overview uses committed Natural Earth vector geometry, SVG gradients, graticules, and contour patterns rather than adding a raster relief file. This keeps the proof local, themeable, and lightweight while reaching the pale editorial-map treatment of the approved reference. A raster terrain layer remains optional for later art direction, not a blocker for this milestone.

## Resolution: browser capture environment

The in-app browser runtime was unavailable during implementation. The repository Playwright runner was installed and used directly for repeatable Chromium screenshots at 1120 × 870 and 390 × 844, plus a dark-theme persistence capture. These tests are now part of the project.

## Visual comparison notes

- Desktop silhouette, panel footprint, heading position, circular inset scale/overlap, three-column footer, borders, and shadows were tuned through three screenshot passes.
- Geographic content is deliberately quieter and more editorial than the first pass; route direction and required labels remain clear.
- The Switzerland inset is cartographically grounded but its rail geometry and labels are art-directed for legibility, matching the approved-design intent.
- The world graphic uses separately clipped North American and European projections, matching the reference's editorial zoom while keeping each airport anchored to real coordinates. Outbound and return are rendered as four explicit directed flight legs through Heathrow.
- Mobile uses a cropped North Atlantic route above a centered Swiss inset, followed by stacked summary legs.

## Milestone approval: Phase 1

The Overview implementation and its final visual refinements were approved on August 16, 2026. The Phase 1 review gate is closed, and the subsequently approved Route section now carries that visual language into Phase 2.

## Post-approval Overview tightening pass

Applied the measured polish plan in `docs/overview_page_tighten_refactor.md` without changing architecture or itinerary content:

- rebalanced the clipped North American and European projections to better match the approved map crop;
- softened land, coastline, border, route, marker, and card contrast;
- added understated local SVG relief noise and contour texture to the world map;
- introduced directional terrain variation inside the Switzerland inset;
- softened the inset ring and made its shadow more diffuse;
- refined the custom Swiss Journey mountain mark;
- tightened heading, subtitle, summary typography, icon sizing, separators, and internal spacing;
- corrected the mobile world-map crop so Montréal, London, and Zürich remain visible;
- independently tuned the dark inset highlight rather than inheriting the light treatment;
- refreshed desktop, mobile, and dark Playwright captures.

Accepted deviations remain the user-requested removal of the sustainability strip and the use of a stylized local SVG relief treatment instead of a downloaded raster hillshade.

---

# 16. Next steps

1. Review the Zürich desktop, mobile, and dark baselines against `ui/01_zurich_approved.png`.
2. Make any requested visual refinements at the Zürich review gate.
3. Approve Zürich before beginning Stoos.

## Phase 2 implementation notes

- Added a dedicated, data-driven `RouteSection` with outbound, Swiss rail, and return bands.
- Removed the low-value miniature world-route illustrations to give the itinerary text more room.
- Corrected the return direction to Zürich Airport → London Heathrow → Montréal and oriented flight glyphs accordingly.
- Removed the airport Google Maps links after review and retained the useful internal anchors for Zürich, Stoos, and Interlaken–Jungfrau.
- Recorded the confirmed BA 94, LX319, LX324, and BA 95 schedules and booking references in both the Route data and master travel plan.
- Increased Route typography, normalized connector lengths, centered plane badges within flight lines, and positioned train station icons directly above their corresponding rail labels.
- Followed the approved rail-band treatment more closely: train icons now act as station nodes on a continuous green line and sit directly above their aligned stop labels; flight lines leave a deliberate gap around their centered plane badges.
- Redistributed the full desktop row width across the aligned route columns, moved nodes/connectors onto the route-tag centerline, increased the information type scale, kept Interlaken–Jungfrau Region on one line, and pulled the final rail Zürich inward from the card edge.
- Normalized the final desktop anchors across bands: the first cities share one left edge, Heathrow remains centered, and Zürich Airport / rail-return Zürich / Montréal share the final column; the route-type column now clears every first node without overlap.
- Reworked the desktop bands into vertical mobile timelines rather than scaling the desktop composition down.
- Added Route desktop/mobile/dark screenshot baselines plus internal-link coverage. Full Playwright suite: 7 passing tests.

## Milestone approval: Phase 2

The Route implementation and its iterative alignment, typography, spacing, rail-line, flight-detail, responsive, and dark-theme refinements were approved on August 17, 2026. The Phase 2 review gate is closed. Zürich is now approved and Stoos is the active Phase 4 milestone.

## Phase 3 implementation notes

- Added a dedicated `ZurichSection` with breadcrumb context, a cinematic hero, four quick facts, concrete attraction cards, a read-only sample plan, an interactive real-data orientation map, logistics, and practical guidance.
- Added a reusable `SwissRailStrip` for the Zürich chapter with a highlighted current stop and internal anchors for the future Stoos and Jungfrau sections.
- Added local Zürich imagery under `public/images/zurich/` as optimized WebP assets: waterfront hero, Old Town, Lake Zürich/Seefeld, Bahnhofstrasse, and traditional food.
- Replaced the mock's save/customize/ideas affordances with read-only content and explicit `Not finalized yet` timing treatment.
- Added desktop, mobile, and dark Zürich Playwright screenshot baselines. The section was approved before Stoos work began.
- Tightened the attraction cards by removing the partially covered photo badges, removed the inactive orientation arrow, and added the confirmed Executive 2BR flat / Mainau 9 address to both the map panel and master plan.
- Replaced generic practical copy with three short-stay essentials: ZVV city-ticket guidance, an approximate 30-minute walking radius from Mainau 9, and a Zürich food / lakefront suggestion grounded in current official Zürich and ZVV guidance.
- Replaced the hand-authored SVG orientation map with a real Leaflet/OpenStreetMap map using geocoded hotel and point-of-interest coordinates, zoom controls, tiles, attribution, and an approximate 30-minute walking radius. Google Maps URLs remain the navigation handoff; the no-charge Google Maps Embed API remains optional because it still requires a project API key and billing account and does not support this overlay treatment as cleanly.

## Milestone approval: Phase 3

The Zürich implementation and its real-data map, accommodation, practical-guidance, responsive, and dark-theme refinements were approved on August 21, 2026. The Phase 3 review gate is closed. Stoos is now the active Phase 4 milestone.

## Phase 4 implementation notes

- Added the Stoos chapter scaffold with a sunrise hero, alpine quick facts, the shared rail strip, concrete mountain/transport cards, a read-only day-flow timeline, split-group guidance, operations links, and weather-aware decision support.
- Added locally generated Stoos imagery under `public/images/stoos/` for the hero, Stooshorn, Fronalpstock, Stoosbahn, and chairlift cards.
- Added Stoos desktop, mobile, and dark Playwright screenshot baselines; the chapter is ready for visual comparison and user review before Interlaken–Jungfrau work.

## Milestone approval: Phase 4

Stoos was visually approved on August 21, 2026. The Phase 4 review gate is closed and Interlaken–Jungfrau Region is now the active Phase 5 milestone.

## Phase 5 implementation notes

- Added the Interlaken–Jungfrau chapter with a dramatic local alpine-and-rail hero, Matten base facts, and the shared Swiss Rail Chapter strip highlighting the current region.
- Added five local editorial highlight images for Jungfraujoch, Lauterbrunnen, Mürren & Grindelwald First, Lake Brienz & Iseltwald, and Schynige Platte, with Google Maps handoffs.
- Consolidated the duplicate weather and recommended-plan cards into one Jungfrau Region Itinerary sourced from the approved master plan, with dated Sep 15–19 milestones.
- Replaced the initial static regional SVG with a real Leaflet/OpenStreetMap regional map centered on Matten, with clickable base and attraction markers plus Google Maps handoffs.
- Moved Regional orientation before the itinerary and included the Sep 15 arrival, Sep 16–17 weather-flex mountain days, Sep 18 scenic day, and Sep 19 return/split day.
- Added a compact Half Fare + 4-Day Jungfrau Travel Pass recommendation and three-railway-experiences summary.
- Added Interlaken–Jungfrau desktop, mobile, dark-theme, and interaction Playwright coverage; first visual pass is ready for comparison and review.
