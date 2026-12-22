import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { scanText } from "../skills/web-craft/scripts/scan-core.mjs";

const CLI = path.resolve("skills/web-craft/scripts/slop-lint.mjs");

test("catches multiline <div onClick>", () => {
  const code = `<div\n  className="card"\n  onClick={() => open()}\n>\n  Open\n</div>`;
  const hits = scanText(code, "Card.tsx");
  assert.ok(hits.some((h) => h.id === "A11Y-02"), "Expected A11Y-02 on multiline div onClick");
});

test("allows multiline <button onClick>", () => {
  const code = `<button\n  type="button"\n  onClick={() => open()}\n>\n  Open\n</button>`;
  const hits = scanText(code, "Btn.tsx");
  assert.equal(hits.filter((h) => h.id === "A11Y-02").length, 0);
});

test("catches CSS outline: none without focus-visible replacement", () => {
  const css = `.btn { outline: none; color: white; }`;
  const hits = scanText(css, "app.css");
  assert.ok(hits.some((h) => h.id === "A11Y-01"), "Expected A11Y-01 on unprotected CSS outline: none");
});

test("allows CSS outline: none when box-shadow replacement exists", () => {
  const css = `.btn:focus-visible { outline: none; box-shadow: 0 0 0 2px #fff; }`;
  const hits = scanText(css, "app.css");
  assert.equal(hits.filter((h) => h.id === "A11Y-01").length, 0);
});

test("catches hex purple/indigo linear gradient", () => {
  const css = `.hero { background: linear-gradient(135deg, #7c3aed, #6366f1); }`;
  const hits = scanText(css, "hero.css");
  assert.ok(hits.some((h) => h.id === "SLOP-03"), "Expected SLOP-03 on hex purple gradient");
});

test("catches multiline raw checkbox and number inputs", () => {
  const code = `<input\n  id="a"\n  type="checkbox"\n/>\n<input\n  id="b"\n  type="number"\n/>`;
  const hits = scanText(code, "Settings.tsx");
  assert.ok(hits.some((h) => h.id === "APP-01"));
  assert.ok(hits.some((h) => h.id === "APP-02"));
});

test("catches leaked internals and lazy mixed status labels", () => {
  const code = `<p>Runs via tokio::process::Command (subprocess)</p><span>Anahtar / komut yok</span>`;
  const hits = scanText(code, "Providers.tsx");
  assert.ok(hits.some((h) => h.id === "COPY-04"));
  assert.ok(hits.some((h) => h.id === "COPY-05"));
});

test("exits non-zero when target directory does not exist", () => {
  const res = spawnSync(process.execPath, [CLI, "./does-not-exist-xyz"], { encoding: "utf8" });
  assert.equal(res.status, 1, `Expected exit code 1, got ${res.status}`);
  assert.match(res.stderr, /does not exist/i);
});

test("respects slop-lint-ignore comments", () => {
  const code = `<div onClick={fn}>x</div> // slop-lint-ignore\n`;
  const hits = scanText(code, "Demo.tsx");
  assert.equal(hits.length, 0);
});
