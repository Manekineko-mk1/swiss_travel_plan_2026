# Swiss Journey — VS Code Handoff

This package is the clean production handoff for the Switzerland travel microsite.

The previous self-contained HTML implementation is intentionally excluded. The new production architecture is React + TypeScript + Vite with custom CSS/SVG, local assets, Playwright visual comparison, and static GitHub Pages deployment.

---

# 1. What is in this package

```text
swiss_journey_vscode_handoff/
├── docs/
│   ├── README_HANDOFF.md
│   ├── prompt.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── IMPLEMENTATION_TRACKER.md
│   ├── PROJECT_MANIFEST.md
│   ├── CODEX_OVERVIEW_IMPLEMENTATION_PROMPT.md
│   └── overview_page_technical_analysis.md
├── source/
│   └── switzerland_trip_master_plan_2026.md
└── ui/
    ├── 00_overview_approved.png
    ├── 01_zurich_approved.png
    ├── 02_stoos_approved.png
    └── 03_interlaken_jungfrau_approved.png
```

`source/` controls trip facts. `ui/` controls visual acceptance. `docs/prompt.md` controls product and engineering behavior. `docs/IMPLEMENTATION_PLAN.md` tracks execution.

---

# 2. Recommended local prerequisites

Install / confirm:

- Git
- Node.js 20+; Node 22 is a good choice
- npm
- Visual Studio Code

Optional but useful:
- GitHub CLI
- a coding agent in VS Code

Check:

```bash
node --version
npm --version
git --version
```

---

# 3. Extract and open the project

1. Extract the ZIP into the folder where you want the repository to live.
2. Rename the folder if desired, for example:

```text
swiss-journey
```

3. Open that folder in VS Code.

From a terminal:

```bash
code .
```

---

# 4. Initialize Git first

From the project root:

```bash
git init
git add .
git commit -m "chore: add Swiss Journey project handoff"
```

This gives you a clean checkpoint before the frontend scaffold changes the repository.

---

# 5. Initialize Vite in the existing folder

The handoff files must stay in place.

The safest path is to scaffold Vite into a temporary directory and copy only the generated application files into the project root.

Example:

```bash
npm create vite@latest _vite_scaffold -- --template react-ts
```

Then copy the generated Vite application files into the project root **without overwriting**:

- `docs/prompt.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/README_HANDOFF.md`
- `docs/PROJECT_MANIFEST.md`
- `source/`
- `ui/`

After copying, remove `_vite_scaffold`.

An alternative is to let your VS Code coding agent perform this bootstrap using `docs/prompt.md` and `docs/IMPLEMENTATION_PLAN.md`, but review the diff before accepting it.

---

# 6. Install dependencies

From the project root:

```bash
npm install
```

Then run the starter app:

```bash
npm run dev
```

Open the local URL shown by Vite.

Before design work, confirm:

```bash
npm run build
```

The initial build should succeed cleanly.

---

# 7. Create the target source structure

Use the structure defined in `docs/prompt.md` and `docs/IMPLEMENTATION_PLAN.md`.

At minimum, create:

```text
src/
├── app/
├── components/
├── sections/
├── graphics/
├── data/
└── styles/

public/
├── images/
└── icons/

tests/
└── visual/
```

Do not move or delete `source/` or `ui/`; they are project reference material, not production assets.

---

# 8. Give the coding agent the correct first instruction

Use this as the first instruction in VS Code:

> Read `docs/prompt.md`, `docs/IMPLEMENTATION_PLAN.md`, `source/switzerland_trip_master_plan_2026.md`, and inspect all four files in `ui/`. Do not build the whole application. Bootstrap the React + TypeScript + Vite project according to the plan, establish the design-token/theme foundation, and implement the Overview section only. Treat `ui/00_overview_approved.png` as the visual acceptance reference. Create custom SVG/map assets rather than a crude placeholder route diagram. After implementation, run the build, capture a screenshot at a reference-like desktop viewport, compare it to the approved mock, update `docs/IMPLEMENTATION_PLAN.md` with progress/problems/resolutions, and stop for review before Route.

This keeps the agent from racing ahead and producing five mediocre sections at once.

---

# 9. First implementation checkpoint

The first checkpoint should contain only enough shared infrastructure to support Overview:

- Vite / React / TypeScript foundation
- global tokens
- typography
- Light / Dark theme foundation
- header shell
- Overview section
- custom route graphic
- Switzerland inset graphic
- overview summary strip
- Playwright screenshot setup

Do **not** ask for Zürich / Stoos / Jungfrau yet.

---

# 10. Visual review loop

For Overview:

1. run the app
2. capture the rendered Overview
3. compare with `ui/00_overview_approved.png`
4. review first-glance silhouette and hierarchy
5. inspect spacing, typography, card proportions, map geometry, colors, shadows, and icon sizes
6. iterate
7. update `docs/IMPLEMENTATION_PLAN.md`
8. only then approve Route work

Reference Overview image size: **1120 × 870**.

The browser viewport does not need to be exactly 1120 × 870, but use a desktop width close enough to make proportional comparison meaningful.

---

# 11. Git workflow

Commit at stable milestones.

Suggested sequence:

```text
chore: bootstrap Vite React project
feat: add design tokens and theme shell
feat: implement overview layout
feat: add overview route graphics
style: match overview approved reference
feat: implement route section
...
```

A useful rule is one clean commit after each approved major section.

---

# 12. GitHub repository setup

Once the local bootstrap is stable:

1. Create a new empty GitHub repository.
2. Add the remote:

```bash
git remote add origin <YOUR_REPOSITORY_URL>
```

3. Push:

```bash
git branch -M main
git push -u origin main
```

Do not configure Pages until `npm run build` works locally.

---

# 13. GitHub Pages deployment checkpoint

Later, after the UI is stable:

- configure Vite `base` for the repository name
- add a GitHub Actions workflow
- build with `npm ci` + `npm run build`
- publish `dist/`
- verify internal anchors and asset URLs under the repository subpath

The application remains fully static; React does not require a production Node server.

---

# 14. How to hand work back for review

When you want a design review, send:

- the current screenshot
- the corresponding approved mock
- any intentional deviations
- the relevant updated portion of `docs/IMPLEMENTATION_PLAN.md`

A strong review request is:

> Compare the current Overview screenshot against `ui/00_overview_approved.png`. Prioritize visible fidelity differences. Do not change trip content or start Route. Give me the top discrepancies, then apply only those fixes.

This preserves scope discipline.

---

# 15. What not to do

Do not:

- reuse the old static HTML as the application baseline
- implement all five sections before comparing screenshots
- add a component library for speed
- use Leaflet for the Overview
- invent travel facts that are not in the master plan
- turn TBD items into fake confirmed times
- add fake Save / Customize / Notes controls
- optimize abstraction before visual fidelity is proven

---

# 16. Handoff success criterion

The handoff is successful when the local repository has:

- a clean React + TypeScript + Vite build
- the reference/source documents preserved
- an Overview implementation that visually approaches the approved mock
- a repeatable screenshot-comparison loop
- an updated implementation plan

After that, the rest of the page can be built section by section with far less architectural risk.
