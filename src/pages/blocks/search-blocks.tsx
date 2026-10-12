import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { ExpandingSearch } from "@/components/expanding-search"
import expandingSearchCode from "@/components/expanding-search.tsx?raw"
import { SearchModal } from "@/components/search-modal"
import searchModalCode from "@/components/search-modal.tsx?raw"
import { Separator } from "@/components/ui/separator"

const expandingSearchUsageCode = `import { ExpandingSearch } from "@/components/expanding-search"

const docs = [
  { id: "first-monitor", title: "Create your first monitor", section: "Getting started" },
  { id: "slack", title: "Send alerts to Slack", section: "Alerts" },
]

export function Example() {
  return <ExpandingSearch items={docs} onSelect={(item) => openDoc(item.id)} />
}`

const searchModalUsageCode = `import { SearchModal } from "@/components/search-modal"

export function Example() {
  return <SearchModal onSelect={(item) => openDoc(item.id)} shortcut />
}`

const searchModalProps = [
  { name: "items", type: "{ id: string; title: string; section: string }[]", default: "nine sample docs" },
  { name: "placeholder", type: "string", default: '"Search the docs"' },
  { name: "onSelect", type: "(item: SearchItem) => void", default: "—" },
  { name: "shortcut", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const expandingSearchProps = [
  { name: "items", type: "{ id: string; title: string; section: string }[]", default: "nine sample docs" },
  { name: "placeholder", type: "string", default: '"Search the docs"' },
  { name: "onSelect", type: "(item: SearchItem) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function SearchBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Search Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Search Blocks</h1>
        <p className="text-muted-foreground">Find-it-fast search that feels alive while it works.</p>
      </div>

      <ComponentDocSection
        title="Expanding Search"
        description="A search pill that opens a results tray beneath it. Focusing it lifts the pill and suggests a few results; typing swaps the magnifier for a spinner and shows shimmering placeholder rows for a beat, then the matches stagger in with your text highlighted, and a highlight slides between them. Arrow keys move, and Enter or a click chooses a result: its title drops into the field and the tray closes. Escape clears. Misses show the isometric no-results figure, a grid of empty slots under a magnifying glass, and the X spins on hover. Needs lib/search.ts, components/search-results.tsx, components/empty-state-figures.tsx, components/iso-parts.tsx and lib/iso.ts alongside. Sample docs are for Relay, a fictional API monitor."
        component="expanding-search"
        code={expandingSearchCode}
        filename="components/expanding-search.tsx"
        usageCode={expandingSearchUsageCode}
        props={expandingSearchProps}
        renderPreview={() => (
          <div className="flex min-h-[26rem] justify-center pt-8">
            <ExpandingSearch />
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Search Modal"
        description="A search icon button that opens a Center Morph Modal: the dialog unfolds from its exact centre with the field already focused and suggestions listed. It shares the Expanding Search's behaviour: a spinner and shimmering rows while you type, matches that stagger in with your text highlighted, a sliding highlight, the isometric no-results figure, and arrow keys and Enter. The body has a fixed height so the modal holds still while the results change. Choosing a result calls onSelect and closes it. Pass shortcut to also open on Ctrl or Cmd + K. Needs lib/search.ts, components/search-results.tsx, components/empty-state-figures.tsx, components/iso-parts.tsx and lib/iso.ts alongside."
        component="search-modal"
        code={searchModalCode}
        filename="components/search-modal.tsx"
        usageCode={searchModalUsageCode}
        props={searchModalProps}
        renderPreview={() => (
          <div className="flex min-h-40 items-center justify-center">
            <SearchModal />
          </div>
        )}
      />
    </div>
  )
}
