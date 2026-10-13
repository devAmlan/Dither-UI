import { Access, getPageAccess, isSectionFree } from "./access-tiers.ts"

// Relative imports with extensions: scripts/build-registry.ts runs this file under plain Node.

/** Flip to false on launch day to bring back auth, payments, pricing and premium content. See LAUNCH-LOG.md for the full checklist. */
export const PreLaunch: boolean = true

/** Auth, payment and AI Agents pages that don't exist before launch. */
export const PreLaunchHiddenPaths = ["/login", "/signup", "/profile", "/welcome", "/pricing", "/ai-agents", "/docs/agents", "/docs/ai-agents"] as const

const DocsGroup = { Components: "components", Blocks: "blocks" } as const
const isDocsGroup = (value: string | undefined): value is (typeof DocsGroup)[keyof typeof DocsGroup] =>
  value === DocsGroup.Components || value === DocsGroup.Blocks

/** Pure: whether `pathname` is a page that stays hidden until launch: the auth/payment pages and every docs page or section that is premium. Guides, section indexes and free or mixed pages stay visible. */
export function isHiddenPreLaunch(pathname: string) {
  if (PreLaunchHiddenPaths.some((hidden) => pathname === hidden || pathname.startsWith(`${hidden}/`))) return true

  const [root, group, parent, sub] = pathname.split("/").filter(Boolean)
  if (root !== "docs" || !isDocsGroup(group) || !parent) return false

  const parentUrl = `/docs/${group}/${parent}`
  // A sub-page (/docs/blocks/hero-blocks/hero-dither) is hidden unless its section is free on the parent page.
  if (sub) return !isSectionFree(parentUrl, sub)
  return getPageAccess(parentUrl) === Access.Premium
}
