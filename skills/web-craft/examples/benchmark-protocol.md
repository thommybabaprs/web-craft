# Reproducible benchmark protocol (no fabricated scores)

To publish real before/after evidence for `web-craft`, run the exact same prompt across **3–5 diverse projects** twice — once without the skill, once with `web-craft` — using identical model and framework settings:

1. **Marketing landing page** (e.g., B2B invoicing SaaS)
2. **Tauri / Electron desktop app** (empty launch state + Settings modal)
3. **Analytics dashboard** (dense table + charts + loading/empty/error states)
4. **Portfolio / showcase** (editorial typography + scroll motion)
5. **CLI / developer documentation site**

For every pair, record:
- Exact prompt, model version, and timestamp
- Real untouched screenshots (`1440×900`, `390×844`)
- Real `node skills/web-craft/scripts/slop-lint.mjs <src-dir>` stdout
- Real defect count from manual visual review (card nesting depth, raw HTML controls, contrast failures, overflow)
- Commit links to both outputs

Do not publish hardcoded lint counts or hand-drawn mockups as benchmark proof.
