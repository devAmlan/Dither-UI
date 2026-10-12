#!/usr/bin/env node
// Heuristic prop inventory for a React component library.
// Usage: node inventory.mjs <components-dir> [--json]
// Regex-based: results are LEADS to verify by reading source, not findings.

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const root = args.find((a) => !a.startsWith("--"));
if (!root || !fs.existsSync(root)) {
  console.error("Usage: node inventory.mjs <components-dir> [--json]");
  process.exit(1);
}

const SKIP_DIRS = new Set(["node_modules", ".next", "dist", "build", "__tests__", "stories", ".turbo"]);
const SKIP_FILE = /\.(test|spec|stories|demo|example)\.[jt]sx?$/;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), out);
    } else if (/\.(tsx|jsx)$/.test(e.name) && !SKIP_FILE.test(e.name)) {
      out.push(path.join(dir, e.name));
    }
  }
  return out;
}

const has = (src, re) => re.test(src);

function exportedComponents(src) {
  const names = new Set();
  const patterns = [
    /export\s+(?:default\s+)?function\s+([A-Z]\w*)/g,
    /export\s+const\s+([A-Z]\w*)\s*[:=]/g,
    /const\s+([A-Z]\w*)\s*=\s*(?:React\.)?forwardRef/g,
  ];
  for (const re of patterns) for (const m of src.matchAll(re)) names.add(m[1]);
  // export { A, B as C }
  for (const m of src.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const part of m[1].split(",")) {
      const name = part.trim().split(/\s+as\s+/).pop()?.trim();
      if (name && /^[A-Z]/.test(name)) names.add(name);
    }
  }
  // Drop variant helpers / types that look like components
  return [...names].filter((n) => !/Variants$|Props$|Context$/.test(n));
}

function analyze(file) {
  const src = fs.readFileSync(file, "utf8");
  const components = exportedComponents(src);
  if (components.length === 0) return null;

  const usesMotion = has(src, /from\s+["'](?:motion\/react|framer-motion|motion)["']|requestAnimationFrame|@keyframes|animate-|transition:/);
  const isStateful = has(src, /useState\s*\(/);

  const signals = {
    className: has(src, /\bclassName\b/) && has(src, /cn\(|clsx\(|twMerge\(/),
    restSpread: has(src, /\.\.\.(props|rest|others|restProps)\b/),
    ref: has(src, /forwardRef|\bref\s*[,}=:]|ref=\{/),
    nativePropsType: has(src, /ComponentProps(?:WithoutRef|WithRef)?<|HTMLAttributes<|ComponentPropsWithoutRef/),
    exportedPropsType: has(src, /export\s+(?:type|interface)\s+\w+Props\b/),
    size: has(src, /\bsize\s*[?:]|size:\s*\{/),
    variant: has(src, /\bvariant\s*[?:]|variant:\s*\{/),
    cva: has(src, /\bcva\s*\(/),
    disabled: has(src, /\bdisabled\b/),
    asChild: has(src, /\basChild\b|\bas\s*\?:/),
    dataSlot: has(src, /data-slot/),
    dataState: has(src, /data-state|data-disabled/),
    slotClassNames: has(src, /classNames\s*\??\s*[:.]/),
    controlled: !isStateful || has(src, /useControllableState|default[A-Z]\w*\s*[?:,]/),
    reducedMotion: !usesMotion || has(src, /useReducedMotion|prefers-reduced-motion|motion-reduce|reducedMotion/),
    hardcodedColors: (src.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(\s*\d|(?:bg|text|border|from|to|fill|stroke)-\[#/g) || []).length,
    nonCanonicalNames: [...new Set((src.match(/\b(isDisabled|isLoading|isOpen|isChecked|kind|appearance|rounded|block|visible|onToggle)\s*\??:/g) || []).map((s) => s.replace(/\s*\??:$/, "")))],
  };

  const leads = [];
  if (!signals.className) leads.push("P0? no className merge (U1)");
  if (!signals.restSpread) leads.push("P0? no ...props spread (U2)");
  if (!signals.ref) leads.push("P0? no ref forwarding (U3)");
  if (!signals.nativePropsType) leads.push("P1? props don't extend native element props (U2)");
  if (!signals.exportedPropsType) leads.push("P2? no exported Props type (U5)");
  if (!signals.size) leads.push("P1? no size prop");
  if (!signals.variant) leads.push("P1? no variant prop");
  if (!signals.controlled) leads.push("P1? has useState but no controlled/default* API (§3)");
  if (usesMotion && !signals.reducedMotion) leads.push("P1? motion without reduced-motion handling (U10)");
  if (signals.hardcodedColors > 0) leads.push(`P1? ${signals.hardcodedColors} hardcoded color(s) (U4)`);
  if (!signals.dataSlot) leads.push("P2? no data-slot (U7)");
  if (signals.nonCanonicalNames.length) leads.push(`P2? non-canonical prop names: ${signals.nonCanonicalNames.join(", ")} (§2)`);

  return {
    file: path.relative(process.cwd(), file),
    components,
    lines: src.split("\n").length,
    usesMotion,
    isStateful,
    signals,
    leads,
  };
}

const results = walk(root).map(analyze).filter(Boolean)
  .sort((a, b) => b.leads.length - a.leads.length || a.file.localeCompare(b.file));

if (asJson) {
  console.log(JSON.stringify(results, null, 2));
  process.exit(0);
}

const yn = (b) => (b ? "✓" : "·");
const out = [];
out.push(`# Prop inventory (heuristic) — ${results.length} files`);
out.push("");
out.push("Leads only. Verify each by reading the source before putting it in PROPS_AUDIT.md.");
out.push("");
out.push("| File | Components | cls | ...p | ref | size | variant | cva | ctrl | motion-safe | colors | leads |");
out.push("|---|---|---|---|---|---|---|---|---|---|---|---|");
for (const r of results) {
  const s = r.signals;
  out.push(`| ${r.file} | ${r.components.join(", ")} | ${yn(s.className)} | ${yn(s.restSpread)} | ${yn(s.ref)} | ${yn(s.size)} | ${yn(s.variant)} | ${yn(s.cva)} | ${yn(s.controlled)} | ${r.usesMotion ? yn(s.reducedMotion) : "–"} | ${s.hardcodedColors || ""} | ${r.leads.length} |`);
}
out.push("");
out.push("## Leads per file");
for (const r of results) {
  if (!r.leads.length) continue;
  out.push("");
  out.push(`### ${r.file}`);
  for (const l of r.leads) out.push(`- ${l}`);
}
console.log(out.join("\n"));
