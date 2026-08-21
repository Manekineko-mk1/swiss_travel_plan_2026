# Zürich Page Technical Analysis

## Purpose

This document defines the recommended technical approach for recreating the **Zürich section** from `ui/01_zurich_approved.png` while applying the locked content corrections in `prompt.md`.

The objective is high visual fidelity without reproducing fake editing or planning functionality.

The Zürich section should feel:

- elegant;
- airy;
- lakeside;
- urban;
- cultural;
- calmer than the mountain sections.

It should share the global Swiss Journey design system while keeping a distinct city / lake identity.

---

# 1. Core composition

Build the Zürich page as a sequence of intentionally different visual zones:

```text
Zürich section
│
├── Breadcrumb / section context
├── Cinematic city-lake hero
├── Quick-facts row
├── Shared Swiss Rail Chapter strip
├── Concrete attraction-card gallery
├── Read-only 2-day plan
├── Zürich orientation / map-logistics panel
└── Compact practical tips / onward information
```

The mock should guide composition and spacing, but `prompt.md` controls what content and interactions survive.

---

# 2. Important locked corrections

Do not reproduce these mock elements as functioning UI:

- Save to trip;
- View all ideas;
- Customize;
- editable planning notes;
- fake Ideas buttons;
- generic lifestyle cards such as “Easy arrival rhythm”.

Replace vague attraction content with specific, searchable experiences:

- Old Town (Altstadt);
- Lake Zürich & Seefeld;
- Bahnhofstrasse;
- Zürcher Geschnetzeltes / traditional Zürich food.

The city plan is read-only.

If exact details are not finalized, show:

**Not finalized yet**

Do not imply confirmed reservations or precise timing.

---

# 3. Hero architecture

The hero is the strongest Zürich-specific visual element.

Recommended implementation:

```text
<section class="hero">
  <img />
  <gradient-overlay />
  <content-column />
</section>
```

Use a real local image asset rather than a remote runtime image.

## Required asset behavior

The hero image should:

- show recognizable Zürich lake / Limmat / historic architecture;
- have sufficient negative space for text;
- crop well at wide desktop ratios;
- preserve a useful focal point on tablet/mobile;
- remain readable in light and dark themes.

Use:

```css
object-fit: cover;
object-position: var(--hero-position);
```

and a layered gradient to create the pale text area seen on the left side of the mock.

Avoid baking text into the image.

## Responsive strategy

Desktop:
- text overlays the left side;
- image dominates right / center;
- hero remains a single cinematic card.

Mobile:
- either stack text above the image or increase the overlay;
- preserve a strong city photo;
- do not shrink text into an unreadable overlay.

---

# 4. Quick-facts row

The four fact cards should be reusable UI primitives.

Suggested data:

- Stay length;
- Best for;
- Getting around;
- Pace.

Implementation:

```text
QuickFactsGrid
 ├── QuickFact
 ├── QuickFact
 ├── QuickFact
 └── QuickFact
```

Each card contains:

- icon medallion;
- small label;
- primary value;
- secondary descriptor.

Use CSS Grid.

No package is required beyond the existing icon library.

---

# 5. Shared Swiss Rail Chapter strip

Do not create a Zürich-specific version.

Use the shared strip pattern based on the approved Stoos mock:

**Zürich → Stoos → Interlaken–Jungfrau Region → Zürich**

For Zürich:

- highlight the first Zürich stop;
- show 2 nights;
- keep Stoos and Jungfrau visually quiet;
- keep return Zürich distinct from current Zürich;
- make nodes internal anchor links.

The strip should use the global rail-green design tokens.

---

# 6. Attraction-card gallery

This area can use a reusable `AttractionCard` primitive, but Zürich composition should remain area-specific.

Each card needs:

```text
image
icon badge
title
short factual / experiential description
optional Google search link
```

Recommended cards:

1. Old Town (Altstadt)
2. Lake Zürich & Seefeld
3. Bahnhofstrasse
4. Zürcher Geschnetzeltes / traditional Zürich food

## Photography

Use local optimized images.

Each image needs:

- meaningful alt text;
- focal-point tuning;
- consistent card crop;
- adequate quality for desktop;
- lazy loading below the fold.

Do not force all images to the exact same subject scale; visual rhythm matters more than uniform source photography.

---

# 7. Read-only sample plan

The mock uses a vertical itinerary/timeline structure.

Keep that visual idea but remove editing affordances.

Recommended model:

```text
Day 1 / Arrival
  ↓
Day 2 / Zürich city + lake
  ↓
Day 3 / Depart toward Stoos
```

The master plan supports:

## Sep 12
- afternoon arrival;
- settle in;
- Lake Zürich / Seefeld;
- simple dinner;
- low effort.

## Sep 13
- sister-led city day;
- Old Town;
- lakefront;
- shopping / cafés / food;
- intentionally flexible.

## Sep 14
- relaxed morning;
- breakfast;
- pack / checkout;
- final city time;
- aim to depart Zürich around 12:00–13:00.

Use target windows rather than fake minute precision.

A small status badge can say:

**Not finalized yet**

---

# 8. Zürich orientation / map panel

The mock contains a city-map panel.

Use a real, lightweight map-data surface for this panel so the hotel and nearby attractions remain geographically truthful at the chosen scale. The implementation uses Leaflet with OpenStreetMap tiles and geocoded coordinates for the confirmed Mainau 9 lodging and selected points of interest.

The panel should communicate:

- Zürich;
- lake / river orientation;
- approximate activity cluster;
- lodging area / Seefeld if useful;
- enough real street detail to make the map useful for planning.

Keep interaction intentionally light: zoom controls and map movement are useful, while traffic, turn-by-turn routing, and other service-heavy features are out of scope.

Use universal Google Maps URLs for actual navigation and app handoff. These links open the Google Maps app when available and otherwise fall back to the browser.

## Suggested component

```text
ZurichOrientationPanel
 ├── Leaflet/OpenStreetMap map surface
 ├── geocoded hotel and point-of-interest markers
 ├── approximate walking-radius overlay
 └── Open in Google Maps links
```

Retain visible OpenStreetMap attribution. The Google Maps Embed API is available at no charge, but still requires a Google Cloud project, API key, and billing account. Keep it optional: the current Leaflet surface is better suited to the confirmed walking-radius overlay and POI markers without exposing a client-side Google key.

---

# 9. Logistics side panel

The right side of the mock can become a compact read-only logistics panel.

Supported items include:

- Explore Zürich;
- Where to stay / Seefeld;
- Onward connection to Stoos.

Do not make these look like booking ads.

Use clear utility rows with:

- icon;
- heading;
- one-line context;
- external/internal link.

---

# 10. Bottom-section replacement

The mock's editable Planning Notes should be removed.

A better use of that space is a compact **Practical Zürich** panel supported by the trip plan:

- arrival-day pacing;
- lakefront / Seefeld orientation;
- city day intentionally flexible;
- departure window toward Stoos;
- accommodation / checkout reminder if still TBD.

This retains the visual balance without fake editor UI.

---

# 11. Asset requirements

Recommended Zürich asset folder:

```text
public/
└── images/
    └── zurich/
        ├── hero.webp
        ├── old-town.webp
        ├── lake-seefeld.webp
        ├── bahnhofstrasse.webp
        ├── zurich-food.webp
        └── orientation-map.webp
```

Optional responsive variants:

```text
hero-desktop.webp
hero-mobile.webp
```

Use AVIF only if the existing build pipeline and browser support strategy already handles it cleanly.

---

# 12. Package requirements

Reuse the project stack plus the deliberately chosen map runtime:

- React;
- TypeScript;
- CSS Modules / custom CSS;
- Lucide React or existing icon solution;
- existing theme system;
- Playwright visual tests;
- Leaflet with OpenStreetMap tiles and required attribution.

`d3-geo` remains appropriate for the overview's custom geographic SVG, but is not used to fake street-level detail in this city panel.

---

# 13. Styling strategy

Zürich should inherit shared tokens but introduce a small set of section tokens:

```text
--zurich-accent
--zurich-accent-soft
--zurich-water
--zurich-surface-tint
--zurich-hero-overlay
```

Visual direction:

- pale blues;
- navy typography;
- quiet green accents where transport is involved;
- white / lightly tinted cards;
- subtle shadows;
- generous whitespace.

Do not flatten Zürich into the warmer Stoos palette.

---

# 14. Responsive behavior

Desktop:
- four quick facts in one row;
- four attraction cards;
- plan + orientation/logistics in a two-column composition.

Tablet:
- quick facts 2×2;
- attraction cards 2×2;
- plan and orientation stack if needed.

Mobile:
- hero stacks or uses stronger overlay;
- quick facts become 1–2 columns;
- attraction cards single column or horizontal snap only if it remains accessible;
- rail strip can scroll horizontally or recompose vertically;
- timeline remains readable without tiny text.

---

# 15. Accessibility

- meaningful image alt text;
- semantic headings;
- timeline content readable without icons;
- keyboard-accessible links;
- visible focus states;
- external links clearly labeled;
- map image not required to understand the itinerary;
- no information encoded by color alone.

---

# 16. Visual acceptance workflow

Compare against `ui/01_zurich_approved.png` in this order:

1. hero crop / gradient;
2. hero typography;
3. quick-fact spacing;
4. rail-strip consistency;
5. attraction-card proportions;
6. image crops;
7. timeline spacing;
8. map/logistics balance;
9. border/shadow softness;
10. mobile adaptation;
11. dark theme.

Do not proceed to Stoos until the Zürich section looks like the same product as the approved mock.

---

# 17. Recommended implementation order

1. source and optimize Zürich photography;
2. implement hero;
3. implement quick-facts grid using shared primitive;
4. integrate shared rail strip;
5. implement attraction cards;
6. implement read-only city timeline;
7. integrate the Leaflet/OpenStreetMap orientation map with geocoded hotel and POI data;
8. implement logistics panel;
9. replace editable planning notes with practical read-only content;
10. desktop screenshot comparison;
11. visual corrections;
12. mobile pass;
13. dark-theme pass;
14. update `IMPLEMENTATION_PLAN.md`;
15. stop for review.

---

# 18. Final recommendation

The Zürich section should be built primarily with:

- high-quality photography;
- precise CSS composition;
- reusable simple card primitives;
- a shared rail strip;
- a read-only timeline;
- a real-data Leaflet/OpenStreetMap orientation map with a restrained walking-radius overlay.

It does not require a broad UI framework; the focused Leaflet map dependency is intentional because the user needs real street detail and correctly scaled nearby attractions.

The fidelity challenge is mainly:

> image selection + crop + typography + spacing + restrained card treatment.

Treat Zürich as an editorial city/lake chapter rather than a generic destination dashboard.
