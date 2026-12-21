# Changelog

All notable changes to `web-craft` are documented here.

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
