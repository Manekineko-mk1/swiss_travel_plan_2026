# Overview Page Technical Analysis

## Purpose

This document defines the recommended technical approach for recreating `ui/00_overview_approved.png` with high visual fidelity.

The goal is **not** to build a conventional interactive map. The approved Overview should be treated as a **designed travel illustration composed of geographic layers, custom SVG routes, carefully art-directed labels, and ordinary UI cards**.

That distinction is important. The mock feels polished because the map behaves like editorial artwork rather than a generic mapping product.

---

# 1. Core implementation model

The Overview should be built as several visual layers working together:

| Mock element | Recommended implementation |
|---|---|
| Pale world / Europe background | SVG or GeoJSON land shapes + very subtle raster relief |
| Montréal / London / Zürich locations | SVG markers positioned from real coordinates |
| Flight arcs | Custom SVG Bézier paths |
| Plane markers | SVG/icon components positioned along route paths |
| Switzerland zoom bubble | Separate clipped SVG / HTML composition with its own projection |
| Zürich → Stoos → Interlaken–Jungfrau Region → Zürich path | Custom SVG rail path |
| Large circular inset border / shadow | CSS |
| Overview footer cards | React + CSS |
| Trip Route bands below | React layout + SVG connectors |
| Mini world-route illustrations | Reusable simplified SVG |
| Header / logo / theme | Standard React components |

The geography and the UI should remain separate.

Conceptually:

```text
React / HTML layout
     │
     ├── typography
     ├── cards
     ├── header
     └── containers
             │
             └── SVG illustration
                  ├── geography
                  ├── routes
                  ├── markers
                  ├── icons
                  └── labels
```

This approach gives us far more visual control than a traditional mapping library.

---

# 2. Assets required

The Overview asset requirements are manageable.

| Asset | Format | Recommended source / approach |
|---|---|---|
| World / Europe land geometry | GeoJSON / SVG | Natural Earth |
| Switzerland geometry | GeoJSON / SVG | Natural Earth or a dedicated Swiss boundary asset |
| Subtle terrain relief | WebP / AVIF | Natural Earth raster, processed locally |
| Montréal / London / Zürich coordinates | TypeScript data | Static coordinates |
| Zürich / Stoos / Jungfrau coordinates | TypeScript data | Static coordinates |
| Airplane icon | SVG | Lucide or custom |
| Train icon | SVG | Lucide or custom |
| Map pin | SVG | Lucide or custom |
| Clock / leaf / theme icons | SVG | Lucide |
| Swiss Journey logo | SVG | Custom |
| Display serif font | WOFF2 | Self-hosted |
| UI sans-serif font | WOFF2 | Self-hosted |

Natural Earth is a good fit because it provides public-domain vector and raster geographic datasets at several map scales and is designed specifically for cartographic use.

The geographic assets should be downloaded and processed once, then committed into the project repository.

There should be:

- no runtime map API dependency;
- no map API token;
- no external map server required for the core Overview.

---

# 3. Recommended packages

Use packages selectively. The goal is to reduce implementation effort without surrendering visual control.

| Package | Purpose | Recommendation |
|---|---|---|
| `d3-geo` | Geographic projections and GeoJSON → SVG path generation | **Use** |
| `topojson-client` | Decode TopoJSON if source assets use it | Optional |
| `lucide-react` | Plane / train / pin / clock / leaf / theme icons | **Use** |
| Fontsource packages | Self-host open-source fonts | **Use** |
| `motion` | Small optional transitions / route reveal | Optional |
| `@playwright/test` | Screenshot comparison / visual regression | **Use** |
| `react-simple-maps` | React mapping abstraction | Probably do not use |

## Why `d3-geo`

`d3-geo` gives the low-level primitives we need:

- geographic projections;
- coordinate conversion;
- SVG path generation;
- control over scale, crop, and translation.

Conceptually:

```tsx
const projection = geoNaturalEarth1()
  .scale(...)
  .translate([...]);

const path = geoPath(projection);
```

Then:

```tsx
<path d={path(worldLand) ?? ""} />
```

The important point is:

> D3 should generate geometry, but we should own the SVG and styling.

For example:

```css
.worldLand {
  fill: var(--map-land);
  stroke: var(--map-border);
  stroke-width: 0.5;
  opacity: 0.72;
}
```

This gives us the precision required by the approved mock.

---

# 4. Why not `react-simple-maps`

`react-simple-maps` is useful for conventional React map interfaces such as:

- interactive world maps;
- country hover states;
- marker maps;
- zoom / pan experiences.

The approved Overview requires something different:

- a very specific crop;
- stylized pale geography;
- a large circular Swiss inset;
- custom flight routes;
- highly art-directed labels;
- asymmetric composition.

Because of that, the abstraction provides limited value.

Preferred stack:

```text
React
  ↓
our SVG
  ↓
d3-geo generates geographic paths
```

rather than:

```text
React
  ↓
React Simple Maps
  ↓
D3
  ↓
SVG
```

The fewer layers between the design and the actual SVG, the easier visual tuning becomes.

---

# 5. Build two independent map compositions

The world map and the Switzerland inset should **not** be one map zoomed with CSS.

They should be two separate visual compositions.

## 5.1 `WorldRouteGraphic`

Suggested shape:

```tsx
<svg viewBox="0 0 1100 400">
  <WorldLand />

  <FlightPath
    from="montreal"
    via="london"
    to="zurich"
  />

  <ReturnFlightPath />

  <AirportMarker ... />
  <AirportMarker ... />
  <AirportMarker ... />

  <PlaneMarker ... />
</svg>
```

Benefits:

- independently tune the world crop;
- deliberately art-direct geography;
- control route curvature;
- prevent labels from colliding;
- match the mock rather than obeying cartographic constraints.

Accuracy should be sufficient for recognizable geography.

Cartographic purity is **not** the goal.

---

## 5.2 `SwissJourneyInset`

This should be a completely separate composition:

```tsx
<div className={styles.inset}>
  <svg>
    <SwissTerrain />
    <SwissBoundary />

    <RailPath />

    <RailStop city="Zürich" />
    <RailStop city="Stoos" />
    <RailStop city="Interlaken–Jungfrau Region" />
  </svg>
</div>
```

CSS handles the premium inset treatment:

```css
.inset {
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--surface-border);
  box-shadow: var(--shadow-elevated);
}
```

Benefits:

- easier responsive positioning;
- easier control of the Swiss map crop;
- easier dark-theme tuning;
- simpler overlap with the world map;
- much closer to the mock’s magnifier / zoom treatment.

---

# 6. Flight routes should be hand-authored SVG paths

Do not introduce a flight-route package.

The route is known and extremely small:

```text
Montréal → London Heathrow → Zürich
Zürich → London Heathrow → Montréal
```

Use SVG quadratic or cubic Bézier paths.

Conceptually:

```text
M Montréal
C control1 control2 London
C control1 control2 Zürich
```

Use:

- `stroke-dasharray`;
- custom route opacity;
- SVG arrow markers if needed;
- custom airplane markers placed at visually useful positions.

This gives exact control over:

- curvature;
- spacing;
- direction;
- label clearance;
- composition.

The route should be **art-directed**, not automatically generated.

---

# 7. Swiss rail route should also be art-directed

The Swiss rail inset should use real place coordinates as initial anchors, but the final path should prioritize design clarity.

The goals are:

- direction is immediately understandable;
- Zürich, Stoos, and Interlaken–Jungfrau Region remain readable;
- node labels do not overlap;
- the green route line remains elegant;
- Switzerland remains recognizable;
- the return to Zürich is visually obvious.

The map does not need to reproduce the exact SBB rail geometry.

This is information design, not GIS.

---

# 8. Icon strategy

Use `lucide-react` for common interface symbols such as:

- `Plane`;
- `TrainFront`;
- `MapPin`;
- `Clock3`;
- `Leaf`;
- `ExternalLink`;
- `Sun`;
- `Moon`.

Lucide works well because icons are SVG, themeable, and tree-shakable.

Do **not** rely on Lucide for the primary Swiss Journey brand identity.

The Swiss Journey logo should be a bespoke SVG so the site does not feel like a generic icon-library template.

---

# 9. Typography strategy

Typography contributes heavily to the mock’s premium appearance.

The approved design uses the visual contrast between:

## Editorial / display typography

Used for headings such as:

> Trip Route Overview

## UI / utility typography

Used for transport labels, dates, place names, route details, and links.

Recommended strategy:

- self-host fonts;
- use WOFF2;
- avoid runtime dependence on Google Fonts;
- load only required weights.

Candidate families to test visually:

### Display
- Source Serif;
- Lora;
- a restrained Playfair-like serif.

### UI
- Inter;
- Source Sans;
- Manrope.

Do not select the final pair merely from preference.

The decision should be made through screenshot comparison against the approved UI.

---

# 10. Terrain / geographic texture

A flat white background with plain grey continents will look significantly more primitive than the approved mock.

The map should feel closer to:

```text
very pale land
+
subtle terrain texture
+
soft atmospheric blue / green tint
+
faded oceans
+
quiet coastlines
```

Recommended approach:

1. source a suitable Natural Earth relief / raster layer;
2. process it locally;
3. reduce saturation / contrast;
4. export as optimized WebP or AVIF;
5. combine with vector SVG geography.

Possible output:

```text
public/maps/world-relief.webp
```

Then layer the UI:

```css
.mapBase {
  background:
    linear-gradient(...),
    url("/maps/world-relief.webp");
}
```

The SVG boundaries and route lines sit above this raster layer.

This is one of the most important visual differences between:

> a functional route diagram

and

> a premium travel microsite.

---

# 11. Mini route graphics

The Route section contains small outbound / return world-route illustrations.

Do not render a full D3 world map every time.

Preferred approach:

1. create the main world-route graphic;
2. derive a simplified SVG asset;
3. reuse that asset in small route cards;
4. reverse or adapt the route direction when required.

Example:

```text
public/maps/mini-world-route.svg
```

Benefits:

- visual consistency;
- smaller runtime code;
- faster rendering;
- easier review;
- no repeated geographic calculations.

---

# 12. Animation strategy

Animation is optional and should remain restrained.

The Overview must look excellent while completely static.

Only after the static version is visually approved should subtle motion be considered.

Potential enhancements:

- route line draws in once;
- flight marker fades / glides into position;
- Switzerland inset scales from approximately `0.98` to `1`;
- cards lift a few pixels on hover;
- theme colors transition gently.

Start with CSS.

Introduce `motion` only if CSS becomes awkward.

Respect `prefers-reduced-motion`.

---

# 13. Recommended Overview technical recipe

Lock the following stack for this section:

```text
React + TypeScript

Layout
 └─ semantic HTML

Maps
 ├─ Natural Earth geographic assets
 ├─ d3-geo projection / path generation
 └─ bespoke SVG components

Routes
 └─ hand-authored SVG Bézier paths

Icons
 └─ Lucide React + a few custom SVGs

Fonts
 └─ locally self-hosted fonts

Terrain
 └─ optimized local raster assets

Styling
 └─ CSS Modules + global design tokens

Validation
 └─ Playwright screenshots
```

Explicitly avoid for the Overview:

- Leaflet;
- Mapbox GL;
- Google Maps embed;
- Material UI;
- Bootstrap;
- heavy charting libraries;
- generic travel/map templates.

The Overview is best implemented as a **custom illustration that uses geographic data**, not as a traditional map application.

---

# 14. Proposed project assets

Expected structure:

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
└── data/
    └── coordinates.ts
```

Potential additions:

```text
src/
├── sections/
│   └── Overview/
│       ├── OverviewSection.tsx
│       ├── OverviewSection.module.css
│       └── OverviewLegSummary.tsx
│
├── components/
│   └── icons/
│
└── styles/
    ├── tokens.css
    ├── themes.css
    └── global.css
```

---

# 15. Suggested data model

Do not scatter coordinates and labels through JSX.

Example:

```ts
export const worldLocations = {
  montreal: {
    label: "Montréal",
    latitude: 45.5017,
    longitude: -73.5673,
  },
  londonHeathrow: {
    label: "London Heathrow",
    latitude: 51.47,
    longitude: -0.4543,
  },
  zurich: {
    label: "Zürich",
    latitude: 47.3769,
    longitude: 8.5417,
  },
} as const;
```

Likewise create typed Swiss-area route data.

Use geographic coordinates to derive reasonable initial marker positions, but allow per-marker visual offsets when required to match the reference.

---

# 16. Responsive strategy

The desktop mock is the primary acceptance reference, but mobile should be intentionally recomposed.

## Desktop

- wide route illustration;
- Swiss inset can overlap the main map;
- labels remain directly attached to markers;
- footer trip summaries remain horizontal.

## Tablet

- reduce overlap;
- scale the Swiss inset down;
- reduce decorative map area;
- maintain readable labels.

## Mobile

Do **not** simply shrink the desktop map.

Instead consider:

- world route graphic at reduced height;
- Switzerland inset moved below or partially below the world route;
- route labels simplified where required;
- trip-leg summary cards stacked;
- larger touch targets;
- no text smaller than acceptable mobile reading size.

Use CSS container / media queries rather than JavaScript viewport branching whenever practical.

---

# 17. Light / dark theme strategy

The approved mock is primarily light-theme oriented, but the implementation requires real dark mode.

Theme variables should include:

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
```

The map should be explicitly tuned for each theme rather than simply applying `filter: invert()`.

Raster relief may need:

- a dedicated dark asset;
- or a theme overlay / blend treatment.

Verify:

- route contrast;
- marker contrast;
- label contrast;
- inset boundary visibility;
- photograph readability.

---

# 18. Accessibility considerations

The decorative SVG should remain visually rich without becoming inaccessible.

Recommended approach:

- provide a concise accessible label / description for the Overview route;
- do not depend on map position alone to communicate the route;
- repeat the route in readable text below the illustration;
- make clickable location markers keyboard accessible if they are links;
- use visible focus states;
- maintain high text contrast;
- ensure routes are distinguishable beyond color alone where practical.

If the map itself is decorative and the same information is fully represented immediately below, it may be marked appropriately to avoid screen-reader duplication.

---

# 19. Visual acceptance workflow

This is a visual implementation project.

The workflow should be:

```text
Approved mock
     ↓
Implement Overview
     ↓
Render at fixed desktop viewport
     ↓
Capture Playwright screenshot
     ↓
Compare against mock
     ↓
Identify differences
     ↓
Adjust CSS / SVG / assets
     ↓
Repeat
```

Comparison categories:

1. overall composition;
2. map crop;
3. Swiss inset size / position;
4. route curvature;
5. marker placement;
6. typography;
7. spacing;
8. shadows;
9. border radii;
10. map texture;
11. color temperature;
12. visual density.

Do not mark Overview complete merely because all required information exists.

Acceptance question:

> At first glance, does the implementation look like it belongs to the same product as `00_overview_approved.png`?

---

# 20. First engineering milestone

The first milestone should **not** be:

> “Overview completed.”

It should be:

> Render only the primary Overview composition at the mock’s reference-like desktop width and demonstrate that the map composition, Switzerland inset, typography, spacing, shadows, route graphics, and geographic texture visually belong to the same design system as the approved mock.

Only after that proof-of-concept succeeds should the implementation proceed to the Route section.

This protects the project from building several sections on top of an inadequate visual implementation strategy.

---

# 21. Recommended implementation order

1. Establish design tokens and typography.
2. Add local geographic assets.
3. Build `WorldRouteGraphic`.
4. Tune world projection / crop against the mock.
5. Add outbound and return Bézier paths.
6. Add location and airplane markers.
7. Build `SwitzerlandInset`.
8. Add Swiss rail route and labels.
9. Reproduce inset overlap / border / shadow treatment.
10. Build Overview header and surrounding layout.
11. Build the three footer summary blocks.
12. Capture reference screenshot.
13. Compare against `00_overview_approved.png`.
14. Iterate until visually accepted.
15. Add tablet and mobile layout.
16. Add dark-theme treatment.
17. Add final visual regression baseline.
18. Stop for review before implementing Route.

---

# 22. Final recommendation

The most important architectural decision for the Overview is:

> **Do not build a map application. Build a custom editorial SVG illustration using geographic data as a foundation.**

The recommended implementation is:

- React + TypeScript;
- Vite;
- CSS Modules / custom CSS;
- `d3-geo`;
- Natural Earth geographic assets;
- custom SVG route graphics;
- Lucide React for supporting icons;
- self-hosted fonts;
- local optimized terrain imagery;
- Playwright screenshot comparison.

This combination provides enough structure for maintainability while preserving the precise visual control required to match the approved UI.
