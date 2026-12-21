---
name: web-craft
description: >-
  End-to-end design engineering skill for building high-craft websites, landing pages,
  dashboards, SaaS apps, and AI-agent interfaces without generic AI-slop templates.
  Activate whenever the user asks to build, design, redesign, critique, polish, animate,
  or audit a website or frontend UI ("build a website", "design a landing page",
  "fix this UI", "make it feel better", "anti-slop audit", "web sitesi yap",
  "landing page tasarla", "arayüzü iyileştir").
---

# web-craft

A modular design-engineering runbook distilled from open-source craft skills, web interface guidelines, motion engineering standards, and 91 curated UI, animation, shader, and inspiration resources.

## Operating modes

Pick the mode that matches the user's request before editing code:

1. **Build** (new website, landing page, dashboard, or app): follow Steps 1 through 6.
2. **Refactor / Unslop** (existing UI looks generic or "vibecoded"): audit first, write a 5-line domain direction, then run the 9-pass cleanup in [references/anti-slop.md](./references/anti-slop.md).
3. **Polish** (targeted refinement): preserve the existing visual world, content hierarchy, and out-of-scope behavior. Fix defects in batched passes without turning a polish request into a concealed redesign.
4. **Critique / Audit** (review only): inspect the code and rendered page against [references/finish-gate.md](./references/finish-gate.md) and return ranked findings (blocking, major, minor) with exact locations and fixes.

## Workflow (Build mode)

### Step 1: Write a 5-line design contract

Before writing components, lock down five concrete facts from the user's domain (never invent metrics, testimonials, or brand claims):

- **Audience & job:** who visits and the single primary action they came to complete.
- **Operating mode:** `Operate` (dense tool/dashboard), `Read` (docs/editorial), `Persuade` (landing/pricing), or `Experience` (portfolio/showcase).
- **Visual substrate & accent:** surface palette (background, elevated surface, ink, hairline border) plus one restrained accent color tied to the domain.
- **Typography pair:** at most two font families (one expressive display/heading face + one crisp body/UI face; optional mono for tabular data/code). Do not default blindly to Inter/Roboto/Arial for personality-driven sites.
- **Structural rhythm:** choose a macro layout sequence tailored to the job (avoid repeating `centered hero -> 3 identical icon cards -> CTA -> footer` across projects).

See a worked example in [examples/design-contract.md](./examples/design-contract.md).

### Step 2: Load only the references you need

Read the relevant reference files on demand instead of guessing:

- Anti-slop filters, copy cleanup (`U1`–`U7`), and 9-pass refactor: [references/anti-slop.md](./references/anti-slop.md)
- Typography, color palettes, concentric radii, layered shadows, layout, forms, hydration, and accessibility rules: [references/design-engineering.md](./references/design-engineering.md)
- Easing, duration budgets, springs, gestures, Canvas/SVG/3D/video, and shaders: [references/motion-and-3d.md](./references/motion-and-3d.md)
- Picking React UI libraries, AI-agent UI kits, charts, and core packages (with licenses and CLI installs): [references/ui-stack-catalog.md](./references/ui-stack-catalog.md)
- Real-world reference galleries, section patterns (`navbar`, `cta`, `footer`), fonts, logos, icons, backgrounds, and MCP servers: [references/inspiration-and-assets.md](./references/inspiration-and-assets.md)

### Step 3: Select the stack cleanly

Default to the lightest stack that solves the job:

- **Base layer:** Tailwind CSS + Radix UI + `shadcn/ui` + Lucide (sized/stroked cleanly) + Sonner. Add `floating-ui` for custom popovers/menus, `dnd-kit` for sortable lists/Kanban, `recharts` (or `EvilCharts`) for charts.
- **AI-agent products:** `affectUI` (single-file `.tsx` agent trees, traces, tool calls), `BoardUI` (dashboards + prompt composers), or `Kobra` (commercial drop-in registry).
- **Restrained product motion:** `Motion Primitives`, `Animate UI` (check Commons Clause), `transitions.dev`, or `Arc UI`.
- **Expressive marketing/hero pages:** `Magic UI`, `Aceternity UI`, `React Bits`, `Cult UI`, or shader backgrounds from `scrolltide.co`.
- **Custom 2D/3D/video:** `motion`, `anime` v4, `lottie-web`, `konva`, `two.js`, `lume`, `ola`, `shifty`, `gifenc`, `Remotion`, `Manim`, or `Motion Canvas`.

Never install heavy animation or 3D libraries just to fade in a card.

### Step 4: Build hero and states before polishing details

1. Build the navigation, hero section, and design tokens (`:root` / CSS variables) first. Verify composition, contrast, and above-the-fold framing before expanding to secondary sections.
2. Cover every real UI state beyond the happy path: **loading**, **empty**, **error**, **disabled**, **focus-visible**, and **success**.
3. Keep numbers aligned (`font-variant-numeric: tabular-nums`), keep nested radii concentric (`outer = inner + padding`), and use semantic HTML (`<button>`, `<a>`, `<label>`, `<table>`).
4. Apply purposeful scroll and interaction choreography when using React + `motion` (scroll progress bar, subtle parallax/scale on hero or showcase media, `layoutId` shared tab/filter pills, staggered `whileInView` reveals with `viewport={{ once: true, amount: "some" }}`, GPU-only `transform`/`opacity`), and respect `prefers-reduced-motion` / `<MotionConfig reducedMotion="user">` everywhere.

### Step 5: Run the anti-slop pass

1. Run the bundled static scanner on the source directory:

```bash
node ./scripts/slop-lint.mjs <src-dir>
```

2. Review the generated markup and copy against [references/anti-slop.md](./references/anti-slop.md):
- Strip decorative eyebrow spam, `01 //` numbering on unordered items, redundant subtitles, botsplaining helper copy, and fake status dots/strings.
- Replace generic purple/indigo glows, card-inside-card nesting, and uniform gray borders with intentional surface hierarchy and hairline contrast.
- Audit animations: no `ease-in` on UI transitions, standard UI transitions under `300ms`, no `transition: all`, GPU-friendly properties (`transform`, `opacity`, `clip-path`).

### Step 6: Browser verification & finish gate

Run the checklist in [references/finish-gate.md](./references/finish-gate.md) against the live rendered app (using Playwright or an available browser tool) across desktop and mobile viewports:

- Check zero horizontal overflow (`scrollWidth <= innerWidth`), zero overlapping/clipped text, zero broken images or icons, and working interactive controls.
- Check contrast ratios, keyboard tab order, visible focus rings, and form validation behavior.
- Inspect screenshots, fix every blocking or major defect in a single batched pass, and re-verify before reporting completion.

## Reporting rule

When finished, summarize:
1. Chosen direction and stack (briefly).
2. Key files created or modified.
3. Verification performed (viewports checked, states verified, remaining gaps or assumptions if no browser was available).
