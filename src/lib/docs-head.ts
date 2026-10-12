import { docsNav } from "./docs-nav"
import { sectionDescriptions } from "./section-descriptions"
import { SiteDescription, SiteName } from "./site-meta"

const humanize = (slug: string) => slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())

/** Pure: title and description for a docs path. Uses the sidebar title when the page is listed, else the last slug (sub-pages like `/docs/blocks/schedule-blocks/booking-scheduler`). */
export function buildDocsHead(pathname: string) {
  const path = pathname.replace(/\/$/, "")
  const listed = docsNav.navMain.flatMap((group) => group.items).find((entry) => entry.url === path)
  const title = listed?.title ?? humanize(path.split("/").pop() ?? "Docs")
  const description = sectionDescriptions[path] ?? listed?.description ?? SiteDescription
  const full = `${title} | ${SiteName}`
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
    ],
  }
}
