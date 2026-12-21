(() => {
  // 1. Install tab switcher & copy buttons
  const INSTALL_COMMANDS = {
    cli: {
      cmd: "npx skills add thommybabaprs/web-craft",
      prefix: "$",
      note: "Works with Antigravity, Claude Code, Cursor, Codex, and skills-compatible agents."
    },
    win: {
      cmd: "irm https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.ps1 | iex",
      prefix: ">",
      note: "Zero-clone Windows install straight into ~/.gemini/config/skills/web-craft."
    },
    unix: {
      cmd: "curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash",
      prefix: "$",
      note: "Zero-clone macOS/Linux install. Pass -s -- --target claude for Claude Code."
    },
    clone: {
      cmd: "git clone https://github.com/thommybabaprs/web-craft.git && cd web-craft && bash ./install.sh",
      prefix: "$",
      note: "Clone locally to inspect references, edit rules, or run scripts/slop-lint.mjs."
    }
  };

  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const cmdDisplay = document.getElementById("install-cmd");
  const cmdPrefix = document.getElementById("install-prefix");
  const cmdNote = document.getElementById("install-note");
  const copyInstallBtn = document.getElementById("copy-install-btn");
  let activeKey = "cli";

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.tab;
      if (!INSTALL_COMMANDS[key]) return;
      activeKey = key;
      tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      cmdPrefix.textContent = INSTALL_COMMANDS[key].prefix;
      cmdDisplay.textContent = INSTALL_COMMANDS[key].cmd;
      cmdNote.textContent = INSTALL_COMMANDS[key].note;
      copyInstallBtn.textContent = "Copy";
      copyInstallBtn.classList.remove("copied");
    });
  });

  if (copyInstallBtn) {
    copyInstallBtn.addEventListener("click", async () => {
      const text = INSTALL_COMMANDS[activeKey].cmd;
      try {
        await navigator.clipboard.writeText(text);
        copyInstallBtn.textContent = "Copied";
        copyInstallBtn.classList.add("copied");
        setTimeout(() => {
          copyInstallBtn.textContent = "Copy";
          copyInstallBtn.classList.remove("copied");
        }, 1800);
      } catch {
        copyInstallBtn.textContent = "Select text";
      }
    });
  }

  // 2. Live slop-lint engine (mirrors scripts/slop-lint.mjs)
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
    { id: "FONT-01", severity: "warn", pattern: /font-family\s*:\s*['"]?(?:Inter|Roboto|Arial|Open Sans)\b/gi, message: "Default template font detected. Confirm intentional pairing." }
  ];

  const lintInput = document.getElementById("lint-input");
  const lintResults = document.getElementById("lint-results");
  const lintSummary = document.getElementById("lint-summary");
  const lintCleanBtn = document.getElementById("lint-load-clean");
  const lintSlopBtn = document.getElementById("lint-load-slop");

  const SAMPLE_SLOP = [
    '<div onClick={openModal} className="from-purple-500 to-indigo-600 shadow-purple-500/40 transition-all duration-700 ease-in outline-none">', // slop-lint-ignore
    "  <span>01 //</span>", // slop-lint-ignore
    "  <p>Lorem ipsum dolor sit amet, consectetur...</p>", // slop-lint-ignore
    "  <button>Loading...</button>", // slop-lint-ignore
    "</div>",
    "<style>",
    "  .title { font-family: Inter, sans-serif; }", // slop-lint-ignore
    "</style>"
  ].join("\n");

  const SAMPLE_CLEAN = `<button
  type="button"
  onClick={openLedger}
  className="rounded-md bg-[#ff4d1a] px-4 py-2 text-[#09090b] transition-colors duration-150 ease-out focus-visible:outline-2"
>
  Open ledger
</button>
<p role="status" aria-live="polite">Loading payouts…</p>
<style>
  @media (prefers-reduced-motion: reduce) { * { transition-duration: 0.01ms; } }
</style>`;

  function runLint() {
    if (!lintInput || !lintResults || !lintSummary) return;
    const text = lintInput.value;
    const lines = text.split(/\r?\n/);
    const hits = [];

    lines.forEach((line, idx) => {
      if (line.includes("slop-lint-ignore")) return;
      LINT_RULES.forEach((rule) => {
        rule.pattern.lastIndex = 0;
        if (rule.pattern.test(line)) {
          hits.push({ line: idx + 1, id: rule.id, severity: rule.severity, message: rule.message });
        }
      });
    });

    const errors = hits.filter((h) => h.severity === "error").length;
    const warns = hits.filter((h) => h.severity === "warn").length;

    lintResults.textContent = "";

    if (hits.length === 0) {
      lintSummary.className = "badge badge-pass tabular";
      lintSummary.textContent = "PASS · 0 errors";
      const ok = document.createElement("div");
      ok.className = "lint-empty";
      ok.textContent = "PASS — zero anti-slop issues detected in this snippet.";
      lintResults.appendChild(ok);
      return;
    }

    lintSummary.className = errors > 0 ? "badge badge-err tabular" : "badge badge-warn tabular";
    lintSummary.textContent = `${errors} error(s) · ${warns} warning(s)`;

    hits.forEach((hit) => {
      const card = document.createElement("div");
      card.className = `lint-item ${hit.severity}`;

      const head = document.createElement("div");
      head.className = "lint-item-head";

      const left = document.createElement("strong");
      left.textContent = `${hit.id} · line ${hit.line}`;

      const badge = document.createElement("span");
      badge.className = hit.severity === "error" ? "badge badge-err" : "badge badge-warn";
      badge.textContent = hit.severity.toUpperCase();

      const msg = document.createElement("div");
      msg.textContent = hit.message;
      msg.style.color = "var(--ink-secondary)";

      head.appendChild(left);
      head.appendChild(badge);
      card.appendChild(head);
      card.appendChild(msg);
      lintResults.appendChild(card);
    });
  }

  if (lintInput) {
    lintInput.value = SAMPLE_SLOP;
    lintInput.addEventListener("input", runLint);
    runLint();
  }
  if (lintCleanBtn) {
    lintCleanBtn.addEventListener("click", () => {
      lintInput.value = SAMPLE_CLEAN;
      runLint();
    });
  }
  if (lintSlopBtn) {
    lintSlopBtn.addEventListener("click", () => {
      lintInput.value = SAMPLE_SLOP;
      runLint();
    });
  }

  // 3. Searchable 91-resource catalog
  const resources = Array.isArray(window.WEB_CRAFT_RESOURCES) ? window.WEB_CRAFT_RESOURCES : [];
  const tbody = document.getElementById("resource-tbody");
  const searchEl = document.getElementById("res-search");
  const categoryEl = document.getElementById("res-category");
  const pricingEl = document.getElementById("res-pricing");
  const mcpBtn = document.getElementById("res-mcp");
  const countEl = document.getElementById("res-count");
  let mcpOnly = false;

  function renderResources() {
    if (!tbody) return;
    const q = (searchEl?.value || "").trim().toLowerCase();
    const cat = categoryEl?.value || "all";
    const price = pricingEl?.value || "all";

    const filtered = resources.filter((r) => {
      if (cat !== "all" && r.category !== cat) return false;
      if (price !== "all" && r.pricing !== price) return false;
      if (mcpOnly && !r.mcp) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.license.toLowerCase().includes(q)
      );
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${resources.length} curated resources`;
    }

    tbody.textContent = "";

    if (filtered.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 5;
      td.className = "empty-state";
      td.textContent = "No matching resources. Clear filters or try a different term.";
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((r) => {
      const tr = document.createElement("tr");

      const tdName = document.createElement("td");
      const link = document.createElement("a");
      link.className = "res-name";
      link.href = r.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = r.name;
      tdName.appendChild(link);

      const tdCat = document.createElement("td");
      const catBadge = document.createElement("span");
      catBadge.className = "badge";
      catBadge.textContent = r.category;
      tdCat.appendChild(catBadge);

      const tdPrice = document.createElement("td");
      const priceText = document.createElement("div");
      priceText.className = "tabular";
      priceText.textContent = r.pricing;
      const licText = document.createElement("div");
      licText.style.fontSize = "0.75rem";
      licText.style.color = "var(--ink-muted)";
      licText.textContent = r.license;
      tdPrice.appendChild(priceText);
      tdPrice.appendChild(licText);

      const tdMcp = document.createElement("td");
      if (r.mcp) {
        const mb = document.createElement("span");
        mb.className = "badge badge-accent";
        mb.textContent = "MCP";
        tdMcp.appendChild(mb);
      } else {
        const dash = document.createElement("span");
        dash.style.color = "var(--ink-muted)";
        dash.textContent = "—";
        tdMcp.appendChild(dash);
      }

      const tdDesc = document.createElement("td");
      tdDesc.className = "res-desc";
      tdDesc.textContent = r.desc;

      tr.append(tdName, tdCat, tdPrice, tdMcp, tdDesc);
      frag.appendChild(tr);
    });

    tbody.appendChild(frag);
  }

  if (searchEl) searchEl.addEventListener("input", renderResources);
  if (categoryEl) categoryEl.addEventListener("change", renderResources);
  if (pricingEl) pricingEl.addEventListener("change", renderResources);
  if (mcpBtn) {
    mcpBtn.addEventListener("click", () => {
      mcpOnly = !mcpOnly;
      mcpBtn.classList.toggle("active", mcpOnly);
      mcpBtn.setAttribute("aria-pressed", String(mcpOnly));
      renderResources();
    });
  }

  renderResources();
})();
