/** Where a visitor was headed before being sent to sign in; only same-site paths are honoured, so a crafted link can't bounce them elsewhere. */
export function parseAuthSearch(search: Record<string, unknown>): { redirect?: string } {
  const target = search.redirect
  return typeof target === "string" && target.startsWith("/") && !target.startsWith("//") ? { redirect: target } : {}
}
