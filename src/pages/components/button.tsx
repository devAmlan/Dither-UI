import * as React from "react"
import { Link } from "@tanstack/react-router"
import { AnimatePresence, motion } from "framer-motion"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { PageToolbar, type PageToolbarTab, type PreviewDevice } from "@/components/page-toolbar"
import { CodeBlock } from "@/components/code-block"
import { InstallSection } from "@/components/install-section"
import { cn } from "@/lib/utils"

const buttonCode = `import * as React from "react"

export function Button({ children, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform active:scale-95"
      {...props}
    >
      {children}
    </button>
  )
}`

export function ButtonPage() {
  const [tab, setTab] = React.useState<PageToolbarTab>("preview")
  const [device, setDevice] = React.useState<PreviewDevice>("desktop")

  return (
    <div className="space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Button</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-start justify-between gap-4">
        <div className="max-w-xl">
          <h1 className="text-3xl font-semibold tracking-tight">Button</h1>
          <p className="mt-2 text-muted-foreground">
            Spring-pressed Button plus StatefulButton, MagneticButton, and MetallicButton
            variants.
          </p>
        </div>
        <PageToolbar
          component="button"
          tab={tab}
          onTabChange={setTab}
          device={device}
          onDeviceChange={setDevice}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {tab === "code" ? (
          <CodeBlock key="code" code={buttonCode} filename="components/ui/button.tsx" />
        ) : tab === "preview" ? (
          <div key="preview" className="flex min-h-64 items-center justify-center rounded-xl border bg-muted/30 p-8">
            <motion.div
              animate={{ width: device === "mobile" ? 320 : "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={cn(
                "flex min-h-40 items-center justify-center",
                device === "mobile" && "rounded-2xl border bg-background p-6 shadow-sm"
              )}
            />
          </div>
        ) : (
          <div key={tab} className="min-h-64 rounded-xl border bg-muted/30" />
        )}
      </AnimatePresence>

      <InstallSection
        component="button"
        manualCode={buttonCode}
        manualFilename="components/ui/button.tsx"
      />
    </div>
  )
}
