# Motion, animation, 2D/3D & shader guide

Synthesized from `emilkowalski/skills` (`animate`, `review-animations`), `vercel-labs/web-interface-guidelines`, and the 19 curated motion/3D/shader resources.

## 1. Non-negotiable UI motion standards

1. **Justify every animation:** if a transition does not explain state change, spatial relationship, or feedback, drop it. High-frequency actions (keyboard shortcuts, rapid tab switching, command palette filtering) should stay instant or ultra-brief.
2. **No `ease-in` on UI:** `ease-in` starts slowly and creates perceived lag right when the user looks at the target. Use `ease-out` or a tuned cubic-bezier (e.g. `cubic-bezier(0.22, 1, 0.36, 1)` or `cubic-bezier(0.16, 1, 0.3, 1)`) for entrances and exits.
3. **Sub-300ms budget for standard UI:** dropdowns, popovers, tooltips, hover states, and small state swaps belong between `120ms` and `250ms`. Only large spatial surfaces (full drawers, sheets, modal backdrops, stacked toasts) stretch to `300ms–450ms`.
4. **Cohesion:** elements transitioning together (container expanding + inner content cross-fading) share matching duration and easing families.
5. **Origin accuracy:** menus and popovers scale from their trigger anchor (`transform-origin`), not randomly from screen center or top-left.
6. **Interruptible springs:** prefer springs for interactive, draggable, or rapidly toggled components so catching an element mid-flight preserves momentum instead of resetting. Increase damping if a spring feels rubbery or jelly-like.
7. **Direct manipulation gestures:** during a drag/swipe, bind position 1:1 with the pointer (zero duration, zero easing). Hand off to a spring seeded with release velocity only when the user lets go.
8. **GPU-only properties & reduced motion:** animate `transform`, `opacity`, and `clip-path`. Never write `transition: all`. Always honor `prefers-reduced-motion: reduce` (wrap React apps in `<MotionConfig reducedMotion="user">`).

## 1.5 Scroll choreography & React Motion standards

When building expressive landing pages or portfolios with React + `motion`:

- **Wrap once:** put `<MotionConfig reducedMotion="user">` at the app root so every spring and scroll transform automatically honors OS accessibility settings.
- **Scroll progress hairline:** mount a `1px–2px` `scaleX` progress bar at the viewport top wired to `useScroll()` + `useSpring({ stiffness: 260, damping: 32, restDelta: 0.001 })`.
- **Safe `whileInView` reveals:** always pass `viewport={{ once: true, amount: "some" }}` so tall sections on mobile never stay stuck at `opacity: 0`. Keep vertical offsets subtle (`14px–24px`), durations short (`0.38s–0.52s`), and curve `ease: [0.22, 1, 0.36, 1]`.
- **Scroll-linked depth:** reserve `useScroll` + `useTransform` on `transform` (`y`, `scale`, subtle `rotate`) for hero ambient auras and flagship showcase frames — never hijack native scrolling.
- **Shared-element state:** use `layoutId` on active tab underlines, category pills, and segmented controls so selections glide continuously instead of blinking.
- **Avoid bloat:** prefer CSS transitions (`transitions.dev`) for dense utilitarian dashboards (`Operate` mode); reach for `motion` when spatial continuity, shared layout pills, or scroll storytelling actually serve the page.

## 2. Motion, 2D/3D & shader tool matrix (all 19 resources)

| Resource | URL / Repo | Role & Stack | License / Pricing | Best used for |
|---|---|---|---|---|
| **affectUI** | [github.com/flohoeller/affectui](https://github.com/flohoeller/affectui) | Single-file `.tsx` React UI components for AI agents (no Tailwind required) | MIT core / Pro paid | Agent trees, traces, tool call cards, approval UI |
| **Motion** | [github.com/motiondivision/motion](https://github.com/motiondivision/motion) / [motion.dev](https://motion.dev) | React, JS, Vue (`motion-v`) springs, layout transitions, scroll, gestures; free MCP docs | MIT core / Motion+ paid | Hero sections, shared layout transitions, interactive UI |
| **Anime.js v4** | [github.com/juliangarnier/anime](https://github.com/juliangarnier/anime) / [animejs.com](https://animejs.com) | Tree-shakeable ESM engine for CSS, SVG morphing, Canvas2D, WebGL, WebGPU | MIT (free) | SVG morphing, staggered timelines, creative sequences |
| **Remotion + Skills** | [github.com/remotion-dev/skills](https://github.com/remotion-dev/skills) / [remotion.dev](https://www.remotion.dev) | Programmatic video in React + official agent rules (`npx skills add remotion-dev/skills`) | Source-available (free ≤3 people; company paid) | Automated product demos, data videos, social exports |
| **lottie-web** | [github.com/airbnb/lottie-web](https://github.com/airbnb/lottie-web) | Plays After Effects Bodymovin JSON via SVG/Canvas/HTML (zero dependencies) | MIT (free) | Illustrated animations, loaders, onboarding loops |
| **Manim Community** | [github.com/ManimCommunity/manim](https://github.com/ManimCommunity/manim) / [manim.community](https://www.manim.community) | Python programmatic animation engine | MIT (free; excl. 3B1B IP) | Math, physics, algorithm explainer videos |
| **Motion Canvas** | [github.com/motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | Code-driven vector animation + visual timeline editor | MIT (free) | Architecture explainers, technical demo videos |
| **Konva** | [github.com/konvajs/konva](https://github.com/konvajs/konva) / [konvajs.org](https://konvajs.org) | HTML5 2D Canvas scene graph (`react-konva`, `vue-konva`, `svelte-konva`, `ng2-konva`) | MIT (free) | Canvas editors, whiteboards, interactive diagrams |
| **Two.js** | [github.com/jonobr1/two.js](https://github.com/jonobr1/two.js) | Renderer-agnostic 2D drawing API | MIT (free) | Creative coding, lightweight 2D vector scenes |
| **gifenc** | [github.com/mattdesl/gifenc](https://github.com/mattdesl/gifenc) | Fast JS GIF encoder (~9 KB raw), quantization, Web Workers (browser & Node) | MIT (free) | Exporting Canvas/WebGL loops client-side |
| **Shifty** | [github.com/jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | Lightweight TypeScript Promise/`async-await` tween engine | MIT (free) | Custom Canvas/WebGL/game render loops |
| **LUME** | [github.com/lume/lume](https://github.com/lume/lume) | Declarative HTML Custom Elements 3D (`<lume-scene>`, Three.js WebGL + CSS3D) | MIT (free) | DOM-integrated 3D hero scenes & product showcases |
| **TweenJS** | [github.com/CreateJS/TweenJS](https://github.com/CreateJS/TweenJS) / [createjs.com/tweenjs](https://createjs.com/tweenjs) | Chained JS/CSS tweening (`.to()`, `.wait()`, `.call()`, `Timeline`) | MIT (free) | Classic Canvas/EaselJS animations & ad banners |
| **ola** | [github.com/franciscop/ola](https://github.com/franciscop/ola) | Smooth real-time number interpolation without manual rAF boilerplate | MIT (free) | Live counters, cursor-reactive values, metric transitions |
| **motionin.design** | [motionin.design](https://motionin.design) | Physics-based, cursor-reactive web section components & AI prompts | Check site | Velocity skew cards, spring carousels, parallax heroes |
| **60fps.design** | [60fps.design](https://60fps.design) | Curated 60fps UI motion archive from real iOS, Android, web apps | Check site | Frame-by-frame easing & transition references |
| **paperanimation.ai** | [paperanimation.ai](https://paperanimation.ai) | AI paper collage / origami video animation generator (MP4, transparent PNG) | Check site | Social hooks, editorial collage B-roll |
| **Scrolltide** | [scrolltide.co](https://scrolltide.co) (`/components`, `/shaders`) | Scroll-driven templates, React/Tailwind blocks, WebGL/GLSL/WebGPU shaders, MCP/CLI | Check site | Animated hero shaders, scroll storytelling via AI agents |
| **3d.site.recordmee.com** | [3d.site.recordmee.com](https://3d.site.recordmee.com) | 3D web design and scroll-animation inspiration collection by Recordmee | Check site | 3D hero & WebGL layout references |
| **Lenis** | [github.com/darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | Normalized smooth scroll loop exposing scroll velocity/progress | MIT (free) | Linking scroll velocity to WebGL, parallax & editorial pacing |
| **Satus** | [github.com/darkroomengineering/satus](https://github.com/darkroomengineering/satus) | High-motion Next.js App Router starter by Darkroom Engineering | MIT (free) | Award-style motion + WebGL architecture starting point |
| **AutoAnimate** | [github.com/formkit/auto-animate](https://github.com/formkit/auto-animate) | Zero-config drop-in list/layout animation utility (React/Vue/Svelte/Solid) | MIT (free) | Adding instant transitions to filtered lists, accordions & toasts |
| **GSAP** | [github.com/greensock/GSAP](https://github.com/greensock/GSAP) / [gsap.com](https://gsap.com) | Professional JS animation & timeline platform (`ScrollTrigger`) | Free standard license | Complex choreographed sequences & pinned scroll storytelling |
| **Theatre.js** | [github.com/theatre-js/theatre](https://github.com/theatre-js/theatre) | Visual timeline/keyframe editor integrated with React Three Fiber (`@theatre/r3f`) | Apache-2.0 | Director-level 3D camera paths & shader uniform timelines |
| **Rive Web Runtime** | [github.com/rive-app/rive-wasm](https://github.com/rive-app/rive-wasm) | Interactive state-machine 2D/3D vector animation runtime (JS/WASM) | MIT runtime | Stateful characters, interactive icons & responsive UI illustrations |
| **Paper Shaders** | [github.com/paper-design/shaders](https://github.com/paper-design/shaders) | Zero-dependency HTML canvas / React background & texture shaders | Apache-2.0 | Performant mesh/warp/grain shader backdrops without heavy 3D |
| **drei (pmndrs)** | [github.com/pmndrs/drei](https://github.com/pmndrs/drei) | Helpers, cameras, controls & shader utilities for `@react-three/fiber` | MIT (free) | Building React Three.js scenes with far less boilerplate |

> Note on original shorthand `flohoeller/affect`: no standalone repo exists under that exact name; the author's active repo is `flohoeller/affectui`.

## 3. Quick chooser

- **UI transitions / layout morphing (React):** `motion` (or CSS transitions via `transitions.dev` to stay zero-dependency).
- **SVG drawing / staggered timelines:** `anime` v4.
- **Live numbers / dashboard counters:** `ola`.
- **Interactive 2D canvas editor:** `konva`.
- **HTML-native 3D scene:** `lume` (or Three.js / WebGL shaders from `scrolltide.co/shaders`).
- **Programmatic launch/explainer videos:** `Remotion` (+ `remotion-dev/skills`), `Motion Canvas`, or `Manim` (math/CS).
- **After Effects vector loops:** `lottie-web`.
