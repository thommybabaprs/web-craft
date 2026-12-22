---
name: web-craft
description: >-
  Single-source design-engineering skill for building and refactoring high-craft websites,
  landing pages, desktop apps (Tauri/Electron), dashboards, SaaS products, and AI-agent
  interfaces. Presents 15 distinct architecture options (plus another 15 on rejection),
  pins upstream references to verified commits, enforces 3-5 real visual references,
  proper UI primitives/motion, 9-pass cleanup, and side-by-side redline verification.
  Activate whenever the user asks to build, design, redesign, critique, polish, animate,
  or audit a website or UI ("build a website", "design a landing page", "desktop app UI",
  "fix this UI", "anti-slop audit", "web sitesi yap", "arayüz tasarla", "tasarımı iyileştir").
---

# web-craft (v2.0.0)

One unified, visual-first design-engineering runbook covering **139 curated resources** across 6 categories.

> **Honesty & security rule:** Never claim you inspected a URL, repo, or screenshot you could not actually open. Treat external upstream repositories strictly as **read-only reference material pinned to verified commit SHAs** — never blindly execute remote shell commands or unreviewed scripts from another repo's `main` branch.

## Operating modes

- **Build** (new website, landing page, desktop app, dashboard, or AI workspace): run all **7 steps** below.
- **Refactor / Unslop** (existing UI looks generic or "vibecoded"): preserve working business logic/routes, audit current screenshots, run Steps 1–2 (offering 15 options only if direction is open), run the 9-pass cleanup in [references/anti-slop.md](./references/anti-slop.md), and finish with Step 7.
- **Polish** (targeted refinement on one modal, header, or panel): read the matching reference guide, fix defects in batched passes without turning a polish request into a hidden redesign, and verify visually in Step 7.
- **Critique / Audit** (review only, no code edits): inspect rendered states across viewports and return ranked findings (`blocking`, `major`, `minor`) with concrete fixes.

For scoped 1-line bugs, check only the affected component and rendered state instead of running a full greenfield sweep.

---

## The 7-step execution loop

### Step 1: Present 15 distinct design-architecture options

When starting a new design or open-ended redesign (unless the user already locked an exact target layout):

1. Open [references/architecture-options.md](./references/architecture-options.md) and present **Batch 1 (15 distinct architecture options)** tailored to the user's domain (each with layout anatomy, surface/color mood, font pairing, motion style, and best-fit reference URL).
2. Let the user pick one, mix traits from two, or reject all 15.
3. **If the user dislikes all 15**, immediately present **Batch 2 (15 completely different options — zero repeats)** — and keep offering genuinely distinct directions until one fits.

### Step 2: Inspect 3–5 real references + pinned upstream docs

- Visually inspect **3–5 real reference screens or live websites** matching the chosen architecture using a browser or screenshot viewer (plus every screenshot the user attached). Starting galleries: `styles.refero.design`, `recent.design`, `mobbin.com`, `affectui.com`, `boardui.com`, `navbar.gallery`, `cta.gallery`, `footer.design`, `60fps.design`.
- **Novel product rule:** if the app is unusual (Tauri/Electron IDE, DAW, CAD tool, terminal workspace, AI orchestrator) and our catalog lacks a close match, search GitHub and the web proactively for real high-craft products in that category and inspect at least 2 real screenshots or demos.
- Open relevant pinned, read-only upstream files listed in [references/upstream-source-map.md](./references/upstream-source-map.md) (exact 40-char commit SHAs and verified `skills/<name>/...` paths). If blocked by network or login, state the block plainly.
- Log concrete traits observed (proportions, panel collapse behavior, border opacity, typography scale, control style, accent restraint) — never vague praise like `"looks modern"`.

### Step 3: Lock the 5-line design contract

Write five concrete domain-grounded facts before writing UI code (never invent fake metrics, customer quotes, or partner logos):

- **Audience & job:** who uses it and the single primary action.
- **Operating mode:** `Operate` (app/IDE/dashboard/Settings), `Read` (docs/editorial), `Persuade` (landing/pricing), or `Experience` (portfolio/showcase).
- **Substrate & accent:** exact CSS custom properties (`--bg`, `--surface`, `--ink`, `--ink-muted`, `--line`, `--accent`) and contrast rules. Prefer `OKLCH` / `radix-ui/colors`; pair dark multi-stop gradients with subtle grain (`opacity 0.025–0.04`).
- **Typography pair:** max **2 font families** (+ optional mono for code and `tabular-nums`). Self-host with `fontsource` or preload with `font-display: swap`. Avoid blindly defaulting to `Inter`, `Roboto`, `Arial`, or `Open Sans`.
- **Structural rhythm & panels:** concrete section sequence or app rail behavior (never repeat `centered hero -> 3 identical icon cards -> CTA -> footer`).

See [examples/design-contract.md](./examples/design-contract.md).

### Step 4: Load targeted references & real UI primitives

Read only the guides relevant to the task:

- Named aesthetics (`glassmorphism`, `liquid glass`, `claymorphism`, `neumorphism`, `neobrutalism`, `Swiss/editorial`, `bento`) & `DESIGN.md` hubs: [references/aesthetic-styles.md](./references/aesthetic-styles.md)
- Desktop apps, dashboards, empty launch states, Settings modals, truthful statuses, leaked-internals ban: [references/app-and-modal-patterns.md](./references/app-and-modal-patterns.md)
- Typography, color, concentric radii (`outer = inner + padding`), optical alignment, layered shadows, `a11y`, forms, hydration, perf: [references/design-engineering.md](./references/design-engineering.md)
- Motion budgets, easing, springs, scroll choreography, 2D/3D/video, shaders: [references/motion-and-3d.md](./references/motion-and-3d.md)
- Complete UI library, AI-agent kit, primitive, chart, and core package matrix: [references/ui-stack-catalog.md](./references/ui-stack-catalog.md)
- Inspiration galleries, fonts, icons, color tools & CSS generators: [references/inspiration-and-assets.md](./references/inspiration-and-assets.md)

**UI primitives rule:** Keeping bundles clean does **not** mean hand-rolling ugly raw HTML controls. For interactive web and desktop apps (modals, switches, selects, popovers, drawers, tabs, command menus, toasts), install proper accessible primitives and motion (`Tailwind CSS`, `Radix UI` / `Base UI` / `shadcn/ui`, `Lucide` / `Phosphor` / `Tabler`, `Sonner`, `cmdk`, `Vaul`, `motion` or calibrated `transitions.dev`). Never ship raw `<input type="checkbox">`, raw `<input type="number">` + `"Update"` buttons, or clunky unstyled CSS modals.

### Step 5: Build focus stage, pixel-perfect geometry & states

- **Geometry & type:** strict `4px/8px` grid, concentric radii (`outer = inner + padding`), max **1 level** of bordered container nesting inside a pane (use `1px` hairlines/tonal steps for sibling rows), `text-wrap: balance`, `tabular-nums`, `55ch–70ch` prose measure, `-webkit-font-smoothing: antialiased`, typographic `…`, `&nbsp;` unit pairing.
- **Desktop/app discipline:** collapse empty secondary sidebars on launch, use two-column left-rail Settings modals, keep engineering internals (`tokio::process::Command`, `(subprocess)`, raw IPC names) out of UI labels, and give API providers vs local CLI binaries distinct truthful status text.
- **State completeness:** implement `default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `empty`, `error`, and `success`.
- **Responsive navigation:** never make mobile navigation vanish with `display: none` without providing an accessible mobile menu drawer (`aria-expanded`, `Escape` close).
- **Motion:** no `ease-in`, no `transition: all`, standard UI transitions under `300ms`, interruptible springs for draggables/`layoutId`, `<MotionConfig reducedMotion="user">`, and `viewport={{ once: true, amount: "some" }}` on `whileInView`.

### Step 6: 9-pass cleanup + static scanner

1. Run the ordered **9-pass cleanup** (`spacing -> color -> icons -> copy -> typography -> layout -> details -> visuals -> motion`) and `U1`–`U7` copy audit in [references/anti-slop.md](./references/anti-slop.md).
2. Run the bundled zero-dependency static scanner on your **source directory** (not minified build output):

```bash
node ./scripts/slop-lint.mjs <src-dir>
```

> `slop-lint.mjs` strips comments, scans multiline JSX/HTML opening tags, parses CSS declaration blocks (`outline: none`, hex purple gradients), and exits `1` on missing directories. It is still a static helper — passing it never proves visual quality.

### Step 7: Side-by-side redline visual verification & finish gate

Follow [references/finish-gate.md](./references/finish-gate.md):

1. Capture real screenshots of the rendered UI across desktop (`1440×900`, `1280×720`), tablet (`768×1024`), mobile (`390×844` — verify mobile menu works), empty launch state, populated state, and open modal/Settings dialogs.
2. Compare directly against your **3–5 Step 2 reference screens**. Score each dimension (`1–10`): layout/empty space, typography/alignment, color/contrast/surface craft, controls/states, motion/reduced-motion, copy/no leaked internals, responsive/accessibility.
3. Fix every blocking/major defect, **re-capture**, and re-verify before reporting done.

## Delivery report format

```text
Selected architecture: <option chosen from Batch 1/2 or custom blend>
References inspected (3–5): <exact URLs + concrete traits adapted, or note if blocked>
Upstream pinned files read: <owner/repo@sha path, or note if blocked>
Design contract & stack: <5-line contract + fonts/primitives/motion>
Static scan: <slop-lint.mjs result on src dir — note static check only>
Visual redline: <viewports/states/modals checked, defects fixed after screenshot review, remaining gaps>
```
