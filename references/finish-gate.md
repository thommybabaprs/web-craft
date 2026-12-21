# Finish gate & visual verification checklist

Run this gate before declaring any UI task done. When Playwright or a browser tool is available, inspect the rendered app directly — never rely only on reading JSX/CSS.

## 1. Viewport matrix

Verify at minimum:

- **Mobile:** `390×844` (and `375px` width for tight headers)
- **Tablet:** `768×1024`
- **Desktop:** `1440×900` (and `1280×720` for above-the-fold hero fit)

## 2. Structural & visual checks

- [ ] No horizontal scrollbar (`document.documentElement.scrollWidth <= window.innerWidth`).
- [ ] Hero headline, primary value prop, and primary CTA sit cleanly above the fold at `1280×720` and `1440×900`.
- [ ] Zero overlapping text, clipped descenders, stretched images, or overflowing cards.
- [ ] Nested rounded corners obey `outerRadius = innerRadius + padding`.
- [ ] Numbers in KPIs, tables, prices, and timers use `tabular-nums`.
- [ ] Copy passes `U1`–`U7` (no decorative eyebrows, no fake `01 //` numbering, no echoing subtitles, no botsplaining, no fake status strings).
- [ ] All interactive controls work: nav links, mobile drawer, tabs, dropdowns, modals, filters, and form submissions.

## 3. State coverage checks

- [ ] **Loading:** skeleton/spinner uses typographic ellipsis (`Loading…`) and reserves height to prevent layout jump.
- [ ] **Empty:** clear domain-specific message and next action (never a blank box).
- [ ] **Error:** readable inline message and retry/recovery action.
- [ ] **Hover / Active / Focus-visible:** distinct, crisp feedback on every interactive element; keyboard tab order makes sense.
- [ ] **Disabled:** clearly muted with proper `disabled` / `aria-disabled` semantics.

## 4. Accessibility & motion checks

- [ ] Contrast meets WCAG AA (`4.5:1` body, `3:1` large text and borders/icons).
- [ ] Every icon-only button has `aria-label`; decorative icons have `aria-hidden="true"`.
- [ ] Every `<img>` has meaningful `alt` (or `alt=""` if decorative).
- [ ] No `ease-in` on UI transitions; standard UI transitions are under `300ms`; no `transition: all`.
- [ ] `prefers-reduced-motion: reduce` disables or softens non-essential motion.
- [ ] Zero console errors, hydration warnings, or failed asset requests (404 fonts/images).

## 5. Delivery report template

When finishing, write a short, direct summary:

```text
Direction & stack: <one sentence naming mode, palette, font pair, and libraries>
Files changed: <list>
Verified: <viewports + states tested, or explicitly state if browser verification was unavailable>
Known gaps / next step: <anything blocked, missing real assets, or recommended follow-up>
```
