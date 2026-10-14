import { SiteName } from "./site-meta"
import { SiteUrl } from "./site-links"

/** Pure: the title, description, canonical link and matching Open Graph/Twitter tags for one page. */
export function buildPageHead(pathname: string, title: string, description: string, siteUrl: string = SiteUrl) {
  const path = pathname === "/" ? "" : pathname.replace(/\/$/, "")
  const url = `${siteUrl}${path}`
  const full = title === SiteName ? title : `${title} | ${SiteName}`
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:url", content: url },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  }
}
