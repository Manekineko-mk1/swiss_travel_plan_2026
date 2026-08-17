# Codex Prompt — Swiss Journey Overview Implementation

You are implementing the **Overview section only** of the Swiss Journey travel microsite.

Act as both:
1. a senior frontend/product engineer, and
2. a senior UI engineer focused on high-fidelity reproduction from visual references.

## Read these files first

Before changing code, read and inspect:

1. `docs/prompt.md`
2. `docs/IMPLEMENTATION_PLAN.md`
3. `docs/overview_page_technical_analysis.md`
4. `source/switzerland_trip_master_plan_2026.md`
5. `ui/00_overview_approved.png`

Also inspect the existing repository structure and current package configuration before adding dependencies.

Do not start coding until you understand the source hierarchy and the visual target.

## Source hierarchy

Use this order of authority:

1. `source/switzerland_trip_master_plan_2026.md`
   - factual and itinerary source of truth
2. `ui/00_overview_approved.png`
   - visual acceptance reference for Overview
3. `docs/prompt.md`
   - locked product and UI corrections
4. `docs/overview_page_technical_analysis.md`
   - technical implementation strategy
5. `docs/IMPLEMENTATION_PLAN.md`
   - project architecture, progress, and execution plan

Do not invent confirmed itinerary details that are still TBD.

---

# Goal

Recreate the **Overview portion** of `ui/00_overview_approved.png` as closely as practical.

The target is a premium travel microsite, not a generic dashboard and not a conventional interactive map.

Treat the map as a **custom editorial SVG illustration using geographic data as a foundation**.

The result should match the mock's:

- composition;
- information hierarchy;
- geography treatment;
- typography;
- flight paths;
- Switzerland inset;
- marker styling;
- spacing;
- shadows;
- card treatment;
- overall polish.

Do not proceed to Route, Zürich, Stoos, or Jungfrau sections in this task.

---

# Required stack

Use the existing React + TypeScript + Vite architecture.

Preferred implementation tools:

- React
- TypeScript
- Vite
- CSS Modules / structured custom CSS
- CSS custom-property design tokens
- `d3-geo` for geographic projection/path generation
- `lucide-react` for supporting UI icons
- local SVG / GeoJSON / raster assets
- Playwright for screenshot comparison

Optional only if genuinely useful:

- `topojson-client`
- `motion`

Do not introduce a heavy component library.

Do not use:

- Leaflet
- Mapbox GL
- Google Maps embed
- Material UI
- Bootstrap
- a heavy charting library
- a generic travel/map template

Before installing any package, check whether the project already has an equivalent dependency.

---

# Geographic asset strategy

Create or prepare local assets as needed.

Preferred structure:

```text
public/
└── maps/
    ├── world-relief.webp
    ├── world-land.geojson
    ├── switzerland-relief.webp
    └── switzerland-boundary.geojson

src/
├── graphics/
│   ├── WorldRouteGraphic.tsx
│   ├── SwitzerlandInset.tsx
│   ├── MiniFlightRoute.tsx
│   └── SwissJourneyLogo.tsx
│
├── data/
│   └── coordinates.ts
│
└── sections/
    └── Overview/
        ├── OverviewSection.tsx
        ├── OverviewSection.module.css
        └── OverviewLegSummary.tsx
```

Use existing project conventions if they differ slightly.

Do not scatter coordinates, route labels, or itinerary facts throughout JSX.

---

# Overview composition

Reproduce the approved Overview with these elements:

## Global / world context

Show the outbound journey:

**Montréal → London Heathrow → Zürich Airport**

Show the return journey:

**Zürich Airport → London Heathrow → Montréal**

Use:

- pale geographic background;
- very subtle terrain texture;
- understated oceans;
- smooth dotted / dashed curved flight paths;
- refined location markers;
- airplane symbols with visually consistent direction;
- labels positioned deliberately to avoid collisions.

The flight routes should be custom SVG Bézier paths.

Do not use a routing package.

Use geographic coordinates for initial marker placement, but art-direct offsets and route control points to match the mock.

## Switzerland inset

Create the Switzerland zoom / inset as a separate visual composition.

Show:

**Zürich → Stoos → Interlaken–Jungfrau Region → Zürich**

Requirements:

- separate SVG or clipped composition;
- recognizable Switzerland geography;
- green rail route;
- refined station nodes;
- premium circular / inset treatment;
- border and soft elevated shadow;
- labels that remain readable;
- no `ZRH` inside the Swiss rail chapter;
- say `Zürich`, not `Zürich Airport`;
- do not add vague descriptors such as “Mountain village”.

The inset should not simply be the world map zoomed with CSS.

---

# Supporting Overview UI

Reproduce the three concise Overview summary blocks:

- Outbound Flight
- Swiss Rail Chapter
- Return Flight

A subtle greener-choice / rail sustainability note may remain if it matches the reference and prompt.

Use semantic HTML for the UI surrounding the SVG artwork.

---

# Typography

Establish the intended display-vs-UI typography relationship.

Use:

- an editorial serif or serif-like display face for major headings;
- a clean sans-serif for labels, details, navigation, and utility text.

Prefer self-hosted fonts.

Do not depend on a runtime Google Fonts request.

Keep font loading minimal.

---

# Styling rules

Use centralized design tokens for at least:

```text
--page-bg
--surface
--surface-raised
--surface-border
--text-primary
--text-secondary
--map-ocean
--map-land
--map-border
--flight-blue
--rail-green
--shadow-soft
--shadow-elevated
--radius-card
--radius-large
```

Do not hard-code unrelated one-off colors throughout multiple components.

Keep scope disciplined: modify only what is necessary for the Overview and its required shared foundation.

---

# Responsive behavior

Desktop is the primary visual acceptance target.

Do not merely shrink desktop proportions on smaller screens.

For mobile/tablet:

- reduce or reposition the Swiss inset;
- simplify layout where necessary;
- preserve route comprehension;
- keep labels readable;
- stack the Overview summary blocks when appropriate;
- preserve comfortable touch targets;
- avoid pinch-zoom requirements.

Prefer CSS media/container queries over JavaScript viewport branching.

---

# Dark theme

Implement the Overview so it participates in the project's real light/dark theme.

Do not use `filter: invert()` as the theme strategy.

Tune:

- land;
- ocean;
- map texture;
- route contrast;
- labels;
- inset border;
- shadows;
- surface colors.

The light theme should be visually tuned first because it is the approved mock reference.

---

# Accessibility

At minimum:

- use semantic headings and regions;
- preserve readable route information outside purely decorative graphics;
- ensure interactive markers/links are keyboard accessible;
- provide visible focus states;
- use meaningful accessible text;
- do not communicate route meaning only through color;
- respect `prefers-reduced-motion`.

Avoid screen-reader duplication if the same route is already fully represented in adjacent text.

---

# Implementation sequence

Follow this order:

1. Inspect current architecture and dependencies.
2. Update `docs/IMPLEMENTATION_PLAN.md` with this Overview milestone if needed.
3. Establish or refine design tokens and typography.
4. Add/preprocess local geographic assets.
5. Implement `WorldRouteGraphic`.
6. Tune world projection/crop against the approved mock.
7. Add outbound and return Bézier flight paths.
8. Add location and airplane markers.
9. Implement `SwitzerlandInset`.
10. Add Swiss rail route, nodes, and labels.
11. Match inset overlap, border, radius, and shadow.
12. Implement Overview heading/layout.
13. Implement the three Overview summary blocks.
14. Run TypeScript/lint/build checks.
15. Render at a reference-like desktop viewport.
16. Capture a Playwright screenshot.
17. Compare it against `ui/00_overview_approved.png`.
18. Correct the largest visual discrepancies.
19. Repeat screenshot comparison until the Overview visually belongs to the same design as the mock.
20. Add tablet/mobile refinement.
21. Add dark-theme refinement.
22. Update `docs/IMPLEMENTATION_PLAN.md` with:
    - progress;
    - assets introduced;
    - dependencies introduced;
    - visual differences discovered;
    - resolutions;
    - remaining gaps.
23. Stop.

Do not begin the Route section.

---

# Visual review checklist

During screenshot comparison, explicitly review:

1. overall composition;
2. world-map crop;
3. map background tone;
4. geographic texture;
5. Switzerland inset size;
6. Switzerland inset position;
7. inset overlap;
8. route curvature;
9. flight-line dash pattern;
10. marker sizes;
11. airplane orientation;
12. Swiss rail path;
13. label placement;
14. heading typography;
15. body typography;
16. vertical rhythm;
17. card spacing;
18. borders;
19. shadows;
20. color temperature;
21. information density.

Do not declare success only because every piece of data is present.

The acceptance question is:

> At first glance, does the implementation look like it belongs to the same product as `ui/00_overview_approved.png`?

---

# Engineering standards

- TypeScript strictness should remain enabled.
- Keep components small and focused.
- Prefer existing ecosystem solutions for low-level infrastructure, but keep visual composition custom.
- Use defensive loading/fallback behavior for local assets.
- Avoid unnecessary refactors.
- Do not reformat unrelated files.
- Keep comments concise.
- When comments materially improve maintainability, brief paired English/French comments are welcome.
- Keep the production build static and GitHub Pages compatible.
- No backend.
- No private API keys.
- No runtime dependency on a mapping service.

---

# Deliverables for this task

When finished, provide:

1. the implemented Overview section;
2. any new geographic / SVG / raster assets;
3. updated design tokens or shared styles;
4. Playwright screenshot test/baseline for Overview;
5. a successful production build;
6. an updated `docs/IMPLEMENTATION_PLAN.md`;
7. a concise summary of:
   - files changed;
   - packages added;
   - visual decisions made;
   - remaining differences from the mock.

Then stop and wait for visual review before implementing Route.
