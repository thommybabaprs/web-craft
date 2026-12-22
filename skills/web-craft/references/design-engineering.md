# Design engineering standards

Synthesized from `make-interfaces-feel-better`, `vercel-labs/web-interface-guidelines`, `impeccable`, `taste-skill`, and `diagram-design`.

## 1. Typography

- **Pair deliberately:** up to 2 font families per product (plus optional monospace for code/data).
  - *Tech / dark precision:* `Geist`, `Plus Jakarta Sans`, `Space Grotesk` + mono (`Geist Mono` / `JetBrains Mono`).
  - *Editorial / luxury:* expressive serif (`PP Editorial New`, `Newsreader`, `Instrument Serif`, `Playfair Display` used with restraint) + clean grotesque body. Restrict serifs to editorial, marketing, or luxury products — avoid on dense utilitarian dashboards.
  - *Industrial / brutalist:* Swiss grotesk (`Neue Haas`, `IBM Plex Sans`, `Syne` sparingly) + crisp mono labels.
- **Scale & hierarchy:** build contrast via size + weight + ink opacity rather than slapping bold on everything. Tighten display tracking (`-0.02em` to `-0.04em`), loosen uppercase micro-labels only when semantically needed (`0.06em`–`0.1em`).
- **Rendering & rhythm:**
  - Use `-webkit-font-smoothing: antialiased` on dark/Retina UIs.
  - Use `text-wrap: balance` on headings to eliminate orphan words.
  - Apply `font-variant-numeric: tabular-nums` on prices, KPIs, counters, tables, and timers so digits never jitter.
  - Use proper typographic ellipsis (`…`) on loading/processing labels (`Loading…`, `Saving…`).
  - Use non-breaking spaces (`&nbsp;`) between values and units (`10&nbsp;MB`) or shortcut keys (`⌘&nbsp;K`).
  - Cap prose line length around `55ch`–`70ch`.

## 2. Color substrates & depth

Build tokens in CSS variables (`:root`) before styling components:

- **Obsidian / technical dark:** matte charcoal `#0A0A0C`–`#0D0D10`, elevated surface `#131317`, hairline border `rgba(255,255,255,0.08)`, primary ink `#F4F4F0`, muted ink `#9A9AA2`, one restrained signal accent (e.g. vermilion `#FF4D1A`, emerald `#10B981`, or amber `#F59E0B`).
- **Warm editorial light:** substrate `#FAF8F4` or `#FDFBF7`, surface `#FFFFFF`, hairline `rgba(24,24,27,0.09)`, deep charcoal/espresso ink `#18181B`, muted `#64646B`, one earthy or ink accent.
- **Industrial / newsprint:** high-contrast off-white `#F1F0EC`, hard 1px rules `#1C1C1C`, utilitarian red/blue/black signal accent.
- **Layered shadows over harsh borders:** when depicting elevation, prefer transparent multi-layer `box-shadow` (subtle 1px hairline ring + soft ambient drop) over thick opaque gray borders. It adapts smoothly across surfaces and light/dark themes.
- **Desktop apps, dashboards & Settings modals:** for multi-pane workspaces, empty launch states, left-rail Settings dialogs, toggle switches, live steppers, truthful provider statuses, and UI primitive rules, read [references/app-and-modal-patterns.md](./app-and-modal-patterns.md).

## 3. Concentric radii & spacing geometry

- **Concentric border radius formula:** `outerRadius = innerRadius + padding`.
  - Example: inner image `12px` radius inside `8px` card padding → outer card radius `20px`.
- **Optical alignment:** align icons and button text visually, not strictly by bounding box (e.g., nudge triangular play icons `1–2px` right inside circles).
- **Spacing scale:** stick to a predictable `4px` / `8px` system (`4, 8, 12, 16, 24, 32, 48, 64, 96, 128`). Vary vertical gaps intentionally between sections so dense proof blocks contrast against spacious feature blocks.
- **Editorial SVG diagrams** (when drawing architecture/flow visuals inline): align nodes on a `4px` grid, keep strokes `1px`, max `10px` radius, zero drop shadows, and a single restrained accent color.

## 4. Accessibility (`a11y`) & semantic HTML

- Use semantic elements first: `<button>` for actions, `<a>` / `<Link>` for navigation, `<label>` for form fields, `<table>` for tabular data. Never bind clicks to bare `<div>` or `<span>`.
- Icon-only buttons require `aria-label`.
- Images require meaningful `alt` (or `alt=""` if purely decorative). Decorative icons require `aria-hidden="true"`.
- Maintain heading order (`h1` → `h6`) without skipping levels. Include a skip-to-content link and `scroll-margin-top` on anchored headings.
- Always use visible `:focus-visible` rings (`focus-visible:ring-2`). Never strip outlines without replacing them. Use `:focus-within` on compound controls.
- Ensure sticky headers/footers never obscure focused elements.
- Mark async updates (toasts, inline form errors) with `aria-live="polite"`.
- Preserve keyboard navigation (`Enter`, `Space`, `Escape`, arrow keys on menus/tabs/dialogs).

## 5. Forms, navigation & hydration

- **Forms:**
  - Always attach meaningful `name`, `autocomplete`, `type` (`email`, `tel`, `url`, `number`), and `inputmode`.
  - Never block paste (`onPaste` + `preventDefault` is banned).
  - Disable spellcheck on usernames, emails, codes (`spellCheck={false}`).
  - Wrap checkboxes/radios and their labels in one shared hit target (no dead gaps).
  - Keep submit buttons enabled until submission starts; show an inline loading state while pending, show errors right next to the offending field, and focus the first invalid field.
- **Navigation & state:**
  - Persist shareable UI state (filters, tabs, sort, pagination) in URL query params so refresh, back/forward, and deep links work.
  - Require confirmation or an undo window for destructive actions.
- **Hydration safety (React / Next.js):**
  - Never pass `value` to an input without `onChange` (or use `defaultValue`).
  - Guard client-only timestamps/random values to avoid SSR hydration mismatches. Use `suppressHydrationWarning` strictly where unavoidable.

## 6. Layout, safe areas & performance

- Respect mobile notches/insets using `env(safe-area-inset-*)` on full-bleed layouts.
- Prevent stray horizontal scrollbars by fixing overflowing children (never hide broken layout blindly with `overflow-hidden` if it clips content).
- Use CSS Grid/Flexbox for layout instead of JS layout measurements.
- Virtualize lists over ~50 items (or use `content-visibility: auto`).
- Avoid layout thrashing: never read `getBoundingClientRect` / `offsetHeight` interleaved with DOM writes inside render loops.
- Add `<link rel="preconnect">` for external font/asset CDNs and preload critical fonts with `font-display: swap`.
- Prefer `<video autoplay muted loop playsinline>` (with a static fallback for `prefers-reduced-motion`) over large animated GIFs.
