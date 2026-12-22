# Example: 5-line design contract (Build mode)

This example shows how `web-craft` locks concrete constraints *before* writing code for an imaginary B2B invoice-reconciliation SaaS called **Tallyline**.

```text
Audience & job:      Finance ops leads at 20–200 person companies reconciling daily payouts;
                     primary action is reviewing flagged mismatches and approving exports.
Operating mode:      Operate (dense workspace, zero marketing fluff inside app screens).
Substrate & accent:  Warm paper light (#FAF8F4 canvas, #FFFFFF rows, rgba(24,24,27,0.08) hairlines,
                     #18181B primary ink, #64646B muted ink, #0F766E teal accent strictly for
                     reconciled status and primary action).
Typography pair:     Plus Jakarta Sans (UI & headings, tight -0.02em on page title) +
                     JetBrains Mono (invoice IDs, amounts with tabular-nums).
Structural rhythm:   Compact top filter bar + sticky summary strip (3 numeric totals, no icon boxes)
                     + virtualized ledger table + slide-over detail drawer.
```

## Example stack pick

- Base: `Tailwind CSS` + `Radix UI` + `shadcn/ui` + `Lucide` (`1.5px` stroke) + `Sonner`
- Motion: CSS transitions via `transitions.dev` (`160ms cubic-bezier(0.22, 1, 0.36, 1)`) for drawer and row focus
- Verification: `node scripts/slop-lint.mjs src --strict` + Playwright checks at `390×844` and `1440×900`

## What this avoided

- No dark purple dashboard glow or floating glass cards
- No fake `Live · v2.4 · Synced` status string above the table
- No redundant subtitle like `"Reconciliation — Understand your payouts better"`
- Explicit empty (`No mismatches in selected date range`), loading (`Loading payouts…`), and retryable error states
