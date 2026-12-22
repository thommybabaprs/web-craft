# Changelog

All notable changes to `web-craft` are documented here.

## v2.0.0 — 2026-12-22

Breaking restructure and audit fixes addressing every flaw caught in real-world review:

- **Standalone skill folder (`skills/web-craft/`):** Moved `SKILL.md`, `references/`, `scripts/`, and `examples/` out of the repo root so `npx skills add thommybabaprs/web-craft --skill web-craft` installs only the lean skill package (~110 KB) instead of pulling `site/`, `docs/`, and screenshots.
- **Unified single `SKILL.md` (merged `MANDATORY.md`):** Eliminated duplicate/conflicting reference counts (`2–3` vs `30–40`). Standardized on **7 steps**, **15+15 architecture options**, and **3–5 real visual references**.
- **30 design-architecture options (`skills/web-craft/references/architecture-options.md`):** Agents present Batch 1 (15 distinct architectures) before building and switch to Batch 2 (15 completely different options) if rejected.
- **Commit-pinned upstream map:** Verified exact 40-char commit SHAs and real `skills/<name>/...` paths for all 14 referenced upstream repos via GitHub API, marked strictly read-only.
- **Upgraded `slop-lint` (`scan-core.mjs` + `slop-lint.mjs`) & unit tests (`tests/slop-lint.test.mjs`):** Properly strips comments, parses multiline JSX/HTML opening tags (`<div\n onClick>`), parses CSS declaration blocks (`outline: none` / `outline: 0`, hex purple/indigo gradients `SLOP-03`), exits `1` on missing directories or zero matching files, and ships 9 `node:test` assertions.
- **Non-destructive installers (`install.ps1`, `install.sh`):** Back up existing installations to a timestamped sibling directory and update only managed skill paths, preserving custom user notes unless `--force` / `-Force` is passed.
- **Site aligned with its own rules (`site/` → `docs/`):** Switched to flat architectural dark zinc (removed indigo glow blobs, heavy everywhere-glassmorphism, and gradient headline text), added an accessible mobile navigation menu drawer (`aria-expanded`, `Escape` close), and replaced hardcoded comparison counts with live `scanText()` evaluation. Added `examples/benchmark-protocol.md` for honest repeatable A/B testing.
- **Consistent scripts & counts:** Fixed root `package.json` `check` and `lint:self` scripts (now scanning `site/src --strict`, never minified `docs/`), aligned all docs to **139 resources** and **7 steps**.

## v1.6.0 — 2026-12-21

- Added `MANDATORY.md` at the repo root and wired it as the required first read in `SKILL.md`, `install.ps1`, `install.sh`, `package.json`, and GitHub Actions CI.
- Covers deep upstream source-repository inspection across the 139-resource index, mandatory 30–40 real website/screen reference sweep with an inspection ledger, novel-app GitHub/web search rules, pixel-perfect geometry/typography/OKLCH/APCA contrast math, desktop app/modal/control standards, motion choreography, `U1`–`U7` copy rules, 9-pass cleanup, side-by-side redline scoring (`1–10`), honesty rules, and the mandatory completion report.

## v1.5.0 — 2026-12-21

Expanded from 91 to **139 curated resources** and added a dedicated aesthetic styles guide:

- **New guide:** `references/aesthetic-styles.md` mapping Linear dark glass, liquid glass / glassmorphism, warm paper editorial / Swiss, neobrutalism, industrial brutalist, claymorphism, neumorphism, mesh/aurora gradients, and bento grids with tokens, guardrails, and matching repos/generators.
- **`DESIGN.md` & aesthetic-named skill hubs:** Added `VoltAgent/awesome-design-md`, `VoltAgent/awesome-claude-design`, `bergside/awesome-design-skills`, `typeui.sh`, `awesome-shadcn-ui`, `awesome-design-systems`, `awesome-design`, `ekmas/neobrutalism-components`, `ObaidQatan/liquid-glass-component-library`, `KhushangSingh/Glasio-UI`, and `lorelum/lumen-ui`.
- **UI primitives & AI blocks:** Added `assistant-ui`, `prompt-kit`, `cmdk`, `Vaul`, `NumberFlow`, `Base UI`, `React Spectrum / Aria`, `Coss UI (ex-Origin UI)`, `Kokonut UI`, `HextaUI`, `Tailark`, and `Skiper UI`.
- **Motion, scroll, shaders & 3D:** Added `Lenis`, `Satus`, `AutoAnimate`, `GSAP`, `Theatre.js`, `Rive Web Runtime`, `Paper Shaders`, and `drei (pmndrs)`.
- **Typography, icons, color & CSS generators:** Added `Geist Font`, `Fontsource`, `Fontshare`, `UNCUT`, `Velvetyne`, `Phosphor Icons`, `Tabler Icons`, `Iconify`, `svgl`, `Radix Colors`, `okcolor`, `ui.glass`, `neumorphism.io`, `clay.css`, `meshgradient.com`, `fffuel`, and `Haikei`.
- Updated `site/` (new `Styles & DESIGN.md` filter tab + 139 rows), `SKILL.md`, `references/upstream-source-map.md`, `README.md`, and `README.tr.md`.

## v1.4.0 — 2026-12-21

Real-world dogfooding fixes from building a Tauri + React desktop AI coding app (`switchboard`):

- **Mandatory upstream reads:** Added `references/upstream-source-map.md` mapping exact upstream repo files (`Leonxlnx/taste-skill`, `heydamir/unslop`, `pbakaus/impeccable`, `emilkowalski/skills`, `jakubkrehel/make-interfaces-feel-better`, `vercel-labs/web-interface-guidelines`, `Nutlope/hallmark`, `flohoeller/affectui`, `Leonxlnx/tastecode`) to read before coding instead of relying on summaries alone.
- **Mandatory visual inspection & redline gate:** `SKILL.md` now enforces a 7-step loop requiring proactive visual inspection of 2–3 real reference screens (plus proactive GitHub/web search for novel app categories) before designing, and side-by-side redline screenshot verification after building.
- **Desktop app & modal patterns:** Added `references/app-and-modal-patterns.md` covering empty launch states (no twin giant empty sidebars), two-column Settings modals, custom toggle switches and live steppers, truthful distinct provider status labels, and banning leaked implementation internals (`tokio::process::Command`, `(subprocess)`).
- **Stronger UI primitive guidance:** Clarified that "lightest stack" never means hand-rolling ugly raw HTML controls or skipping `Tailwind CSS` / `Radix UI` / `shadcn/ui` / `motion` for interactive web and desktop apps.
- **Honest `slop-lint.mjs`:** Added `APP-01`, `APP-02`, `COPY-04`, and `COPY-05` warnings and an explicit disclaimer that regex checks never verify visual craft.
- Updated `references/anti-slop.md`, `references/design-engineering.md`, `references/finish-gate.md`, and live site (`site/` → `docs/`).

## v1.3.1 — 2026-12-21

- Turned the 91-resource catalog into a fixed-height frosted glass scroll panel with sticky table header, custom dark scrollbar, `Rows`/`Cards` toggle, and `Expand all` control.
- Added geometric folded-prism `web-craft` logo mark (`assets/logo.svg`, `site/public/favicon.svg`) across navbar, footer, favicon, and both READMEs.

## v1.3.0 — 2026-12-21

- Added React 19 + Vite + `motion` v12 showcase app under `site/` compiling directly into `docs/` for zero-config GitHub Pages hosting.
- Added scroll choreography and motion design across the live site: spring `scaleX` top scroll rail, `useScroll`/`useTransform` ambient aura parallax, scroll-scaled `kuzvio.vercel.app` showcase frame, shared `layoutId` install tabs and category pills, `AnimatePresence` linter/command transitions, and staggered `whileInView` glass cards (`viewport={{ once: true, amount: "some" }}`).
- Wrapped the app root in `<MotionConfig reducedMotion="user">`.
- Updated `SKILL.md` and `references/motion-and-3d.md` with scroll choreography and React Motion standards so future `web-craft` builds apply them automatically.

## v1.2.0 — 2026-12-21

- Built live GitHub Pages site (`docs/`) using `web-craft`'s own rules: `Space Grotesk` + `Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono`, live HTML/CSS Before vs After showcase, interactive `slop-lint` playground, and searchable/filterable 91-resource table.
- Replaced all crude hand-coded SVGs (`before-after.svg`, `workflow.svg`, `stack-map.svg`) with real Chrome-rendered PNG captures (`preview-hero.png`, `preview-compare.png`, `preview-pipeline.png`, `preview-playground.png`).
- Verified `node scripts/slop-lint.mjs docs --strict` passes with 0 errors and 0 warnings.
- Upgraded `install.ps1` and `install.sh` to support zero-clone one-line installs (`irm | iex` and `curl | bash`).
- Added `package.json` (`web-craft-skill`) with `slop-lint` binary entry for npm publishing readiness.

## v1.1.0 — 2026-12-21

- Added `scripts/slop-lint.mjs`, a zero-dependency static scanner checking UI code for motion, accessibility, copy, font, and gradient clichés (`MOTION-01`–`04`, `A11Y-01`–`03`, `SLOP-01`–`02`, `COPY-01`–`03`, `FONT-01`).
- Added `assets/before-after.svg` visual showcase comparing default AI output against `web-craft` output.
- Added `assets/stack-map.svg` mapping project types to recommended UI, motion, and verification stacks.
- Added `examples/design-contract.md` showing a completed 5-line design contract.
- Added `CONTRIBUTING.md`, `CHANGELOG.md`, and resource issue template.
- Updated `install.ps1` and `install.sh` to copy `scripts/` and `examples/` alongside `SKILL.md` and `references/`.
- Upgraded `README.md` and `README.tr.md` with visual previews, prompt recipes, `slop-lint` usage, and collapsible quick-browse tables.

## v1.0.0 — 2026-12-21

- Initial release with `SKILL.md`, 6 modular reference guides covering 91 curated resources, `assets/banner.jpg`, `assets/workflow.svg`, Windows/Unix installers, bilingual READMEs, and MIT license.
