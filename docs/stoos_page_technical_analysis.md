# Stoos Page Technical Analysis

## Purpose

This document defines the recommended technical approach for recreating the **Stoos section** from `ui/02_stoos_approved.png` while applying the locked content rules in `prompt.md` and the detailed Sep 14–15 plan in the master itinerary.

Stoos should feel:

- warmer;
- more atmospheric;
- mountain-focused;
- sunrise-driven;
- calm rather than extreme;
- flexible for different family walking abilities.

Its strongest differentiator is **photography + vertical day-flow**, not map complexity.

---

# 1. Core composition

Recommended structure:

```text
Stoos section
│
├── Breadcrumb / section context
├── Full-width sunrise / mountain hero
├── Quick-facts row overlapping / following hero
├── Shared Swiss Rail Chapter strip
├── Concrete Stoos attraction cards
├── Read-only Sep 15 day-flow timeline
├── Logistics / operating-info panel
└── Compact weather / flexibility guidance
```

Do not reproduce generic filler sections from the mock.

---

# 2. Locked content corrections

Do not use vague attraction cards such as:

- Family & Split-Plan Friendly.

Use concrete experiences:

- Stooshorn Sunrise;
- Fronalpstock Ridge;
- Stoosbahn Funicular;
- Stoos–Fronalpstock Chairlift.

Do not create editable itinerary UI.

The plan must preserve:

- Stooshorn sunrise together;
- breakfast;
- optional Jesse daylight hike only if conditions are good;
- family chairlift option;
- meet at / near Fronalpstock;
- descend together;
- retrieve luggage;
- continue toward Interlaken–Jungfrau Region.

The scheduling philosophy is:

> targets, not fake precision.

---

# 3. Hero architecture

The Stoos hero is the section's emotional anchor.

Recommended implementation:

```text
hero card
├── full-bleed sunrise / ridge photograph
├── optional subtle gradient
├── section title
├── one-line positioning statement
└── small contextual badge
```

Unlike Zürich, the text can sit more directly over the landscape because the mock uses broad sunrise sky as negative space.

## Asset requirements

The image should include:

- sunrise or warm early light;
- broad mountain layers;
- clear visual depth;
- enough negative sky for title placement;
- optional recognizable Stoos/Fronalpstock context.

Use local WebP/AVIF assets.

Tune `object-position` independently for desktop and mobile.

---

# 4. Quick-facts row

Use the shared quick-fact card primitive.

Suggested facts:

- Stay length — 1 night;
- Elevation — approximately 1,300–1,922 m;
- Key transport — Train + Funicular / chairlift;
- Effort level — easy to moderate / scalable.

The cards should feel warmer than Zürich through icon tint and section accent tokens, not through a completely different component architecture.

---

# 5. Shared Swiss Rail Chapter strip

Use the same rail-strip component as Zürich and Jungfrau.

For Stoos:

- highlight Stoos;
- Zürich is previous;
- Interlaken–Jungfrau Region is next;
- return Zürich remains final;
- show the stay/day context cleanly.

The approved Stoos strip is the canonical shared rail-strip visual reference.

Do not redesign it per section.

---

# 6. Attraction-card gallery

Use four concrete cards:

1. Stooshorn Sunrise
2. Fronalpstock Ridge
3. Stoosbahn Funicular
4. Stoos–Fronalpstock Chairlift

Each card should contain:

- local image;
- small icon badge;
- title;
- 1–2 short descriptive lines;
- optional Google search link.

Photography is critical.

Suggested image themes:

```text
Stooshorn Sunrise
  → sunrise ridge / cross / viewpoint

Fronalpstock Ridge
  → alpine ridge + lake panorama

Stoosbahn Funicular
  → steep modern red / distinctive funicular

Stoos–Fronalpstock Chairlift
  → chairlift / summit access
```

Avoid generic family-stock photography if a transport or place-specific image is available.

---

# 7. Read-only day-flow timeline

This is the most important Stoos-specific UI after the hero.

The mock's horizontal timeline is a strong pattern, but the content should reflect the source plan rather than invented fixed times.

Recommended phases:

```text
Sunrise together
      ↓
Breakfast
      ↓
Split plan
  Jesse: optional daylight hike
  Family: chairlift when operating
      ↓
Meet at Fronalpstock
      ↓
Descend together
      ↓
Retrieve luggage
      ↓
Continue toward Lucerne / Interlaken
```

## Timing style

Use approximate / target windows, for example:

- around 06:20–06:30 wake;
- Stooshorn around sunrise;
- breakfast around 07:30–08:00;
- optional hike start around 08:00;
- meet roughly 10:00–10:45;
- begin leaving Stoos around 12:00–13:00.

Avoid converting these into rigid reservation-like appointments.

Use a `Not finalized yet` or `Flexible target` status treatment where appropriate.

---

# 8. Split-group visualization

The source plan contains a meaningful temporary split:

```text
                 ┌─ Jesse: optional daylight hike
Breakfast ───────┤
                 └─ Family: chairlift
                         ↓
                Fronalpstock meet-up
```

This is an opportunity for a bespoke Stoos-specific component.

Suggested component:

```text
SplitPlan
 ├── Jesse track
 ├── Family track
 └── reunion point
```

Keep it simple.

No flowchart library is required.

Use CSS Grid / Flexbox and small SVG connectors if needed.

On mobile, stack the tracks vertically and clearly show the reunion point.

---

# 9. Logistics panel

The mock has a useful right-side logistics list.

Use read-only utility rows:

- Open Stoos in Google Maps;
- Stoos Lodge;
- Weather / webcams;
- Lift operating information;
- onward connection toward Interlaken–Jungfrau Region.

This panel should feel operational rather than promotional.

Use:

- icon;
- heading;
- one-line description;
- external-link icon.

---

# 10. Weather / GO-NO-GO guidance

The source plan has specific hike decision logic.

A compact read-only safety card can communicate:

## GO if
- trail reasonably dry;
- good visibility;
- acceptable wind;
- no thunderstorms;
- Jesse feels good;
- route is clear.

## Use chairlift / abort if
- fog;
- rain;
- slippery conditions;
- strong wind;
- fatigue;
- route uncertainty;
- schedule slipping badly.

This content is far more useful than the mock's generic “Travel your way” footer.

Do not make it alarmist.

Keep it compact and practical.

---

# 11. Scenic-train continuation

The transition out of Stoos is part of the day's story.

A small onward panel can show:

**Stoos → Lucerne → Luzern–Interlaken Express → Interlaken / Matten**

Use the plan's resilience principle:

- 14:06 preferred;
- 15:06 normal fallback;
- 16:06 relaxed fallback.

Do not turn those targets into countdown timers or hard booking UI.

---

# 12. Asset requirements

Recommended folder:

```text
public/
└── images/
    └── stoos/
        ├── hero-sunrise.webp
        ├── stooshorn.webp
        ├── fronalpstock.webp
        ├── stoosbahn.webp
        └── chairlift.webp
```

Optional:

```text
hero-sunrise-mobile.webp
```

Potential local decorative asset:

```text
public/
└── illustrations/
    └── stoos-ridge-silhouette.svg
```

Only add it if it materially helps the section.

---

# 13. Package requirements

No Stoos-specific package is necessary.

Reuse:

- React;
- TypeScript;
- CSS Modules;
- existing design tokens;
- existing icon library;
- Playwright.

Use small hand-authored SVG connectors for the split plan if needed.

Do not add a timeline or flowchart dependency.

---

# 14. Styling strategy

Introduce section tokens such as:

```text
--stoos-accent
--stoos-accent-soft
--stoos-sunrise
--stoos-surface-tint
--stoos-hero-overlay
```

Visual direction:

- alpine green;
- warm sunrise gold;
- muted cream;
- soft mountain blue;
- white surfaces;
- subtle shadows.

Do not turn the entire section orange because the hero is sunrise imagery.

Green should remain the transport / alpine structural color.

---

# 15. Responsive behavior

Desktop:
- hero spans full width;
- quick facts in one row;
- four attraction cards;
- timeline + logistics side by side;
- split plan can be horizontal.

Tablet:
- quick facts 2×2;
- attraction cards 2×2;
- timeline and logistics stack if necessary.

Mobile:
- strong hero crop;
- attraction cards single column;
- day flow becomes vertical;
- split group becomes two stacked tracks;
- reunion point clearly labeled;
- no tiny timeline labels.

---

# 16. Accessibility

- alt text for mountain / transport images;
- timeline readable without icons;
- split-group logic understandable in source order;
- keyboard-accessible links;
- visible focus;
- status not expressed by color alone;
- GO / abort guidance uses text and iconography.

---

# 17. Visual acceptance workflow

Compare against `ui/02_stoos_approved.png` in this order:

1. hero image quality / crop;
2. title placement;
3. quick-fact overlap / spacing;
4. shared rail strip;
5. attraction-card photography;
6. attraction-card proportions;
7. day-flow timeline;
8. split-group clarity;
9. logistics panel;
10. warm/cool color balance;
11. shadows / borders;
12. mobile layout;
13. dark theme.

---

# 18. Recommended implementation order

1. source and optimize Stoos photography;
2. build hero;
3. integrate quick facts;
4. integrate shared rail strip;
5. build concrete attraction cards;
6. build day-flow timeline;
7. build split-group component;
8. build logistics / operations panel;
9. add compact weather decision guidance;
10. add onward scenic-train context;
11. desktop screenshot comparison;
12. tighten spacing / typography / imagery;
13. mobile pass;
14. dark-theme pass;
15. update `IMPLEMENTATION_PLAN.md`;
16. stop for review.

---

# 19. Final recommendation

The Stoos section does not need complex mapping or a new UI library.

Its fidelity comes from:

> strong sunrise photography + the canonical rail strip + concrete mountain/transport cards + a beautifully simple read-only split-day timeline.

The only bespoke interaction-like composition worth building is the **split-group / reunion visualization**, and even that should remain a static explanatory component.

Keep it calm, scenic, and operationally clear.
