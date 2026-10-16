import { Link } from "@tanstack/react-router"
import { toast } from "sonner"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Toaster } from "@/components/ui/sonner"
import { MotionButton } from "@/components/ditherui/motion-button"

const toastCode = `import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{ classNames: { toast: "cn-toast" } }}
      {...props}
    />
  )
}

export { Toaster }`

const toastUsageCode = `import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"
import { MotionButton } from "@/components/ditherui/motion-button"

// Mount once, near the root of your app (e.g. app/layout.tsx)
export function AppRoot() {
  return <Toaster />
}

// Fire from anywhere — no context/provider needed at the call site
export function SaveButton() {
  return (
    <MotionButton onClick={() => toast.success("Changes saved")}>
      Save
    </MotionButton>
  )
}`

const toastProps = [
  { name: "position", type: '"top-left" | "top-right" | "bottom-left" | "bottom-right" | ...', default: '"bottom-right"' },
  { name: "theme", type: '"light" | "dark" | "system"', default: '"system"' },
  { name: "richColors", type: "boolean", default: "false" },
]

export function ToastPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Toast</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Toast"
        description="Sonner, themed to DitherUI's tokens: the one thing every form submit and async action needs, mounted once and fired from anywhere with no provider wiring at the call site."
        component="sonner"
        code={toastCode}
        filename="components/ui/sonner.tsx"
        usageCode={toastUsageCode}
        props={toastProps}
        renderPreview={() => (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Toaster />
            <MotionButton variant="outline" onClick={() => toast.success("Changes saved")}>
              Success
            </MotionButton>
            <MotionButton variant="outline" onClick={() => toast.error("Something went wrong")}>
              Error
            </MotionButton>
            <MotionButton
              variant="outline"
              onClick={() =>
                toast("Invite sent", {
                  description: "They'll get an email to join your workspace.",
                  action: { label: "Undo", onClick: () => {} },
                })
              }
            >
              With action
            </MotionButton>
            <MotionButton
              variant="outline"
              onClick={() =>
                toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
                  loading: "Deploying...",
                  success: "Deployed",
                  error: "Deploy failed",
                })
              }
            >
              Promise
            </MotionButton>
          </div>
        )}
      />
      <ComponentGuide slug="toast" />
    </div>
  )
}
