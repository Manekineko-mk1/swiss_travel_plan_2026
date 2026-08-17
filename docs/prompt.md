# Swiss Journey — Production Build Prompt

## Role

Act as both:

1. a senior frontend / product engineer, and
2. a senior UI designer translating approved visual references into a production-quality responsive web experience.

This is a **read-only family travel microsite**, not a generic travel dashboard and not a document renderer.

The approved UI images are the visual acceptance references. Match their composition, spacing, typography hierarchy, card treatment, map treatment, photography balance, and overall polish as closely as practical.

If an implementation looks materially more primitive than the approved mock, stop and fix the implementation rather than simplifying the design.

---

# 1. Project goal

Build a polished single-page Switzerland family travel plan that:

- communicates the trip at a glance
- provides detailed area plans without becoming wordy
- preserves the agreed trip logic and TBD items honestly
- feels like a premium travel app / microsite
- works well on desktop and mobile
- supports real Light / Dark themes
- deploys as a static GitHub Pages site

---

# 2. Source hierarchy

Use the project files with these responsibilities.

## A. Trip facts and itinerary decisions
`source/switzerland_trip_master_plan_2026.md`

This is the source of truth for:
- route and dates
- overnight structure
- family travel decisions
- timing philosophy
- Stoos split-group logic
- Jungfrau weather-flex strategy
- rail-pass reasoning
- bookings / TBD items
- travel constraints

Do not silently replace these decisions with generic travel advice.

If the source plan leaves something open, present it as `TBD` / `Not finalized yet` rather than inventing precision.

## B. Approved UI references
- `ui/00_overview_approved.png`
- `ui/01_zurich_approved.png`
- `ui/02_stoos_approved.png`
- `ui/03_interlaken_jungfrau_approved.png`

These are the visual acceptance references.

## C. This prompt
This document contains product and engineering decisions that supersede small details visible in the mocks.

## D. Engineering execution plan
`docs/IMPLEMENTATION_PLAN.md`

Use this to coordinate implementation phases, progress, problems, resolutions, and next steps. Keep it current while working.

---

# 3. Locked product structure

The master page order is fixed:

1. **Overview**
2. **Route**
3. **Zürich**
4. **Stoos**
5. **Interlaken–Jungfrau Region**

After Route, begin Zürich directly.

Do **not** insert generic transitional summary sections between Route and Zürich.

The Swiss Rail Chapter nodes should link directly to the relevant area sections.

---

# 4. Locked implementation stack

Use:

- **React**
- **TypeScript**
- **Vite**
- **CSS Modules** for component styles
- global CSS files for design tokens, resets, typography, themes, and shared layout primitives
- **custom SVG / SVG React components** for route and map-style graphics
- local optimized image assets for hero and attraction photography
- **Playwright** for screenshot-based visual review and regression coverage
- **GitHub Actions + GitHub Pages** for static deployment

## Do not use

- Bootstrap
- Material UI
- Chakra
- Ant Design
- other heavy component libraries that impose a generic visual language
- Leaflet or dense live-map UIs for the Overview
- a backend
- private runtime API keys
- a CMS
- a router unless a later requirement genuinely needs multiple routes

A small icon library is acceptable, but custom SVG is preferred where icon shape materially affects fidelity.

## Important clarification

React is not the source of visual fidelity. Fidelity comes from:

- precise CSS layout
- custom SVG where appropriate
- correct image selection and cropping
- design tokens
- responsive composition
- iterative screenshot comparison

Do not replace approved visual elements with crude circles, placeholder diagrams, or generic cards simply because they are easier to implement.

---

# 5. Deployment target

The final site is a static build suitable for GitHub Pages.

Requirements:

- `npm run build` produces static assets in `dist/`
- no backend required
- no private API keys required
- external Google Maps / Google Search links are fine
- internal anchor navigation works under a repository subpath
- Vite `base` is configured correctly for GitHub Pages
- deployment uses GitHub Actions

Prefer one scrolling page with anchored sections.

---

# 6. Repository architecture

Target structure:

```text
swiss-journey/
├── src/
│   ├── app/
│   │   └── App.tsx
│   ├── components/
│   │   ├── Header/
│   │   ├── ThemeToggle/
│   │   ├── SectionNav/
│   │   ├── SwissRailStrip/
│   │   ├── AttractionCard/
│   │   ├── QuickFact/
│   │   ├── StatusBadge/
│   │   └── ExternalLink/
│   ├── sections/
│   │   ├── Overview/
│   │   ├── Route/
│   │   ├── Zurich/
│   │   ├── Stoos/
│   │   └── Jungfrau/
│   ├── graphics/
│   │   ├── WorldRouteGraphic.tsx
│   │   ├── SwitzerlandInsetGraphic.tsx
│   │   └── RailRouteGraphic.tsx
│   ├── data/
│   │   ├── trip.ts
│   │   ├── zurich.ts
│   │   ├── stoos.ts
│   │   └── jungfrau.ts
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   ├── typography.css
│   │   └── themes.css
│   └── main.tsx
├── public/
│   ├── images/
│   │   ├── zurich/
│   │   ├── stoos/
│   │   └── jungfrau/
│   └── icons/
├── tests/
│   └── visual/
├── source/
├── ui/
├── docs/
│   ├── IMPLEMENTATION_PLAN.md
│   └── README_HANDOFF.md
├── package.json
├── vite.config.ts
└── tsconfig.json
```

Do not over-abstract the three area sections. Reuse shared primitives, but keep Zürich, Stoos, and Jungfrau as separate section compositions when their approved designs differ.

---

# 7. Design system

## Shared globally

- Swiss Journey brand/header
- typography system
- Light / Dark toggle
- spacing scale
- border radii
- surface / border / shadow tokens
- flight blue family
- rail green family
- link treatment
- responsive breakpoints
- Swiss Rail Chapter strip
- focus states

## Area personality

### Zürich
City / lake / culture.
- airy
- elegant
- urban
- lakeside blue / slate
- architecture and food

### Stoos
Sunrise / ridge / mountain atmosphere.
- warmer light
- alpine green
- sunrise gold
- stronger landscape photography

### Interlaken–Jungfrau Region
Grand alpine scale / rail / weather-flex planning.
- deeper green / blue alpine tones
- dramatic mountain photography
- higher information density where justified

Do not flatten all areas into the same generic template.

---

# 8. Global header

Follow the approved references.

Include:
- Swiss Journey brand
- subtitle: `Two continents, one seamless journey.`
- Light / Dark toggle

Theme behavior must be real:
- persist selection in `localStorage`
- honor system preference for first visit
- preserve text contrast and image readability

A compact sticky section nav is allowed if it helps usability without making the page busier than the mock.

---

# 9. Overview — highest-fidelity section

Reference: `ui/00_overview_approved.png`

This section establishes whether the implementation approach is good enough. Do not proceed to later sections until it is visually convincing.

## Required content

### World / Europe context

Outbound:
**Montréal → London Heathrow → Zürich Airport**

Return:
**Zürich Airport → London Heathrow → Montréal**

Use:
- polished pale geographic background
- smooth curved dotted flight paths
- refined location pins
- directional arrows / plane symbols
- correct travel direction
- strong hierarchy without map clutter

### Switzerland inset

Show clearly:
**Zürich → Stoos → Interlaken–Jungfrau Region → Zürich**

Use Zürich, not Zürich Airport, inside the Swiss rail chapter.

Do not show `ZRH` or generic descriptors such as `Mountain village`.

### Footer summary strip

Include concise blocks for:
- Outbound Flight
- Swiss Rail Chapter
- Return Flight

A subtle greener-choice / rail sustainability note may remain.

## Preferred implementation

1. custom SVG geographic/vector layer with route overlays
2. static map illustration + SVG/HTML overlay if this produces better fidelity

Do not use Leaflet here.

---

# 10. Route section

Reference: `ui/00_overview_approved.png`

Keep three distinct route bands.

## Outbound
Montréal → London Heathrow → Zürich Airport

Airport nodes should clearly show city / airport and may link to Google Maps.

## Swiss Rail Chapter
Zürich → Stoos → Interlaken–Jungfrau Region → Zürich

Use:
- green rail line
- simple station nodes
- nights / stay labels where relevant
- internal `Jump to section ↗` links

## Return
Zürich Airport → London Heathrow → Montréal

Keep flight icon direction consistent with travel direction.

---

# 11. Shared Swiss Rail Chapter strip

Use the simple strip in `ui/02_stoos_approved.png` as the canonical shared pattern.

Order:
**Zürich → Stoos → Interlaken–Jungfrau Region → Zürich**

For each area section:
- highlight the current stop
- keep inactive stops visually quiet
- show stay/day information cleanly
- make nodes accessible internal links

Do not redesign the strip separately for each area.

---

# 12. Zürich section

Reference: `ui/01_zurich_approved.png`

Keep:
- prominent lakeside/city hero
- quick facts
- city/lake cultural character
- shared rail strip
- concrete attraction cards
- read-only sample city plan

Remove / do not implement:
- Save to trip
- View all ideas
- Customize
- editable planning notes
- fake editing affordances
- vague attraction cards such as `Easy arrival rhythm`

Concrete attractions:
- Old Town (Altstadt)
- Lake Zürich & Seefeld
- Bahnhofstrasse
- Zürcher Geschnetzeltes / traditional Zürich food

Each may link to a Google search.

If the exact schedule remains open, label the plan `Not finalized yet` and keep the sample practical rather than pretending it is booked.

---

# 13. Stoos section

Reference: `ui/02_stoos_approved.png`

Keep:
- large sunrise / mountain hero
- quick facts
- shared rail strip
- timeline-like read-only day structure

Concrete attractions:
- Stooshorn Sunrise
- Fronalpstock Ridge
- Stoosbahn Funicular
- Stoos–Fronalpstock Chairlift

The sample plan must follow the master plan:
- Stooshorn sunrise together
- breakfast
- optional Jesse daylight hike if conditions are good
- family chairlift option
- meet at / near Fronalpstock
- descend / retrieve luggage
- continue toward Interlaken–Jungfrau Region

Preserve the scheduling philosophy:
- targets, not fake precision
- no sprint-for-the-train mentality
- fallbacks are normal

---

# 14. Interlaken–Jungfrau Region section

Reference: `ui/03_interlaken_jungfrau_approved.png`

Base:
**Matten bei Interlaken**

Concrete highlights:
- Jungfraujoch
- Lauterbrunnen
- Mürren
- Grindelwald First
- Lake Brienz & Iseltwald
- Schynige Platte

The weather-flex strategy must be obvious:
- clearest day → Jungfraujoch
- high-altitude activities favor clear weather
- lake / valley / easier activities absorb mixed-weather days

Do not implement fake drag/drop or swap controls.

Use a read-only weather strategy and mark uncertain details `Not finalized yet`.

---

# 15. Travel-pass presentation

The master plan recommends:

- Swiss Half Fare Card
- 4-Day Jungfrau Travel Pass for Sep 15–18
- Jungfraujoch connecting ticket once the best-weather day is chosen

If this information appears in the UI:
- keep the explanation concise
- emphasize both value and operational flexibility
- connect it to the three distinct Swiss rail experiences
- do not turn the page into a fare-analysis essay

The three intentionally different rail experiences are:
1. Luzern–Interlaken Express
2. classic Jungfrau railway approach
3. Schynige Platte Railway

---

# 16. Content rules

Use:
- specific places
- specific food
- specific transport
- concrete experiences
- actual trip decisions

Avoid:
- vague lifestyle cards
- generic tourism filler
- advertisement-like copy
- invented bookings
- invented confirmed times
- fake personalization / save functionality

If a card cannot answer `what exactly is this place, food, transport, or experience?`, it probably should not exist.

---

# 17. Link behavior

## Google Maps
Use for geographic locations / airports where useful.

## Google Search
Use for attraction, food, and intentionally open itinerary discovery.

External links:
- open in a new tab
- `rel="noopener noreferrer"`

Internal rail links:
- smooth-scroll to section anchors
- preserve keyboard focus / accessibility

---

# 18. Responsive behavior

Desktop mocks are the visual references, but mobile must be deliberately redesigned rather than merely scaled down.

On mobile:
- hero content may stack
- route rows may become vertical or horizontally scrollable timelines
- attraction cards may become 1-column / 2-column layouts
- rail strip must remain immediately understandable
- text must remain readable without pinch zoom
- touch targets must be comfortable

Preserve each area's personality.

---

# 19. Accessibility

Minimum requirements:
- semantic landmarks and headings
- meaningful alt text
- accessible contrast in both themes
- visible focus states
- keyboard-accessible controls and links
- meaning not encoded only by color
- reduced-motion preference respected

---

# 20. Performance and asset rules

- optimize hero / card images
- prefer WebP / AVIF where practical
- retain source assets if needed for future re-crops
- lazy-load below-the-fold imagery
- avoid unnecessary dependencies
- no runtime dependency for core itinerary content
- keep the page understandable if external map/search sites are unavailable

For each important image, define:
- intended use
- focal point
- desktop crop behavior
- mobile crop behavior
- overlay / contrast treatment
- alt text

Photography is part of the design system, not an afterthought.

---

# 21. Data architecture

Do not scatter trip facts throughout JSX.

Use typed local data for:
- route stops
- nights / dates
- attraction cards
- map/search URLs
- quick facts
- read-only plan items
- status / TBD labels

Do not build a CMS.

The Markdown master plan remains the editorial source of truth.

---

# 22. Visual-fidelity workflow

Visual review is part of implementation, not a final polishing phase.

For each major section:

1. implement the section
2. render at the reference-like desktop width
3. capture a screenshot
4. compare against the approved mock side-by-side and, where useful, by overlay/diff
5. identify differences in spacing, scale, typography, image crop, borders, shadows, SVG geometry, and hierarchy
6. fix those differences
7. repeat until the first-glance feel is convincing
8. only then move to the next section

Reference image dimensions:
- Overview: **1120 × 870**
- Zürich: **1122 × 1402**
- Stoos: **1122 × 1402**
- Interlaken–Jungfrau: **1122 × 1402**

Review order:
1. Overview
2. Route
3. Zürich
4. Stoos
5. Interlaken–Jungfrau Region
6. mobile pass
7. dark-theme pass

Use Playwright screenshots as the repeatable review mechanism.

Do not call a section complete merely because the content is present.

Acceptance question:
> Does this look and feel like the approved mock at first glance?

---

# 23. Engineering standards

Prefer:
- TypeScript strictness
- small focused components
- centralized design tokens
- data-driven content
- defensive external-link handling
- KISS
- no unrelated refactoring

Reuse shared components only when the UI is genuinely shared.

Comments should be concise. English / French paired comments are welcome where they materially improve maintainability, but do not over-comment obvious code.

---

# 24. Definition of done

The production-quality first version is done when:

- five-section master structure is preserved
- Overview closely matches its approved reference
- Route closely matches its approved reference
- each area keeps its distinct approved visual identity
- shared Swiss Rail Chapter strip is consistent
- known content corrections are applied
- vague / ad-like cards are removed
- plans are read-only and honestly marked when not finalized
- no fake editing / notes / customize controls remain
- desktop is polished
- mobile is intentionally responsive
- Light / Dark themes work
- external links work
- keyboard and accessibility basics work
- visual screenshot tests exist for key viewports
- `npm run build` succeeds
- GitHub Pages deployment succeeds
- `docs/IMPLEMENTATION_PLAN.md` is current

---

# 25. First implementation task

Do **not** immediately implement the full page.

1. Read this prompt.
2. Read `source/switzerland_trip_master_plan_2026.md`.
3. Inspect all four approved UI references.
4. Read `docs/IMPLEMENTATION_PLAN.md`.
5. Initialize the React + TypeScript + Vite project if it has not already been initialized.
6. Establish design tokens, global typography, theme foundation, and the minimum app shell required for the first section.
7. Implement **Overview only**.
8. Add its custom SVG / map assets.
9. Render and compare it against `ui/00_overview_approved.png`.
10. Record progress and any deviations in `docs/IMPLEMENTATION_PLAN.md`.
11. Stop for review before building Route.

The first milestone is not `the page works`.

The first milestone is:
> `The Overview proves that this stack and asset strategy can reproduce the approved visual quality.`
