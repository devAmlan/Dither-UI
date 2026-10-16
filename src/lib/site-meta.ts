import { SiteUrl, XProfile } from "./site-links"

export const SiteName = "DitherUI"
export const SiteTitle = "DitherUI: animated React components and blocks"
export const SiteDescription =
  "Animated React components, blocks and AI-agent UI for Tailwind and Motion. Install with the shadcn CLI or MCP, and own the source."

/** Landing-page search copy: leads with the head terms people search ("shadcn components", "shadcn blocks", "shadcn templates"). */
export const LandingSeo = {
  home: {
    title: "Animated shadcn/ui Components, Blocks and Templates",
    description: "Animated shadcn/ui components, blocks and templates for React, Tailwind and Motion. Copy-paste, install with the shadcn CLI, and own the source.",
  },
  components: {
    title: "Animated shadcn Components for React and Tailwind",
    description: "Animated shadcn components for React: buttons, dialogs, tabs, tables, charts and AI-agent UI with spring motion built in. Copy-paste source.",
  },
  blocks: {
    title: "shadcn Blocks: Animated React UI Blocks",
    description: "Animated shadcn blocks for React: heroes, dialogs, auth, pricing, dashboards and more. Real-world compositions you copy, paste and own.",
  },
} as const

const SocialImage = { path: "/og.png?v=2", width: 1200, height: 630, alt: "DitherUI: your next UI shouldn't look like AI made it." } as const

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

/** Pure: schema.org WebSite + Organization entities for the homepage, so AI engines and Google can attach "DitherUI" to one entity. */
export function buildSiteJsonLd(siteUrl: string = SiteUrl) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: SiteName, url: siteUrl, description: SiteDescription },
      { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: SiteName, url: siteUrl, logo: `${siteUrl}/favicon.svg`, sameAs: [XProfile.url] },
    ],
  }
}
