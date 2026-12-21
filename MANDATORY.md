# Mandatory execution protocol (`web-craft`)

Read this file completely at the start of every `web-craft` build, redesign, desktop app UI, dashboard, or major polish task. These rules exist because short summaries and regex lint checks alone still produce generic, cheap-looking interfaces.

> **Honesty rule:** Never claim you read a repository, opened a website, or inspected a screenshot unless you actually did so in this session. If network access, browser tools, or login walls block a resource, record the exact block and substitute accessible open-source references or ask the user.

---

## 1. Scope scaling (apply the right depth)

- **Full website, landing page, desktop app, dashboard, or redesign:** execute **every section** of this protocol in full — upstream repo reads, minimum **30–40 real reference screens/sites**, full 5-line design contract, real UI primitives/motion, 9-pass cleanup, static scan, and multi-viewport side-by-side redline screenshots.
- **Scoped single-component or minor bug fix** (e.g., adjusting one button, fixing a single spacing bug): read only the matching reference guide and inspect 2–3 relevant real examples plus the affected rendered state. Do not turn a 5-line fix into a needless redesign.

---

## 2. Deep source-repository inspection (do not stop at credits)

Do not treat [references/ui-stack-catalog.md](./references/ui-stack-catalog.md), [references/motion-and-3d.md](./references/motion-and-3d.md), or [references/aesthetic-styles.md](./references/aesthetic-styles.md) as decorative link lists. Open the actual upstream source files matching your task via [references/upstream-source-map.md](./references/upstream-source-map.md):

1. **Always check the core craft triad first:**
   - `Leonxlnx/taste-skill` — `SKILL.md` and `references/` (layout variance, banned defaults, typography stacks, substrate palettes, verification scripts)
   - `heydamir/unslop` — `SKILL.md`, `references/signs.md`, and `refs/` (exact visual slop tells, domain direction, ordered 9-pass refactor)
   - `pbakaus/impeccable` — `SKILL.md` and matching `reference/<command>.md` (`critique`, `polish`, `bolder`, etc.)
2. **Read the matching specialist repos for your project type:**
   - *Motion & interactions:* `emilkowalski/skills` (`animate`, `review-animations`, `STANDARDS.md`)
   - *Micro-details (radii, shadows, optical alignment):* `jakubkrehel/make-interfaces-feel-better` (`SKILL.md`)
   - *Accessibility, forms, keyboard nav, hydration, perf:* `vercel-labs/web-interface-guidelines` (`command.md`)
   - *Copy, dashboard & chart slop removal:* `felipebasurto/unslop-ui` and `miqdadbadjuber/anti-slop`
   - *Structural variety across sections/pages:* `Nutlope/hallmark` (`SKILL.md`, `macrostructures.md`, `gates.md`)
   - *Named styles & real brand systems:* `VoltAgent/awesome-design-md` (matching brand `DESIGN.md` + `preview*.html`), `VoltAgent/awesome-claude-design`, `bergside/awesome-design-skills`, `typeui.sh`
   - *AI coding apps, agents, desktop workspaces & IDEs:* `flohoeller/affectui` (`.tsx` component sources), `Leonxlnx/tastecode`, `assistant-ui/assistant-ui`, `ibelick/prompt-kit`, `cosscom/coss`
   - *Typography, color & icons:* `vercel/geist-font`, `fontsource/fontsource`, `fontshare.com`, `uncut.wtf`, `radix-ui/colors`, `phosphor-icons/core`, `tabler/tabler-icons`, `pheralb/svgl`
3. **Go through the 139-resource index systematically** across all relevant categories (`UI & Core`, `Design Skills`, `Styles & DESIGN.md`, `Motion & 3D`, `Inspiration`, `Patterns & Assets`). Check whether a specialized library already solves your exact widget (command palette -> `cmdk`, drawer -> `vaul`, rolling numbers -> `number-flow`, AI chat -> `assistant-ui` / `affectUI` / `BoardUI`, shaders -> `paper-design/shaders` / `scrolltide.co`, smooth scroll -> `lenis`, editorial diagrams -> `diagram-design`) before hand-coding anything from scratch.

---

## 3. Mandatory 30–40 real website & screen reference sweep

For any full website, product interface, dashboard, or redesign, visually inspect **at least 30–40 real reference screens or shipped production websites** before locking your layout (split across subagents or fast batched browser/search checks so it stays rigorous without polluting one context window).

Spread the 30–40 references across the parts you are actually building:

| Area | Minimum examples | Starting sources |
|---|---:|---|
| Full hero & above-the-fold composition | 8 | `recent.design`, `styles.refero.design`, `on.design`, `landingfolio.com`, `recordmee.com`, `inspora.design` |
| Navigation bars, pill headers & mobile drawers | 5 | `navbar.gallery`, `mobbin.com` |
| Core product workspace, dashboards, empty states & Settings modals | 8 | `mobbin.com`, `styles.refero.design`, `boardui.com`, `affectui.com`, `kobra.systems`, `VoltAgent/awesome-design-md` |
| Pricing, feature rhythm, bento layouts & visual artifacts | 6 | `landingfolio.com`, `tailark.com`, `landdding.com`, `wonderlist.design` |
| Micro-interactions, transitions, shaders & motion feel | 5 | `60fps.design`, `motionin.design`, `scrolltide.co`, `reactbits.dev`, `skiper-ui.com` |
| CTAs, footers, typography & brand asset pairings | 5 | `cta.gallery`, `footer.design`, `fontshare.com`, `uncut.wtf`, `fontinlogo.com`, `iconly.design` |

### Novel / unusual product rule

If the user's product falls outside standard marketing sites or SaaS dashboards (e.g., Tauri/Electron desktop IDE, terminal multiplexer, DAW, CAD studio, hardware controller, specialized AI orchestrator, game launcher, data workbench), **search GitHub and the web proactively** for high-craft real open-source apps and shipped products in that exact category (such as Linear, Raycast, Zed, Cursor, Warp, Ghostty, Arc, Figma, Ableton-inspired web tools) and include them inside your 30–40 reference sweep.

### Inspection ledger (record concrete facts, never vague praise)

Do not write `"looks clean and modern"`. Log exact structural observations:

```text
# | Source / URL | Category | Concrete trait observed | Adopt / Adapt / Avoid
1 | ...          | Hero     | Asymmetric 60/40 split, -0.04em display, single pill CTA, zero eyebrow | Adopt ratio
2 | ...          | Settings | 200px left category rail, hairline rows, instant toggle switches | Adopt structure
3 | ...          | Empty    | Collapsed right inspector until diff exists, centered prompt composer | Adopt behavior
...
```

Synthesize the top **5–8 structural traits** that actually belong in the user's domain — never clone another brand's copy, logo, or unique visual identity.

---

## 4. Pixel-perfect visual engineering standards

Treat every pixel, radius, hairline, and glyph as deliberate:

### Layout & geometry
- Lock spacing to a strict **`4px` / `8px` grid** (`4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128`). Never sprinkle random magic values (`13px`, `27px`, `38px`) without optical justification.
- Enforce **concentric border radii** on every nested frame: `outerRadius = innerRadius + padding`. (Example: `8px` inner frame + `8px` padding -> `16px` outer shell.)
- Vary vertical section density intentionally (pair calm spacious narrative bands with crisp dense proof/data bands) so the page has pacing instead of monotonous identical gaps.
- Maintain **optical alignment**, not only bounding-box math: nudge play triangles slightly right inside circular buttons, match icon baseline height to adjacent text cap-height, and give icon+text buttons slightly tighter padding on the icon side.
- Ban **box-in-box soup**: max **1 level** of bordered rounded container inside a main pane. Separate sibling rows with `1px` hairlines (`border-b`) or subtle tonal surface steps.

### Typography perfection
- Limit each product to **2 font families max** (plus optional monospace for code, shortcuts, IDs, and aligned data). Never default blindly to `Inter`, `Roboto`, `Arial`, or `Open Sans` when crafting a distinct identity.
- Self-host fonts when possible via `fontsource` or preload critical fonts with `font-display: swap` and `<link rel="preconnect">`.
- Tune tracking intentionally: display headings tight (`-0.025em` to `-0.045em`), body neutral (`0` to `-0.005em`), uppercase semantic micro-labels open (`+0.06em` to `+0.1em`).
- Enable `-webkit-font-smoothing: antialiased` on dark/Retina surfaces.
- Set `text-wrap: balance` on multi-line display titles and section headings to prevent orphan words.
- Enforce `font-variant-numeric: tabular-nums` on every price, KPI, counter, timestamp, badge count, and table column so digits never jitter.
- Cap readable prose width at **`55ch–70ch`**.
- Use proper typographic ellipsis (`…`) on loading/pending strings (`Loading…`, `Saving…`) and non-breaking spaces (`&nbsp;`) on units/shortcuts (`10&nbsp;MB`, `⌘&nbsp;K`).

### Color, atmosphere & contrast
- Build semantic CSS variables (`:root`) for `--bg`, `--surface`, `--surface-elevated`, `--ink`, `--ink-secondary`, `--ink-muted`, `--line`, `--line-strong`, and `--accent` before writing components. Prefer perceptually balanced scales (`radix-ui/colors` / `OKLCH`).
- Check **real rendered contrast** against WCAG AA (`>= 4.5:1` for body text, `>= 3:1` for large text, icons, and essential UI borders) and account for perceptual contrast (`APCA`). On glassmorphism/image backdrops, test contrast over the *brightest* background spot behind the text.
- Pair dark radial/mesh gradients with a **fine grain noise texture** (`opacity 0.025–0.04`) so smooth gradients never suffer ugly 8-bit banding.
- Reserve **warning/error colors** (amber, red) strictly for genuine active problems. Optional unconfigured providers or secondary states stay calm neutral ink.
- Never slap default loud purple/indigo AI glows or neon blobs unless the user's real brand identity explicitly calls for them.

### Icons & imagery
- Pick **one coherent icon family and stroke weight** per product (`Lucide`, `Phosphor`, or `Tabler`). Never mix thick solid icons with hairline outlines randomly.
- Give icon-only buttons explicit `aria-label`; mark decorative icons `aria-hidden="true"`.
- Use real high-resolution brand/domain photography, clean product UI artifacts, or `svgl` / `logotouse.com` — never blurry screenshots, broken aspect ratios, or fake cheesy AI clip art.

---

## 5. Controls, desktop apps, dashboards & modals

Every interactive surface must feel like native, finished software:

- **Empty launch states:** never flank a blank canvas with twin giant empty sidebars. Collapse inspector/diff/preview panels by default until content exists, and present one calm focus stage.
- **Settings / Preferences modals:** use a two-column layout (`180px–220px` categorized left rail + scrollable right pane with ruled `label + plain description` rows).
- **Controls:** never ship raw browser `<input type="checkbox">`, raw `<input type="number">` + `"Update"`/`"Güncelle"` submit buttons, or unstyled dark-mode `<select>` popups. Use accessible primitives (`Radix UI`, `Base UI`, `shadcn/ui`, `Coss UI`, `HextaUI`) for switches, live steppers (`- / tabular value / +`), sliders, comboboxes, dialogs, drawers (`Vaul`), and command palettes (`cmdk`).
- **Truthful distinct statuses:** never stamp one lazy label (`"Anahtar / komut yok"` / `"Key / command missing"`) on both cloud API providers and local CLI binaries. Show the exact state and next action for each type.
- **Zero leaked plumbing:** keep `tokio::process::Command`, `(subprocess)`, raw IPC names, SQLite internals, and raw stack traces out of user-facing UI labels (hide diagnostics behind an expandable `"Details"` view).
- **Complete state matrix:** every interactive/data component must handle `default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `empty`, `error`, and `success`.

---

## 6. Motion & interaction precision

- **Every animation must earn its place** (continuity, feedback, spatial origin, or state change). High-frequency actions stay instant or ultra-brief.
- **Ban `ease-in` on UI** (perceived lag) and **ban `transition: all`**. Always animate explicit GPU-composited properties (`transform`, `opacity`, `clip-path`).
- **Duration budgets:** small UI transitions (`120–250ms ease-out` or `cubic-bezier(0.22, 1, 0.36, 1)`); large sheets/drawers/toasts (`300–450ms`).
- **Springs & direct gestures:** use interruptible springs for draggables and shared tabs (`layoutId`). Track drag gestures 1:1 with the pointer (zero easing during drag); seed release velocity into the spring.
- **Scroll choreography (marketing/landing/showcase):** mount `<MotionConfig reducedMotion="user">` at the app root, wire a subtle top `scaleX` progress rail (`useScroll` + `useSpring`), use restrained `useScroll`/`useTransform` depth on hero/flagship media, and pass `viewport={{ once: true, amount: "some" }}` to every `whileInView` so tall sections never stall invisible on mobile.
- Respect `prefers-reduced-motion: reduce` globally.

---

## 7. Copywriting & honesty (`U1`–`U7`)

- **U1:** no decorative uppercase eyebrow pills hovering above every heading.
- **U2:** no `01 //`, `02 //` prefixes on unordered items.
- **U3:** no redundant subtitle repeating the title.
- **U4:** no botsplaining obvious interactions (`"Click the button above to…"`).
- **U5:** no leaked drafting notes (`(powered by AI)`, `(updates in real time)`).
- **U6:** no fake status pills (`Live · v2.4 · Synced`) unwired to real state.
- **U7:** no over-labeling where label, placeholder, and helper text repeat each other.
- Never fabricate customer quotes, metrics, star counts, or partner logos.

---

## 8. 9-pass cleanup, static scan & ruthless redline loop

1. Execute the ordered **9-pass unslop cleanup** (`spacing -> color -> icons -> copy -> typography -> layout -> details -> visuals -> motion`) from [references/anti-slop.md](./references/anti-slop.md).
2. Run `node ./scripts/slop-lint.mjs <src-dir>` — treat it strictly as a **mechanical regex helper**. Even a `PASS` result proves nothing about visual quality.
3. Capture **real live screenshots** across:
   - Desktop (`1440×900` and `1280×720` above-the-fold)
   - Tablet (`768×1024`)
   - Mobile (`390×844`, plus `375px` check for tight navbars)
   - Empty launch state, populated state, and open modal / Settings dialog (for apps)
4. Inspect every screenshot **side-by-side against your Step 3 references**. Score each dimension ruthlessly (`1–10`):
   - Layout & empty-space discipline
   - Typography & optical alignment
   - Color, contrast & surface craft
   - Interactive controls & state completeness
   - Motion feel & reduced-motion compliance
   - Copy honesty & zero leaked internals
   - Responsive reflow & accessibility (`tab` order, focus rings, `aria-label`, zero console/hydration errors)
5. **Fix anything below production bar (`< 9/10` or any blocking/major defect)**, re-capture screenshots, and re-inspect before declaring the task complete.

---

## 9. Mandatory completion report

Never finish with `"Done! Looks great."` Always output:

```text
Upstream repos/files read: <exact paths opened, or note what was blocked>
References visually inspected: <count + exact URLs + top concrete traits adopted>
Design contract & stack: <5-line contract + UI primitives/fonts/motion libraries>
Static scan: <slop-lint.mjs result + explicit note it is regex-only>
Redline review & scores: <viewports/states/modals inspected, defects fixed after screenshot check, scores, remaining gaps>
```
