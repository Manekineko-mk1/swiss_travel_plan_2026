# Overview Page Tighten / Refactor Plan

## Purpose

This document defines the **visual-polish pass** for the first working implementation of `00_overview_approved.png`.

The current build has already validated the architecture:

- React + TypeScript + Vite
- bespoke SVG geographic composition
- separate world map and Switzerland inset
- custom flight and rail paths
- custom CSS / design tokens
- static deployment model

The goal of this pass is **not to redesign the Overview or change its architecture**.

The goal is to tighten the existing implementation until it reads as the same product as the approved mock at first glance.

---

# 1. Current state assessment

The first build is already structurally successful.

What is working well:

- overall information hierarchy is correct;
- world journey is immediately understandable;
- Switzerland inset is clearly separated from the international route;
- outbound / rail / return summary strip is present and readable;
- brand/header treatment is close;
- custom SVG approach has proven appropriate;
- route direction and transport modes are understandable;
- the page no longer looks like a crude static prototype.

The remaining gap is mostly in **art direction and micro-layout**, not architecture.

---

# 2. Do not change during this pass

Unless a visual defect absolutely requires it, do not change:

- React architecture;
- major component boundaries;
- content hierarchy;
- route semantics;
- source-of-truth itinerary facts;
- single-page structure;
- world-map / Switzerland-inset separation;
- SVG-based route strategy;
- existing working light/dark toggle logic;
- working accessibility behavior.

Prefer small measured adjustments over structural refactoring.

---

# 3. Priority order

## P0 — highest visual impact

### 3.1 Geographic texture / map atmosphere

Current state:
- land geometry is clean and readable;
- the map still feels slightly like a vector diagram.

Approved mock:
- softer, more atmospheric;
- subtle geographic / relief texture;
- lower-contrast landmass treatment;
- more premium travel-editorial feel.

Recommended action:

```text
subtle relief raster
      ↓
soft atmospheric overlay
      ↓
semi-transparent vector land
      ↓
quiet coastline / boundaries
      ↓
routes + labels
```

Keep the relief understated. It should be noticeable mainly when removed.

Avoid:
- detailed topo-map clutter;
- street-map density;
- strong hillshade;
- high-saturation land colors.

### 3.2 Switzerland inset scale / elevation

Current state:
- the independent inset architecture works very well;
- it reads correctly as the Swiss chapter.

Tightening:
- compare diameter against the approved mock;
- tune overlap with the main map;
- soften the outer border;
- make the shadow more diffuse and elevated;
- review the white outer ring thickness;
- slightly reduce the uniform green appearance of the terrain;
- confirm labels do not feel cramped.

The inset should feel like a premium magnifier / zoom lens rather than a circular card.

### 3.3 Overall map proportions

Review:
- top and bottom breathing room;
- relative height of map versus footer strip;
- vertical placement of title;
- how much geography is visible behind the title;
- world-route path placement relative to London and Zürich.

The goal is not more whitespace everywhere; it is to match the approved composition's balance.

---

# 4. P1 — strong polish gains

## 4.1 Typography

Review the display heading against the approved mock:

- font family;
- weight;
- line height;
- letter spacing;
- exact navy tone;
- distance between heading and subtitle.

The approved heading feels editorial rather than merely bold.

Review UI typography:

- location labels;
- country labels;
- summary-card labels;
- route strings;
- metadata.

Reduce any unnecessary contrast between primary and secondary text.

## 4.2 Flight paths

Current paths are correct and understandable.

Polish:
- slightly reduce visual intensity;
- compare stroke thickness;
- tune dash length / spacing;
- soften the secondary return path;
- review Bézier control points;
- ensure the route visually clears labels;
- ensure airplane direction consistently implies travel direction.

The paths should support the geography rather than dominate it.

## 4.3 Location pins

Current pins are visually strong.

Review:
- scale;
- saturation;
- drop shadow;
- white center / glyph size;
- label offset.

The mock uses pins as anchors, not as the loudest element on the map.

## 4.4 Footer summary strip

Current structure is good.

Polish:
- increase internal whitespace where needed;
- review icon circle size;
- align icon / label / route / metadata baselines;
- soften vertical separators;
- tune chip padding and border radius;
- ensure route text does not feel compressed;
- compare summary-card overall height with the approved mock.

The strip should feel integrated with the map card, not like a separate dashboard widget.

---

# 5. P2 — micro-alignment pass

## 5.1 Labels

Compare pixel-level placement of:

- Montréal;
- London Heathrow;
- Zürich Airport;
- Zürich;
- Stoos;
- Interlaken–Jungfrau Region.

Use explicit visual offsets where necessary.

Geographic correctness gives the starting point; visual readability determines the final placement.

## 5.2 Header

Review:
- logo circle size;
- logo-to-brand spacing;
- subtitle position;
- header vertical alignment;
- light/dark toggle dimensions;
- toggle border;
- toggle shadow;
- page content alignment with the header.

Do not redesign the header if it is already close.

## 5.3 Borders and shadows

Current implementation is slightly more explicit than the mock.

Tune:

- card border opacity;
- map-card border;
- inset border;
- footer border;
- shadow blur;
- shadow spread;
- shadow opacity.

Aim for soft physical separation instead of visible boxes.

---

# 6. Design-token tightening

Prefer adjusting shared tokens before introducing one-off values.

Review or introduce tokens such as:

```text
--page-bg
--surface
--surface-raised
--surface-border
--text-primary
--text-secondary
--map-ocean
--map-land
--map-boundary
--flight-blue
--flight-blue-soft
--rail-green
--shadow-soft
--shadow-elevated
--radius-card
--radius-large
```

Only add component-specific overrides when a shared token would harm other sections.

---

# 7. Asset refinement

## Required / useful

- subtle world relief raster;
- subtle Switzerland relief raster;
- optimized WebP / AVIF variants if needed;
- final custom brand logo SVG;
- current geographic vector assets;
- existing route / marker SVGs.

## Asset rule

Do not introduce an asset simply because the mock contains visual texture.

Every asset should have a clear visual role and should remain local / static.

---

# 8. Responsive preservation

The desktop mock remains the main acceptance reference.

During this polish pass, verify that desktop tuning does not break:

- tablet layout;
- mobile layout;
- inset scaling;
- summary-card stacking;
- readable labels;
- touch targets.

Do not compromise the desktop mock merely to avoid writing an intentional mobile composition.

---

# 9. Dark-theme follow-up

Do not use the dark-theme appearance to drive light-theme changes.

Process:

1. perfect light theme against the approved mock;
2. preserve the layout;
3. tune dark theme independently.

Verify in dark mode:

- map land / ocean separation;
- route visibility;
- marker contrast;
- inset ring;
- label contrast;
- summary cards;
- header/toggle treatment.

---

# 10. Screenshot-comparison workflow

For every polish iteration:

1. render the current Overview at the same reference viewport;
2. capture a screenshot;
3. place it beside `ui/00_overview_approved.png`;
4. compare by category;
5. fix the largest visual mismatch first;
6. repeat.

Recommended review order:

1. composition;
2. map crop;
3. inset size / position;
4. geographic texture;
5. route curves;
6. typography;
7. pins;
8. footer strip;
9. shadows / borders;
10. micro-alignment.

Do not make ten unrelated speculative changes before taking another screenshot.

---

# 11. Suggested Codex task boundaries

A tightening pass should be framed as:

> Compare the current rendered Overview against `ui/00_overview_approved.png`. Do not change architecture, content, routing logic, or component structure unless required. Perform a visual-polish pass only. Prioritize geographic texture, Switzerland inset scale/position/shadow, map and flight-route intensity, heading typography, footer spacing/icon scale, and marker/label alignment. Prefer small measured changes over redesigning anything already close. Capture a new screenshot and update `IMPLEMENTATION_PLAN.md`. Do not start Route.

---

# 12. Acceptance checklist

Overview is ready to leave the polish phase when:

- [x] overall composition closely matches the approved reference;
- [x] geography feels atmospheric rather than flat;
- [x] Switzerland inset feels intentionally elevated;
- [x] title typography feels editorial;
- [x] flight paths are elegant and visually secondary;
- [x] markers are refined and not overpowering;
- [x] labels are well positioned;
- [x] footer summary strip has comparable breathing room;
- [x] borders and shadows are soft;
- [ ] light-theme screenshot is visually approved after this tightening pass;
- [x] tablet/mobile remain intact;
- [x] dark theme remains functional;
- [x] `docs/IMPLEMENTATION_PLAN.md` is updated.

---

# 13. Stop condition

Do **not** keep polishing indefinitely.

Once remaining differences are primarily:

- tiny text rendering differences;
- browser anti-aliasing;
- insignificant 1–3 px deviations;
- unavoidable differences caused by source assets;

mark those as accepted deviations.

Then lock the Overview visual language and proceed to the Route section.

The key result of this phase is not pixel-perfect duplication. It is a stable design system whose typography, surfaces, shadows, icons, route graphics, and spatial rhythm can now guide the rest of Swiss Journey.
