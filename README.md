<div align="center">

<img src="./assets/logo.svg" alt="web-craft logo" width="52" height="52" />

# web-craft

**One modular skill for building high-craft websites, SaaS dashboards, AI-agent UIs, and landing pages without generic AI-slop templates.**

<p>
  <a href="https://github.com/thommybabaprs/web-craft/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/thommybabaprs/web-craft/validate.yml?branch=main&style=flat-square&label=CI&labelColor=0A0A0C&color=22C55E" alt="CI Status" /></a>
  <a href="https://www.npmjs.com/package/web-craft-skill"><img src="https://img.shields.io/npm/v/web-craft-skill?style=flat-square&label=npm&labelColor=0A0A0C&color=CB3837" alt="npm version" /></a>
  <a href="https://thommybabaprs.github.io/web-craft/"><img src="https://img.shields.io/badge/live%20demo-GitHub%20Pages-FF4D1A?style=flat-square&labelColor=0A0A0C" alt="Live Demo" /></a>
  <a href="https://github.com/thommybabaprs/web-craft/releases"><img src="https://img.shields.io/badge/release-v1.6.0-F4F4F0?style=flat-square&labelColor=0A0A0C" alt="Release v1.6.0" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-111115?style=flat-square&labelColor=0A0A0C" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/resources-139%20curated-111115?style=flat-square&labelColor=0A0A0C" alt="139 curated resources" />
  <img src="https://img.shields.io/badge/slop--lint-PASS-22C55E?style=flat-square&labelColor=0A0A0C" alt="slop-lint pass" />
</p>

**[Live Site](https://thommybabaprs.github.io/web-craft/)** · [MANDATORY.md](./MANDATORY.md) · [SKILL.md](./SKILL.md) · [Türkçe](./README.tr.md) · [Example Contract](./examples/design-contract.md) · [Contributing](./CONTRIBUTING.md)

<br />

<a href="https://kuzvio.vercel.app/">
  <img src="./assets/showcase-kuzvio.jpg" alt="Kuzvio — real site built with web-craft" width="100%" />
</a>

<sub>Built with <code>web-craft</code> — <a href="https://kuzvio.vercel.app/">kuzvio.vercel.app</a></sub>

</div>

---

## Live site & preview

Every screenshot below is captured directly in Chrome from this repo's own [GitHub Pages site](https://thommybabaprs.github.io/web-craft/) — built with `web-craft` rules and passing `node scripts/slop-lint.mjs docs --strict` with zero errors and zero warnings.

<p align="center">
  <a href="https://thommybabaprs.github.io/web-craft/">
    <img src="./assets/preview-hero.png" alt="web-craft live website hero preview" width="100%" />
  </a>
</p>

---

## Default output vs. `web-craft`

<p align="center">
  <img src="./assets/preview-compare.png" alt="Real browser-rendered comparison of default AI output vs web-craft" width="100%" />
</p>

---

## Six-step execution pipeline

`web-craft` uses **progressive disclosure**. `SKILL.md` stays concise and loads only the relevant reference file on demand instead of flooding the context window with 91 sites every turn.

<p align="center">
  <img src="./assets/preview-pipeline.png" alt="web-craft 6-step execution pipeline" width="100%" />
</p>

---

## Quick install

### skills CLI (recommended)

```bash
npx skills add thommybabaprs/web-craft
```

### Zero-clone one-liners

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.ps1 | iex
```

**macOS / Linux (Bash):**

```bash
curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash
```

Optional target for other agents (`antigravity` is default):

```bash
curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash -s -- --target claude
```

Supported targets: `antigravity`, `claude`, `cursor`, `codex`, `project` (`.agents/skills/web-craft`).

---

## Live `slop-lint` scanner

Zero dependencies. Runs in Node.js (`scripts/slop-lint.mjs`) and live in the browser at [thommybabaprs.github.io/web-craft/#playground](https://thommybabaprs.github.io/web-craft/#playground).

<p align="center">
  <img src="./assets/preview-playground.png" alt="Live slop-lint playground catching motion, accessibility, copy, and font tells" width="100%" />
</p>

```bash
node ./scripts/slop-lint.mjs src
node ./scripts/slop-lint.mjs src --strict

# Or run directly via npm without cloning
npx --package web-craft-skill slop-lint src
```

Checks: `MOTION-01`–`04` (`ease-in`, `transition: all`, `>=500ms`, `prefers-reduced-motion`), `A11Y-01`–`03` (`outline-none`, `div`/`span` `onClick`, blocked `onPaste`), `SLOP-01`–`02` (default purple/indigo gradients and glow shadows), `COPY-01`–`05` (`lorem ipsum`, `01 //`, ASCII `...`, leaked internals, lazy mixed status badges), `APP-01`–`02` (raw HTML checkboxes and number inputs), and `FONT-01` (`Inter`/`Roboto`/`Arial`/`Open Sans`).

> `slop-lint.mjs` is pure regex — a `PASS` result does **not** prove visual quality. Side-by-side screenshot redline review against real references is mandatory.

---

## Prompt recipes

| Mode | Example prompt | What happens |
|---|---|---|
| **Build** | `"Use web-craft to build a landing page for an invoice reconciliation SaaS. Light editorial look."` | Writes a 5-line design contract, picks fonts/palette/stack, builds hero + states, runs `slop-lint.mjs` and browser checks |
| **Refactor / Unslop** | `"Run web-craft unslop on src/components — it looks generic and vibecoded."` | Audits clichés, sets a 5-line domain direction, runs the 9-pass cleanup (spacing → color → icons → copy → type → layout → details → visuals → motion) |
| **Polish** | `"Use web-craft polish on the pricing section without redesigning the brand."` | Fixes alignment, concentric radii, contrast, states, and motion in batched passes while preserving the existing look |
| **Critique / Audit** | `"Audit localhost:3000 with web-craft and list every defect by severity."` | Inspects code + rendered viewports (`390`, `768`, `1280`, `1440`) and returns ranked findings with exact fixes |

---

## 139 curated resources

Browse, search, filter by category/pricing/MCP on the [live explorer](https://thommybabaprs.github.io/web-craft/#catalog), or read the markdown references directly:

| Category | Count | Reference |
|---|---:|---|
| UI libraries, primitives, charts, AI-agent kits & core tools | 40 | [references/ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| AI design skills & anti-slop repos (credits) | 21 | [references/ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| Aesthetic styles (`glassmorphism`, `claymorphism`, `neobrutalism`, etc.) & `DESIGN.md` hubs | 11 | [references/aesthetic-styles.md](./references/aesthetic-styles.md) |
| Motion, smooth scroll, 2D/3D, video & shader tools | 27 | [references/motion-and-3d.md](./references/motion-and-3d.md) |
| Real-world inspiration, flows & curation sites | 15 | [references/inspiration-and-assets.md](./references/inspiration-and-assets.md) |
| Section patterns, fonts, icons, color systems & CSS generators | 25 | [references/inspiration-and-assets.md](./references/inspiration-and-assets.md) |

---

## Repository structure

```text
web-craft/
├── SKILL.md                           # Main entrypoint & 6-step orchestration
├── site/                              # React 19 + Vite + Motion source (builds into docs/)
│   ├── src/App.jsx
│   ├── src/styles.css
│   └── src/data/resources.js
├── docs/                              # Built GitHub Pages bundle (live demo)
├── assets/
│   ├── showcase-kuzvio.jpg            # Real production site built with web-craft (kuzvio.vercel.app)
│   ├── preview-hero.png               # Real Chrome capture of live hero
│   ├── preview-compare.png            # Real Chrome capture of Before/After comparison
│   ├── preview-pipeline.png           # Real Chrome capture of 6-step pipeline
│   └── preview-playground.png         # Real Chrome capture of slop-lint playground
├── scripts/
│   └── slop-lint.mjs                  # Zero-dependency static scanner
├── examples/
│   └── design-contract.md             # Worked 5-line design contract example
├── references/                        # 6 modular progressive-disclosure guides
├── package.json                       # npm-ready metadata & slop-lint bin
├── install.ps1                        # Zero-clone Windows installer
├── install.sh                         # Zero-clone macOS/Linux installer
├── CONTRIBUTING.md
├── CHANGELOG.md
├── README.md
├── README.tr.md
└── LICENSE                            # MIT
```

## License

[MIT](./LICENSE). Paid third-party tools are documented with licensing and pricing notes only.
