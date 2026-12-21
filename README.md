<div align="center">

<img src="./assets/banner.jpg" alt="web-craft banner" width="100%" />

<br />

# web-craft

**One modular skill for building high-craft websites, SaaS dashboards, AI-agent UIs, and landing pages without generic AI-slop templates.**

<p>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-111115?style=flat-square&labelColor=0A0A0C" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/resources-91%20curated-FF4D1A?style=flat-square&labelColor=0A0A0C" alt="91 curated resources" />
  <img src="https://img.shields.io/badge/agents-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Codex-F4F4F0?style=flat-square&labelColor=0A0A0C" alt="Supported agents" />
  <img src="https://img.shields.io/badge/structure-progressive%20disclosure-111115?style=flat-square&labelColor=0A0A0C" alt="Progressive disclosure" />
</p>

[English](./README.md) · [Türkçe](./README.tr.md) · [SKILL.md](./SKILL.md) · [References](./references/)

</div>

---

## Why web-craft

Left unguided, coding agents fall back onto the same predictable layout: purple radial glow, `Inter` font, three identical icon cards, redundant subtitles, `ease-in` transitions, and missing error/empty states.

`web-craft` turns a single skill invocation into a structured design-engineering workflow. It uses **progressive disclosure** so the agent loads only the reference file it needs for the task at hand instead of stuffing 91 sites into context every turn.

<p align="center">
  <img src="./assets/workflow.svg" alt="web-craft 6-step execution pipeline" width="100%" />
</p>

---

## Quick install

### Windows (PowerShell)

```powershell
# Antigravity (global — default)
.\install.ps1

# Other agents
.\install.ps1 -Target claude
.\install.ps1 -Target cursor
.\install.ps1 -Target codex

# Current project only (.agents/skills/web-craft)
.\install.ps1 -Target project
```

### macOS / Linux (Bash)

```bash
# Antigravity (global — default)
bash ./install.sh

# Other agents
bash ./install.sh --target claude
bash ./install.sh --target cursor
bash ./install.sh --target codex

# Current project only (.agents/skills/web-craft)
bash ./install.sh --target project
```

### Install from GitHub

```bash
# Any supported agent via skills CLI
npx skills add thommybabaprs/web-craft

# Or clone and run the installer
git clone https://github.com/thommybabaprs/web-craft.git && cd web-craft && bash ./install.sh
```

PowerShell:

```powershell
git clone https://github.com/thommybabaprs/web-craft.git; cd web-craft; .\install.ps1
```

---

## What changes in practice

| Default AI output | With `web-craft` |
|---|---|
| Generic purple/indigo glow hero | Domain-grounded substrate, hairline rules, one restrained accent |
| `Inter` / `Roboto` everywhere | Intentional font pair (max 2 families + mono), `tabular-nums`, `text-wrap: balance` |
| Eyebrow spam (`INTRODUCING…`), `01 //`, echoing subtitles | `U1`–`U7` copy audit strips decorative clutter and botsplaining |
| Nested cards with mismatched corners | Concentric border radii (`outer = inner + padding`), layered shadows |
| `ease-in` lag and `transition: all` | `ease-out` / interruptible springs, sub-300ms UI budget, `prefers-reduced-motion` |
| Happy-path JSX only | Loading, empty, error, focus-visible, and disabled states built in |
| Guessed layout correctness | Browser finish gate checked at `390`, `768`, `1280`, and `1440` widths |

---

## Four operating modes

Invoke `web-craft` with plain language (English or Turkish). It picks the matching mode:

- **Build** — Design contract → reference loading → stack pick → tokens & hero first → states → anti-slop pass → browser finish gate.
- **Refactor / Unslop** — Audits an existing UI, sets a 5-line domain direction, then runs the ordered 9-pass cleanup (spacing, color, icons, copy, typography, layout, details, visuals, motion).
- **Polish** — Fixes defects in batched passes without turning a refinement request into a hidden redesign.
- **Critique / Audit** — Returns ranked findings (`blocking`, `major`, `minor`) with concrete fixes.

---

## Repository structure

```text
web-craft/
├── SKILL.md                           # Main entrypoint & 6-step orchestration
├── assets/
│   ├── banner.jpg                     # Editorial Swiss hero banner
│   └── workflow.svg                   # 6-step pipeline diagram
├── references/
│   ├── anti-slop.md                   # Visual bans, U1–U7 copy rules, 9-pass refactor, hard floor
│   ├── design-engineering.md          # Type, color, concentric radii, shadows, a11y, forms, perf
│   ├── motion-and-3d.md               # Easing/duration/spring rules + 19 motion/2D/3D/shader tools
│   ├── ui-stack-catalog.md            # 28 UI/chart/core packages + 21 credited skill repos
│   ├── inspiration-and-assets.md      # 15 flow/gallery sites + 8 brand/asset sites + MCP index
│   └── finish-gate.md                 # Viewport matrix, state coverage, delivery report template
├── install.ps1                        # Windows installer (Antigravity/Claude/Cursor/Codex/project)
├── install.sh                         # macOS/Linux installer
├── README.md                          # English documentation
├── README.tr.md                       # Turkish documentation
└── LICENSE                            # MIT License
```

---

## 91 curated resources included

| Category | Count | Reference file |
|---|---:|---|
| UI libraries, charts, AI-agent kits & core tools | 28 | [references/ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| AI design skills & anti-slop repos (credits) | 21 | [references/ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| Motion, animation, 2D/3D, video & shader tools | 19 | [references/motion-and-3d.md](./references/motion-and-3d.md) |
| Real-world inspiration, flows & curation sites | 15 | [references/inspiration-and-assets.md](./references/inspiration-and-assets.md) |
| Section patterns, typography, logos, icons & backgrounds | 8 | [references/inspiration-and-assets.md](./references/inspiration-and-assets.md) |

Paid/closed-source tools (`Kobra`, `Aceternity UI Pro`, `Mobbin Pro`, etc.) and live MCP servers are cataloged with pricing, licenses, and integration notes — they are not bundled inside this repo.

---

## Credits & inspirations

Rules in `references/` are distilled from open-source design-engineering projects including `pbakaus/impeccable`, `Leonxlnx/taste-skill`, `emilkowalski/skills`, `jakubkrehel/make-interfaces-feel-better`, `vercel-labs/web-interface-guidelines`, `Nutlope/hallmark`, `heydamir/unslop`, `miqdadbadjuber/anti-slop`, `felipebasurto/unslop-ui`, and `cathrynlavery/diagram-design`. Full links and licenses are listed in [references/ui-stack-catalog.md](./references/ui-stack-catalog.md).

## License

[MIT](./LICENSE).
