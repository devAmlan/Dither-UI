import { Link } from "@tanstack/react-router"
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
import { AIQuestionnaire } from "@/components/ditherui/ai-questionnaire"
import aiQuestionnaireCode from "@/components/ditherui/ai-questionnaire.tsx?raw"

const aiQuestionnaireUsageCode = `import { AIQuestionnaire } from "@/components/ditherui/ai-questionnaire"
import { QuestionKind } from "@/lib/questionnaire"

export function Example() {
  return (
    <AIQuestionnaire
      questions={[
        {
          id: "goal",
          title: "What are you trying to build?",
          kind: QuestionKind.Single,
          options: [
            { id: "landing", label: "Landing page", hint: "Hero, features, pricing" },
            { id: "dashboard", label: "Dashboard" },
          ],
        },
        {
          id: "style",
          title: "Which feel do you want?",
          kind: QuestionKind.Multiple,
          options: [{ id: "minimal", label: "Minimal" }, { id: "bold", label: "Bold" }],
        },
      ]}
      onComplete={(answers) => sendToModel(answers)}
    />
  )
}`

const aiQuestionnaireProps = [
  { name: "questions", type: "{ id: string; title: string; description?: string; kind: 'single' | 'multiple'; options: { id: string; label: string; hint?: string }[] }[]", default: "sample questions" },
  { name: "onComplete", type: "(answers: Record<string, string[]>) => void", default: "—" },
  { name: "value", type: "Record<string, string[]>", default: "—" },
  { name: "defaultValue", type: "Record<string, string[]>", default: "{}" },
  { name: "onValueChange", type: "(answers: Record<string, string[]>) => void", default: "—" },
  { name: "step", type: "number", default: "—" },
  { name: "defaultStep", type: "number", default: "0" },
  { name: "onStepChange", type: "(step: number) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function AIQuestionnairePage() {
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
            <BreadcrumbPage>AI Questionnaire</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="AI Questionnaire"
        description="A multi-step card an assistant uses to ask clarifying questions before it answers. Single- and multi-select questions slide in direction-aware, a segmented progress bar fills as you advance, and a shared highlight glides between options. Skip or go back at any time, then review every answer on a summary step — each with an edit button — before submitting."
        component="ai-questionnaire"
        code={aiQuestionnaireCode}
        filename="components/ditherui/ai-questionnaire.tsx"
        usageCode={aiQuestionnaireUsageCode}
        props={aiQuestionnaireProps}
        renderPreview={() => <AIQuestionnaire />}
      />
      <ComponentGuide slug="ai-questionnaire" />
    </div>
  )
}
