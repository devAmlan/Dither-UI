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
import { StepForm } from "@/components/step-form"
import stepFormCode from "@/components/step-form.tsx?raw"

const stepFormUsageCode = `import { StepForm } from "@/components/step-form"

export function Example() {
  return <StepForm />
}`

const stepFormProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function FormBlocksPage() {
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
            <BreadcrumbPage>Form Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Form Blocks</h1>
        <p className="text-muted-foreground">Forms that guide people through, and show the result as they type.</p>
      </div>

      <ComponentDocSection
        title="Step Form"
        description="A three-step workspace setup (Name, Team, Review) with a live preview of the workspace beside it. A sliding pill marks the current step and connectors fill as you progress; finished steps are clickable to go back. The address is generated from the name as you type, and the preview card — URL, icon letter, skeleton lines that resolve into your text, and an Available badge — updates with every keystroke. Steps slide and blur by direction, Continue fakes an availability check, and creating ends on a confirmation."
        component="step-form"
        code={stepFormCode}
        filename="components/step-form.tsx"
        usageCode={stepFormUsageCode}
        props={stepFormProps}
        renderPreview={() => <StepForm />}
      />
    </div>
  )
}
