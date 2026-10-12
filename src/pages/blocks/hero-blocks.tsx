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
import { HeroHandoff } from "@/components/hero-handoff"
import heroHandoffCode from "@/components/hero-handoff.tsx?raw"
import { HeroFloatingIcons } from "@/components/hero-floating-icons"
import heroFloatingIconsCode from "@/components/hero-floating-icons.tsx?raw"
import { HeroDither } from "@/components/hero-dither"
import heroDitherCode from "@/components/hero-dither.tsx?raw"
import { HeroSunrise } from "@/components/hero-sunrise"
import heroSunriseCode from "@/components/hero-sunrise.tsx?raw"
import { Separator } from "@/components/ui/separator"

const heroUsageCode = `import { HeroSection } from "@/components/hero-section"

export function Example() {
  return <HeroSection />
}`

const heroHandoffUsageCode = `import { HeroHandoff } from "@/components/hero-handoff"

export function Example() {
  return <HeroHandoff />
}`

const heroFloatingIconsUsageCode = `import { HeroFloatingIcons } from "@/components/hero-floating-icons"

export function Example() {
  return <HeroFloatingIcons />
}`

const heroDitherUsageCode = `import { HeroDither } from "@/components/hero-dither"

export function Example() {
  return <HeroDither />
}`

const heroSunriseUsageCode = `import { HeroSunrise } from "@/components/hero-sunrise"

export function Example() {
  return <HeroSunrise />
}`

const heroProps = [
  { name: "className / ...section props", type: 'React.ComponentProps<"section">', default: "—" },
]

export function HeroBlocksPage() {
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
            <BreadcrumbPage>Hero Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Hero Blocks</h1>
        <p className="text-muted-foreground">Landing-page openers that introduce the product and drive the first click.</p>
      </div>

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

      <Separator />

      <ComponentDocSection
        title="Hero Handoff"
        description="A full-height, centered hero over a soft emerald glow with a responsive navbar — hover-sliding link highlight on desktop, an animated hamburger menu on mobile. The headline, copy and CTA (BlurHoverButton) each blur into focus as they rise in with a staggered spring. Sample copy is for Clipwise, a fictional Mac clipboard-history app — swap in your own."
        component="hero-handoff"
        fullWidth
        code={heroHandoffCode}
        filename="components/hero-handoff.tsx"
        usageCode={heroHandoffUsageCode}
        props={heroProps}
        renderPreview={() => <HeroHandoff />}
      />

      <Separator />

      <ComponentDocSection
        title="Hero Floating Icons"
        description="A frameless centered hero with a responsive navbar (sliding link highlight on wide layouts, a floating animated menu on narrow ones) over a faded dot grid, with real brand logos (from the simple-icons package) floating around the edges. Every logo sits in an identical square tile with a double border and a dark gradient face; near-black logos render in white so they stay visible. Tiles pop in with a spring, then bob and tilt on their own loops, and grow on hover. The badge, headline, copy and CTA blur and rise in with a stagger. Small screens keep only the four corner logos so the copy stays clear. Sample copy is for Orbit, a fictional integrations workspace."
        component="hero-floating-icons"
        fullWidth
        code={heroFloatingIconsCode}
        filename="components/hero-floating-icons.tsx"
        usageCode={heroFloatingIconsUsageCode}
        props={heroProps}
        renderPreview={() => <HeroFloatingIcons />}
      />

      <Separator />

      <ComponentDocSection
        title="Hero Dither"
        description="A centered hero with an interactive dither backdrop: move the pointer over the section and a faint violet dithered spotlight springs up under it, follows it around, and shrinks away when it leaves — the same effect as Feature Dither's cards, just larger. The badge, headline, copy and buttons blur into focus with a stagger. Sample copy is for Muse, a fictional reasoning AI — swap in your own."
        component="hero-dither"
        fullWidth
        code={heroDitherCode}
        filename="components/hero-dither.tsx"
        usageCode={heroDitherUsageCode}
        props={heroProps}
        renderPreview={() => <HeroDither />}
      />

      <Separator />

      <ComponentDocSection
        title="Hero Sunrise"
        description="A centered hero set straight on a painted sunrise (src/assets/lake-sunrise.png), with no card between the words and the picture. The painting drifts in a slow zoom and leans toward the pointer, the sun glows on a gentle pulse, the accent word is set in italic serif with a hand-drawn underline that draws itself in. Dark ink tokens and a light wash keep the copy readable on the painting in light and dark themes, and the layout scales down to phone width. Everything blurs into focus with a stagger, under the shared hero navbar. Sample copy is for Stillwater, a fictional mindful-mornings app — swap in your own, and the image for yours."
        component="hero-sunrise"
        fullWidth
        code={heroSunriseCode}
        filename="components/hero-sunrise.tsx"
        usageCode={heroSunriseUsageCode}
        props={heroProps}
        renderPreview={() => <HeroSunrise />}
      />
    </div>
  )
}
