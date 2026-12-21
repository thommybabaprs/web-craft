import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { RESOURCES } from "./data/resources.js";

const EASE_OUT = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: "some" };

const INSTALL_COMMANDS = {
  cli: {
    label: "skills CLI",
    prefix: "$",
    cmd: "npx skills add thommybabaprs/web-craft",
    note: "Works with Antigravity, Claude Code, Cursor, Codex, and skills-compatible agents.",
  },
  win: {
    label: "Windows",
    prefix: ">",
    cmd: "irm https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.ps1 | iex",
    note: "Zero-clone Windows install straight into ~/.gemini/config/skills/web-craft.",
  },
  unix: {
    label: "macOS/Linux",
    prefix: "$",
    cmd: "curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash",
    note: "Zero-clone macOS/Linux install. Pass -s -- --target claude for Claude Code.",
  },
  clone: {
    label: "Git",
    prefix: "$",
    cmd: "git clone https://github.com/thommybabaprs/web-craft.git && cd web-craft && bash ./install.sh",
    note: "Clone locally to inspect references, edit rules, or run scripts/slop-lint.mjs.",
  },
};

const PIPELINE = [
  {
    step: "Step 1",
    tag: "upstream reads",
    title: "Read upstream skill repos",
    body: "Open actual upstream files (taste-skill, unslop, impeccable, emilkowalski/skills, affectui, tastecode) instead of relying on summaries.",
  },
  {
    step: "Step 2",
    tag: "visual refs",
    title: "Inspect real screens first",
    body: "Examine 2–3 real sites or search GitHub for novel app types and log concrete layout, panel, control, and spacing notes.",
  },
  {
    step: "Step 3",
    tag: "contract",
    title: "Lock 5-line design contract",
    body: "Define audience, mode (Operate/Read/Persuade/Experience), substrate/accent, type pair, and non-generic macro rhythm.",
  },
  {
    step: "Step 4",
    tag: "primitives + motion",
    title: "Build with real UI primitives",
    body: "Use Tailwind/Radix/shadcn/Lucide/motion for dialogs, switches, steppers, drawers, and scroll choreography — never raw ugly HTML inputs.",
  },
  {
    step: "Step 5",
    tag: "9-pass + lint",
    title: "9-pass unslop & regex scan",
    body: "Run the ordered 9-pass cleanup and scripts/slop-lint.mjs as a mechanical helper (never as sole proof of craft).",
  },
  {
    step: "Step 6",
    tag: "redline gate",
    title: "Side-by-side redline check",
    body: "Compare live screenshots (empty state, active state, modals, mobile) directly against your Step 2 references and fix every defect.",
    gate: true,
  },
];

const LINT_RULES = [
  { id: "MOTION-01", severity: "error", pattern: /\bease-in\b(?!-out)/g, message: "Avoid ease-in on UI transitions. Use ease-out or a custom cubic-bezier." }, // slop-lint-ignore
  { id: "MOTION-02", severity: "error", pattern: /transition\s*:\s*all\b|\btransition-all\b/g, message: "Avoid transition: all. Specify transform, opacity, or clip-path." }, // slop-lint-ignore
  { id: "MOTION-03", severity: "warn", pattern: /duration-(?:500|700|1000)\b|transition-duration\s*:\s*(?:[5-9]\d\d|\d{4,})ms/g, message: "UI transition >= 500ms may feel sluggish. Aim under 300ms." },
  { id: "A11Y-01", severity: "error", pattern: /\boutline-none\b(?![^\n]*focus-visible)/g, message: "Removing outline without focus-visible replacement breaks keyboard navigation." },
  { id: "A11Y-02", severity: "warn", pattern: /<(?:div|span)\b[^>]*\bonClick\s*=/g, message: "Interactive click on <div>/<span>. Prefer semantic <button> or <a>." },
  { id: "A11Y-03", severity: "error", pattern: /onPaste\s*=\s*\{[^}]*preventDefault/g, message: "Never block paste inside form inputs." },
  { id: "SLOP-01", severity: "warn", pattern: /\b(?:from|via|to)-(?:purple|indigo|violet)-(?:400|500|600|700)\b/g, message: "Default purple/indigo gradient detected. Verify brand intent." },
  { id: "SLOP-02", severity: "warn", pattern: /shadow-(?:purple|indigo|violet)-\d+/g, message: "Colored purple/indigo glow shadow detected." },
  { id: "COPY-01", severity: "error", pattern: /\blorem ipsum\b/gi, message: "Placeholder lorem ipsum copy detected." }, // slop-lint-ignore
  { id: "COPY-02", severity: "warn", pattern: />\s*0[1-9]\s*\/\/\s*</g, message: "Decorative 01 // numbering tell detected (U2)." },
  { id: "COPY-03", severity: "warn", pattern: /\b(?:Loading|Saving|Submitting|Processing)\.\.\./g, message: "Use typographic ellipsis (…) instead of three ASCII dots." },
  { id: "FONT-01", severity: "warn", pattern: /font-family\s*:\s*['"]?(?:Inter|Roboto|Arial|Open Sans)\b/gi, message: "Default template font detected. Confirm intentional pairing." },
  { id: "APP-01", severity: "warn", pattern: /<input\b[^>]*type\s*=\s*["']checkbox["']/gi, message: "Raw HTML checkbox detected. Prefer a styled Switch/Checkbox primitive in product UI." },
  { id: "APP-02", severity: "warn", pattern: /<input\b[^>]*type\s*=\s*["']number["']/gi, message: "Raw HTML number input detected. Consider a live stepper or slider." },
  { id: "COPY-04", severity: "warn", pattern: /\btokio::process::Command\b|\(subprocess\)|\btauri::command\b/gi, message: "Implementation internal leaked into UI code. Keep user-facing copy plain." },
  { id: "COPY-05", severity: "warn", pattern: /Anahtar\s*\/\s*komut\s*yok|Key\s*\/\s*command\s*missing/gi, message: "Lazy mixed status label detected. Give API keys and CLI binaries distinct states." },
];

const SAMPLE_SLOP = [
  '<div onClick={openModal} className="from-purple-500 to-indigo-600 shadow-purple-500/40 transition-all duration-700 ease-in outline-none">', // slop-lint-ignore
  "  <span>01 //</span>", // slop-lint-ignore
  "  <p>Lorem ipsum dolor sit amet, consectetur...</p>", // slop-lint-ignore
  "  <button>Loading...</button>", // slop-lint-ignore
  "</div>",
  "<style>",
  "  .title { font-family: Inter, sans-serif; }", // slop-lint-ignore
  "</style>",
].join("\n");

const SAMPLE_CLEAN = [
  "<button",
  '  type="button"',
  "  onClick={openLedger}",
  '  className="rounded-full bg-white px-4 py-2 text-[#08090a] transition-transform duration-150 ease-out focus-visible:outline-2"',
  ">",
  "  Open ledger",
  "</button>",
  '<p role="status" aria-live="polite">Loading payouts…</p>',
  "<MotionConfig reducedMotion=\"user\">{children}</MotionConfig>",
].join("\n");

const CATEGORIES = ["all", "UI & Core", "Design Skills", "Styles & DESIGN.md", "Motion & 3D", "Inspiration", "Patterns & Assets"];

function runLint(source) {
  const lines = source.split(/\r?\n/);
  const hits = [];
  lines.forEach((line, idx) => {
    if (line.includes("slop-lint-ignore")) return;
    LINT_RULES.forEach((rule) => {
      rule.pattern.lastIndex = 0;
      if (rule.pattern.test(line)) {
        hits.push({
          key: `${rule.id}-${idx}`,
          line: idx + 1,
          id: rule.id,
          severity: rule.severity,
          message: rule.message,
        });
      }
    });
  });
  return hits;
}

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

  // Scroll-linked atmosphere parallax
  const auraY = useTransform(scrollYProgress, [0, 0.5], [0, -140]);
  const auraScale = useTransform(scrollYProgress, [0, 0.45], [1, 1.14]);
  const leftAuraY = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const rightAuraY = useTransform(scrollYProgress, [0, 1], [0, 180]);

  // Showcase scroll-linked perspective settle
  const { scrollYProgress: showcaseProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "center center"],
  });
  const showcaseScale = useTransform(showcaseProgress, [0, 1], [0.94, 1]);
  const showcaseY = useTransform(showcaseProgress, [0, 1], [36, 0]);
  const showcaseOpacity = useTransform(showcaseProgress, [0, 0.45], [0.6, 1]);

  const lintHits = useMemo(() => runLint(code), [code]);
  const lintErrors = lintHits.filter((h) => h.severity === "error").length;
  const lintWarns = lintHits.filter((h) => h.severity === "warn").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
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
      {/* Scroll progress rail */}
      <motion.div className="scroll-rail" style={{ scaleX }} aria-hidden="true" />

      {/* Scroll-reactive ambient atmosphere */}
      <div className="atmosphere" aria-hidden="true">
        <motion.div className="aura aura-primary" style={{ y: auraY, scale: auraScale }} />
        <motion.div className="aura aura-left" style={{ y: leftAuraY }} />
        <motion.div className="aura aura-right" style={{ y: rightAuraY }} />
      </div>
      <div className="grain" aria-hidden="true" />

      <a href="#main" className="skip-link">Skip to main content</a>

      <header className="site-nav">
        <motion.div
          className="nav-inner"
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <a href="#" className="brand">
            <WebCraftLogo />
            web-craft
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#showcase">Showcase</a>
            <a href="#compare">Compare</a>
            <a href="#pipeline">Workflow</a>
            <a href="#playground">slop-lint</a>
            <a href="#catalog">139 Resources</a>
          </nav>

          <div className="nav-actions">
            <a
              href="https://github.com/thommybabaprs/web-craft"
              className="btn btn-glass btn-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a href="#install" className="btn btn-primary btn-sm">Install</a>
          </div>
        </motion.div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="hero" id="install">
          <div className="hero-horizon" aria-hidden="true" />
          <div className="container">
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              Stop shipping <em>identical</em> AI pages.
            </motion.h1>

            <motion.p
              className="hero-lead"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            >
              One modular design-engineering skill for Antigravity, Claude Code, Cursor, and Codex. Combines anti-slop rules, named aesthetic styles, scroll choreography, and a zero-dependency linter with 139 curated resources.
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
            >
              <a href="#catalog" className="btn btn-primary">Explore 139 resources</a>
              <a href="#playground" className="btn btn-glass">Try live slop-lint</a>
            </motion.div>

            {/* Shared layoutId install console */}
            <motion.aside
              className="install-shell"
              aria-label="Install commands"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.58, delay: 0.2, ease: EASE_OUT }}
            >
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
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.16, ease: EASE_OUT }}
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
            </motion.aside>

            <motion.div
              className="hero-metrics tabular"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT }}
            >
              <div className="metric-item"><span className="metric-val">139</span><span className="metric-label">sources</span></div>
              <div className="metric-item"><span className="metric-val">16</span><span className="metric-label">lint rules</span></div>
              <div className="metric-item"><span className="metric-val">React + Motion</span><span className="metric-label">v1.6.0</span></div>
              <div className="metric-item"><span className="metric-val">MIT</span><span className="metric-label">open</span></div>
            </motion.div>
          </div>
        </section>

        {/* Scroll-scaled real production showcase */}
        <section className="section" id="showcase" ref={showcaseRef}>
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <h2 className="section-title">Built with web-craft</h2>
              <p className="section-desc">
                A real shipped digital-product storefront created using this skill: architectural imagery, serif display hierarchy, frosted pill navigation, and clean light product cards.
              </p>
            </motion.div>

            <motion.a
              href="https://kuzvio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-frame"
              style={{ scale: showcaseScale, y: showcaseY, opacity: showcaseOpacity }}
            >
              <img
                src={`${import.meta.env.BASE_URL}showcase-kuzvio.jpg`}
                alt="Kuzvio storefront built with web-craft"
                className="showcase-img"
              />
              <div className="showcase-bar tabular">
                <span style={{ color: "var(--ink)" }}>kuzvio.vercel.app</span>
                <span style={{ color: "#a5b4fc" }}>Open live site →</span>
              </div>
            </motion.a>
          </div>
        </section>

        {/* Before / After */}
        <section className="section" id="compare">
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <h2 className="section-title">Default output vs. web-craft</h2>
              <p className="section-desc">
                Side-by-side HTML/CSS comparison rendered live: the generic template on the left against refined dark glass layering and hairline hierarchy on the right.
              </p>
            </motion.div>

            <motion.div
              className="glass-frame"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, ease: EASE_OUT }}
            >
              <div className="compare-grid">
                <div className="mock-frame mock-slop">
                  <div className="mock-chrome">
                    <span className="chrome-dots" aria-hidden="true"><i /><i /><i /></span>
                    <span>Before · default AI output</span>
                  </div>
                  <div className="slop-body">
                    <span className="slop-pill">INTRODUCING AI v2.4</span>
                    <h3 className="slop-h3">Revolutionize Your<br /><span>Workflow Seamlessly</span></h3>
                    <p className="slop-sub">Unlock next-level productivity with AI (powered by AI)</p>
                    <div className="slop-btns">
                      <span className="slop-btn-p">Get Started</span>
                      <span className="slop-btn-s">Learn More</span>
                    </div>
                    <div className="slop-cards">
                      <div className="slop-card">
                        <small>{"01 //"}</small>
                        <b>Blazing Fast</b>
                        <p>Seamless speed that scales effortlessly.</p>
                      </div>
                      <div className="slop-card">
                        <small>{"02 //"}</small>
                        <b>AI Powered</b>
                        <p>Smart workflows built for modern teams.</p>
                      </div>
                      <div className="slop-card">
                        <small>{"03 //"}</small>
                        <b>Enterprise Ready</b>
                        <p>Robust security for your growing business.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mock-frame mock-craft">
                  <div className="mock-chrome">
                    <span className="chrome-dots" aria-hidden="true"><i /><i /><i /></span>
                    <span>After · web-craft</span>
                  </div>
                  <div className="craft-body">
                    <div className="craft-nav">
                      <strong>tallyline</strong>
                      <div>
                        <span>Ledger</span>
                        <span>Docs</span>
                        <span style={{ color: "var(--ink)" }}>Sign in</span>
                      </div>
                    </div>

                    <div className="craft-hero">
                      <div>
                        <h3 className="craft-h3">Daily payouts, reconciled in one ledger.</h3>
                        <p className="craft-sub">Flag mismatches automatically and export clean CSV batches for accounting.</p>
                        <div className="craft-actions">
                          <span className="craft-cta">Open ledger</span>
                          <span style={{ color: "var(--ink-secondary)" }}>View docs →</span>
                        </div>
                      </div>
                      <div className="craft-artifact">
                        <div className="craft-artifact-in tabular">
                          <div className="art-row">
                            <span style={{ color: "var(--ink-muted)" }}>Batch</span>
                            <span>DEC 21</span>
                          </div>
                          <div className="art-row">
                            <span style={{ color: "var(--ink-muted)" }}>Matched</span>
                            <span>$148,290.00</span>
                          </div>
                          <div className="art-row">
                            <span style={{ color: "var(--ink-muted)" }}>Flagged</span>
                            <span style={{ color: "#a5b4fc" }}>3 items</span>
                          </div>
                          <div className="art-bar"><i /></div>
                          <div style={{ textAlign: "right", color: "var(--ink-muted)", fontSize: "0.65rem" }}>98.4% cleared</div>
                        </div>
                      </div>
                    </div>

                    <div className="craft-rows">
                      <div className="craft-row">
                        <b>Concentric geometry</b>
                        <span>outer = inner + padding, 4px scale</span>
                      </div>
                      <div className="craft-row">
                        <b>Scroll choreography</b>
                        <span>useScroll, layoutId, reduced-motion</span>
                      </div>
                      <div className="craft-row">
                        <b>Full state coverage</b>
                        <span>loading, empty, error, focus-visible</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="compare-footer tabular">
                <div className="status-bad">SLOP-LINT: 2 errors, 6 warnings · U1/U2/U5 tells</div>
                <div className="status-good">SLOP-LINT: PASS · 0 errors · AA contrast · sub-300ms ease-out</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Staggered glass bento pipeline */}
        <section className="section" id="pipeline">
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <h2 className="section-title">Six-step execution pipeline</h2>
              <p className="section-desc">
                Progressive disclosure keeps context lean: the agent loads only the reference docs relevant to the current step.
              </p>
            </motion.div>

            <div className="pipeline">
              {PIPELINE.map((item, idx) => (
                <motion.article
                  key={item.step}
                  className={`pipe-step ${item.gate ? "is-gate" : ""}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.42, delay: idx * 0.055, ease: EASE_OUT }}
                >
                  <div className="pipe-num tabular">
                    <span>{item.step}</span>
                    <span>{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Live slop-lint playground */}
        <section className="section" id="playground">
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <h2 className="section-title">Live slop-lint playground</h2>
              <p className="section-desc">
                Runs the exact same rule engine shipped in <code>scripts/slop-lint.mjs</code>. Paste JSX, TSX, HTML, or CSS below to check it instantly.
              </p>
            </motion.div>

            <motion.div
              className="lint-grid"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.48, ease: EASE_OUT }}
            >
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
                    {lintHits.length === 0 ? "PASS · 0 errors" : `${lintErrors} error(s) · ${lintWarns} warning(s)`}
                  </span>
                </div>
                <div className="lint-results" aria-live="polite">
                  <AnimatePresence initial={false}>
                    {lintHits.length === 0 ? (
                      <motion.div
                        key="lint-pass"
                        className="lint-empty"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                      >
                        PASS — zero anti-slop issues detected in this snippet.
                      </motion.div>
                    ) : (
                      lintHits.map((hit) => (
                        <motion.div
                          key={hit.key}
                          className={`lint-item ${hit.severity}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: EASE_OUT }}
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
            </motion.div>
          </div>
        </section>

        {/* Searchable 91-resource catalog with layoutId category pills */}
        <section className="section" id="catalog">
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <h2 className="section-title">139 curated resources</h2>
              <p className="section-desc">
                Search UI libraries, AI design skills, motion/3D engines, inspiration galleries, and brand assets indexed in the skill.
              </p>
            </motion.div>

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
            <a href="https://github.com/thommybabaprs/web-craft/blob/main/README.tr.md" target="_blank" rel="noopener noreferrer">Türkçe README</a>
            <a href="https://github.com/thommybabaprs/web-craft/blob/main/MANDATORY.md" target="_blank" rel="noopener noreferrer">MANDATORY.md</a>
            <a href="https://github.com/thommybabaprs/web-craft/blob/main/SKILL.md" target="_blank" rel="noopener noreferrer">SKILL.md</a>
            <a href="https://github.com/thommybabaprs/web-craft/releases" target="_blank" rel="noopener noreferrer">Releases</a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
