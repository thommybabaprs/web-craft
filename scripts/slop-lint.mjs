#!/usr/bin/env node
/**
 * web-craft slop-lint.mjs
 * Zero-dependency static scanner for common AI-slop, motion, copy, and accessibility issues.
 *
 * Usage:
 *   node scripts/slop-lint.mjs [targetDir] [--strict]
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const targetDir = path.resolve(args.find((a) => !a.startsWith("--")) || ".");

const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".css", ".scss", ".html", ".vue", ".svelte", ".astro"]);
const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", ".turbo", "out", "coverage"]);

const RULES = [
  {
    id: "MOTION-01",
    severity: "error",
    pattern: /\bease-in\b(?!-out)/g,
    message: "Avoid ease-in on UI transitions (feels sluggish). Use ease-out or a custom cubic-bezier.",
  },
  {
    id: "MOTION-02",
    severity: "error",
    pattern: /transition\s*:\s*all\b|\btransition-all\b/g,
    message: "Avoid 'transition: all' / 'transition-all'. Transition explicit GPU-friendly properties (transform, opacity, clip-path).",
  },
  {
    id: "MOTION-03",
    severity: "warn",
    pattern: /duration-(?:500|700|1000)\b|transition-duration\s*:\s*(?:[5-9]\d\d|\d{4,})ms/g,
    message: "UI transition >= 500ms may feel sluggish. Keep standard UI transitions under 300ms.",
  },
  {
    id: "A11Y-01",
    severity: "error",
    pattern: /\boutline-none\b(?![^\n]*focus-visible)/g,
    message: "Removing outline without a visible focus-visible replacement breaks keyboard accessibility.",
  },
  {
    id: "A11Y-02",
    severity: "warn",
    pattern: /<(?:div|span)\b[^>]*\bonClick\s*=/g,
    message: "Interactive click handler on <div>/<span>. Prefer semantic <button> or <a>.",
  },
  {
    id: "A11Y-03",
    severity: "error",
    pattern: /onPaste\s*=\s*\{[^}]*preventDefault/g,
    message: "Never block paste inside form inputs.",
  },
  {
    id: "SLOP-01",
    severity: "warn",
    pattern: /\b(?:from|via|to)-(?:purple|indigo|violet)-(?:400|500|600|700)\b/g,
    message: "Default purple/indigo gradient detected. Confirm this belongs to the real brand palette.",
  },
  {
    id: "SLOP-02",
    severity: "warn",
    pattern: /shadow-(?:purple|indigo|violet)-\d+/g,
    message: "Colored purple/indigo glow shadow detected. Prefer subtle neutral layered elevation.",
  },
  {
    id: "COPY-01",
    severity: "error",
    pattern: /\blorem ipsum\b/gi,
    message: "Placeholder 'lorem ipsum' copy detected. Replace with domain-specific copy.",
  },
  {
    id: "COPY-02",
    severity: "warn",
    pattern: />\s*0[1-9]\s*\/\/\s*</g,
    message: "Decorative '01 //' numbering tell detected (U2). Keep numbers only when order is meaningful.",
  },
  {
    id: "COPY-03",
    severity: "warn",
    pattern: /\b(?:Loading|Saving|Submitting|Processing)\.\.\./g,
    message: "Use typographic ellipsis (…) instead of three ASCII dots on status labels.",
  },
  {
    id: "FONT-01",
    severity: "warn",
    pattern: /font-family\s*:\s*['"]?(?:Inter|Roboto|Arial|Open Sans)\b/gi,
    message: "Default system/template font detected. Confirm intentional pairing for this brand.",
  },
  {
    id: "APP-01",
    severity: "warn",
    pattern: /<input\b[^>]*type\s*=\s*["']checkbox["']/gi,
    message: "Raw HTML checkbox detected. Prefer an accessible styled Switch/Checkbox primitive (Radix/shadcn) in product UI and Settings modals.",
  },
  {
    id: "APP-02",
    severity: "warn",
    pattern: /<input\b[^>]*type\s*=\s*["']number["']/gi,
    message: "Raw HTML number input detected. Consider a live stepper (- / value / +) or slider instead of a default spinner + Update button.",
  },
  {
    id: "COPY-04",
    severity: "warn",
    pattern: /\btokio::process::Command\b|\(subprocess\)|\btauri::command\b/gi,
    message: "Implementation internal leaked into UI code. Keep user-facing copy plain and human-readable.",
  },
  {
    id: "COPY-05",
    severity: "warn",
    pattern: /Anahtar\s*\/\s*komut\s*yok|Key\s*\/\s*command\s*missing/gi,
    message: "Lazy mixed status label detected. Give API providers and local CLI tools separate truthful states.",
  },
];

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

const files = walk(targetDir);
const findings = [];
let hasReducedMotion = false;
let hasAnimation = false;

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split(/\r?\n/);

  if (/prefers-reduced-motion|useReducedMotion|reducedMotion/i.test(content)) {
    hasReducedMotion = true;
  }
  if (/@keyframes|animation\s*:|\banimate-|\bframer-motion\b|from\s+["']motion\//i.test(content)) {
    hasAnimation = true;
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes("slop-lint-ignore")) continue;
    for (const rule of RULES) {
      rule.pattern.lastIndex = 0;
      if (rule.pattern.test(line)) {
        findings.push({
          file: path.relative(targetDir, file) || path.basename(file),
          line: i + 1,
          id: rule.id,
          severity: rule.severity,
          message: rule.message,
        });
      }
    }
  }
}

if (hasAnimation && !hasReducedMotion) {
  findings.push({
    file: "(project)",
    line: 0,
    id: "MOTION-04",
    severity: "warn",
    message: "Animations detected, but no prefers-reduced-motion / useReducedMotion handling found.",
  });
}

const errors = findings.filter((f) => f.severity === "error");
const warns = findings.filter((f) => f.severity === "warn");

if (files.length === 0) {
  console.log(`web-craft slop-lint: no matching UI files found in ${targetDir}`);
  process.exit(0);
}

console.log(`\nweb-craft slop-lint — scanned ${files.length} file(s) in ${targetDir}\n`);

if (findings.length === 0) {
  console.log("  PASS — zero regex pattern matches found.");
  console.log("  Note: slop-lint is regex-only. It cannot detect card soup, awkward empty sidebars,");
  console.log("        2016 single-column Settings modals, or visual hierarchy flaws.");
  console.log("        Visual screenshot redline against real references is still mandatory.\n");
  process.exit(0);
}

for (const f of findings) {
  const tag = f.severity === "error" ? "ERROR" : "WARN ";
  const loc = f.line > 0 ? `${f.file}:${f.line}` : f.file;
  console.log(`  [${tag}] ${f.id}  ${loc}`);
  console.log(`          ${f.message}`);
}

console.log(`\nSummary: ${errors.length} error(s), ${warns.length} warning(s)`);
console.log("Note: regex checks alone never verify visual craft — complete Step 7 redline screenshot review.\n");

if (errors.length > 0 || (strict && warns.length > 0)) {
  process.exit(1);
}
process.exit(0);
