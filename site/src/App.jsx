import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { RESOURCES } from "./data/resources.js";
import { scanText } from "../../skills/web-craft/scripts/scan-core.mjs";

const EASE_OUT = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: "some" };

const NAV_ITEMS = [
  { href: "#showcase", label: "Showcase" },
  { href: "#pipeline", label: "7 Steps" },
  { href: "#compare", label: "Pattern Check" },
  { href: "#playground", label: "slop-lint" },
  { href: "#catalog", label: "139 Resources" },
];

const INSTALL_COMMANDS = {
  cli: {
    label: "skills CLI",
    prefix: "$",
    cmd: "npx skills add thommybabaprs/web-craft --skill web-craft",
    note: "Installs only skills/web-craft/ (~110 KB) without site assets or screenshots.",
  },
  win: {
    label: "Windows",
    prefix: ">",
    cmd: "irm https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.ps1 | iex",
    note: "Backs up any existing install and preserves custom files unless -Force is passed.",
  },
  unix: {
    label: "macOS/Linux",
    prefix: "$",
    cmd: "curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash",
    note: "Backs up any existing install and preserves custom files unless --force is passed.",
  },
  clone: {
    label: "Git",
    prefix: "$",
    cmd: "git clone https://github.com/thommybabaprs/web-craft.git && cd web-craft && bash ./install.sh",
    note: "Clone locally to inspect references, run node --test, or customize rules.",
  },
};

const PIPELINE = [
  { step: "Step 1", title: "Present 15 architecture options", body: "Offer 15 distinct layout, palette, type, and motion directions (Batch 1). If all 15 are rejected, offer a completely fresh Batch 2 (Options 16–30)." },
  { step: "Step 2", title: "Inspect 3–5 real references", body: "Visually examine 3–5 shipped websites/screens and read commit-pinned upstream skill docs (read-only). Search GitHub for novel app types." },
  { step: "Step 3", title: "Lock the 5-line design contract", body: "Fix audience, mode (Operate/Read/Persuade/Experience), OKLCH/CSS variables, max 2 fonts + mono, and concrete macro layout." },
  { step: "Step 4", title: "Choose real UI primitives", body: "Use Tailwind, Radix/Base UI/shadcn, Lucide/Phosphor, Sonner, cmdk, Vaul, and motion — never raw ugly HTML checkboxes or unstyled modals." },
  { step: "Step 5", title: "Build stage, geometry & states", body: "4px grid, concentric radii, max 1 bordered container level, collapsed empty sidebars, truthful provider states, and full empty/loading/error coverage." },
  { step: "Step 6", title: "9-pass cleanup & static scan", body: "Run the ordered 9-pass unslop cleanup and run slop-lint.mjs on your source directory as a mechanical helper (never as sole proof)." },
  { step: "Step 7", title: "Side-by-side redline check", body: "Capture real screenshots (1440, 1280, 768, 390, empty state, modals), compare against your 3–5 references, fix defects, and re-verify.", gate: true },
];

// Real source snippets passed straight into the real scanText() engine (zero hardcoded counts!)
const SAMPLE_SLOP = [
  "<div", // slop-lint-ignore
  "  onClick={openModal}", // slop-lint-ignore
  '  className="from-purple-500 to-indigo-600 transition-all duration-700 ease-in"', // slop-lint-ignore
  ">",
  '  <input type="checkbox" />', // slop-lint-ignore
  '  <input type="number" />', // slop-lint-ignore
  "  <p>Runs via tokio::process::Command (subprocess)</p>", // slop-lint-ignore
  "  <span>Anahtar / komut yok</span>", // slop-lint-ignore
  "  <button>Loading...</button>", // slop-lint-ignore
  "</div>",
].join("\n");

const SAMPLE_CLEAN = [
  "<button",
  '  type="button"',
  "  onClick={openLedger}",
  '  className="rounded-md bg-[#f4f4f2] px-4 py-2 text-[#0b0b0d] transition-transform duration-150 ease-out focus-visible:outline-2"',
  ">",
  "  Open ledger",
  "</button>",
  '<Switch checked={enabled} onCheckedChange={setEnabled} aria-label="Auto sync" />',
  '<p role="status" aria-live="polite">Loading payouts…</p>',
].join("\n");

const CATEGORIES = ["all", "UI & Core", "Design Skills", "Styles & DESIGN.md", "Motion & 3D", "Inspiration", "Patterns & Assets"];

function WebCraftLogo() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      alt=""
      width="24"
      height="24"
      className="brand-logo"
      aria-hidden="true"
    />
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [installKey, setInstallKey] = useState("cli");
  const [copied, setCopied] = useState(false);
  const [code, setCode] = useState(SAMPLE_SLOP);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [pricing, setPricing] = useState("all");
  const [mcpOnly, setMcpOnly] = useState(false);
  const [viewMode, setViewMode] = useState("rows");
  const [expanded, setExpanded] = useState(false);

  const showcaseRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  const { scrollYProgress: showcaseProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "center center"],
  });
  const showcaseScale = useTransform(showcaseProgress, [0, 1], [0.97, 1]);
  const showcaseY = useTransform(showcaseProgress, [0, 1], [24, 0]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Dynamically computed counts (never hardcoded fake text)
  const slopCompareHits = useMemo(() => scanText(SAMPLE_SLOP, "Before.tsx"), []);
  const cleanCompareHits = useMemo(() => scanText(SAMPLE_CLEAN, "After.tsx"), []);
  const slopCompareErr = slopCompareHits.filter((h) => h.severity === "error").length;
  const slopCompareWarn = slopCompareHits.filter((h) => h.severity === "warn").length;

  const lintHits = useMemo(() => scanText(code, "snippet.tsx"), [code]);
  const lintErrors = lintHits.filter((h) => h.severity === "error").length;
  const lintWarns = lintHits.filter((h) => h.severity === "warn").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((r) => {
      if (category !== "all" && r.category !== catKey(category)) return false;
      if (pricing !== "all" && r.pricing !== pricing) return false;
      if (mcpOnly && !r.mcp) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.license.toLowerCase().includes(q)
      );
    });
  }, [query, category, pricing, mcpOnly]);

  function catKey(c) {
    return c;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMANDS[installKey].cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-rail" style={{ scaleX }} aria-hidden="true" />
      <a href="#main" className="skip-link">Skip to main content</a>

      <header className="site-nav">
        <div className="container nav-inner">
          <a href="#" className="brand">
            <WebCraftLogo />
            web-craft
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href="https://github.com/thommybabaprs/web-craft"
              className="btn btn-secondary btn-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a href="#install" className="btn btn-primary btn-sm">Install</a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav"
              className="mobile-drawer"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
            >
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              <a
                href="https://github.com/thommybabaprs/web-craft"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                GitHub
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main">
        {/* Flat architectural hero */}
        <section className="hero" id="install">
          <div className="container hero-grid">
            <div>
              <h1 className="hero-title">
                Stop shipping <em>identical</em> AI pages.
              </h1>
              <p className="hero-lead">
                Standalone design-engineering skill in <code>skills/web-craft/</code>. Offers 15+15 architecture options, pins upstream references to verified commits, pairs real UI primitives with motion, and ships a tested static scanner.
              </p>
              <div className="hero-cta-row">
                <a href="#catalog" className="btn btn-primary">Explore {RESOURCES.length} resources</a>
                <a href="#playground" className="btn btn-secondary">Try slop-lint</a>
              </div>

              <div className="hero-metrics tabular">
                <div>
                  <span className="metric-val">{RESOURCES.length}</span>
                  <span className="metric-label">curated sources</span>
                </div>
                <div>
                  <span className="metric-val">15+15</span>
                  <span className="metric-label">architecture options</span>
                </div>
                <div>
                  <span className="metric-val">7</span>
                  <span className="metric-label">execution steps</span>
                </div>
                <div>
                  <span className="metric-val">v2.0.0</span>
                  <span className="metric-label">MIT license</span>
                </div>
              </div>
            </div>

            <aside className="install-shell" aria-label="Install commands">
              <div className="install-inner">
                <div className="install-tabs" role="tablist" aria-label="Installation method">
                  {Object.entries(INSTALL_COMMANDS).map(([key, item]) => {
                    const active = installKey === key;
                    return (
                      <button
                        key={key}
                        className="tab-btn"
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => {
                          setInstallKey(key);
                          setCopied(false);
                        }}
                      >
                        {active && (
                          <motion.span
                            layoutId="install-tab-indicator"
                            className="tab-active-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          />
                        )}
                        <span className="tab-label">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="install-body">
                  <div className="cmd-box">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={installKey}
                        className="cmd-text"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14, ease: EASE_OUT }}
                      >
                        <span className="cmd-prefix" aria-hidden="true">
                          {INSTALL_COMMANDS[installKey].prefix}
                        </span>
                        {INSTALL_COMMANDS[installKey].cmd}
                      </motion.p>
                    </AnimatePresence>
                    <button
                      type="button"
                      className={`copy-btn ${copied ? "copied" : ""}`}
                      onClick={handleCopy}
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <p className="install-note">{INSTALL_COMMANDS[installKey].note}</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Real production showcase */}
        <section className="section" id="showcase" ref={showcaseRef}>
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            >
              <h2 className="section-title">Built with web-craft</h2>
              <p className="section-desc">
                One shipped storefront created with this skill. See <code>examples/benchmark-protocol.md</code> for how to run reproducible A/B tests across 3–5 prompts.
              </p>
            </motion.div>

            <motion.a
              href="https://kuzvio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="showcase-frame"
              style={{ scale: showcaseScale, y: showcaseY }}
            >
              <img
                src={`${import.meta.env.BASE_URL}showcase-kuzvio.jpg`}
                alt="Kuzvio storefront built with web-craft"
                className="showcase-img"
              />
              <div className="showcase-bar tabular">
                <span style={{ color: "var(--ink)" }}>kuzvio.vercel.app</span>
                <span style={{ color: "var(--accent-hover)" }}>Open live site →</span>
              </div>
            </motion.a>
          </div>
        </section>

        {/* 7-step hairline-ruled pipeline */}
        <section className="section" id="pipeline">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">7-step execution loop</h2>
              <p className="section-desc">
                One unified <code>SKILL.md</code> replaces the old split rules — no contradictory reference counts, no bloated context.
              </p>
            </div>

            <div className="pipeline-list">
              {PIPELINE.map((item, idx) => (
                <motion.div
                  key={item.step}
                  className={`pipe-row ${item.gate ? "is-gate" : ""}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_OUT }}
                >
                  <span className="pipe-num tabular">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Honest illustrative pattern comparison with REAL computed lint output */}
        <section className="section" id="compare">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Illustrative pattern check</h2>
              <p className="section-desc">
                Both code snippets below are scanned live by the exact <code>scanText()</code> engine in <code>skills/web-craft/scripts/slop-lint.mjs</code> — no hardcoded results.
              </p>
            </div>

            <div className="compare-grid">
              <div className="specimen">
                <div className="specimen-head">
                  <span>Before.tsx (illustrative slop snippet)</span>
                  <span className="badge badge-err tabular">{slopCompareErr} error(s)</span>
                </div>
                <pre className="specimen-code">{SAMPLE_SLOP}</pre>
                <div className="specimen-foot status-bad tabular">
                  {`Computed: ${slopCompareErr} error(s), ${slopCompareWarn} warning(s) across ${slopCompareHits.map((h) => h.id).filter((v, i, a) => a.indexOf(v) === i).join(", ")}`}
                </div>
              </div>

              <div className="specimen">
                <div className="specimen-head">
                  <span>After.tsx (illustrative clean snippet)</span>
                  <span className="badge badge-pass tabular">{cleanCompareHits.length} issues</span>
                </div>
                <pre className="specimen-code">{SAMPLE_CLEAN}</pre>
                <div className="specimen-foot status-good tabular">
                  {cleanCompareHits.length === 0
                    ? "Computed: PASS — 0 static matches (visual redline still required)"
                    : `Computed: ${cleanCompareHits.length} issue(s)`}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live slop-lint playground */}
        <section className="section" id="playground">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Live slop-lint playground</h2>
              <p className="section-desc">
                Catches multiline <code>&lt;div onClick&gt;</code>, CSS <code>outline: none</code>, hex purple gradients, raw checkboxes/number inputs, leaked internals, and lazy status strings.
              </p>
            </div>

            <div className="lint-grid">
              <div className="lint-pane">
                <div className="pane-head">
                  <label htmlFor="lint-input">snippet.tsx</label>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button type="button" className="copy-btn" onClick={() => setCode(SAMPLE_SLOP)}>
                      Slop sample
                    </button>
                    <button type="button" className="copy-btn" onClick={() => setCode(SAMPLE_CLEAN)}>
                      Clean sample
                    </button>
                  </div>
                </div>
                <textarea
                  id="lint-input"
                  className="lint-editor"
                  spellCheck={false}
                  aria-label="Code snippet to lint"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </div>

              <div className="lint-pane">
                <div className="pane-head">
                  <span>Findings</span>
                  <span
                    className={`badge tabular ${
                      lintHits.length === 0 ? "badge-pass" : lintErrors > 0 ? "badge-err" : "badge-warn"
                    }`}
                  >
                    {lintHits.length === 0 ? "PASS · 0 matches" : `${lintErrors} error(s) · ${lintWarns} warning(s)`}
                  </span>
                </div>
                <div className="lint-results" aria-live="polite">
                  <AnimatePresence initial={false}>
                    {lintHits.length === 0 ? (
                      <motion.div
                        key="lint-pass"
                        className="lint-empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16 }}
                      >
                        PASS — zero static rule matches. Visual review is still mandatory.
                      </motion.div>
                    ) : (
                      lintHits.map((hit, idx) => (
                        <motion.div
                          key={`${hit.id}-${hit.line}-${idx}`}
                          className={`lint-item ${hit.severity}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.15, ease: EASE_OUT }}
                        >
                          <div className="lint-item-head">
                            <strong>{`${hit.id} · line ${hit.line}`}</strong>
                            <span className={`badge ${hit.severity === "error" ? "badge-err" : "badge-warn"}`}>
                              {hit.severity.toUpperCase()}
                            </span>
                          </div>
                          <div style={{ color: "var(--ink-secondary)" }}>{hit.message}</div>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <p className="lint-disclaimer">
              Note: <code>slop-lint.mjs</code> is a lightweight static scanner (comment stripping + multiline JSX/HTML tag &amp; CSS block parsing). Passing it does not replace visual redline review against real references.
            </p>
          </div>
        </section>

        {/* Scrollable 139-resource catalog */}
        <section className="section" id="catalog">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">{RESOURCES.length} curated resources</h2>
              <p className="section-desc">
                Search UI primitives, AI design skills, aesthetic styles, motion/3D tools, inspiration sites, fonts, icons, and color systems.
              </p>
            </div>

            <div className="cat-pills" role="tablist" aria-label="Resource categories">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`cat-pill ${active ? "active" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    {active && (
                      <motion.span
                        layoutId="category-pill-active"
                        className="cat-pill-bg"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="tab-label">{cat === "all" ? `All (${RESOURCES.length})` : cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="explorer-controls">
              <label htmlFor="res-search" className="sr-only">Search resources</label>
              <input
                id="res-search"
                className="search-input"
                type="search"
                placeholder="Search by name, license, or purpose…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <label htmlFor="res-pricing" className="sr-only">Filter by pricing</label>
              <select
                id="res-pricing"
                className="filter-select"
                value={pricing}
                onChange={(e) => setPricing(e.target.value)}
              >
                <option value="all">Any pricing</option>
                <option value="Free">Free</option>
                <option value="Freemium">Freemium</option>
                <option value="Paid">Paid</option>
              </select>

              <button
                type="button"
                className={`chip-toggle ${mcpOnly ? "active" : ""}`}
                aria-pressed={mcpOnly}
                onClick={() => setMcpOnly((v) => !v)}
              >
                MCP only
              </button>

              <div className="view-toggle" role="group" aria-label="Layout view">
                <button
                  type="button"
                  className={`view-btn ${viewMode === "rows" ? "active" : ""}`}
                  aria-pressed={viewMode === "rows"}
                  onClick={() => setViewMode("rows")}
                >
                  Rows
                </button>
                <button
                  type="button"
                  className={`view-btn ${viewMode === "cards" ? "active" : ""}`}
                  aria-pressed={viewMode === "cards"}
                  onClick={() => setViewMode("cards")}
                >
                  Cards
                </button>
              </div>
            </div>

            <div className="catalog-shell">
              <div className={`catalog-scroll ${expanded ? "is-expanded" : ""}`}>
                {filtered.length === 0 ? (
                  <div className="empty-state">
                    No matching resources. Clear filters or try a different term.
                  </div>
                ) : viewMode === "rows" ? (
                  <table className="res-table">
                    <thead>
                      <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Category</th>
                        <th scope="col">Pricing &amp; license</th>
                        <th scope="col">MCP</th>
                        <th scope="col">Use case</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((r) => (
                        <tr key={r.name}>
                          <td>
                            <a className="res-name" href={r.url} target="_blank" rel="noopener noreferrer">
                              {r.name}
                            </a>
                          </td>
                          <td><span className="badge">{r.category}</span></td>
                          <td>
                            <div className="tabular">{r.pricing}</div>
                            <div style={{ fontSize: "0.75rem", color: "var(--ink-muted)" }}>{r.license}</div>
                          </td>
                          <td>
                            {r.mcp ? <span className="badge badge-accent">MCP</span> : <span style={{ color: "var(--ink-muted)" }}>—</span>}
                          </td>
                          <td className="res-desc">{r.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="res-cards">
                    {filtered.map((r) => (
                      <a
                        key={r.name}
                        className="res-card"
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className="res-card-top">
                          <span className="res-name">{r.name}</span>
                          {r.mcp && <span className="badge badge-accent">MCP</span>}
                        </div>
                        <p className="res-card-desc">{r.desc}</p>
                        <div className="res-card-meta tabular">
                          <span className="badge">{r.category}</span>
                          <span style={{ color: "var(--ink-muted)", fontSize: "0.74rem" }}>
                            {r.pricing} · {r.license}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="catalog-bar tabular" aria-live="polite">
                <span>
                  {`Showing ${filtered.length} of ${RESOURCES.length} curated resources`}
                  {!expanded && filtered.length > 6 ? " · scroll inside panel" : ""}
                </span>
                {filtered.length > 6 && (
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => setExpanded((v) => !v)}
                  >
                    {expanded ? "Collapse panel" : "Expand all"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: "8px" }}>
              <WebCraftLogo />
              web-craft
            </div>
            <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--ink-muted)" }}>
              Built with React, Vite, and Motion. MIT licensed.
            </p>
          </div>
          <div className="footer-links">
            <a href="https://github.com/thommybabaprs/web-craft" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://kuzvio.vercel.app/" target="_blank" rel="noopener noreferrer">Kuzvio</a>
            <a href="https://github.com/thommybabaprs/web-craft/blob/main/skills/web-craft/SKILL.md" target="_blank" rel="noopener noreferrer">SKILL.md</a>
            <a href="https://github.com/thommybabaprs/web-craft/blob/main/README.tr.md" target="_blank" rel="noopener noreferrer">Türkçe README</a>
            <a href="https://github.com/thommybabaprs/web-craft/releases" target="_blank" rel="noopener noreferrer">Releases</a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
