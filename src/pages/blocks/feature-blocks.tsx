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
import { FeatureCards } from "@/components/feature-cards"
import featureCardsCode from "@/components/feature-cards.tsx?raw"
import { FeatureDither } from "@/components/feature-dither"
import featureDitherCode from "@/components/feature-dither.tsx?raw"
import { FeatureIso } from "@/components/feature-iso"
import featureIsoCode from "@/components/feature-iso.tsx?raw"
import { Separator } from "@/components/ui/separator"

const featureCardsUsageCode = `import { FeatureCards } from "@/components/feature-cards"

export function Example() {
  return <FeatureCards />
}`

const featureDitherUsageCode = `import { FeatureDither } from "@/components/feature-dither"

export function Example() {
  return <FeatureDither />
}`

const featureIsoUsageCode = `import { FeatureIso } from "@/components/feature-iso"

export function Example() {
  return <FeatureIso />
}`

const featureCardsProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function FeatureBlocksPage() {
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
            <BreadcrumbPage>Feature Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Feature Blocks</h1>
        <p className="text-muted-foreground">Show what your product does — with the feature itself, not just words about it.</p>
      </div>

      <ComponentDocSection
        title="Feature Cards"
        description="Three cards, each with a live mini-preview of the feature above its copy. Search narrows results as the query cycles, the shortcut keys press down and open a history popup, and the privacy toggles are real switches that flip their status text. Cards blur and rise in with a stagger as they scroll into view and lift on hover. Sample copy is for Clipwise, a fictional Mac clipboard app."
        component="feature-cards"
        code={featureCardsCode}
        filename="components/feature-cards.tsx"
        usageCode={featureCardsUsageCode}
        props={featureCardsProps}
        renderPreview={() => <FeatureCards />}
      />

      <Separator />

      <ComponentDocSection
        title="Feature Dither"
        description="Three square-cornered feature cards joined by hairlines. Hover a card and a dithered spotlight in its accent color (emerald, amber, sky) springs up under the pointer, follows it around the card, and shrinks away when you leave. It is drawn faint and fades to nothing at its edge, so the copy stays readable. Cards blur and rise in with a stagger as they scroll into view. Sample copy is for Muse, a fictional reasoning AI."
        component="feature-dither"
        fullWidth
        code={featureDitherCode}
        filename="components/feature-dither.tsx"
        usageCode={featureDitherUsageCode}
        props={featureCardsProps}
        renderPreview={() => <FeatureDither />}
      />

      <Separator />

      <ComponentDocSection
        title="Feature Isometric"
        description="Three alternating rows (Understand, Automate, Decide), each pairing copy with an isometric line-art figure that plays on its own (and still responds if you press it): pick a document and the processor turns it into an answer card, run a workflow and a task moves station to station ticking off checkmarks, or pick a signal and the decision dial swings to a recommended action. Rows blur and rise in with a stagger as they scroll into view, and each figure lifts on hover."
        component="feature-iso"
        fullWidth
        code={featureIsoCode}
        filename="components/feature-iso.tsx"
        usageCode={featureIsoUsageCode}
        props={featureCardsProps}
        renderPreview={() => <FeatureIso />}
      />
    </div>
  )
}
