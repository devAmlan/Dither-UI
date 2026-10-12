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
import { HeroSection } from "@/components/hero-section"
import heroSectionCode from "@/components/hero-section.tsx?raw"

const heroUsageCode = `import { HeroSection } from "@/components/hero-section"

export function Example() {
  return <HeroSection />
}`

const heroProps = [
  { name: "className / ...section props", type: 'React.ComponentProps<"section">', default: "—" },
]

export function HeroSectionPage() {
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
            <BreadcrumbPage>Hero Section</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Hero Section"
        description="A split landing hero. Sample copy tells the story of Lumen, a fictional sleep-tracking app — swap in your own. A shimmering announcement pill, headline, copy, an ArrowFillButton CTA and an avatar-stack proof line cascade in with a staggered spring. On the right, a smart-alarm card with a working toggle draws its sleep-stage timeline in sequence while two stat chips float gently."
        component="hero-section"
        fullWidth
        code={heroSectionCode}
        filename="components/hero-section.tsx"
        usageCode={heroUsageCode}
        props={heroProps}
        renderPreview={() => <HeroSection />}
      />
    </div>
  )
}
