export const LANG_LABELS: Record<string, string> = {
  tsx: "TSX",
  typescript: "TS",
  ts: "TS",
  javascript: "JS",
  js: "JS",
  jsx: "JSX",
  css: "CSS",
  json: "JSON",
  bash: "Shell",
  sh: "Shell",
}

export const SHIKI_THEME = "github-dark-high-contrast"

// Loaded once and reused by every highlighter consumer instead of re-parsing
// grammars/themes per instance. Uses shiki's fine-grained core with explicit
// per-language imports (not the top-level "shiki" bundle, which drags in every
// grammar shiki ships as separate chunks) and the pure-JS regex engine so no
// wasm asset is needed for a handful of docs code samples.
let highlighterPromise: ReturnType<typeof loadHighlighter> | null = null

async function loadHighlighter() {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, theme, tsx, typescript, javascript, jsx, css, json, bash] =
    await Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
      import("shiki/themes/github-dark-high-contrast.mjs"),
      import("shiki/langs/tsx.mjs"),
      import("shiki/langs/typescript.mjs"),
      import("shiki/langs/javascript.mjs"),
      import("shiki/langs/jsx.mjs"),
      import("shiki/langs/css.mjs"),
      import("shiki/langs/json.mjs"),
      import("shiki/langs/bash.mjs"),
    ])

  return createHighlighterCore({
    themes: [theme.default],
    langs: [tsx.default, typescript.default, javascript.default, jsx.default, css.default, json.default, bash.default],
    engine: createJavaScriptRegexEngine(),
  })
}

export function getHighlighter() {
  highlighterPromise ??= loadHighlighter()
  return highlighterPromise
}
