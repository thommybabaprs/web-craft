# Changelog

All notable changes to `web-craft` are documented here.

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
