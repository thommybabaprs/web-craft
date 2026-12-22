# Aesthetic styles, `DESIGN.md` hubs & style-named libraries

Pick one intentional aesthetic tied directly to the user's domain — never mash three styles together. When a specific brand or named style fits, read its matching `DESIGN.md` or component library source before coding.

## 1. Quick style matrix

| Style | Surface & depth recipe | Typography & accent | Best fit | Avoid when | Repos / generators |
|---|---|---|---|---|---|
| **Linear dark glass** | `#08090A` void canvas, subtle ambient indigo/cyan aura (`opacity 0.10–0.22`), `backdrop-filter: blur(22px)`, `1px solid rgba(255,255,255,0.08)`, `inset 0 1px 0 rgba(255,255,255,0.14)` specular top rim | Tight `Space Grotesk` / `Geist` (`-0.03em`), `#F7F8F8` metallic ink, `#5E6AD2` indigo or crisp white CTA | Dev tools, AI coding apps, issue trackers, SaaS | Print-heavy news sites, playful kids apps | `VoltAgent/awesome-design-md` (Linear/Raycast/Vercel), `lorelum/lumen-ui` |
| **Liquid glass / Glassmorphism** | Layered translucent surfaces over rich atmospheric imagery or soft mesh gradients, `blur(18–28px) saturate(150%)`, refractive SVG highlights, bright edge hairlines | Clean geometric sans + crisp contrast text (`>=4.5:1` verified *over* the blurred photo!) | Media players, modern macOS/visionOS apps, hero consoles | Dense spreadsheet/accounting tables | `ObaidQatan/liquid-glass-component-library`, `KhushangSingh/Glasio-UI`, `ui.glass`, `typeui.sh` |
| **Warm paper editorial / Swiss** | `#FAF8F4` / `#FDFBF7` substrate, `#FFFFFF` cards or borderless ruled rows (`1px solid rgba(24,24,27,0.09)`), zero glow | Expressive serif (`Instrument Serif`, `Newsreader`, `PP Editorial New`) + clean grotesque (`Plus Jakarta Sans`) + mono `tabular-nums`, earthy/teal/vermilion accent | Magazines, SaaS landing pages, fintech, portfolios | Heavy dark telemetry consoles | `bergside/awesome-design-skills`, `fontshare.com`, `VoltAgent/awesome-design-md` (Notion/Stripe) |
| **Neobrutalism** | Flat solid bright blocks, hard `2px–3px solid #09090B` borders, crisp unblurred offset shadows (`4px 4px 0 #09090B`), zero gradients | Bold grotesque / display sans, high-contrast saturated primaries or acid accents | Indie tools, creator stores, playful dev launches | Medical, banking, enterprise compliance | `ekmas/neobrutalism-components` (`neobrutalism.dev`), `bergside/awesome-design-skills` |
| **Industrial brutalist / telemetry** | Newsprint off-white `#F1F0EC` or stark dark `#0B0C0E`, crisp `1px` grid rules, zero blur/shadows, `0–4px` sharp corners | Swiss grotesk + monospaced labels, one utilitarian signal red/orange/blue | Hardware specs, audio gear, CLI/ops tools, architecture | Lifestyle / luxury wellness brands | `Leonxlnx/taste-skill` (`industrial-brutalist-ui`), `uncut.wtf`, `velvetyne.fr` |
| **Claymorphism** | Inflated puffy rounded shapes (`border-radius: 20–32px`), pastel/soft vibrant base, outer drop shadow + **two inset inner shadows** (light top-left + tinted bottom-right) | Friendly rounded sans (`Plus Jakarta Sans` / `Fredoka`-style), playful high-saturation accents | Consumer onboarding, education, playful widgets, 3D marketing cards | Serious B2B admin panels, dense IDEs | `clay.css`, `neumorphism.io` (reference only) |
| **Neumorphism (Soft UI)** | Monochromatic surface where raised/pressed elements share exact background hue, sculpted by dual opposing shadows (light + dark) | Minimal calm sans, crisp contrast accents for active state (critical for accessibility!) | Hardware-inspired dials, toggles, audio controllers | Full multi-section apps (low contrast fails WCAG!) | `neumorphism.io` |
| **Mesh / Aurora gradient backdrops** | Multi-stop organic radial or shader mesh gradients softened with subtle `3–4%` grain/noise overlay to stop banding | Neutral crisp white or deep ink foreground with high contrast check | Hero backdrops, section dividers, brand showcases | Behind body paragraphs or dense tables | `meshgradient.com`, `paper-design/shaders`, `fffuel.co`, `haikei.app`, `scrolltide.co/shaders` |
| **Bento grid** | Varied asymmetric spans (`2×1`, `1×2`, `2×2`) matching content weight, concentric nested radii, alternating visual/text density | Tight display headlines inside hero tile, concise 1-line captions | Feature showcases, product release summaries, dashboards | Uniform identical 3-up icon boxes (AI slop!) | `magicui.design`, `cult-ui.com`, `tailark.com` |

## 2. `DESIGN.md` style hubs (read directly before designing)

Drop-in plain-text design systems describing real brand palettes, type scales, borders, and layouts:

- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** — Real brand `DESIGN.md` files (Linear, Stripe, Vercel, Raycast, Notion, etc.) paired with `preview.html` / `preview-dark.html`.
- **[VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design)** — Ready-to-use `DESIGN.md` inspirations structured for AI coding agents.
- **[bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills)** — Named aesthetic `DESIGN.md` and `SKILL.md` packs (glassmorphism, editorial, Swiss modern, brutalist, etc.).
- **[typeui.sh](https://typeui.sh)** — Installable `.claude/skills/SKILL.md` style packs (glassmorphism, brutalist, etc.) with accessibility and blur rules.

## 3. Rules to keep aesthetics from turning into slop

- **Glassmorphism:** always test text contrast directly over the *brightest* spot behind the blur. Without a crisp `1px` specular border and subtle backing tint, glass melts into mud.
- **Claymorphism / Neumorphism:** use sparingly as focal cards, toggles, or dials — never build an entire dense dashboard out of puffy low-contrast shadows.
- **Neobrutalism:** limit loud hues to 1–2 accents + neutral cream/white canvas; keep body copy crisp dark ink.
- **Dark gradients:** always pair smooth multi-stop gradients with subtle SVG/canvas noise (`opacity 0.025–0.04`) to eliminate ugly 8-bit banding.
- **Typography pairings:** never fall back to `Inter`/`Roboto`/`Arial` by habit — pull distinctive open-source fonts from `vercel/geist-font`, `fontsource`, `fontshare.com`, `uncut.wtf`, or `velvetyne.fr`.
