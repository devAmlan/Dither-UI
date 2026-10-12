import * as React from "react"
import { Link } from "@tanstack/react-router"
import { AnimatePresence } from "framer-motion"
import { FolderIcon, HomeIcon, RotateCcwIcon } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb as MotionBreadcrumb,
  BreadcrumbEllipsis as MotionBreadcrumbEllipsis,
  BreadcrumbItem as MotionBreadcrumbItem,
  BreadcrumbLink as MotionBreadcrumbLink,
  BreadcrumbList as MotionBreadcrumbList,
  BreadcrumbPage as MotionBreadcrumbPage,
  BreadcrumbSeparator as MotionBreadcrumbSeparator,
} from "@/components/motion-breadcrumb"
import breadcrumbCode from "@/components/motion-breadcrumb.tsx?raw"

const breadcrumbUsageCode = `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/motion-breadcrumb"

export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>DitherUI</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`

const breadcrumbProps = [
  { name: "Breadcrumb", type: "the shadcn <nav>, re-exported unchanged", default: "—" },
  { name: "BreadcrumbList", type: "motion.ol — staggers its children in", default: "—" },
  { name: "BreadcrumbItem", type: "motion.li — springs in, blurs out inside AnimatePresence", default: "—" },
  { name: "BreadcrumbLink", type: "motion.a with a growing underline; asChild supported", default: "—" },
  { name: "BreadcrumbPage", type: "motion.span + layoutId?: string (slides one underline between pages)", default: "—" },
  { name: "BreadcrumbSeparator", type: "motion.li — chevron tips in", default: "—" },
  { name: "BreadcrumbEllipsis", type: "motion.span — scales on hover and press", default: "—" },
]

type Crumb = { id: string; label: string }

const ROOT: Crumb[] = [{ id: "home", label: "Home" }, { id: "projects", label: "Projects" }]
const FOLDERS = ["ditherui", "src", "components", "ui", "hooks", "lib", "pages", "assets"]
const CHOICES = 3
const MAX_DEPTH = 9
const MAX_VISIBLE = 4
const UNDERLINE_ID = "breadcrumb-demo-underline"

function InteractiveDemo() {
  const [items, setItems] = React.useState(ROOT)
  const [expanded, setExpanded] = React.useState(false)
  const depth = items.length - ROOT.length
  const choices = Array.from({ length: CHOICES }, (_, i) => FOLDERS[(depth + i) % FOLDERS.length])
  const collapsed = !expanded && items.length > MAX_VISIBLE
  const tailCount = MAX_VISIBLE - 1

  const handleJump = (id: string) => {
    setExpanded(false)
    setItems((prev) => prev.slice(0, prev.findIndex((c) => c.id === id) + 1))
  }
  const handleOpen = (name: string) => setItems((prev) => [...prev, { id: `${name}-${prev.length}`, label: name }])

  const shown = collapsed ? [items[0], ...items.slice(items.length - tailCount)] : items
  const last = items[items.length - 1]

  return (
    <div className="w-full max-w-xl space-y-4">
      <MotionBreadcrumb>
        <MotionBreadcrumbList>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.flatMap((crumb, i) => {
              const isLast = crumb.id === last.id
              const nodes = []
              if (i > 0) {
                if (collapsed && i === 1) {
                  nodes.push(<MotionBreadcrumbSeparator key="more-sep" />)
                  nodes.push(
                    <MotionBreadcrumbItem key="more">
                      <button type="button" aria-label="Show hidden pages" onClick={() => setExpanded(true)} className="rounded-md px-1 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                        <MotionBreadcrumbEllipsis />
                      </button>
                    </MotionBreadcrumbItem>,
                  )
                }
                nodes.push(<MotionBreadcrumbSeparator key={`${crumb.id}-sep`} />)
              }
              nodes.push(
                <MotionBreadcrumbItem key={crumb.id}>
                  {isLast ? (
                    <MotionBreadcrumbPage layoutId={UNDERLINE_ID}>{crumb.label}</MotionBreadcrumbPage>
                  ) : (
                    <MotionBreadcrumbLink asChild>
                      <button type="button" onClick={() => handleJump(crumb.id)} className="cursor-pointer">
                        {i === 0 && <HomeIcon className="mr-1 inline size-3.5 -translate-y-px" />}
                        {crumb.label}
                      </button>
                    </MotionBreadcrumbLink>
                  )}
                </MotionBreadcrumbItem>,
              )
              return nodes
            })}
          </AnimatePresence>
        </MotionBreadcrumbList>
      </MotionBreadcrumb>

      <div className="flex flex-wrap items-center gap-2">
        {choices.map((name) => (
          <Button key={name} type="button" variant="outline" size="sm" disabled={items.length >= MAX_DEPTH} onClick={() => handleOpen(name)} className="active:scale-95">
            <FolderIcon /> {name}
          </Button>
        ))}
        <Button type="button" variant="ghost" size="sm" onClick={() => { setExpanded(false); setItems(ROOT) }} className="active:scale-95">
          <RotateCcwIcon /> Reset
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">Open folders to go deeper, click a crumb to jump back. Long paths fold into an ellipsis you can expand.</p>
    </div>
  )
}

export function MotionBreadcrumbPageDoc() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/archieve">Archive</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Breadcrumb"
        description="The shadcn Breadcrumb with motion added to every part, and the same composition API: swap the import and your existing breadcrumbs animate. The list staggers its crumbs in, each separator's chevron tips into place, links lift on hover and grow an underline, and the current page draws its underline from the left. Give BreadcrumbPage a layoutId and that underline slides between pages instead; wrap items in AnimatePresence and removed crumbs blur away while the rest close the gap."
        component="motion-breadcrumb"
        code={breadcrumbCode}
        filename="components/motion-breadcrumb.tsx"
        usageCode={breadcrumbUsageCode}
        props={breadcrumbProps}
        renderPreview={() => (
          <div className="flex w-full flex-col items-center gap-8">
            <InteractiveDemo />
            <MotionBreadcrumb>
              <MotionBreadcrumbList>
                <MotionBreadcrumbItem>
                  <MotionBreadcrumbLink href="#">Home</MotionBreadcrumbLink>
                </MotionBreadcrumbItem>
                <MotionBreadcrumbSeparator />
                <MotionBreadcrumbItem>
                  <MotionBreadcrumbLink href="#">Projects</MotionBreadcrumbLink>
                </MotionBreadcrumbItem>
                <MotionBreadcrumbSeparator />
                <MotionBreadcrumbItem>
                  <MotionBreadcrumbPage>DitherUI</MotionBreadcrumbPage>
                </MotionBreadcrumbItem>
              </MotionBreadcrumbList>
            </MotionBreadcrumb>
          </div>
        )}
      />
    </div>
  )
}
