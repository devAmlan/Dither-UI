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
import { FeatureTabs } from "@/components/feature-tabs"
import featureTabsCode from "@/components/feature-tabs.tsx?raw"

const featureTabsUsageCode = `import { FeatureTabs } from "@/components/feature-tabs"

export function Example() {
  return <FeatureTabs />
}`

const featureTabsProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function FeatureTabsPage() {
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
            <BreadcrumbPage>Feature Tabs</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Feature Tabs"
        description="A vertical feature list beside one large live preview. The active feature expands to show its copy and a thin progress line; when the line fills, the next feature takes over on its own. A shared highlight card slides between items, and the preview blurs out and the next one blurs in. Click any feature to jump straight to it. Reuses the Feature Cards data and previews, so the copy lives in one place."
        component="feature-tabs"
        code={featureTabsCode}
        filename="components/feature-tabs.tsx"
        usageCode={featureTabsUsageCode}
        props={featureTabsProps}
        renderPreview={() => <FeatureTabs />}
      />
    </div>
  )
}
