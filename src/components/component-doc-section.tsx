import * as React from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { ArrowUpRightIcon } from "lucide-react"
import { AnimatePresence } from "motion/react"

import { PageToolbar, type PageToolbarTab, type PreviewDevice } from "@/components/page-toolbar"
import { NewBadge } from "@/components/new-badge"
import { Bezel } from "@/components/bezel"
import { CodeBlock } from "@/components/code-block"
import { DevicePreview } from "@/components/device-preview"
import { InstallSection } from "@/components/install-section"
import { CopyPageMenu } from "@/components/copy-page-menu"
import { buildSectionMarkdown } from "@/lib/section-markdown"
import { cn } from "@/lib/utils"
import { isSectionFree } from "@/lib/access-tiers"
import { PreLaunch } from "@/lib/launch-flags"
import { PlanId } from "@/lib/plan-id"
import { useCurrentUser } from "@/lib/use-current-user"
import { LockedPanel } from "@/components/locked-panel"
import { ProBadge } from "@/components/pro-badge"
import { getPremiumSource } from "@/server/premium-source"
import { SUB_PAGE_PARENTS, SubPageGroup, docsNav } from "@/lib/docs-nav"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export type ComponentDocProp = { name: string; type: string; default: string }

export function ComponentDocSection({
  title,
  description,
  component,
  slug,
  code,
  filename,
  usageCode,
  props,
  renderPreview,
  previewClassName,
  fullWidth = false,
  copyPage = true,
  isNew = false,
}: {
  title: string
  description: string
  component: string
  /** URL slug of this component's own page, when it should differ from `component` (e.g. the first one on a page named after its parent). */
  slug?: string
  code: string
  filename: string
  usageCode: string
  props: ComponentDocProp[]
  renderPreview: (device: PreviewDevice) => React.ReactNode
  previewClassName?: string
  /** Full-bleed blocks (heroes, banners): no padding between the preview box, device frame and content. */
  fullWidth?: boolean
  /** Show the Copy Page menu (copy as markdown, view it, open it in an assistant) beside the title. On by default; pass `false` to hide it. */
  copyPage?: boolean
  /** Tag the header with a "New" badge. */
  isNew?: boolean
}) {
  const [tab, setTab] = React.useState<PageToolbarTab>("preview")
  const [device, setDevice] = React.useState<PreviewDevice>("desktop")
  const { pathname } = useLocation()

  const [, group, parent, sub] = pathname.split("/").filter(Boolean)
  const subGroup = group === SubPageGroup.Components || group === SubPageGroup.Blocks ? group : undefined
  const parentSlug = subGroup ? parent : undefined
  const ownSlug = slug ?? component
  const hasSubPages = subGroup !== undefined && SUB_PAGE_PARENTS[subGroup].some((p) => p === parentSlug)
  const parentUrl: string = `/docs/${subGroup}/${parentSlug}`
  const ownUrl: string = `${parentUrl}/${ownSlug}`
  const parentTitle = docsNav.navMain.flatMap((g) => g.items).find((item) => item.url === parentUrl)?.title ?? parentSlug

  const premium = !isSectionFree(`/docs/${group}/${parent}`, ownSlug)
  const isOwner = useCurrentUser()?.plan === PlanId.AllAccess
  const locked = premium && !isOwner
  // Premium source is blanked from the browser bundle, so owners load it from the server.
  const [fetchedSource, setFetchedSource] = React.useState<string | null>(null)
  const needsFetch = premium && !locked && code === ""
  React.useEffect(() => {
    if (needsFetch) void getPremiumSource({ data: component }).then(setFetchedSource)
  }, [needsFetch, component])
  const source = locked ? "" : code || fetchedSource || ""

  // One <h1> per component page: the section that names the page (or the single matching sub-page section); the rest stay <h2>.
  const Heading = group === SubPageGroup.Components && (!hasSubPages || sub !== undefined || parent === ownSlug) ? "h1" : "h2"
  // On /components/<parent>/<slug> only the matching section renders.
  if (hasSubPages && sub && sub !== ownSlug) return null
  // PRE-LAUNCH: premium sections are hidden, not locked. See LAUNCH-LOG.md.
  if (PreLaunch && premium) return null

  const toolbar = (
    <PageToolbar component={component} tab={tab} onTabChange={setTab} device={device} onDeviceChange={setDevice} codeLocked={locked} />
  )

  return (
    <div className="space-y-6">
      {hasSubPages && sub && (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/docs">{subGroup === SubPageGroup.Blocks ? "Blocks" : "Components"}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to={parentUrl}>{parentTitle}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      )}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Heading className="text-2xl font-semibold tracking-tight">{title}</Heading>
            {isNew && <NewBadge />}
            {premium && <ProBadge />}
            {hasSubPages && !sub && (
              <Link
                to={ownUrl}
                className="inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                Open page <ArrowUpRightIcon className="size-3" />
              </Link>
            )}
          </div>
          {copyPage ? (
            <CopyPageMenu
              getMarkdown={(url) => buildSectionMarkdown({ title, description, url, component, filename, code: source, usageCode, props })}
            />
          ) : (
            toolbar
          )}
        </div>
        <p className="text-muted-foreground">{description}</p>
        {copyPage && <div className="pt-3">{toolbar}</div>}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {tab === "code" ? (
          <Bezel key="code">
            {locked ? <LockedPanel /> : <CodeBlock code={source} filename={filename} className="bezel-surface" />}
          </Bezel>
        ) : tab === "preview" ? (
          <Bezel key="preview">
            <div
              className={cn(
                "bezel-surface flex min-h-64 items-center justify-center",
                fullWidth && device === "desktop" ? "overflow-hidden" : "p-4 sm:p-8",
                previewClassName
              )}
            >
              <DevicePreview device={device} fullWidth={fullWidth}>
                {renderPreview(device)}
              </DevicePreview>
            </div>
          </Bezel>
        ) : (
          <div key="usage" className="space-y-3">
            <h3 className="text-lg font-semibold">Usage</h3>
            <Bezel>
              <CodeBlock code={usageCode} filename="app/page.tsx" className="bezel-surface" />
            </Bezel>
          </div>
        )}
      </AnimatePresence>

      {!locked && <InstallSection component={component} manualCode={source} manualFilename={filename} />}

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Props</h3>
        <Bezel>
          <div className="bezel-surface overflow-hidden">
            <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-4 border-b bg-muted/40 px-4 py-2 text-xs sm:grid font-medium text-muted-foreground uppercase">
              <span>Prop</span>
              <span>Type</span>
              <span>Default</span>
            </div>
            {props.map((prop) => (
              <div
                key={prop.name}
                className="grid gap-1 border-b px-4 py-3 text-sm last:border-b-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] sm:gap-4"
              >
                <code className="font-mono text-foreground">{prop.name}</code>
                <code className="font-mono text-xs break-words text-muted-foreground">{prop.type}</code>
                <code className="font-mono text-xs text-muted-foreground">{prop.default}</code>
              </div>
            ))}
        </div>
        </Bezel>
      </div>
    </div>
  )
}
