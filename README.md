<div align="center">

<img src="./assets/banner.jpg" alt="web-craft banner" width="100%" />

<br />

# web-craft

**One modular skill for building high-craft websites, SaaS dashboards, AI-agent UIs, and landing pages without generic AI-slop templates.**

<p>
  <a href="https://github.com/thommybabaprs/web-craft/releases"><img src="https://img.shields.io/badge/release-v1.1.0-FF4D1A?style=flat-square&labelColor=0A0A0C" alt="Release v1.1.0" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-111115?style=flat-square&labelColor=0A0A0C" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/resources-91%20curated-F4F4F0?style=flat-square&labelColor=0A0A0C" alt="91 curated resources" />
  <img src="https://img.shields.io/badge/slop--lint-zero%20deps-22C55E?style=flat-square&labelColor=0A0A0C" alt="Zero-dependency linter" />
  <img src="https://img.shields.io/badge/agents-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Codex-111115?style=flat-square&labelColor=0A0A0C" alt="Supported agents" />
</p>

[English](./README.md) · [Türkçe](./README.tr.md) · [SKILL.md](./SKILL.md) · [Example Contract](./examples/design-contract.md) · [Contributing](./CONTRIBUTING.md)

</div>

---

## Before & After

Left unguided, coding agents repeat the same template: purple radial glow, floating eyebrow pill, gradient headline, `01 //` numbering, and three identical cards. `web-craft` replaces that reflex with domain-grounded direction, concentric geometry, restrained accents, and a runnable lint gate.

<p align="center">
  <img src="./assets/before-after.svg" alt="Comparison between default AI slop output and web-craft output" width="100%" />
</p>

---

## Execution Pipeline

`web-craft` uses **progressive disclosure**. `SKILL.md` stays short and directs the agent to read only the reference file required for the active task instead of dumping 91 sites into context every turn.

<p align="center">
  <img src="./assets/workflow.svg" alt="web-craft 6-step execution pipeline" width="100%" />
</p>

---

## Quick install

### One command (skills CLI)

```bash
npx skills add thommybabaprs/web-craft
```

### Windows (PowerShell)

```powershell
git clone https://github.com/thommybabaprs/web-craft.git; cd web-craft; .\install.ps1
```

Optional targets: `-Target antigravity` (default), `-Target claude`, `-Target cursor`, `-Target codex`, `-Target project` (`.agents/skills/web-craft`).

### macOS / Linux (Bash)

```bash
git clone https://github.com/thommybabaprs/web-craft.git && cd web-craft && bash ./install.sh
```

Optional targets: `--target antigravity` (default), `--target claude`, `--target cursor`, `--target codex`, `--target project`.

---

## Stack selection matrix

<p align="center">
  <img src="./assets/stack-map.svg" alt="web-craft stack selection matrix by project type" width="100%" />
</p>

---

## Prompt recipes

Call `web-craft` in English or Turkish — it chooses the right mode automatically.

| Mode | Example prompt | What happens |
|---|---|---|
| **Build** | `"Use web-craft to build a landing page for an invoice reconciliation SaaS. Light editorial look."` | Writes a 5-line design contract, picks fonts/palette/stack, builds hero + states, runs `slop-lint.mjs` and browser checks |
| **Refactor / Unslop** | `"Run web-craft unslop on src/components — it looks generic and vibecoded."` | Audits clichés, sets a 5-line domain direction, runs the 9-pass cleanup (spacing → color → icons → copy → type → layout → details → visuals → motion) |
| **Polish** | `"Use web-craft polish on the pricing section without redesigning the brand."` | Fixes alignment, concentric radii, contrast, states, and motion in batched passes while preserving the existing look |
| **Critique / Audit** | `"Audit localhost:3000 with web-craft and list every defect by severity."` | Inspects code + rendered viewports (`390`, `768`, `1280`, `1440`) and returns ranked findings with exact fixes |

---

## Built-in static scanner (`scripts/slop-lint.mjs`)

Zero dependencies. Runs anywhere Node.js is installed — locally, by your agent in Step 5, or in CI.

```bash
# Scan a project directory
node ./scripts/slop-lint.mjs src

# Treat warnings as failures (strict CI mode)
node ./scripts/slop-lint.mjs src --strict
```

Checks included:

- `MOTION-01`–`04` — bans `ease-in` on UI transitions, `transition: all`, slow `>=500ms` transitions, and missing `prefers-reduced-motion`
- `A11Y-01`–`03` — catches `outline-none` without `focus-visible`, `div`/`span` `onClick`, and blocked `onPaste`
- `SLOP-01`–`02` — flags default purple/indigo gradients and colored glow shadows
- `COPY-01`–`03` — flags `lorem ipsum`, decorative `01 //` numbering, and ASCII `...` instead of `…`
- `FONT-01` — flags `Inter`, `Roboto`, `Arial`, or `Open Sans` defaults

---

## What's inside (91 curated resources)

<details>
<summary><strong>Browse category breakdown</strong></summary>

| Category | Count | Key highlights | Reference |
|---|---:|---|---|
| UI libraries, charts & core tools | 28 | `shadcn/ui`, `Radix UI`, `Tailwind CSS`, `Lucide`, `Sonner`, `dnd-kit`, `Recharts`, `EvilCharts`, `affectUI`, `BoardUI`, `Kobra`, `Magic UI`, `React Bits`, `Motion Primitives`, `Cult UI`, `Animate UI`, `Arc UI`, `beUI`, `transitions.dev`, `Bencho`, `21st.dev`, `Aceternity UI`, `HorizonX`, `Penpot`, `Storybook`, `Playwright` | [ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| AI design skills & anti-slop repos | 21 | `impeccable`, `taste-skill`, `emilkowalski/skills`, `make-interfaces-feel-better`, `vercel-labs/web-interface-guidelines`, `hallmark`, `ui-ux-pro-max-skill`, `open-design`, `diagram-design`, `archify`, `unslop`, `anti-slop`, `unslop-ui`, `thinkui`, `uizze` | [ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| Motion, 2D/3D, video & shaders | 19 | `motion`, `anime` v4, `Remotion` + skills, `lottie-web`, `Manim`, `Motion Canvas`, `Konva`, `Two.js`, `gifenc`, `Shifty`, `LUME`, `TweenJS`, `ola`, `Scrolltide`, `60fps.design`, `motionin.design`, `paperanimation.ai` | [motion-and-3d.md](./references/motion-and-3d.md) |
| Real-world inspiration & flows | 15 | `Mobbin`, `styles.refero.design`, `recent.design` (ex-Godly), `posts.design`, `Landingfolio`, `Inspora`, `on.design`, `theinternetdesigns.com`, `recordmee`, `Landdding`, `Wedoflow`, `Modulify`, `Wonderlist`, `Shotreel` | [inspiration-and-assets.md](./references/inspiration-and-assets.md) |
| Section patterns & brand assets | 8 | `navbar.gallery`, `cta.gallery`, `footer.design`, `fontinlogo.com`, `logotouse.com`, `iconly.design`, `neaticons.com`, `backgrounds.supply` | [inspiration-and-assets.md](./references/inspiration-and-assets.md) |

</details>

Closed-source/paid libraries (`Kobra`, `Aceternity UI Pro`, `Mobbin Pro`, etc.) and live MCP servers are documented with licensing and pricing notes — nothing proprietary is bundled in this repo.

---

## Repository structure

```text
web-craft/
├── SKILL.md                           # Main entrypoint & 6-step orchestration
├── assets/
│   ├── banner.jpg                     # Swiss editorial hero banner
│   ├── before-after.svg               # Default AI slop vs web-craft visual comparison
│   ├── workflow.svg                   # 6-step execution pipeline diagram
│   └── stack-map.svg                  # Project-type to toolchain matrix
├── scripts/
│   └── slop-lint.mjs                  # Zero-dependency static anti-slop scanner
├── examples/
│   └── design-contract.md             # Worked 5-line design contract example
├── references/
│   ├── anti-slop.md                   # Visual bans, U1–U7 copy rules, 9-pass refactor, hard floor
│   ├── design-engineering.md          # Type, color, concentric radii, shadows, a11y, forms, perf
│   ├── motion-and-3d.md               # Easing/duration/spring rules + 19 motion/2D/3D/shader tools
│   ├── ui-stack-catalog.md            # 28 UI/chart/core packages + 21 credited skill repos
│   ├── inspiration-and-assets.md      # 15 flow/gallery sites + 8 brand/asset sites + MCP index
│   └── finish-gate.md                 # Viewport matrix, state coverage, delivery report template
├── .github/
│   └── ISSUE_TEMPLATE/add-resource.yml
├── install.ps1                        # Windows PowerShell installer
├── install.sh                         # macOS/Linux Bash installer
├── CONTRIBUTING.md
├── CHANGELOG.md
├── README.md
├── README.tr.md
└── LICENSE                            # MIT
```

---

## License & credits

[MIT](./LICENSE). Design-engineering concepts synthesize ideas from `pbakaus/impeccable`, `Leonxlnx/taste-skill`, `emilkowalski/skills`, `jakubkrehel/make-interfaces-feel-better`, `vercel-labs/web-interface-guidelines`, `Nutlope/hallmark`, `heydamir/unslop`, `miqdadbadjuber/anti-slop`, `felipebasurto/unslop-ui`, and `cathrynlavery/diagram-design`.
