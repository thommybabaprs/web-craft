# Anti-slop rules & 9-pass refactor

Synthesized from `impeccable`, `taste-skill`, `hallmark`, `anti-slop`, `unslop`, `unslop-ui`, and `uizze.com`.

Treat this as a strict filter that removes template clichés without forcing every project to look identical.

## 1. Visual clichés to ban by default

Unless the user's explicit brand guidelines require them, avoid:

- **Color tells:** lazy purple/indigo/violet radial glows on dark backgrounds, pale-blue default buttons, neon cyan-pink cyber gradients, pure harsh `#000` paired with pure `#FFF` without tonal nuance.
- **Layout tells:** edge-to-edge identical sticky navbars crammed with links, `centered hero -> 3 identical icon cards -> pricing -> CTA -> footer` boilerplate repeated across every project, uniform spacing between every section, nested cards inside cards inside cards (card soup), twin giant empty sidebars on app launch, and 2016 single-column scrolling Settings modals.
- **Control & status tells:** raw unstyled HTML `<input type="checkbox">` / `<input type="number">` paired with `"Update"`/`"Güncelle"` submit buttons; stamping the same amber warning badge on every unconfigured row (especially mixing API key providers and local CLI binaries with one lazy `"Key / command missing"` / `"Anahtar / komut yok"` label).
- **Leaked internals tells:** exposing engineering plumbing in user-facing copy (`tokio::process::Command`, `(subprocess)`, raw IPC names, SQLite WAL details).
- **Surface tells:** heavy drop shadows (`shadow-lg`/`shadow-xl` everywhere), thick uniform borders on every box, gratuitous glassmorphism where plain opaque layering reads better, decorative glowing blobs behind text.
- **Typography tells:** defaulting blindly to `Inter`, `Roboto`, `Arial`, `Open Sans`, or `Helvetica` for expressive landing pages; single-word gradient headlines; oversized bold serif fonts forced onto utilitarian dashboards.
- **Icon & graphic tells:** raw out-of-the-box thick-stroked icons scaled awkwardly inside colored circles; placeholder avatars/logos that look fake; decorative emojis used as section bullets or UI labels.

## 2. Copy & dashboard tells (`U1`–`U7`)

Remove these machine-made tells from UI copy, dashboards, and charts:

- **U1 — Eyebrow spam:** tiny uppercase tracking-wide labels or pill badges hovering above every heading (`INTRODUCING LEDGER`, `○ PLATFORM`). Keep an eyebrow only when it carries real taxonomy or navigation meaning.
- **U2 — Decorative numbering:** `01 //`, `02 //`, `03 //` prefixes on unordered feature items that have no chronological or procedural order.
- **U3 — Subtitle reflex:** redundant subtitles that merely echo the title (`Analytics` / `Understand your data better`). Delete the subtitle unless it adds concrete information.
- **U4 — Botsplaining:** instructional filler telling users what is obvious (`Click the button above to get started`, `Use the filters below to search`).
- **U5 — Leaked drafting notes:** meta parentheticals left in UI copy (`(updates in real time)`, `(powered by AI)`, `(sample data)` in production screens).
- **U6 — Fake status strings:** decorative live pills or unattached status dots (`Live · v2.4 · Synced · Updated just now`) not wired to real state.
- **U7 — Over-labeling:** forms where the label, placeholder, and helper text all repeat the exact same phrase.

Also ban fabricated metrics, fake customer quotes, fake partner logos, and generic placeholder text (`Lorem ipsum`, `Acme Corp`, `John Doe`). If real data is unavailable, label fixtures clearly or ask the user.

## 3. Macro-diversity rule

Never ship the same page anatomy twice in a row. Pick a structure driven by the visitor's primary job:

- **Editorial split:** left typographic thesis + right sticky visual or artifact, followed by ruled rows.
- **Interactive workbench:** live product preview directly in the hero, compact specs underneath, direct CTA.
- **Bento / asymmetric showcase:** varied card spans tied to content weight (not uniform 3-up squares).
- **Sequential narrative:** chapter-paced scroll sections with deliberate alternating density (tight proof band, spacious story band, compact matrix).
- **Data-first dashboard (`Operate`):** compact top bar, crisp left rail or command trigger, real filterable table/chart hierarchy, zero marketing hero bloat.

## 4. 9-pass refactor workflow (Unslop mode)

When cleaning up an existing "vibecoded" UI, start with an audit + 5-line domain direction, then work through these nine passes in order:

1. **Spacing:** unify to an explicit scale (4px/8px base), increase breathing room between groups, tighten internal label-value gaps.
2. **Color:** strip random accents and glows; anchor background, elevated surface, ink, muted ink, border, and one domain accent in CSS variables.
3. **Icons:** normalize stroke weight, optical size, and alignment; mark decorative icons `aria-hidden="true"`.
4. **Copy:** apply `U1`–`U7`, trim filler verbs, make CTAs concrete (`Start free trial`, `Export CSV`).
5. **Typography:** tighten scale contrast, set `tabular-nums` on numbers, apply `text-wrap: balance` on headings, cap line length (`max-w-[65ch]`).
6. **Layout:** break monotonous card grids, remove unnecessary wrappers/nesting, check responsive reflow from `375px` to `1440px+`.
7. **Details:** align concentric border radii (`outer = inner + padding`), soften borders into subtle hairlines or layered shadows, complete hover/focus/active/disabled states.
8. **Visuals:** replace broken/generic assets with clean real media, crisp SVG diagrams (4px grid, 1px strokes, max 10px radius, zero shadow bloat), or tasteful shader/texture backgrounds.
9. **Motion:** remove sluggish or gratuitous animations, enforce `ease-out` and sub-300ms UI durations, verify `prefers-reduced-motion`.

## 5. Hard floor rules (instant fail)

A build fails the anti-slop gate if any of these remain:

- Insufficient text/background contrast (below WCAG AA: `4.5:1` for body text, `3:1` for large text and UI boundaries).
- Missing visible keyboard focus indicators (`outline-none` without a clear replacement).
- Ignored `prefers-reduced-motion`.
- Missing `loading`, `empty`, or `error` states on data-driven views.
- Horizontal scrollbar or overlapping/clipped text at mobile (`375px`/`390px`) or desktop (`1280px`/`1440px`).
- `ease-in` on UI transitions or unconstrained `transition: all`.
- Generic `<div>` click targets instead of `<button>` / `<a>`.
- Raw unstyled `<input type="checkbox">` / `<input type="number">` + `"Update"` buttons in polished apps or Settings modals.
- Nested card soup (more than 1 level of bordered rounded container inside a pane) or twin giant empty sidebars on launch.
- Engineering internals leaked into user-facing labels or lazy identical status badges reused across unrelated provider types.
- Skipping visual screenshot review because `slop-lint.mjs` returned `PASS` (regex checks cannot evaluate visual craft).
