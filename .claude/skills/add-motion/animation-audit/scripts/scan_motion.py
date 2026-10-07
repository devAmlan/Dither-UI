#!/usr/bin/env python3
"""
scan_motion.py — static inventory + candidate-issue scanner for React animation code.

Covers Motion / Framer Motion (motion.*, m.*, AnimatePresence, useAnimate, useScroll,
variants, transitions), CSS transitions/keyframes, and Tailwind animation classes.

This is a lead generator, not a judge. It cannot resolve variables, imported variants,
runtime conditions, or render frequency. Always read the flagged code before reporting.

Usage:
    python scan_motion.py <path> [--format md|json] [--min-severity info|low|medium|high]
"""

import argparse
import json
import os
import re
import sys
from collections import Counter, defaultdict

SKIP_DIRS = {
    "node_modules", ".next", ".git", "dist", "build", "out", "coverage",
    ".turbo", ".vercel", "storybook-static", ".cache", ".svelte-kit", "public",
}
JS_EXT = {".tsx", ".jsx", ".ts", ".js", ".mjs", ".mdx"}
CSS_EXT = {".css", ".scss", ".sass", ".less"}
SEV_ORDER = {"info": 0, "low": 1, "medium": 2, "high": 3}

TARGET_PROPS = ("initial", "animate", "exit", "whileHover", "whileTap",
                "whileFocus", "whileInView", "whileDrag")
LAYOUT_KEYS = r"(?:width|height|minWidth|minHeight|maxWidth|maxHeight|top|left|right|bottom|" \
              r"margin\w*|padding\w*)"
PAINT_KEYS = r"(?:boxShadow|filter|backdropFilter|WebkitBackdropFilter|backgroundImage)"

RULES = {
    "M001": ("high", "Layout property animated", "P1/P2"),
    "M002": ("medium", "Paint-heavy property animated", "P4"),
    "M003": ("medium", "Long duration for UI motion", "timing.md"),
    "M004": ("medium", "Infinite / looping animation", "C6"),
    "M005": ("low", "Bouncy or slow-settling spring", "C11"),
    "M006": ("medium", "Large or unbounded stagger", "C5"),
    "M007": ("medium", "AnimatePresence mode=\"wait\" serializes exit+enter", "C2"),
    "M008": ("low", "whileInView without viewport once", "C4"),
    "M009": ("info", "Layout animation (check scope/cost)", "P3"),
    "M010": ("info", "Mounts hidden (opacity 0) — check SSR/above-the-fold", "a11y §5"),
    "M011": ("high", "Per-frame React state update likely", "P5"),
    "M012": ("low", "transition: all / transition-all", "P7/C9"),
    "M013": ("high", "Index used as key near AnimatePresence", "C1"),
    "M014": ("low", "will-change set manually", "P7"),
    "M015": ("medium", "Scroll-linked motion (vestibular check)", "a11y §3"),
    "M016": ("low", "Delay on hover/tap feedback", "timing.md"),
    "P001": ("high", "No reduced-motion handling detected anywhere", "a11y §1-2"),
    "P002": ("low", "Both framer-motion and motion/react imported", ""),
    "P003": ("low", "Many motion.* usages, no LazyMotion", "P6"),
}


def extract_braced(text, start):
    """Return (substring, end_index) of a balanced {...} starting at first '{' at/after start."""
    i = text.find("{", start)
    if i == -1:
        return None, start
    depth = 0
    quote = None
    j = i
    while j < len(text):
        c = text[j]
        if quote:
            if c == "\\":
                j += 2
                continue
            if c == quote:
                quote = None
        elif c in "\"'`":
            quote = c
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return text[i:j + 1], j + 1
        j += 1
        if j - i > 6000:  # safety
            break
    return text[i:j], j


def line_of(text, idx):
    return text.count("\n", 0, idx) + 1


def snippet(text, idx, width=110):
    ls = text.rfind("\n", 0, idx) + 1
    le = text.find("\n", idx)
    if le == -1:
        le = len(text)
    s = text[ls:le].strip()
    return s if len(s) <= width else s[:width - 1] + "…"


class Scanner:
    def __init__(self, root):
        self.root = root
        self.findings = []
        self.inventory = defaultdict(Counter)  # file -> counter of kinds
        self.project = Counter()

    def add(self, rule, path, text, idx, detail=""):
        sev, title, ref = RULES[rule]
        self.findings.append({
            "rule": rule, "severity": sev, "title": title, "ref": ref,
            "file": os.path.relpath(path, self.root) if os.path.isdir(self.root) else path,
            "line": line_of(text, idx) if text is not None else None,
            "snippet": snippet(text, idx) if text is not None else "",
            "detail": detail,
        })

    # ---------- walking ----------
    def files(self):
        if os.path.isfile(self.root):
            yield self.root
            return
        for d, dirs, fs in os.walk(self.root):
            dirs[:] = [x for x in dirs if x not in SKIP_DIRS and not x.startswith(".")]
            for f in fs:
                ext = os.path.splitext(f)[1]
                if ext in JS_EXT or ext in CSS_EXT or f.endswith(".html"):
                    yield os.path.join(d, f)

    def run(self):
        for p in self.files():
            try:
                with open(p, encoding="utf-8", errors="ignore") as fh:
                    text = fh.read()
            except OSError:
                continue
            ext = os.path.splitext(p)[1]
            if ext in CSS_EXT:
                self.scan_css(p, text)
            else:
                self.scan_js(p, text)
                self.scan_tailwind(p, text)
                self.scan_css_in_js(p, text)
        self.project_checks()
        return self

    # ---------- JS / Motion ----------
    def scan_js(self, p, text):
        inv = self.inventory[p]
        if re.search(r"from\s+['\"]framer-motion['\"]", text):
            self.project["import_framer"] += 1
            inv["import framer-motion"] += 1
        if re.search(r"from\s+['\"]motion/react(-client)?['\"]", text):
            self.project["import_motion"] += 1
            inv["import motion/react"] += 1
        uses_presence = "AnimatePresence" in text

        n_motion = len(re.findall(r"<motion\.\w+", text))
        n_m = len(re.findall(r"<m\.\w+", text))
        if n_motion:
            inv["<motion.*>"] += n_motion
            self.project["motion_components"] += n_motion
            self.project["files_with_motion_components"] += 1
        if n_m:
            inv["<m.*>"] += n_m
        if "LazyMotion" in text:
            self.project["lazy_motion"] += 1

        # reduced-motion signals
        for sig in (r"reducedMotion\s*=", r"useReducedMotion", r"prefers-reduced-motion",
                    r"motion-reduce:", r"motion-safe:"):
            if re.search(sig, text):
                self.project["reduced_motion_signals"] += 1
                inv["reduced-motion handling"] += 1
                break

        # Motion target objects: prop={{ ... }} and prop={ { ... } }
        for m in re.finditer(r"\b(" + "|".join(TARGET_PROPS) + r")\s*=\s*\{", text):
            prop = m.group(1)
            obj, _ = extract_braced(text, m.end())
            if not obj or obj.strip() in ("{}",):
                continue
            inv[prop] += 1
            self.check_target(p, text, m.start(), obj, prop)

        # variants objects
        for m in re.finditer(r"(?:const|let)\s+(\w*[vV]ariants?\w*)\s*(?::[^=]+)?=\s*\{", text):
            obj, _ = extract_braced(text, m.end() - 1)
            if obj:
                inv["variants"] += 1
                self.check_target(p, text, m.start(), obj, "variants")

        # useAnimate / animate() imperative
        for m in re.finditer(r"\banimate\(\s*[^,()]+,\s*\{", text):
            obj, _ = extract_braced(text, m.end() - 1)
            if obj:
                inv["animate()"] += 1
                self.check_target(p, text, m.start(), obj, "animate()")

        # transition objects (prop or nested key)
        for m in re.finditer(r"\btransition\s*[=:]\s*\{", text):
            obj, _ = extract_braced(text, m.end() - 1)
            if obj:
                self.check_transition(p, text, m.start(), obj)

        # mode="wait"
        for m in re.finditer(r"mode\s*=\s*\{?\s*['\"]wait['\"]", text):
            self.add("M007", p, text, m.start())

        # whileInView without once
        for m in re.finditer(r"\bwhileInView\b", text):
            window = text[max(0, m.start() - 400): m.start() + 400]
            if not re.search(r"\bonce\s*:\s*true", window):
                self.add("M008", p, text, m.start())

        # layout / layoutId
        for m in re.finditer(r"\s(layout(?:Id)?)(?=[\s=/>])(?!\w)", text):
            before = text[max(0, m.start() - 600): m.start()]
            in_map = bool(re.search(r"\.map\(", before))
            # only count as JSX attr if inside a tag-ish context
            tag_ctx = text.rfind("<", 0, m.start()) > text.rfind(">", 0, m.start())
            if not tag_ctx:
                continue
            inv["layout"] += 1
            self.add("M009", p, text, m.start(),
                     "inside .map() — many measured elements" if in_map else "")

        # index keys near AnimatePresence
        if uses_presence:
            inv["AnimatePresence"] += text.count("<AnimatePresence")
            for m in re.finditer(r"key\s*=\s*\{\s*(i|idx|index|ix|n)\s*\}", text):
                self.add("M013", p, text, m.start())

        # per-frame state
        for m in re.finditer(r"onUpdate\s*[=:]\s*[^\n]{0,80}\bset[A-Z]\w*\(", text):
            self.add("M011", p, text, m.start(), "setState inside onUpdate")
        if re.search(r"requestAnimationFrame", text) and re.search(r"\bset[A-Z]\w*\(", text):
            m = re.search(r"requestAnimationFrame", text)
            self.add("M011", p, text, m.start(), "rAF loop in a component that sets state — verify")
        for m in re.finditer(r"addEventListener\(\s*['\"](scroll|mousemove|pointermove|wheel)['\"]", text):
            region = text[m.start(): m.start() + 600]
            fn = re.search(r"addEventListener\(\s*['\"]\w+['\"]\s*,\s*(\w+)", region)
            body_has_set = False
            if fn:
                body = self.function_body(text, fn.group(1))
                body_has_set = bool(body and re.search(r"\bset[A-Z]\w*\(", body))
            if body_has_set or re.search(r"\bset[A-Z]\w*\(", region[:300]):
                self.add("M011", p, text, m.start(), f"{m.group(1)} listener sets React state")

        # scroll-linked
        for m in re.finditer(r"\buseScroll\s*\(", text):
            inv["useScroll"] += 1
            if re.search(r"useTransform", text):
                self.add("M015", p, text, m.start(),
                         "useScroll + useTransform — confirm reduced-motion handling")

        # will-change
        for m in re.finditer(r"willChange|will-change", text):
            self.add("M014", p, text, m.start())

    @staticmethod
    def function_body(text, name):
        """Best-effort body of `function name(){}` or `const name = (...) => expr|{}`."""
        d = re.search(r"(?:function\s+" + re.escape(name) + r"\s*\([^)]*\)\s*|"
                      r"(?:const|let|var)\s+" + re.escape(name) + r"\s*=\s*(?:async\s*)?"
                      r"(?:\([^)]*\)|\w+)\s*=>\s*)", text)
        if not d:
            return None
        rest = text[d.end():]
        if rest.lstrip().startswith("{"):
            body, _ = extract_braced(rest, 0)
            return body
        end = re.search(r";|\n", rest)
        return rest[: end.start() if end else 300]

    def check_target(self, p, text, idx, obj, prop):
        keys = re.findall(r"(?<![\w.])(" + LAYOUT_KEYS + r")\s*:", obj)
        if keys:
            auto = "height: \"auto\"" in obj.replace("'", "\"") or "height:\"auto\"" in obj.replace("'", "\"")
            detail = f"{prop}: {', '.join(sorted(set(keys)))}"
            if auto:
                detail += " (height:auto — OK for a few, costly in lists)"
            self.add("M001", p, text, idx, detail)
        paint = re.findall(r"(?<![\w.])(" + PAINT_KEYS + r")\s*:", obj)
        if paint:
            self.add("M002", p, text, idx, f"{prop}: {', '.join(sorted(set(paint)))}")
        if prop == "initial" and re.search(r"\bopacity\s*:\s*0(?:\.0+)?\b(?!\.\d*[1-9])", obj):
            self.add("M010", p, text, idx)
        if prop in ("whileHover", "whileTap"):
            if re.search(r"\bdelay\s*:\s*0?\.[1-9]|\bdelay\s*:\s*[1-9]", obj):
                self.add("M016", p, text, idx)
        # nested transition inside target handled by transition regex already

    def check_transition(self, p, text, idx, obj):
        looping = bool(re.search(r"\brepeat\s*:", obj))
        for d in ([] if looping else re.finditer(r"\bduration\s*:\s*([\d.]+)", obj)):
            try:
                v = float(d.group(1))
            except ValueError:
                continue
            # Motion uses seconds; values > 20 are almost certainly ms (e.g. animate() from other libs)
            secs = v / 1000 if v > 20 else v
            if secs > 0.5:
                self.add("M003", p, text, idx, f"duration {d.group(1)}")
        if re.search(r"\brepeat\s*:\s*Infinity", obj):
            self.add("M004", p, text, idx, "repeat: Infinity")
        bounce = re.search(r"\bbounce\s*:\s*([\d.]+)", obj)
        damping = re.search(r"\bdamping\s*:\s*([\d.]+)", obj)
        stiffness = re.search(r"\bstiffness\s*:\s*([\d.]+)", obj)
        mass = re.search(r"\bmass\s*:\s*([\d.]+)", obj)
        reasons = []
        if bounce and float(bounce.group(1)) >= 0.3:
            reasons.append(f"bounce {bounce.group(1)}")
        if damping and float(damping.group(1)) < 15:
            reasons.append(f"damping {damping.group(1)}")
        if stiffness and float(stiffness.group(1)) < 100:
            reasons.append(f"stiffness {stiffness.group(1)}")
        if mass and float(mass.group(1)) > 1:
            reasons.append(f"mass {mass.group(1)}")
        if reasons:
            self.add("M005", p, text, idx, ", ".join(reasons))
        st = re.search(r"\bstaggerChildren\s*:\s*([\d.]+)", obj)
        if st and float(st.group(1)) >= 0.1:
            self.add("M006", p, text, idx, f"staggerChildren {st.group(1)}")
        dl = re.search(r"\bdelay\s*:\s*([^,}\n]*\b(?:i|idx|index|custom)\b[^,}\n]*)", obj)
        if dl and "Math.min" not in dl.group(1):
            self.add("M006", p, text, idx, f"delay: {dl.group(1).strip()} (unbounded)")

    # ---------- Tailwind ----------
    def scan_tailwind(self, p, text):
        inv = self.inventory[p]
        for m in re.finditer(r"(?<![\w:-])((?:[\w-]+:)*)animate-(spin|ping|pulse|bounce)\b", text):
            prefixes = m.group(1)
            inv[f"animate-{m.group(2)}"] += 1
            detail = f"animate-{m.group(2)}"
            if "motion-safe:" not in prefixes:
                detail += " (no motion-safe: prefix)"
            self.add("M004", p, text, m.start(), detail)
        for m in re.finditer(r"(?<![\w-])transition-all\b", text):
            self.add("M012", p, text, m.start())
        for m in re.finditer(r"(?<![\w-])duration-(\d{3,4})\b", text):
            if int(m.group(1)) > 500:
                self.add("M003", p, text, m.start(), f"duration-{m.group(1)}")
        for m in re.finditer(r"(?<![\w-])duration-\[(\d+)ms\]", text):
            if int(m.group(1)) > 500:
                self.add("M003", p, text, m.start(), f"duration-[{m.group(1)}ms]")

    # ---------- CSS ----------
    def scan_css_in_js(self, p, text):
        # styled-components / emotion template literals
        if "styled." in text or "css`" in text or "keyframes`" in text:
            self.scan_css(p, text, in_js=True)

    def scan_css(self, p, text, in_js=False):
        inv = self.inventory[p]
        if not in_js and re.search(r"prefers-reduced-motion", text):
            self.project["reduced_motion_signals"] += 1
            inv["reduced-motion handling"] += 1
        for m in re.finditer(r"@keyframes\s+([\w-]+)", text):
            inv["@keyframes"] += 1
            body, _ = extract_braced(text, m.end())
            if body and re.search(r"(?<![\w-])(width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*)\s*:", body):
                self.add("M001", p, text, m.start(), f"@keyframes {m.group(1)} animates layout properties")
            if body and re.search(r"(box-shadow|filter|backdrop-filter)\s*:", body):
                self.add("M002", p, text, m.start(), f"@keyframes {m.group(1)}")
        for m in re.finditer(r"(?<![\w-])transition\s*:\s*([^;}\n]+)", text):
            val = m.group(1)
            inv["css transition"] += 1
            if re.match(r"\s*all\b", val):
                self.add("M012", p, text, m.start())
            if re.search(r"(?<![\w-])(width|height|top|left|margin[\w-]*|padding[\w-]*)\b", val):
                self.add("M001", p, text, m.start(), f"transition: {val.strip()[:60]}")
            for d in re.finditer(r"(\d*\.?\d+)(ms|s)\b", val):
                ms = float(d.group(1)) * (1000 if d.group(2) == "s" else 1)
                if ms > 500:
                    self.add("M003", p, text, m.start(), f"{d.group(0)}")
                    break
        for m in re.finditer(r"animation(?:-iteration-count)?\s*:\s*[^;}\n]*\binfinite\b", text):
            self.add("M004", p, text, m.start(), "CSS infinite animation")
        for m in re.finditer(r"will-change\s*:", text):
            if not in_js:
                self.add("M014", p, text, m.start())

    # ---------- project-level ----------
    def project_checks(self):
        any_motion = (self.project["import_framer"] + self.project["import_motion"]) > 0
        any_anim = any_motion or any(f["rule"] in ("M004", "M003") for f in self.findings) \
            or any("@keyframes" in c or "css transition" in c for c in self.inventory.values())
        if any_anim and self.project["reduced_motion_signals"] == 0:
            self.add("P001", "(project)", None, 0,
                     "No MotionConfig reducedMotion, useReducedMotion, prefers-reduced-motion, or motion-safe/reduce found")
        if self.project["import_framer"] and self.project["import_motion"]:
            self.add("P002", "(project)", None, 0,
                     f"{self.project['import_framer']} files use framer-motion, {self.project['import_motion']} use motion/react")
        if self.project["files_with_motion_components"] >= 10 and not self.project["lazy_motion"]:
            self.add("P003", "(project)", None, 0,
                     f"{self.project['motion_components']} motion.* elements across {self.project['files_with_motion_components']} files")


# ---------- output ----------
def render_md(sc, min_sev):
    fs = [f for f in sc.findings if SEV_ORDER[f["severity"]] >= SEV_ORDER[min_sev]]
    out = ["# Motion inventory & candidate issues", "",
           "_Static scan — leads, not verdicts. Read each flagged location before reporting._", ""]
    p = sc.project
    out += ["## Project signals", "",
            f"- Files importing framer-motion: {p['import_framer']}",
            f"- Files importing motion/react: {p['import_motion']}",
            f"- motion.* elements: {p['motion_components']} across {p['files_with_motion_components']} files",
            f"- LazyMotion used: {'yes' if p['lazy_motion'] else 'no'}",
            f"- Files with reduced-motion handling: {p['reduced_motion_signals']}", ""]
    counts = Counter(f["rule"] for f in fs)
    out += ["## Candidate issues by rule", "", "| Rule | Sev | Title | Count | Ref |", "|---|---|---|---|---|"]
    for r in sorted(counts, key=lambda r: (-SEV_ORDER[RULES[r][0]], r)):
        sev, title, ref = RULES[r]
        out.append(f"| {r} | {sev} | {title} | {counts[r]} | {ref} |")
    out.append("")
    by_file = defaultdict(list)
    for f in fs:
        by_file[f["file"]].append(f)
    out += ["## By file", ""]
    for file in sorted(by_file, key=lambda k: (k != "(project)", k)):
        out.append(f"### `{file}`")
        inv = sc.inventory.get(os.path.join(sc.root, file)) if os.path.isdir(sc.root) else sc.inventory.get(file)
        if inv:
            out.append("Inventory: " + ", ".join(f"{k}×{v}" for k, v in sorted(inv.items())))
        out.append("")
        for f in sorted(by_file[file], key=lambda x: (x["line"] or 0)):
            loc = f"L{f['line']}" if f["line"] else "—"
            det = f" — {f['detail']}" if f["detail"] else ""
            out.append(f"- **{f['rule']}** ({f['severity']}) {loc}: {f['title']}{det}")
            if f["snippet"]:
                out.append(f"  `{f['snippet'].replace('`', '´')}`")
        out.append("")
    # files with motion but no findings
    clean = [os.path.relpath(k, sc.root) if os.path.isdir(sc.root) else k
             for k, v in sc.inventory.items() if v and
             (os.path.relpath(k, sc.root) if os.path.isdir(sc.root) else k) not in by_file]
    if clean:
        out += ["## Files with animation but no flags (still worth a skim)", ""]
        out += [f"- `{c}`" for c in sorted(clean)]
    return "\n".join(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("path")
    ap.add_argument("--format", choices=["md", "json"], default="md")
    ap.add_argument("--min-severity", choices=list(SEV_ORDER), default="info")
    a = ap.parse_args()
    if not os.path.exists(a.path):
        sys.exit(f"Path not found: {a.path}")
    sc = Scanner(a.path).run()
    if a.format == "json":
        fs = [f for f in sc.findings if SEV_ORDER[f["severity"]] >= SEV_ORDER[a.min_severity]]
        print(json.dumps({
            "project": dict(sc.project),
            "findings": fs,
            "inventory": {(os.path.relpath(k, a.path) if os.path.isdir(a.path) else k): dict(v)
                          for k, v in sc.inventory.items() if v},
        }, indent=2))
    else:
        print(render_md(sc, a.min_severity))


if __name__ == "__main__":
    main()
