---
name: web-craft
description: >-
  End-to-end design engineering skill for building high-craft websites, landing pages,
  desktop apps (Tauri/Electron), dashboards, SaaS apps, and AI-agent interfaces without
  generic AI-slop templates. Forces upstream skill reading, real visual reference
  inspection, concrete direction locking, real UI primitives/motion, 9-pass cleanup,
  and side-by-side redline screenshot verification. Activate whenever the user asks to
  build, design, redesign, critique, polish, animate, or audit a website or UI
  ("build a website", "design a landing page", "desktop app UI", "fix this UI",
  "make it feel better", "anti-slop audit", "web sitesi yap", "arayüz tasarla",
  "tasarımı iyileştir", "uygulama arayüzü").
---

# web-craft

A strict, visual-first design-engineering runbook. It orchestrates real upstream open-source skills (`taste-skill`, `unslop`, `impeccable`, `emilkowalski/skills`, `make-interfaces-feel-better`, `vercel-labs/web-interface-guidelines`, `hallmark`, `affectui`, `tastecode`) and 91 curated resources.

> **MANDATORY FIRST READ:** Before starting **any** design, build, redesign, desktop app UI, dashboard, or polish task, read [MANDATORY.md](./MANDATORY.md) in full. It defines the non-negotiable rules for upstream repo inspection, the 30–40 real website/screen reference sweep, pixel-perfect engineering math, desktop/modal rigor, motion discipline, redline scoring, and honesty constraints.

> **Core rule:** Do **not** wait for the user to hand you screenshots. Proactively read upstream skill files, visually inspect real reference sites (or search GitHub/web if the app is novel), lock a concrete visual direction, build with real UI primitives and motion, run a 9-pass cleanup, and visually redline your own rendered screenshot side-by-side against your references before finishing.

## Operating modes

Pick the matching mode first:

1. **Build** (new website, landing page, desktop app, dashboard, or AI workspace): run Steps 1–7 in order.
2. **Refactor / Unslop** (existing UI looks generic, cramped, or "vibecoded"): run Steps 1–2, audit current screenshots, then run the ordered 9-pass cleanup in [references/anti-slop.md](./references/anti-slop.md) and finish with Step 7.
3. **Polish** (targeted refinement): inspect the current screen and matching upstream `impeccable`/`make-interfaces-feel-better` rules, preserve existing brand direction, batch defects, and verify visually in Step 7.
4. **Critique / Audit** (review only): inspect code + real rendered screenshots across viewports against [references/finish-gate.md](./references/finish-gate.md) and return ranked findings (`blocking`, `major`, `minor`) with exact fixes.

## Mandatory 7-step loop

### Step 1: Read upstream skill files (do not rely on summaries alone)

Open [references/upstream-source-map.md](./references/upstream-source-map.md) and **read the actual upstream files** matching your task before designing or editing code (e.g., `Leonxlnx/taste-skill` `SKILL.md` + `references/`, `heydamir/unslop` `references/signs.md` + `refs/`, `pbakaus/impeccable`, `emilkowalski/skills` `STANDARDS.md`, `flohoeller/affectui` / `Leonxlnx/tastecode` for AI coding apps).

Record which upstream files you actually opened. If network/tool access blocks a repo, state that honestly — never pretend you read a file you couldn't access.

### Step 2: Visually inspect real references (proactive, never skipped)

Before writing UI code, inspect **at least 2–3 real reference screens/sites** visually using a browser or screenshot viewer (or analyze every screenshot the user attached):

- Pick starting galleries from [references/upstream-source-map.md](./references/upstream-source-map.md) and [references/inspiration-and-assets.md](./references/inspiration-and-assets.md) (`styles.refero.design`, `affectui.com`, `boardui.com`, `recent.design`, `mobbin.com`, `reactbits.dev`, `navbar.gallery`, `60fps.design`).
- **Novel app rule:** if the project is unusual and our catalog lacks a close match (specialized Tauri/Electron tool, IDE, workstation, DAW, CAD, etc.), **search GitHub and the web proactively** for real high-craft products in that category and visually inspect at least 2 real demos or screenshots.
- Write down concrete visual notes (not vague adjectives): layout proportions, panel collapse behavior, typography scale, border/surface opacity, control style (switches, steppers, tabs), accent restraint, and motion feel.

### Step 3: Lock the 5-line design contract

Write five concrete decisions tied directly to the user's domain and your Step 2 visual notes (never invent fake metrics, partner logos, or claims):

- **Audience & job:** who uses it and the single primary action.
- **Operating mode:** `Operate` (desktop app, IDE, dashboard, Settings), `Read` (docs/editorial), `Persuade` (landing/pricing), or `Experience` (portfolio/showcase).
- **Substrate, glass/depth & accent:** exact background, elevated surface, hairline border, primary/muted ink, and one restrained accent (plus clear rule on when warning/error colors may appear).
- **Typography pair:** up to 2 font families + optional mono for code/`tabular-nums` data. Never default blindly to `Inter`/`Roboto`/`Arial` on expressive sites.
- **Structural rhythm & panel behavior:** concrete layout anatomy (e.g., collapsible inspector rails for empty launch states, left-rail Settings modal, or asymmetric marketing hero) — never recycle `centered hero -> 3 identical cards -> CTA -> footer`.

See a worked example in [examples/design-contract.md](./examples/design-contract.md).

### Step 4: Load targeted references & choose real UI primitives

Read the guides needed for the task:

- Named aesthetics (`glassmorphism`, `liquid glass`, `claymorphism`, `neumorphism`, `neobrutalism`, `Swiss/editorial`, `bento`) & `DESIGN.md` hubs: [references/aesthetic-styles.md](./references/aesthetic-styles.md)
- Anti-slop bans, `U1`–`U7` copy audit, and 9-pass refactor: [references/anti-slop.md](./references/anti-slop.md)
- Desktop apps, dashboards, Settings modals, empty states, status truthfulness, and leaked-internals ban: [references/app-and-modal-patterns.md](./references/app-and-modal-patterns.md)
- Typography, color, concentric radii, layered shadows, `a11y`, forms, hydration, and perf: [references/design-engineering.md](./references/design-engineering.md)
- Motion, easing, springs, scroll choreography, 2D/3D/video, and shaders: [references/motion-and-3d.md](./references/motion-and-3d.md)
- Complete UI library, AI-agent kit, chart, and core package matrix: [references/ui-stack-catalog.md](./references/ui-stack-catalog.md)

**Stack rule (avoiding raw ugly HTML/CSS):** Keep bundles lean by not installing *irrelevant* libraries (e.g., no 3D engine for a settings dialog), **not** by refusing real UI primitives. For interactive web and desktop apps (modals, switches, selects, popovers, drawers, tabs, toolbars, toasts), install proper accessible primitives and motion (`Tailwind CSS`, `Radix UI` / `Base UI` / `shadcn/ui`, `Lucide`, `Sonner`, `motion` or `transitions.dev`; add `affectUI`, `BoardUI`, `EvilCharts`, or `dnd-kit` when relevant). Do not hand-roll raw `<input type="checkbox">`, raw `<input type="number">` + `"Update"` buttons, or clunky unstyled CSS modals.

### Step 5: Build hero/focus stage, controls & real states

1. Build tokens (`:root` CSS variables), core layout, and the primary stage (hero on sites; focused workspace canvas with collapsed empty rails on apps) first.
2. Cover all real states beyond the happy path: **loading**, **empty**, **error**, **disabled**, **focus-visible**, and **success**.
3. Give each entity/provider truthful, distinct status text and actions (never slap one lazy badge like `"Key / command missing"` on both API keys and CLI binaries).
4. Keep engineering internals out of user-facing copy (no `tokio::process::Command`, `(subprocess)`, raw IPC names, or internal enums).
5. Apply purposeful motion: `ease-out` / interruptible springs, sub-300ms UI transitions, `layoutId` tab/filter indicators, scroll choreography on marketing pages (`viewport={{ once: true, amount: "some" }}`), and `<MotionConfig reducedMotion="user">` / `prefers-reduced-motion`.

### Step 6: Run the 9-pass unslop cleanup + static scan

1. Run the 9 ordered cleanup passes from [references/anti-slop.md](./references/anti-slop.md) (`spacing -> color -> icons -> copy -> typography -> layout -> details -> visuals -> motion`).
2. Run the bundled static scanner as a **mechanical helper only**:

```bash
node ./scripts/slop-lint.mjs <src-dir>
```

> **Important:** `slop-lint.mjs` is pure regex. A `PASS` result does **not** prove the UI looks good — it cannot detect nested card soup, 2016 single-column Settings modals, awkward empty sidebars, bad visual hierarchy, or cheap-feeling controls. Step 7 visual review is mandatory.

### Step 7: Side-by-side redline visual verification & finish gate

Follow [references/finish-gate.md](./references/finish-gate.md) against the live rendered app (Playwright / browser / desktop screenshot across desktop, tablet, and mobile widths):

1. Capture real screenshots of the finished UI (main stage, active/populated state, empty state, and any open modals/Settings).
2. **Redline comparison:** place/compare your screenshot directly against the Step 2 reference screens. Critique honestly:
   - Does any area look like nested card soup?
   - Are there raw ugly browser checkboxes, number inputs, or stacked `"Update"` buttons?
   - Are empty rails wasting half the viewport?
   - Are warning badges overused?
   - Does typography, spacing, border opacity, and contrast hold up next to the real reference?
3. Fix every blocking and major defect in a batched pass, **re-capture screenshots**, and re-verify before reporting done.

## Delivery report rule

Always end with concrete evidence:
1. Upstream files read & reference URLs visually inspected (or state plainly if blocked).
2. 5-line design contract and chosen UI/motion stack.
3. Files changed.
4. `slop-lint.mjs` result (explicitly noting it is mechanical only).
5. Visual redline summary (viewports + states/modals checked, concrete defects fixed after screenshot review, and any remaining gaps).
