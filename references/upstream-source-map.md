# Upstream source map (mandatory reads)

`web-craft` is an orchestrator, **not** a substitute for reading real upstream design skills and examples. Before designing or refactoring, open the matching upstream files directly (via web fetch, browser, `gh api`, or local clone if available) — never rely only on short summaries.

## 1. Which upstream repo files to open by task

| Task | Upstream repo | Files / areas to read first | What you must extract |
|---|---|---|---|
| New landing page, editorial site, or distinctive brand UI | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `SKILL.md` and `references/` (layout variance, type stacks, substrates, `gate.mjs` checks) | Specific font pair, substrate palette, layout sequence, and browser checks |
| Refactoring or cleaning up an existing / vibecoded UI | [heydamir/unslop](https://github.com/heydamir/unslop) | `SKILL.md`, `references/signs.md`, and `refs/` examples | Concrete slop tells in the current screen, 5-line direction, ordered 9-pass sequence |
| Critique, polish, or systematic UI defect audit | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `SKILL.md` and matching `reference/<command>.md` (`critique`, `polish`, `bolder`, etc.) | Rubric scoring criteria and non-destructive polish scope |
| Motion, transitions, drawers, springs, and gestures | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `animate`, `review-animations`, and `STANDARDS.md` | Exact curves, sub-300ms budgets, origin accuracy, and drag-release physics |
| Micro-details (radii, shadows, optical alignment, type) | [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | `SKILL.md` | Concentric border-radius checks, transparent shadow recipes, font smoothing |
| Forms, accessibility, keyboard nav, hydration, perf | [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | `command.md` | Concrete `a11y`, focus, form typing, paste, and hydration rules |
| Copy, dashboard, chart, and AI-tell stripping | [felipebasurto/unslop-ui](https://github.com/felipebasurto/unslop-ui) & [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | `SKILL.md` and rule modules | `U1`–`U7` subtractive copy checks and delivery-gate format |
| Multi-page structural variety (avoiding clone layouts) | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | `SKILL.md`, `macrostructures.md`, `gates.md` | Distinct structural macro-sequence and floor/reflex gates |
| AI coding desktop app, agent workspace, or IDE chrome | [flohoeller/affectui](https://github.com/flohoeller/affectui) & [Leonxlnx/tastecode](https://github.com/Leonxlnx/tastecode) | Component source files (`.tsx`) and UI layout screenshots | Agent trees, tool call rows, trace waterfalls, composer geometry, workspace chrome |
| 3D, shaders, WebGL, or rendered film | [Leonxlnx/cook](https://github.com/Leonxlnx/cook) & [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | `SKILL.md` and comparison scripts | Long visual iteration loop and side-by-side frame diffing |
| Editorial SVG/HTML architecture diagrams | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | `SKILL.md` and style files | 4px grid, 1px rules, max 10px radius, zero shadow bloat |
| Brand-caliber `DESIGN.md` systems (Linear, Stripe, Vercel, Raycast, Notion) | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) & [VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) | Matching brand's `DESIGN.md` + `preview*.html` | Real luminance ladder, hairline opacity, radius scale, type hierarchy |
| Named aesthetic packs (glassmorphism, claymorphism, editorial, brutalist, Swiss) | [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) & [typeui.sh](https://typeui.sh) | Matching style `SKILL.md` / `DESIGN.md` | Surface blur/shadow rules, contrast floors, style-specific components |

> If direct GitHub access is blocked or unavailable in your environment, state that explicitly in your plan/report — do not pretend you read upstream files you could not open.

## 2. Which real reference sites to visually inspect

Open at least **2–3 actual pages/screens** (with a browser or screenshot viewer) before writing UI code, and record concrete visual observations (layout ratio, sidebar behavior, control style, border opacity, typography scale, spacing density, active state treatment):

| Project type | Start here |
|---|---|
| SaaS / dark glass / modern product sites | `https://styles.refero.design/`, `https://recent.design/`, `https://on.design/` |
| AI agent interfaces / coding apps / traces | `https://affectui.com/`, `https://boardui.com/`, `https://kobra.systems/`, `https://github.com/Leonxlnx/tastecode` |
| Dense dashboards / real app flows / Settings modals | `https://mobbin.com/`, `https://styles.refero.design/`, `https://boardui.com/` |
| Expressive landing pages / heroes / motion | `https://reactbits.dev/`, `https://scrolltide.co/`, `https://motionin.design/`, `https://60fps.design/` |
| Specific sections (header, CTA, footer) | `https://www.navbar.gallery/`, `https://www.cta.gallery/`, `https://www.footer.design/` |

## 3. Novel app rule (when the catalog has no close match)

If the user's app is unusual (e.g., a specialized desktop IDE, audio DAW, CAD tool, terminal multiplexer, Tauri AI coding app, or domain workstation) and the catalog above lacks an exact visual match:

1. **Search GitHub and the web proactively** for high-craft real open-source products or design showcases in that exact category (examples: Linear, Raycast, Zed, Cursor, Warp, Ghostty, Blender/Figma chrome, open-source Tauri/Electron apps).
2. Inspect at least **2 real screenshots or live demos** from what you found.
3. Write down **3–5 concrete design traits you are borrowing and adapting** (never blindly clone brand assets or logos — adapt proportions, hierarchy, panel behavior, and control craft).
4. Record the exact URLs you inspected in your final delivery report.
