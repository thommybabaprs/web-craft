# Desktop app, dashboard & modal patterns

Concrete craft rules for real software interfaces (Tauri / Electron desktop apps, SaaS dashboards, AI coding workspaces, admin tools, and Settings dialogs). Extracted from real failures when applying generic landing-page rules to interactive apps.

## 1. Empty launch state & panel behavior

- **No twin giant empty sidebars on launch.** When a workspace opens with no active file, diff, thread, or artifact selected, do **not** leave massive blank left and right rails framing empty gray space.
- Collapse secondary inspector/diff/preview panels by default until content exists (or offer a compact toggle chip in the toolbar).
- Center a calm, domain-specific **focus stage** on launch (e.g., prompt composer + 2–3 real recent items or direct quick actions — never fake telemetry or empty skeleton boxes pretending to load forever).
- Keep panel resizers crisp (`1px` hairline hit area, `4px–8px` invisible drag target, subtle hover highlight).

## 2. Settings modals & preferences windows

Never ship a 2016 single-column scrolling HTML form inside a narrow modal.

- **Two-column layout:** fixed left category rail (`180px–220px`, grouped icons + concise labels, subtle active highlight) + scrollable right content pane with a clean section header and ruled preference rows (`label + short plain description` on the left, control aligned right).
- **No raw HTML controls:**
  - Replace raw `<input type="checkbox">` with accessible toggle switches (`Radix Switch` / `shadcn/ui Switch` or equivalent custom switch with smooth thumb slide under `180ms ease-out` and `focus-visible` ring).
  - Replace raw `<input type="number">` + separate `"Update"`/`"Güncelle"` submit buttons with live-updating steppers (`-` / tabular value / `+`) or sliders that commit immediately (with subtle inline confirmation or debounced save + undo where destructive).
  - Replace raw `<select>` popups in custom-themed dark/glass apps with styled accessible selects/comboboxes (`Radix Select` / `shadcn/ui Select`).
- **Save semantics:** prefer instant persistence for local preferences (with subtle quiet `"Saved"` feedback only when relevant) instead of forcing users to hunt for a bottom `"Save"` button on every toggle. Use explicit `Cancel / Save` only for destructive, billed, or batched remote changes.

## 3. Card soup & nested border control

- **Stop wrapping every group inside another bordered rounded box** (`window > panel > section card > item card > inner badge`). Max **1 level** of bordered container depth inside a main pane.
- Separate sibling rows inside a panel with **`1px` horizontal hairlines** (`border-b`) or tonal spacing — not individual floating rectangles around every item.
- Reserve elevated shadows and distinct border contrast for true floating layers (modals, command palettes, popovers, dropdown menus, toasts).

## 4. Truthful, domain-specific status & provider UI

- **Never stamp one lazy status label onto different resource types.** Example anti-pattern: labeling both a cloud API key provider (`Anthropic API`, `OpenAI API`) and a local CLI binary (`claude`, `codex`, `git`) with the identical amber badge `"Anahtar / komut yok"`.
- Give each entity its exact real state and action:
  - *Cloud API provider:* `Not configured` / `Key saved` / `Rate limited` / `Invalid key` → action `Add key` / `Test connection`.
  - *Local CLI binary:* `Not installed` / `Found on PATH (vX.Y)` / `Sign-in required` → action `Install` / `Check path` / `Sign in`.
- Use **amber/yellow warning badges sparingly**. If 6 rows in a row all shout amber, nothing stands out. Calm muted neutral ink for unconfigured optional items; reserve warning/error color strictly for active problems blocking a task.

## 5. Never leak implementation internals into UI copy

Strip engineering implementation leaks out of user-facing labels, tooltips, descriptions, and empty states:

- Bad: `Runs via tokio::process::Command`, `Spawns local CLI (subprocess)`, `Read from SQLite WAL table`, `Uses Tauri IPC invoke('save_cfg')`, `undefined`, `JSON parse error at pos 14`.
- Good: `Runs locally on your computer`, `Uses your installed Codex CLI`, `Stored locally`, `Could not save settings — try again`.
- Only show technical paths, command flags, or raw error codes inside an expandable `"Details"` / diagnostic disclosure or developer log view.

## 6. Interactive primitives & motion requirement

"Avoid unnecessary bloat" does **not** mean hand-rolling ugly raw HTML/CSS for interactive apps.

- Whenever building a React web or desktop app with modals, drawers, tabs, switches, selects, popovers, tooltips, or sortable lists, **use real accessible primitives** (`Radix UI`, `shadcn/ui`, `Base UI`, `React Aria`, `Floating UI`, `Sonner`, `dnd-kit`, `Lucide`).
- Use `Tailwind CSS` (or a disciplined CSS token system) + `motion` (or calibrated `transitions.dev` CSS) for:
  - Modal/dialog fade + subtle scale (`0.97 -> 1`, `160–220ms ease-out`)
  - Side panel / drawer collapse & expand without layout jump
  - Switch thumb glide, tab indicator (`layoutId`), and toast stack motion
  - Zero sluggish `ease-in`, zero `transition: all`, and always `<MotionConfig reducedMotion="user">` / `prefers-reduced-motion`.
