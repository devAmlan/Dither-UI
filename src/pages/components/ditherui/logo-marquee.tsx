import { Link } from "@tanstack/react-router"
import {
  SiCloudflare,
  SiFigma,
  SiGithub,
  SiLinear,
  SiNotion,
  SiReact,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiVercel,
} from "@icons-pack/react-simple-icons"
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
import { LogoMarquee, type LogoMarqueeItem } from "@/components/ditherui/logo-marquee"
import logoMarqueeCode from "@/components/ditherui/logo-marquee.tsx?raw"

const logoMarqueeUsageCode = `import { SiGithub, SiStripe, SiVercel } from "@icons-pack/react-simple-icons"
import { LogoMarquee } from "@/components/ditherui/logo-marquee"

const logos = [
  { name: "GitHub", logo: <SiGithub /> },
  { name: "Stripe", logo: <SiStripe /> },
  { name: "Vercel", logo: <SiVercel /> },
]

export function Example() {
  return <LogoMarquee items={logos} />
}`

const logoMarqueeProps = [
  { name: "items", type: "{ name: string; logo: ReactNode }[]", default: "—" },
  { name: "duration", type: "number", default: "30" },
  { name: "reverse", type: "boolean", default: "false" },
  { name: "pauseOnHover", type: "boolean", default: "true" },
  { name: "paused", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const tools: LogoMarqueeItem[] = [
  { name: "Vercel", logo: <SiVercel /> },
  { name: "Stripe", logo: <SiStripe /> },
  { name: "GitHub", logo: <SiGithub /> },
  { name: "Figma", logo: <SiFigma /> },
  { name: "Notion", logo: <SiNotion /> },
  { name: "Linear", logo: <SiLinear /> },
  { name: "Supabase", logo: <SiSupabase /> },
  { name: "Cloudflare", logo: <SiCloudflare /> },
  { name: "Tailwind CSS", logo: <SiTailwindcss /> },
  { name: "React", logo: <SiReact /> },
]

// Rotated so the two rows don't line up logo-for-logo.
const toolsShifted = [...tools.slice(5), ...tools.slice(0, 5)]

export function LogoMarqueePage() {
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
            <BreadcrumbPage>Logo Marquee</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Logo Marquee"
        description="An infinite row of logos for a works-with or integrations strip. The track loops seamlessly on a CSS animation, the edges fade out, hovering pauses it, and each logo lights up and grows under the pointer. Stack two rows and reverse one for a woven look. It stands still when the user prefers reduced motion."
        component="logo-marquee"
        code={logoMarqueeCode}
        filename="components/ditherui/logo-marquee.tsx"
        usageCode={logoMarqueeUsageCode}
        props={logoMarqueeProps}
        renderPreview={() => (
          <div className="w-full space-y-2">
            <LogoMarquee items={tools} />
            <LogoMarquee items={toolsShifted} reverse duration={36} />
          </div>
        )}
      />
      <ComponentGuide slug="logo-marquee" />
    </div>
  )
}
