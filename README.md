<div align="center">

<img src="./assets/logo.svg" alt="web-craft logo" width="52" height="52" />

# web-craft

**Standalone design-engineering skill for Antigravity, Claude Code, Cursor, and Codex — 15+15 architecture options, commit-pinned upstream references, 139 curated resources, and a tested static scanner.**

<p>
  <a href="https://github.com/thommybabaprs/web-craft/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/thommybabaprs/web-craft/validate.yml?branch=main&style=flat-square&label=CI&labelColor=0B0B0D&color=22C55E" alt="CI Status" /></a>
  <a href="https://www.npmjs.com/package/web-craft-skill"><img src="https://img.shields.io/npm/v/web-craft-skill?style=flat-square&label=npm&labelColor=0B0B0D&color=CB3837" alt="npm version" /></a>
  <a href="https://thommybabaprs.github.io/web-craft/"><img src="https://img.shields.io/badge/live%20demo-GitHub%20Pages-E4522E?style=flat-square&labelColor=0B0B0D" alt="Live Demo" /></a>
  <a href="https://github.com/thommybabaprs/web-craft/releases"><img src="https://img.shields.io/badge/release-v2.0.0-F4F4F2?style=flat-square&labelColor=0B0B0D" alt="Release v2.0.0" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-16161A?style=flat-square&labelColor=0B0B0D" alt="MIT License" /></a>
</p>

**[Live Site](https://thommybabaprs.github.io/web-craft/)** · [SKILL.md](./skills/web-craft/SKILL.md) · [30 Architectures](./skills/web-craft/references/architecture-options.md) · [Türkçe](./README.tr.md) · [Contributing](./CONTRIBUTING.md)

<br />

<a href="https://kuzvio.vercel.app/">
  <img src="./assets/showcase-kuzvio.jpg" alt="Kuzvio — real site built with web-craft" width="100%" />
</a>

<sub>Built with <code>web-craft</code> — <a href="https://kuzvio.vercel.app/">kuzvio.vercel.app</a>. See <a href="./skills/web-craft/examples/benchmark-protocol.md">benchmark-protocol.md</a> for how to run reproducible 3–5 project A/B evaluations (we do not publish fabricated benchmark scores).</sub>

</div>

---

## Install (lean standalone package)

All skill files live inside `skills/web-craft/` so installers do not pull `site/`, `docs/`, or README screenshots.

### skills CLI (recommended)

```bash
npx skills add thommybabaprs/web-craft --skill web-craft
```

### Safe zero-clone one-liners (non-destructive)

Installers create a timestamped backup and update only skill-managed paths (`SKILL.md`, `references/`, `scripts/`, `examples/`), preserving any custom notes you placed in the folder unless `--force` / `-Force` is passed.

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.ps1 | iex
```

**macOS / Linux (Bash):**

```bash
curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash
```

Supported targets (`antigravity` default): `antigravity`, `claude`, `cursor`, `codex`, `project` (`.agents/skills/web-craft`).

---

## What changed in v2.0.0

- **15+15 architecture options:** Before building, the agent presents **Batch 1 (15 distinct architectures)** from [architecture-options.md](./skills/web-craft/references/architecture-options.md). If all 15 are rejected, it offers a fresh **Batch 2 (Options 16–30)**.
- **One unified `SKILL.md`:** Merged `MANDATORY.md` into `skills/web-craft/SKILL.md` to eliminate conflicting rules (`3–5` real visual references, **7 execution steps**, consistent **139 resources**).
- **Commit-pinned read-only upstream map:** Exact verified 40-char commit SHAs and real `skills/<name>/...` paths for all 14 referenced repos in [upstream-source-map.md](./skills/web-craft/references/upstream-source-map.md).
- **Stronger tested `slop-lint`:** Comment stripping, multiline JSX/HTML tag parsing, CSS declaration block parsing (`outline: none`, hex purple/indigo gradients), exit code `1` on missing paths, shared browser/CLI engine (`scan-core.mjs`), and 9 `node:test` assertions.
- **No false `PASS` claims:** Both CI and `npm run lint:self` scan `site/src --strict` (never minified `docs/` build artifacts).
- **Site aligned with its own rules:** Flat architectural dark zinc (removed indigo glow blobs, everywhere-glassmorphism, and gradient headline text), accessible mobile navigation drawer, and live-computed comparison lint counts.

---

## Running `slop-lint` & tests

```bash
# Scan your source directory (never pass minified build output)
node ./skills/web-craft/scripts/slop-lint.mjs src --strict

# Run via npm without cloning
npx --package web-craft-skill slop-lint src

# Validate this repo and run the 9 unit tests
npm run check
npm run lint:self
```

> `slop-lint.mjs` is a zero-dependency static scanner (comment stripping + multiline tag & CSS block parsing, not a full TypeScript AST). Passing it never proves visual craft — Step 7 side-by-side redline screenshot review is still required.

---

## 139 curated resources

Browse, search, filter by category/pricing/MCP on the [live explorer](https://thommybabaprs.github.io/web-craft/#catalog) (`Rows` / `Cards` scrollable panel), or inspect the markdown files directly:

| Category | Count | Reference |
|---|---:|---|
| UI libraries, primitives, charts, AI-agent kits & core tools | 40 | [ui-stack-catalog.md](./skills/web-craft/references/ui-stack-catalog.md) |
| AI design skills & anti-slop repos | 21 | [ui-stack-catalog.md](./skills/web-craft/references/ui-stack-catalog.md) |
| Aesthetic styles & `DESIGN.md` hubs | 11 | [aesthetic-styles.md](./skills/web-craft/references/aesthetic-styles.md) |
| Motion, smooth scroll, 2D/3D, video & shader tools | 27 | [motion-and-3d.md](./skills/web-craft/references/motion-and-3d.md) |
| Real-world inspiration, flows & curation sites | 15 | [inspiration-and-assets.md](./skills/web-craft/references/inspiration-and-assets.md) |
| Section patterns, fonts, icons, color systems & CSS generators | 25 | [inspiration-and-assets.md](./skills/web-craft/references/inspiration-and-assets.md) |

---

## Repository structure

```text
web-craft/
├── skills/web-craft/                  # Standalone lean skill package (~110 KB)
│   ├── SKILL.md                       # Single source of truth (7 steps, 15+15 options, 3–5 refs)
│   ├── references/                    # 10 modular guides (incl. commit-pinned upstream map)
│   ├── scripts/
│   │   ├── scan-core.mjs              # Pure comment/tag/CSS scanner shared by CLI & browser
│   │   └── slop-lint.mjs              # CLI wrapper (exits 1 on missing/empty target)
│   └── examples/
│       ├── design-contract.md
│       └── benchmark-protocol.md
├── tests/
│   └── slop-lint.test.mjs             # 9 node:test assertions
├── site/                              # React 19 + Vite + Motion source (builds into docs/)
├── docs/                              # Built GitHub Pages bundle
├── assets/                            # Logo & kuzvio.vercel.app showcase capture
├── .github/workflows/validate.yml     # CI: bash -n, node --test, site/src --strict, 139 parity, links
├── install.ps1                        # Safe non-destructive Windows installer
├── install.sh                         # Safe non-destructive macOS/Linux installer
├── package.json
├── CONTRIBUTING.md
├── CHANGELOG.md
├── README.md
├── README.tr.md
└── LICENSE                            # MIT
```

## License

[MIT](./LICENSE). Paid third-party tools are documented with licensing and pricing notes only.
