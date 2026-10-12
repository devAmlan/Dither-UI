import { SiteUrl } from "./site-links"

export const SiteName = "DitherUI"
export const SiteTitle = "DitherUI: animated React components and blocks"
export const SiteDescription =
  "Stop shipping generic AI interfaces. Polished, motion-first React components, blocks and AI-agent pieces built with Tailwind CSS and Framer Motion. Copy the source and make it yours."

const SocialImage = { path: "/og.png", width: 1200, height: 630, alt: "DitherUI: ship finished UI, not boilerplate." } as const

/** Pure: the description, Open Graph and Twitter tags for the shell; individual routes can override with their own `head`. */
export function buildSiteMeta(siteUrl: string = SiteUrl) {
  const image = `${siteUrl}${SocialImage.path}`
  return [
    { title: SiteTitle },
    { name: "description", content: SiteDescription },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SiteName },
    { property: "og:url", content: siteUrl },
    { property: "og:title", content: SiteTitle },
    { property: "og:description", content: SiteDescription },
    { property: "og:image", content: image },
    { property: "og:image:width", content: String(SocialImage.width) },
    { property: "og:image:height", content: String(SocialImage.height) },
    { property: "og:image:alt", content: SocialImage.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: SiteTitle },
    { name: "twitter:description", content: SiteDescription },
    { name: "twitter:image", content: image },
  ]
}
