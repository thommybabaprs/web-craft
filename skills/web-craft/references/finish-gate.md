# Finish gate & side-by-side redline verification

Run this gate before declaring any UI task done. **`slop-lint.mjs` is only a mechanical regex scan — passing it never proves visual craft.** You must inspect rendered screenshots side-by-side against real references.

## 1. Capture matrix

Capture real rendered screenshots across:

- **Web / marketing sites:** `390×844` (mobile), `768×1024` (tablet), `1280×720` (above-the-fold hero), and `1440×900` (desktop).
- **Desktop apps / dashboards / AI workspaces:**
  - Empty launch state (verify no twin giant empty sidebars)
  - Active populated state (real content, diffs, traces, or tables)
  - Open modal / Settings dialog / popover (verify two-column rail layout, switches, steppers, and backdrop)
  - Narrow / compact window width (`1024×700` or minimum supported window size)

## 2. Side-by-side redline comparison

Compare your captured screenshots directly against the **3–5 real reference screens** you inspected in Step 2:

- [ ] **Card soup check:** no nested bordered boxes (`window > panel > card > inner card > badge`); sibling rows use hairlines or tonal shifts instead.
- [ ] **Control craft check:** no raw HTML checkboxes, ugly default number inputs, or `"Update"`/`"Güncelle"` submit buttons for numeric tweaks; styled switches, live steppers, and accessible selects are used.
- [ ] **Empty space check:** no giant blank sidebars or dead chrome flanking an empty canvas; secondary panels collapse until content exists.
- [ ] **Status truthfulness check:** cloud API keys, local CLI binaries, and runtime services each show distinct accurate states (no repeated lazy amber `"Anahtar / komut yok"` / `"Key / command missing"` badges across rows).
- [ ] **No leaked internals:** zero `tokio::process::Command`, `(subprocess)`, raw IPC identifiers, or internal enum names in user-facing copy.
- [ ] **Visual parity:** typography hierarchy, line height, spacing rhythm, hairline border opacity, icon stroke consistency, and accent restraint hold up right next to your reference screens.

## 3. Structural & state checks

- [ ] No horizontal scrollbar (`document.documentElement.scrollWidth <= window.innerWidth`).
- [ ] Hero headline, primary value prop, and primary CTA sit cleanly above the fold.
- [ ] Zero overlapping text, clipped descenders, stretched images, or overflowing cards.
- [ ] Nested rounded corners obey `outerRadius = innerRadius + padding`.
- [ ] Numbers in KPIs, tables, prices, and timers use `tabular-nums`.
- [ ] Copy passes `U1`–`U7` (no eyebrow spam, no `01 //`, no echoing subtitles, no botsplaining, no fake status strings).
- [ ] All interactive controls work (nav, mobile drawer, tabs, dropdowns, modals, filters, forms).
- [ ] **Loading / Empty / Error / Hover / Active / Focus-visible / Disabled** states all exist and read cleanly.

## 4. Accessibility & motion checks

- [ ] Contrast meets WCAG AA (`4.5:1` body, `3:1` large text and borders/icons).
- [ ] Every icon-only button has `aria-label`; decorative icons have `aria-hidden="true"`.
- [ ] Every `<img>` has meaningful `alt` (or `alt=""` if decorative).
- [ ] No `ease-in` on UI transitions; standard UI transitions are under `300ms`; no `transition: all`.
- [ ] `prefers-reduced-motion: reduce` / `<MotionConfig reducedMotion="user">` disables or softens non-essential motion.
- [ ] Zero console errors, hydration warnings, or failed asset requests (404 fonts/images).

## 5. Delivery report template

```text
Upstream files read: <exact repo paths read, or note if blocked>
References visually inspected: <2–3 real URLs + brief concrete observations>
Direction & stack: <5-line contract + UI primitives/motion libraries chosen>
Files changed: <list>
Static scan: <slop-lint.mjs output — note explicitly it is mechanical regex only>
Visual redline: <viewports + states/modals captured, defects caught and fixed, remaining gaps>
```
