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
import { Separator } from "@/components/ui/separator"
import { FeedbackCard } from "@/components/feedback-card"
import feedbackCardCode from "@/components/feedback-card.tsx?raw"
import { HelpfulVote } from "@/components/helpful-vote"
import helpfulVoteCode from "@/components/helpful-vote.tsx?raw"

const feedbackCardUsageCode = `import { FeedbackCard } from "@/components/feedback-card"

export function Example() {
  return <FeedbackCard onSubmit={({ rating, topic, message }) => sendFeedback(rating, topic, message)} />
}`

const feedbackCardProps = [
  { name: "title", type: "string", default: '"How is it going?"' },
  { name: "onSubmit", type: "(value: { rating: number; topic: string; message: string }) => void", default: "— (rating is 1–5)" },
  { name: "className", type: "string", default: "—" },
]

const helpfulVoteUsageCode = `import { HelpfulVote } from "@/components/helpful-vote"

export function Example() {
  return <HelpfulVote onSubmit={(vote, reasons) => track("docs_vote", { vote, reasons })} />
}`

const helpfulVoteProps = [
  { name: "question", type: "string", default: '"Was this page helpful?"' },
  { name: "onSubmit", type: '(vote: "up" | "down", reasons: string[]) => void', default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function FeedbackBlocksPage() {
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
            <BreadcrumbPage>Feedback Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Feedback Blocks</h1>
        <p className="text-muted-foreground">Ways to ask people what they think: a mood-and-note card and an inline thumbs vote.</p>
      </div>

      <ComponentDocSection
        title="Feedback Card"
        description="A three-step card. Pick a face from five moods, then choose a topic on a sliding switch and add an optional note, then confirm. Moods lift and press on hover and tap, steps crossfade, Send spins before it flips to a green check with a spring pop, and Send another starts over."
        component="feedback-card"
        code={feedbackCardCode}
        filename="components/feedback-card.tsx"
        usageCode={feedbackCardUsageCode}
        props={feedbackCardProps}
        renderPreview={() => <FeedbackCard />}
      />

      <Separator />

      <ComponentDocSection
        title="Helpful Vote"
        description="An inline Was this page helpful? strip for the end of an article. Thumbs up thanks you straight away. Thumbs down opens a row of reason chips that you can toggle, plus Send. The strip grows and shrinks with a spring, the active thumb uses a sliding highlight, and Undo brings the question back."
        component="helpful-vote"
        code={helpfulVoteCode}
        filename="components/helpful-vote.tsx"
        usageCode={helpfulVoteUsageCode}
        props={helpfulVoteProps}
        renderPreview={() => <HelpfulVote />}
      />
    </div>
  )
}
