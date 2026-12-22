/**
 * Pure, zero-dependency static scan engine shared by both the CLI (slop-lint.mjs)
 * and the browser playground. No Node.js built-ins allowed in this file.
 */

const PURPLE_HEX_RE = /#(?:7c3aed|8b5cf6|6366f1|a855f7|9333ea|4f46e5|6d28d9|c084fc|818cf8|7e22ce|5b21b6)\b/i;

function getExt(fileName) {
  const idx = fileName.lastIndexOf(".");
  return idx === -1 ? "" : fileName.slice(idx).toLowerCase();
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function buildIgnoreLines(raw) {
  const ignored = new Set();
  const lines = raw.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("slop-lint-ignore")) ignored.add(i + 1);
  }
  return ignored;
}

function stripCommentsPreserveLines(raw, isCss) {
  return raw.replace(
    isCss
      ? /\/\*[\s\S]*?\*\//g
      : /\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(?<!:)\/\/[^\n]*/g,
    (match) => match.replace(/[^\n]/g, " ")
  );
}

function extractOpeningTags(code) {
  const tags = [];
  let i = 0;
  const len = code.length;
  while (i < len) {
    if (code[i] === "<" && /[a-zA-Z]/.test(code[i + 1] || "")) {
      const start = i;
      i++;
      let name = "";
      while (i < len && /[a-zA-Z0-9._-]/.test(code[i])) {
        name += code[i];
        i++;
      }
      let braceDepth = 0;
      let quote = null;
      while (i < len) {
        const ch = code[i];
        if (quote) {
          if (ch === quote && code[i - 1] !== "\\") quote = null;
        } else if (ch === '"' || ch === "'" || ch === "`") {
          quote = ch;
        } else if (ch === "{") {
          braceDepth++;
        } else if (ch === "}") {
          braceDepth = Math.max(0, braceDepth - 1);
        } else if (ch === ">" && braceDepth === 0) {
          i++;
          tags.push({ name: name.toLowerCase(), raw: code.slice(start, i), index: start });
          break;
        }
        i++;
      }
      continue;
    }
    i++;
  }
  return tags;
}

function extractCssBlocks(code) {
  const blocks = [];
  let i = 0;
  while (i < code.length) {
    const open = code.indexOf("{", i);
    if (open === -1) break;
    let depth = 1;
    let j = open + 1;
    while (j < code.length && depth > 0) {
      if (code[j] === "{") depth++;
      else if (code[j] === "}") depth--;
      j++;
    }
    const headerStart = Math.max(code.lastIndexOf("}", open - 1) + 1, 0);
    const selector = code.slice(headerStart, open).trim();
    const body = code.slice(open + 1, j - 1);
    blocks.push({ selector, body, index: open });
    i = j;
  }
  return blocks;
}

export function scanText(raw, fileName = "snippet.tsx") {
  const ext = getExt(fileName);
  const isCss = ext === ".css" || ext === ".scss";
  const isMarkup = !isCss;
  const ignoredLines = buildIgnoreLines(raw);
  const code = stripCommentsPreserveLines(raw, isCss);
  const lines = code.split(/\r?\n/);
  const findings = [];

  const push = (id, severity, line, message) => {
    if (ignoredLines.has(line)) return;
    findings.push({ file: fileName, line, id, severity, message });
  };

  const LINE_RULES = [
    { id: "MOTION-01", severity: "error", re: /\bease-in\b(?!-out)/g, msg: "Avoid ease-in on UI transitions (feels sluggish). Use ease-out or a custom cubic-bezier." },
    { id: "MOTION-02", severity: "error", re: /transition\s*:\s*all\b|\btransition-all\b/g, msg: "Avoid 'transition: all' / 'transition-all'. Animate explicit GPU-friendly properties (transform, opacity, clip-path)." },
    { id: "MOTION-03", severity: "warn", re: /duration-(?:500|700|1000)\b|transition-duration\s*:\s*(?:[5-9]\d\d|\d{4,})ms/g, msg: "UI transition >= 500ms may feel sluggish. Aim under 300ms for standard controls." },
    { id: "A11Y-01", severity: "error", re: /\boutline-none\b(?![^\n]*focus-visible)/g, msg: "Removing outline without a visible focus-visible replacement breaks keyboard accessibility." },
    { id: "A11Y-03", severity: "error", re: /onPaste\s*=\s*\{[^}]*preventDefault/g, msg: "Never block paste inside form inputs." },
    { id: "SLOP-01", severity: "warn", re: /\b(?:from|via|to)-(?:purple|indigo|violet)-(?:400|500|600|700)\b/g, msg: "Default purple/indigo Tailwind gradient detected. Confirm it belongs to the real brand palette." },
    { id: "SLOP-02", severity: "warn", re: /shadow-(?:purple|indigo|violet)-\d+/g, msg: "Colored purple/indigo glow shadow detected. Prefer neutral layered elevation." },
    { id: "COPY-01", severity: "error", re: /\blorem ipsum\b/gi, msg: "Placeholder 'lorem ipsum' copy detected. Replace with domain-specific copy." },
    { id: "COPY-02", severity: "warn", re: />\s*0[1-9]\s*\/\/\s*</g, msg: "Decorative '01 //' numbering tell detected (U2). Keep numbers only when order is meaningful." },
    { id: "COPY-03", severity: "warn", re: /\b(?:Loading|Saving|Submitting|Processing)\.\.\./g, msg: "Use typographic ellipsis (…) instead of three ASCII dots on status labels." },
    { id: "COPY-04", severity: "warn", re: /\btokio::process::Command\b|\(subprocess\)|\btauri::command\b/gi, msg: "Implementation internal leaked into UI code. Keep user-facing copy plain and human-readable." },
    { id: "COPY-05", severity: "warn", re: /Anahtar\s*\/\s*komut\s*yok|Key\s*\/\s*command\s*missing/gi, msg: "Lazy mixed status label detected. Give API providers and local CLI tools distinct truthful states." },
    { id: "FONT-01", severity: "warn", re: /font-family\s*:\s*['"]?(?:Inter|Roboto|Arial|Open Sans)\b/gi, msg: "Default system/template font detected. Confirm intentional pairing for this brand." },
  ];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const rule of LINE_RULES) {
      rule.re.lastIndex = 0;
      if (rule.re.test(line)) push(rule.id, rule.severity, i + 1, rule.msg);
    }
    if (/(?:linear|radial|conic)-gradient\s*\(/i.test(line) && PURPLE_HEX_RE.test(line)) {
      push("SLOP-03", "warn", i + 1, "Hex purple/indigo gradient detected. Confirm this belongs to the real brand identity.");
    }
  }

  const cssSource = isCss
    ? code
    : [...code.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join("\n");
  if (cssSource) {
    const allBlocks = extractCssBlocks(cssSource);
    const hasFocusVisibleBlock = /:focus-visible\b/.test(cssSource);
    for (const b of allBlocks) {
      if (/\boutline\s*:\s*(?:none|0)\b/i.test(b.body) && !/box-shadow\s*:|border-color\s*:/.test(b.body)) {
        const isUnprotectedFocus = !/:focus-visible/.test(b.selector) && !hasFocusVisibleBlock;
        const removesOwnFocusVisible = /:focus-visible/.test(b.selector);
        if (isUnprotectedFocus || removesOwnFocusVisible) {
          push(
            "A11Y-01",
            "error",
            lineNumberAt(cssSource, b.index),
            `CSS 'outline: none/0' in "${b.selector}" removes focus visibility without a replacement.`
          );
        }
      }
      if (/gradient\s*\([^)]*#[0-9a-f]{6}/i.test(b.body) && PURPLE_HEX_RE.test(b.body)) {
        const ln = lineNumberAt(cssSource, b.index);
        if (!findings.some((f) => f.id === "SLOP-03" && f.line === ln)) {
          push("SLOP-03", "warn", ln, "Hex purple/indigo gradient detected inside CSS rule.");
        }
      }
    }
  }

  if (isMarkup) {
    const tags = extractOpeningTags(code);
    for (const t of tags) {
      const ln = lineNumberAt(code, t.index);
      if ((t.name === "div" || t.name === "span") && /\bonClick\s*=/i.test(t.raw)) {
        push("A11Y-02", "warn", ln, `Interactive click handler on <${t.name}> (multiline check). Prefer semantic <button> or <a>.`);
      }
      if (t.name === "input" && /type\s*=\s*["'{]\s*checkbox\s*["'}]/i.test(t.raw)) {
        push("APP-01", "warn", ln, "Raw HTML checkbox detected. Prefer an accessible styled Switch/Checkbox primitive (Radix/Base UI/shadcn).");
      }
      if (t.name === "input" && /type\s*=\s*["'{]\s*number\s*["'}]/i.test(t.raw)) {
        push("APP-02", "warn", ln, "Raw HTML number input detected. Consider a live stepper (- / value / +) or slider.");
      }
      if (/style\s*=\s*\{\{[^}]*outline\s*:\s*['"](?:none|0)['"]/i.test(t.raw)) {
        push("A11Y-01", "error", ln, "Inline style removes outline without visible focus replacement.");
      }
    }
  }

  return findings;
}
