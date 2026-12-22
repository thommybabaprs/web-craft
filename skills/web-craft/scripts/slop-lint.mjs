#!/usr/bin/env node
/**
 * web-craft slop-lint CLI (v2.0.0)
 *
 * Usage:
 *   node skills/web-craft/scripts/slop-lint.mjs <targetDirOrFile> [--strict]
 */

import fs from "node:fs";
import path from "node:path";
import { scanText } from "./scan-core.mjs";

export { scanText };

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const rawTarget = args.find((a) => !a.startsWith("--"));

const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".css", ".scss", ".html", ".vue", ".svelte", ".astro"]);
const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", ".turbo", "out", "coverage", "docs"]);

function collectFiles(entry, files = []) {
  const stat = fs.statSync(entry);
  if (stat.isFile()) {
    if (EXTENSIONS.has(path.extname(entry).toLowerCase())) files.push(entry);
    return files;
  }
  for (const d of fs.readdirSync(entry, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(d.name)) continue;
    const full = path.join(entry, d.name);
    if (d.isDirectory()) collectFiles(full, files);
    else if (EXTENSIONS.has(path.extname(d.name).toLowerCase())) files.push(full);
  }
  return files;
}

if (!rawTarget) {
  console.error("Usage: node slop-lint.mjs <targetDirOrFile> [--strict]");
  process.exit(1);
}

const targetPath = path.resolve(rawTarget);
if (!fs.existsSync(targetPath)) {
  console.error(`web-craft slop-lint ERROR: target path does not exist: ${targetPath}`);
  process.exit(1);
}

const files = collectFiles(targetPath);
if (files.length === 0) {
  console.error(`web-craft slop-lint ERROR: no matching UI source files found in ${targetPath}`);
  process.exit(1);
}

const allFindings = [];
let hasReducedMotion = false;
let hasAnimation = false;

for (const file of files) {
  const raw = fs.readFileSync(file, "utf8");
  const rel = path.relative(targetPath, file) || path.basename(file);
  if (/prefers-reduced-motion|useReducedMotion|reducedMotion/i.test(raw)) hasReducedMotion = true;
  if (/@keyframes|animation\s*:|\banimate-|\bframer-motion\b|from\s+["']motion\//i.test(raw)) hasAnimation = true;
  allFindings.push(...scanText(raw, rel));
}

if (hasAnimation && !hasReducedMotion) {
  allFindings.push({
    file: "(project)",
    line: 0,
    id: "MOTION-04",
    severity: "warn",
    message: "Animations detected, but no prefers-reduced-motion / useReducedMotion / reducedMotion handling found.",
  });
}

const errors = allFindings.filter((f) => f.severity === "error");
const warns = allFindings.filter((f) => f.severity === "warn");

console.log(`\nweb-craft slop-lint — scanned ${files.length} file(s) in ${targetPath}\n`);

if (allFindings.length === 0) {
  console.log("  PASS — zero static rule matches found.");
  console.log("  Note: static scanning cannot detect card soup, awkward empty sidebars,");
  console.log("        single-column Settings modals, or visual hierarchy flaws.");
  console.log("        Side-by-side redline screenshot review against real references is still mandatory.\n");
  process.exit(0);
}

for (const f of allFindings) {
  const tag = f.severity === "error" ? "ERROR" : "WARN ";
  const loc = f.line > 0 ? `${f.file}:${f.line}` : f.file;
  console.log(`  [${tag}] ${f.id}  ${loc}`);
  console.log(`          ${f.message}`);
}

console.log(`\nSummary: ${errors.length} error(s), ${warns.length} warning(s)`);
console.log("Note: static scanning never proves visual craft — complete Step 7 redline screenshot review.\n");

if (errors.length > 0 || (strict && warns.length > 0)) process.exit(1);
process.exit(0);
