# Swiss Journey — Project Manifest

This file replaces the old `FILES_TO_UPLOAD.md`. The project is now being handed off to a persistent VS Code / Git repository rather than a single-file HTML workflow.

## Required project-reference files

### 1. `docs/prompt.md`
Production build brief and engineering constraints.

### 2. `docs/IMPLEMENTATION_PLAN.md`
Engineering source of truth for architecture, phases, progress, problems, resolutions, and next steps.

### 3. `docs/README_HANDOFF.md`
Local VS Code / Git / Vite handoff instructions.

### 4. `source/switzerland_trip_master_plan_2026.md`
Editorial source of truth for itinerary facts, travel decisions, timing philosophy, pass logic, bookings, and TBD items.

### 5. `ui/00_overview_approved.png`
Approved visual reference for Overview + Route.

### 6. `ui/01_zurich_approved.png`
Approved visual reference for Zürich.

### 7. `ui/02_stoos_approved.png`
Approved visual reference for Stoos and the canonical shared Swiss Rail Chapter strip.

### 8. `ui/03_interlaken_jungfrau_approved.png`
Approved visual reference for Interlaken–Jungfrau Region.

---

# Excluded from the production baseline

Do not include the previous static-HTML prototypes as initial implementation references.

They are legacy experiments and can create architectural / visual anchoring toward the implementation approach we intentionally replaced.

If a later comparison is genuinely useful, add them under a clearly labeled folder such as:

```text
legacy/
```

and treat them as rejected implementation history, not as source-of-truth UI.

---

# Target project tree after Vite bootstrap

```text
swiss-journey/
├── docs/
│   ├── README_HANDOFF.md
│   ├── PROJECT_MANIFEST.md
│   ├── prompt.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── IMPLEMENTATION_TRACKER.md
│   ├── CODEX_OVERVIEW_IMPLEMENTATION_PROMPT.md
│   └── overview_page_technical_analysis.md
├── source/
│   └── switzerland_trip_master_plan_2026.md
├── ui/
│   ├── 00_overview_approved.png
│   ├── 01_zurich_approved.png
│   ├── 02_stoos_approved.png
│   └── 03_interlaken_jungfrau_approved.png
├── src/
├── public/
├── tests/
├── package.json
├── vite.config.ts
└── tsconfig.json
```
