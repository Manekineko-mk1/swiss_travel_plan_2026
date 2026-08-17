# Interlaken–Jungfrau Region Page Technical Analysis

## Purpose

This document defines the recommended technical approach for recreating the **Interlaken–Jungfrau Region section** from `ui/03_interlaken_jungfrau_approved.png` while applying the locked content rules and the weather-flex strategy in the master itinerary.

This is the highest-information-density destination section.

It should feel:

- grand;
- alpine;
- rail-oriented;
- weather-aware;
- visually dramatic;
- operationally flexible.

The design challenge is to present more planning logic without turning the page into a work dashboard.

---

# 1. Core composition

Recommended structure:

```text
Interlaken–Jungfrau Region
│
├── Breadcrumb / section context
├── Grand alpine hero
├── Floating / overlapping quick-facts panel
├── Shared Swiss Rail Chapter strip
├── Concrete highlight-card gallery
├── Read-only weather-flex day strategy
├── Regional map + logistics
└── Read-only pass / planning strategy
```

The mock provides a strong high-density reference, but fake drag/swap/edit affordances should not survive.

---

# 2. Locked content corrections

Main base:

**Matten bei Interlaken**

Concrete highlights should include:

- Jungfraujoch;
- Lauterbrunnen;
- Mürren;
- Grindelwald First;
- Lake Brienz & Iseltwald;
- Schynige Platte.

The weather-flex logic is central:

- clearest day → Jungfraujoch;
- good visibility / moderate energy → Grindelwald First;
- good / partly good weather → Schynige Platte;
- mixed weather → Lake Brienz / Iseltwald;
- tired group → Mürren or Harder Kulm.

Do not implement:

- fake drag-and-drop;
- clickable “swap” controls that do nothing;
- editable planning notes;
- fake customizer UI.

---

# 3. Hero architecture

Use a dramatic full-width alpine photograph.

The mock uses:

- darkened left side for white typography;
- large mountain scale;
- rail presence;
- strong valley depth.

Recommended structure:

```text
hero
├── full-bleed photograph
├── dark directional gradient
├── title / subtitle
└── optional utility link
```

Use an image that communicates:

> mountains + valley + Swiss rail

rather than merely “pretty Alps”.

## Image behavior

Desktop:
- retain large panoramic crop;
- reserve left-side negative space for text;
- keep rail visible if possible.

Mobile:
- consider a different focal crop;
- preserve one strong mountain subject;
- keep text readable with stronger overlay.

---

# 4. Floating quick-facts panel

The mock uses an elevated facts panel overlapping the lower part of the hero.

This is a useful composition and worth preserving.

Suggested facts:

- Stay length — 4 nights;
- Base — Matten bei Interlaken;
- Signature experiences — high alpine / valleys / lakes;
- Planning style — weather-flex mountain days.

Implementation:

- normal React/CSS;
- negative margin or transform overlap;
- elevated shadow;
- strong mobile fallback.

Avoid absolute positioning that collapses unpredictably across breakpoints.

---

# 5. Shared Swiss Rail Chapter strip

Use the canonical shared strip.

For this section:

- highlight Interlaken–Jungfrau Region;
- Zürich and Stoos are previous;
- final Zürich is onward/return;
- show 4 nights.

This component should now look identical in structure to Zürich and Stoos.

---

# 6. Highlight-card system

The mock uses a dense multi-card row.

Recommended concrete cards:

1. Jungfraujoch
2. Lauterbrunnen
3. Mürren
4. Grindelwald First
5. Lake Brienz & Iseltwald
6. Schynige Platte

Depending on final desktop width, use:

- 5–6 columns if card readability remains good;
- or a carefully tuned grid with the sixth card wrapping.

Do not squeeze text merely to preserve the mock's exact column count.

Each card includes:

- image;
- icon badge;
- place name;
- concise description;
- optional Google search link.

---

# 7. Weather-flex strategy component

This is the section's most important bespoke UI.

The mock suggests reorderable cards, but the production site is read-only.

Build a static explanatory flow instead.

Suggested structure:

```text
WeatherFlexPlan
├── rule / legend
├── Day Card A
├── visual arrow
├── Day Card B
├── visual arrow
├── Day Card C
└── Day Card D
```

The arrows are explanatory, not controls.

Use weather chips such as:

- Best in clear weather;
- Good in mixed weather;
- Flexible day.

Do not use drag handles unless they are purely decorative and clearly non-interactive; better to remove them.

## Key rule

Prominently communicate:

> Use the clearest day for Jungfraujoch. Keep the other regional days swappable.

---

# 8. Scenario-driven content

Rather than pretending Sep 16/17 are fixed, use the source plan's scenarios.

For example:

## Scenario A
Sep 16 clear:
- Jungfraujoch;
- First / Mürren;
- Schynige Platte + Lake Brienz / Iseltwald.

## Scenario B
Sep 16 mixed, Sep 17 clear:
- easier valley / First / Mürren day;
- Jungfraujoch on Sep 17;
- scenic Sep 18 day.

The UI does not need to show all scenarios simultaneously.

A compact “How to choose the day” panel can summarize the decision logic.

---

# 9. Regional map / logistics architecture

The mock includes a useful regional map.

Unlike the Overview, this map is not about international context; it is about **relative regional orientation**.

It should show approximately:

- Matten / Interlaken base;
- Lauterbrunnen;
- Wengen;
- Grindelwald;
- Mürren;
- Schynige Platte / Wilderswil;
- Lake Brienz / Iseltwald.

A live map is still unnecessary.

Preferred implementation:

```text
regional relief raster
        +
lakes / terrain illustration
        +
selected town markers
        +
simple dotted connection lines
        +
Matten base marker
```

Use a custom static SVG/raster composition.

The map should answer:

> Where is our base, and how do the major day-trip areas relate to it?

It does not need street-level detail.

## Technical options

Preferred:
1. local static illustration;
2. `d3-geo` with local geographic data;
3. custom SVG over a local relief raster.

Avoid adding a runtime mapping framework unless a future requirement genuinely needs live map interaction.

---

# 10. Base / transport information panel

Use the middle portion of the mock for compact operational information.

Supported content:

## Base: Matten
- 5–7 min to Interlaken Ost by train or bus;
- central access;
- food / lodging convenience.

## Regional transport
- trains / cogwheel railways;
- PostBus / local buses;
- Lake Brienz / Thun boats;
- mountain railways / gondolas.

Keep this concise.

The detailed master plan remains the source of truth.

---

# 11. Nearby-destinations panel

The mock uses approximate travel times.

Only show times if they are explicitly supported by the source plan or have been separately verified.

If exact times are not locked, use qualitative labels or omit them rather than inventing precision.

Examples:

- Grindelwald;
- Lauterbrunnen;
- Wengen;
- Brienz;
- Iseltwald.

This is a good place for external Google Maps/search links.

---

# 12. Pass-strategy section

The mock's “Planning Notes & Pass Strategy” should become a read-only travel-information section.

The source plan's recommendation is:

- Swiss Half Fare Card;
- 4-Day Jungfrau Travel Pass for Sep 15–18;
- Jungfraujoch connecting ticket once the best-weather day is chosen.

The UI should explain the decision quickly:

```text
Recommended
Half Fare Card + 4-Day Jungfrau Travel Pass

Why
- similar/better working cost
- easier weather swaps
- less ticket friction
- useful regional transport coverage
```

A compact comparison can show:

- No pass;
- Half Fare only;
- Half Fare + 4-Day Jungfrau Pass.

Do not turn this section into an essay.

---

# 13. Three railway experiences

This section is a natural place to visually reinforce the trip's three intentionally different rail experiences:

1. Luzern–Interlaken Express;
2. classic Jungfrau railway approach;
3. Schynige Platte Railway.

A compact three-item rail-experience strip can fit beneath or within the pass strategy if it does not overcrowd the section.

Use real train imagery if available.

This is trip-specific content and more valuable than generic planning filler.

---

# 14. Asset requirements

Recommended folder:

```text
public/
└── images/
    └── jungfrau/
        ├── hero.webp
        ├── jungfraujoch.webp
        ├── lauterbrunnen.webp
        ├── murren.webp
        ├── grindelwald-first.webp
        ├── lake-brienz-iseltwald.webp
        ├── schynige-platte.webp
        └── regional-map.webp
```

Optional:

```text
hero-mobile.webp
regional-relief.webp
```

If a custom SVG regional map is used:

```text
public/
└── maps/
    └── jungfrau-region.geojson
```

or keep processed geometry under `src/data/` if it is small enough.

---

# 15. Package requirements

No new large package should be required.

Reuse:

- React;
- TypeScript;
- CSS Modules;
- existing design tokens;
- existing icon library;
- `d3-geo` if already present from Overview;
- Playwright.

Do not add:

- drag-and-drop libraries;
- live-map frameworks;
- charting libraries.

The weather-flex component can be built with normal layout primitives and small SVG/CSS arrows.

---

# 16. Styling strategy

Introduce section tokens such as:

```text
--jungfrau-accent
--jungfrau-accent-soft
--jungfrau-alpine-blue
--jungfrau-rail-green
--jungfrau-surface-tint
--jungfrau-hero-overlay
--weather-clear
--weather-mixed
```

Visual direction:

- deep alpine blue;
- green;
- glacier white;
- restrained teal;
- high-contrast hero;
- quieter white cards below.

Avoid making the dense lower section look like an enterprise analytics dashboard.

---

# 17. Responsive behavior

Desktop:
- dramatic hero;
- overlapping quick facts;
- dense but readable highlight-card row;
- horizontal weather-flex strategy;
- three-column map/logistics area.

Tablet:
- quick facts 2×2;
- highlight cards 2–3 columns;
- weather cards 2×2;
- map/logistics stack into two rows.

Mobile:
- hero uses stronger overlay;
- facts stack;
- attraction cards single column or two-column only if readable;
- weather strategy becomes vertical;
- explanatory arrows point downward;
- map is full-width;
- pass recommendation becomes compact stacked cards.

Do not preserve desktop density at the cost of legibility.

---

# 18. Accessibility

- hero text contrast;
- image alt text;
- weather strategy readable without weather icons;
- arrows not required to understand sequence;
- map is supplemental, not sole navigation source;
- links keyboard accessible;
- visible focus;
- status labels contain text, not color alone.

---

# 19. Performance

This section has the largest image count.

Use:

- responsive image sizes where practical;
- lazy loading below hero;
- local optimized assets;
- width/height or aspect-ratio declarations to reduce layout shift;
- no runtime image-search dependency.

The hero can load eagerly; lower cards should not.

---

# 20. Visual acceptance workflow

Compare against `ui/03_interlaken_jungfrau_approved.png` in this order:

1. hero scale / crop;
2. hero overlay / typography;
3. floating facts placement;
4. rail strip consistency;
5. highlight-card density;
6. photography quality;
7. weather-flex hierarchy;
8. map visual style;
9. logistics balance;
10. pass-strategy hierarchy;
11. card borders / shadows;
12. mobile density;
13. dark theme.

---

# 21. Recommended implementation order

1. source and optimize hero + six highlight images;
2. build hero;
3. build overlapping facts panel;
4. integrate shared rail strip;
5. build highlight grid;
6. build static weather-flex strategy;
7. build regional map illustration;
8. build Matten / transport logistics panel;
9. build pass-strategy summary;
10. optionally integrate three railway experiences;
11. desktop screenshot comparison;
12. visual corrections;
13. tablet/mobile pass;
14. dark-theme pass;
15. update `IMPLEMENTATION_PLAN.md`;
16. stop for review.

---

# 22. Final recommendation

The Jungfrau section should **not** solve its complexity with more framework or more interaction.

Its fidelity comes from:

> dramatic photography + disciplined information hierarchy + static weather-flex visualization + a bespoke regional orientation map + concise pass logic.

Reuse the existing project stack.

The bespoke components worth investing in are:

- `WeatherFlexPlan`;
- `JungfrauRegionalMap`;
- the floating quick-facts composition.

Everything else can remain straightforward React/CSS primitives.

The page should feel like a premium travel-planning product, not a scheduling application.
