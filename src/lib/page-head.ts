import { SiteName, buildSiteMeta } from "./site-meta"
import { SiteUrl } from "./site-links"

/** Pure: per-route head. Overrides the shell's title, description and Open Graph/Twitter text, and adds the canonical link. */
export function buildPageHead(path: string, title: string, description: string, siteUrl: string = SiteUrl) {
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`
  const fullTitle = path === "/" ? title : `${title} | ${SiteName}`
  const overrides: Record<string, string> = {
    description,
    "og:url": url,
    "og:title": fullTitle,
    "og:description": description,
    "twitter:title": fullTitle,
    "twitter:description": description,
  }
  const meta = buildSiteMeta(siteUrl).map((tag) => {
    if ("title" in tag) return { title: fullTitle }
    const key = "name" in tag ? tag.name : tag.property
    const content = key === undefined ? undefined : overrides[key]
    return content === undefined ? tag : { ...tag, content }
  })
  return { meta, links: [{ rel: "canonical", href: url }] }
}
