import { Link } from "@tanstack/react-router"

import { GUIDES_TITLE, DITHER_STACK_TITLE, docsNav } from "@/lib/docs-nav"
import { RegistryCatalog } from "@/lib/registry-catalog"
import { SiteDescription } from "@/lib/site-meta"

// Dither Stack repeats items from other groups; Guides are the entry points listed first.
const SkippedGroups: ReadonlySet<string> = new Set([DITHER_STACK_TITLE])

/** Crawler- and agent-readable index of everything in the docs. Visually hidden: it exists so the server-rendered HTML carries the full catalog without needing JavaScript. */
export function HomeCatalog() {
  const groups = docsNav.navMain.filter((group) => !SkippedGroups.has(group.title))
  return (
    <nav aria-label="DitherUI catalog" className="sr-only">
      <h2>What is in DitherUI</h2>
      <p>{SiteDescription} Each page below has a live preview, the full source, a props table and a one-line install command.</p>
      {groups.map((group) => (
        <section key={group.title}>
          <h3>{group.title === GUIDES_TITLE ? "Guides" : `${group.title} docs`}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item.url}>
                <Link to={item.url}>{item.title}</Link>
                {item.description ? `: ${item.description}` : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {RegistryCatalog.length > 0 && (
        <section>
          <h3>Install any item with the shadcn CLI</h3>
          <ul>
            {RegistryCatalog.map((item) => (
              <li key={item.name}>
                <Link to={item.docs}>{item.title}</Link>: {item.description}
              </li>
            ))}
          </ul>
        </section>
      )}
    </nav>
  )
}
