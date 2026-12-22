# 30 design-architecture options (Batch 1 + Batch 2)

At the start of a new build or open-ended redesign, present **Batch 1 (15 distinct options)** tailored to the user's domain (shortlist names, layout anatomy, mood, type pairing, and motion). If the user rejects all 15, present **Batch 2 (15 completely different options — zero repeats)**.

---

## Batch 1 (Options 1–15)

| # | Name | Layout anatomy | Surface & color | Typography pair | Motion feel | Best fit |
|---:|---|---|---|---|---|---|
| 1 | **Warm Paper Editorial** | Asymmetric split hero, hairline-ruled rows, spacious prose bands | `#FAF8F4` paper, `#FFFFFF` cards, `#18181B` ink, teal or rust accent | `Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono` | Calm `180ms ease-out`, subtle scroll fade | SaaS marketing, fintech, writing tools |
| 2 | **Flat Architectural Zinc** | Compact top bar, tight asymmetric grid, solid surfaces, zero glow | `#0B0B0D` canvas, `#121215` surface, `8%` white hairlines, crisp off-white ink | `Geist` + `Geist Mono` | Instant `140ms`, crisp border highlight | Dev tools, CLIs, API docs |
| 3 | **Classical Framed Showcase** | Full-bleed architectural/photo hero, floating pill nav, crisp white sheet overlap | Sky/stone photography + `#FFFFFF` foreground cards, deep navy accent | High-contrast serif + geometric sans | Gentle scale settle on hero scroll | Digital storefronts, luxury, curated shops |
| 4 | **Swiss Grid Newsprint** | Exposed `1px` grid columns, numbered index margins, sharp `0–2px` corners | `#F1F0EC` newsprint, `#111111` rules, single signal red/blue | `IBM Plex Sans` + `IBM Plex Mono` | Minimal snap transitions | Magazines, design studios, specs |
| 5 | **Linear Dark Hairline** | Centered display hero, wide framed product screenshot, hairline bento rows | `#08090A` void, subtle slate lift, single restrained cool accent | `Space Grotesk` / `Geist` + mono | Shared `layoutId` pills, subtle reveal | Issue trackers, B2B SaaS, roadmaps |
| 6 | **Desktop Focus Workbench** | Collapsed empty rails on launch, centered composer/canvas, slide-over inspector | Matte charcoal `#0F1013`, tonal pane contrast (no double borders) | `Plus Jakarta Sans` + `JetBrains Mono` | Fast drawer spring, zero jitter | Tauri/Electron IDEs, AI coding apps |
| 7 | **Left-Rail Preferences Console** | `200px` grouped category rail + scrollable ruled rows, live steppers & switches | Neutral light `#F8F8FA` or dark `#101114`, hairline row dividers | Clean grotesque + `tabular-nums` mono | `160ms` switch thumb glide | Settings windows, admin consoles |
| 8 | **Modular Bento Showcase** | Asymmetric `2×2` / `2×1` / `1×2` tiles sized by content weight (never 3 equal boxes) | Neutral stone or slate canvas, tonal tile differentiation | Bold display sans + compact body | Soft hover lift (`translateY(-2px)`) | Feature launches, release notes |
| 9 | **Interactive Sandbox Hero** | Live runnable widget directly in the hero above the fold, docs links below | High-contrast matte canvas, crisp code editor surface | Display grotesque + `JetBrains Mono` | Live state transitions (`AnimatePresence`) | Libraries, SDKs, dev platforms |
| 10 | **Vertical Chapter Narrative** | Full-height paced chapters alternating spacious story and compact proof rows | Alternating light/dark band rhythm | Editorial serif + crisp sans | Scroll-linked progress hairline | Brand launches, agency case studies |
| 11 | **Refractive Liquid Glass** | Atmospheric photography backdrop, translucent rounded panels, sharp rim highlights | Rich real photography + frosted `blur(20px)` neutral tint | Clean geometric sans (verified contrast) | Tactile spring sheets (`Vaul`) | Media apps, weather, macOS-style UI |
| 12 | **Neobrutalist Creator Drop** | Hard `2–3px` black borders, flat unblurred offset shadows, loud block contrast | Cream `#FFF8E7` + 1–2 bold primaries (`#FF5C35` / `#FACC15`) | Heavy grotesque / mono badges | Snappy button press (`2px, 2px`) | Indie tools, creator stores, hackathons |
| 13 | **Industrial Telemetry Dark** | Dense tabular grid, crisp monospace headers, micro sparklines, sharp corners | `#090B0E` steel dark, `#12161C` cells, single amber/green signal | `IBM Plex Mono` + compact sans | Zero fluff, instant live updates | Observability, trading, ops dashboards |
| 14 | **Monochrome Swiss Portfolio** | Oversized index typography, full-bleed project plates, sticky title rail | Pure `#FFFFFF` / `#0C0C0D`, zero accent color | Tight grotesque (`-0.04em`) | Smooth `Lenis` scroll pacing | Photographers, architects, studios |
| 15 | **Two-Column Documentation Hub** | Clean left nav tree + `65ch` prose column + right sticky TOC | Calm `#FFFFFF` or `#0E0F12`, zero marketing distractions | Readable sans + crisp code mono | Instant active-link highlight | API docs, handbooks, OSS wikis |

---

## Batch 2 (Options 16–30 — offer when the user rejects all of Batch 1)

| # | Name | Layout anatomy | Surface & color | Typography pair | Motion feel | Best fit |
|---:|---|---|---|---|---|---|
| 16 | **Playful Clay Consumer** | Soft inflated rounded cards, generous gaps, friendly spot illustrations | Soft pastel substrate + dual inset clay shadows | Rounded friendly sans (`Nunito`/similar) | Soft bouncy spring release | Kids apps, onboarding, wellness |
| 17 | **Hardware Dial Soft UI** | Tactile monochrome console with sculpted knobs, toggles & subtle meters | Warm light gray `#E6E8EC` or matte slate `#1E2128` | Crisp technical sans + mono readout | Physics-damped dial rotation | Audio gear, smart-home, timers |
| 18 | **Split-Screen Sticky Media** | 50% fixed visual gallery/video on left, scrolling specification story on right | Clean off-white or deep espresso | Editorial serif + neo-grotesk | Smooth crossfade per section | Physical products, apparel, furniture |
| 19 | **Magazine Masthead Broadsheet** | Centered monumental wordmark, hairline date bar, asymmetric multi-column lead | Warm ivory `#F9F6EE`, charcoal ink, muted burgundy rule | High-contrast display serif + body serif | Restraint only (subtle image reveal) | Publishing, essays, newsletters |
| 20 | **Terminal Command-First** | Keyboard-first `Cmd+K` spotlight canvas, monospace rows, status bar footer | Deep charcoal `#0D1014`, cyan or emerald cursor accent | `JetBrains Mono` / `Berkeley Mono`-style | Sub-120ms instant transitions | Dev utilities, launchers, SSH tools |
| 21 | **Horizontal Filmstrip Gallery** | Side-scrolling full-height project frames with subtle index ruler | Deep cinema `#070708`, neutral bone ink | Wide grotesque + tiny mono captions | Velocity-mapped horizontal scroll | Film, 3D studios, art direction |
| 22 | **Spatial 3D Stage** | Full-viewport `LUME` / `R3F` interactive object center-stage, minimal HUD corners | Soft studio cyclorama or void dark | Minimalist geometric sans | Pointer-reactive orbit + inertia | Hardware demos, WebGL showcases |
| 23 | **Dense Financial Ledger** | Compact header filters, 3 numeric KPIs (no icon boxes), virtualized sortable table | Crisp `#FFFFFF` or `#0E1013`, emerald/rose semantic deltas only | `Plus Jakarta Sans` + `tabular-nums` mono | Instant sort/filter, `NumberFlow` KPIs | Billing, invoicing, crypto/stocks |
| 24 | **Archival Index Directory** | Huge searchable/filterable ledger of items with tag chips and instant previews | Off-white `#F5F4F0` or matte dark, hairline rows | Clean sans + mono metadata | Zero-config `AutoAnimate` filtering | Directories, asset libraries, catalogs |
| 25 | **Conversational Canvas** | Centered wide thread stream + floating bottom prompt composer + expandable artifact pane | Calm light `#FCFCFC` or dark `#0C0D10` | Readable sans + crisp code blocks | Smooth token streaming, spring drawer | AI assistants, research tools |
| 26 | **Poster / Brutal Display** | Full-viewport bleeding headlines, stark asymmetric cuts, raw photography | Stark black/white + one loud vermilion/acid hit | Experimental `Velvetyne` / `UNCUT` display | Snappy stepped reveal | Music, events, streetwear, festivals |
| 27 | **Soft Organic Wellness** | Rounded `24px` containers, botanical tones, generous whitespace, calm imagery | Sage `#EEF2EC`, cream `#FBF9F5`, deep forest ink | Humanist serif + soft grotesque | Slow calm `320ms ease-out` | Health, meditation, skincare, travel |
| 28 | **Blueprint / Technical CAD** | Hairline coordinate grid, dimension callouts, crisp inline `4px`-grid SVG diagrams | Drafting navy `#0C1929` or off-white vellum, crisp cyan/ink lines | Technical mono + clean sans | Crisp mechanical reveal | Engineering tools, robotics, hardware |
| 29 | **Interactive Pricing Calculator** | Lead slider/stepper configurator directly beside live breakdown summary | Clean light `#FFFFFF` + neutral border dividers | Grotesque + `NumberFlow` rolling totals | Smooth spring numbers | Usage-based SaaS, cloud infra |
| 30 | **Kinetic Scroll Story** | `GSAP` / `Motion` pinned visual viewport paired with concise narrative beats | High-contrast dark or clean editorial light | Tight bold display + crisp short copy | Pinned scroll transforms + reduced-motion fallback | Flagship product announcements |

> When presenting options in chat, keep each item to 1–2 scannable lines tailored to the user's actual product (never dump generic placeholder copy). Ask which number they want — or offer Batch 2 immediately if none match.
