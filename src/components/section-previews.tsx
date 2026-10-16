import * as React from "react"
import { toast } from "sonner"
import { ArrowRightIcon, CheckIcon, CreditCardIcon, HomeIcon, SettingsIcon, UserIcon, XIcon } from "lucide-react"

import { AgentCodeBlock } from "@/components/ditherui/agent-code-block"
import { AgentConsole } from "@/components/agent-console"
import { AgentFlow } from "@/components/ditherui/agent-flow"
import { AgentInlineDiff } from "@/components/ditherui/agent-inline-diff"
import { AgentRun } from "@/components/ditherui/agent-run"
import { AgentThinking } from "@/components/ditherui/agent-thinking"
import { demoSources, demoSteps } from "@/lib/agent-thinking-demo"
import { AgentTaskList } from "@/components/ditherui/agent-task-list"
import { AIQuestionnaire } from "@/components/ditherui/ai-questionnaire"
import { AskInput } from "@/components/ask-input"
import { Citations } from "@/components/ditherui/citations"
import { FeedbackCard } from "@/components/feedback-card"
import { DitherLoader } from "@/components/ditherui/dither-loader"
import { DitherVoiceOrb } from "@/components/ditherui/dither-voice-orb"
import { useVoiceDemo } from "@/lib/use-voice-demo"
import { ImageGeneration } from "@/components/ditherui/image-generation"
import { ModelSelector } from "@/components/ditherui/model-selector"
import { PromptInput } from "@/components/ditherui/prompt-input"
import { ReasoningTrail } from "@/components/ditherui/reasoning-trail"
import { AnalyticsTracker } from "@/components/analytics-tracker"
import { SignupCard } from "@/components/signup-card"
import { BlogSection } from "@/components/blog-section"
import { FullCalendar } from "@/components/full-calendar"
import { StatCardRow } from "@/components/stat-card-row"
import { HearthDashboard } from "@/components/hearth-dashboard"
import { AgentOpsDashboard } from "@/components/agent-ops-dashboard"
import { FeatureTabs } from "@/components/feature-tabs"
import { FaqMorph } from "@/components/faq-morph"
import { ExpandingSearch } from "@/components/expanding-search"
import { EmptyState } from "@/components/empty-state"
import { FeatureCards } from "@/components/feature-cards"
import { FeatureDither } from "@/components/feature-dither"
import { StepForm } from "@/components/step-form"
import { HeroHandoff } from "@/components/hero-handoff"
import { HeroSection } from "@/components/hero-section"
import { HeroDither } from "@/components/hero-dither"
import { MorphList } from "@/components/morph-list"
import { BookingScheduler } from "@/components/booking-scheduler"
import { DiagonalStripeBarChart } from "@/components/ditherui/diagonal-stripe-bar-chart"
import { DitherAvatar } from "@/components/ditherui/dither-avatar"
import { AvatarStack } from "@/components/ditherui/avatar-stack"
import { Combobox } from "@/components/ditherui/combobox"
import { DitherButton } from "@/components/ditherui/dither-button"
import { MorphPopover, MorphPopoverContent, MorphPopoverTrigger } from "@/components/ditherui/popover-morph"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ditherui/motion-accordion"
import { Badge } from "@/components/ditherui/motion-badge"
import { MotionCalendar } from "@/components/ditherui/motion-calendar"
import { Checkbox } from "@/components/ditherui/motion-checkbox"
import { CommandMenu } from "@/components/ditherui/motion-command"
import { ColorPicker } from "@/components/ditherui/motion-color-picker"
import { SplitButton } from "@/components/ditherui/motion-split-button"
import { DatePicker } from "@/components/ditherui/motion-date-picker"
import { TimePicker, type TimeValue } from "@/components/ditherui/motion-time-picker"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ditherui/motion-dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ditherui/motion-dropdown-menu"
import { IconTransition } from "@/components/ditherui/motion-icon-transition"
import { MentionInput } from "@/components/ditherui/motion-mention-input"
import { Pagination } from "@/components/ditherui/motion-pagination"
import { Progress } from "@/components/ditherui/motion-progress"
import { RadioGroup, RadioGroupItem } from "@/components/ditherui/motion-radio-group"
import { Select } from "@/components/ditherui/motion-select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/motion-sheet"
import { Skeleton } from "@/components/ditherui/motion-skeleton"
import { Slider } from "@/components/ditherui/motion-slider"
import { Switch } from "@/components/ditherui/motion-switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ditherui/motion-table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"
import { Textarea } from "@/components/ditherui/motion-textarea"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ditherui/motion-tooltip"
import { MultiSelect } from "@/components/ditherui/multi-select"
import { SketchPointer } from "@/components/sketch-pointer"
import { Toaster } from "@/components/ui/sonner"
import { Input } from "@/components/ui/input"

const options = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
]

function DitherVoiceOrbPreview() {
  const { state, level, advance } = useVoiceDemo("speaking")
  return <DitherVoiceOrb state={state} level={level} size={80} labels={null} onClick={advance} />
}

function IconTransitionPreview() {
  const [on, setOn] = React.useState(false)
  return (
    <button type="button" aria-label="Toggle icon" onClick={() => setOn((v) => !v)} className="flex size-10 items-center justify-center rounded-lg border">
      <IconTransition transitionKey={on ? "x" : "check"} variant="blur-scale" icon={on ? <XIcon className="size-5" /> : <CheckIcon className="size-5" />} />
    </button>
  )
}

function ProgressPreview() {
  const [value, setValue] = React.useState(40)
  return (
    <div className="flex w-full flex-col gap-3">
      <Progress value={value} />
      <MotionButton size="sm" variant="outline" className="self-start" onClick={() => setValue((v) => (v >= 100 ? 0 : v + 20))}>
        {value}%
      </MotionButton>
    </div>
  )
}

function PaginationPreview() {
  const [page, setPage] = React.useState(2)
  return <Pagination page={page} totalPages={8} onPageChange={setPage} />
}

function ComboboxPreview() {
  const [value, setValue] = React.useState("")
  return <Combobox options={options} value={value} onValueChange={setValue} placeholder="Framework..." searchPlaceholder="Search..." />
}

function MultiSelectPreview() {
  const [value, setValue] = React.useState<string[]>(["react"])
  return <MultiSelect options={options} value={value} onValueChange={setValue} placeholder="Frameworks..." />
}

function DatePreview() {
  const [today] = React.useState(() => new Date())
  const [value, setValue] = React.useState<Date | undefined>()
  return <DatePicker today={today} value={value} onValueChange={setValue} className="w-full" />
}

function TimePreview() {
  const [now] = React.useState(() => new Date())
  const [value, setValue] = React.useState<TimeValue | undefined>()
  return <TimePicker now={now} value={value} onValueChange={setValue} className="w-full" />
}

function ColorPreview() {
  const [value, setValue] = React.useState("#8b5cf6")
  return <ColorPicker label="Brand color" value={value} onValueChange={setValue} />
}

const SplitOptions = [
  { value: "merge", label: "Merge" },
  { value: "squash", label: "Squash and merge" },
  { value: "rebase", label: "Rebase and merge" },
] as const

function SplitPreview() {
  const [value, setValue] = React.useState<string>(SplitOptions[0].value)
  return <SplitButton options={SplitOptions} value={value} onValueChange={setValue} onAction={() => undefined} />
}

function CalendarPreview() {
  const [today] = React.useState(() => new Date())
  const [value, setValue] = React.useState<Date | undefined>(today)
  return <div className="[zoom:0.75]"><MotionCalendar today={today} value={value} onValueChange={setValue} /></div>
}

function DialogPreview() {
  return (
    <Dialog>
      <DialogTrigger asChild><MotionButton variant="outline">Edit profile</MotionButton></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <Input defaultValue="Ava Chen" />
        <DialogFooter>
          <DialogClose asChild><MotionButton variant="outline">Cancel</MotionButton></DialogClose>
          <MotionButton>Save</MotionButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Big components render at a fraction of their size so the whole thing fits the card.
const Scaled = ({ zoom, children }: { zoom: number; children: React.ReactNode }) => (
  <div className="w-full" style={{ zoom }}>{children}</div>
)

const agentTasks = ["Read project files", "Plan implementation", "Write component code", "Run tests"].map((title, i) => ({ id: String(i), title }))

const diffLines = [
  { type: "context", content: "export function formatPrice(cents: number) {" },
  { type: "remove", content: "  return `$${(cents / 100).toFixed(2)}`" },
  { type: "add", content: "  return fmt.format(cents / 100)" },
  { type: "context", content: "}" },
] as const

const runSteps = [
  { id: "read", tool: "Read", target: "src/routes.tsx", output: "Read 364 lines" },
  { id: "edit", tool: "Edit", target: "src/pages/docs.tsx", output: "+12 −3 lines" },
]

const previews: Record<string, () => React.ReactNode> = {
  button: () => <MotionButton>Get started</MotionButton>,
  "dither-button": () => <DitherButton icon={<ArrowRightIcon />}>Get started</DitherButton>,
  avatar: () => <AvatarStack max={3} items={["Ava Chen", "Marcus Reid", "Priya Nair", "Jonas Weber", "Sofia Rossi"].map((name) => ({ name }))} />,
  select: () => <Select options={options} placeholder="Select framework" />,
  checkbox: () => (
    <label className="flex items-center gap-2 text-sm"><Checkbox defaultChecked /> Accept terms</label>
  ),
  "radio-group": () => (
    <RadioGroup defaultValue="monthly">
      {["monthly", "yearly"].map((v) => (
        <label key={v} className="flex items-center gap-2 text-sm capitalize"><RadioGroupItem value={v} /> {v}</label>
      ))}
    </RadioGroup>
  ),
  switch: () => <Switch defaultChecked />,
  dialog: () => <DialogPreview />,
  tabs: () => (
    <Tabs defaultValue="inbox">
      <TabsList>
        <TabsTrigger value="inbox">Inbox</TabsTrigger>
        <TabsTrigger value="sent">Sent</TabsTrigger>
        <TabsTrigger value="drafts">Drafts</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  popover: () => (
    <MorphPopover>
      <MorphPopoverTrigger asChild><MotionButton variant="outline">Open popover</MotionButton></MorphPopoverTrigger>
      <MorphPopoverContent><p className="text-sm">Anchored to any trigger.</p></MorphPopoverContent>
    </MorphPopover>
  ),
  accordion: () => (
    <Accordion type="single" collapsible defaultValue="a" className="w-full">
      <AccordionItem value="a">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes, built on Radix.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>Height springs open.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  table: () => (
    <Table>
      <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead></TableRow></TableHeader>
      <TableBody>
        {[["Ava", "Admin"], ["Marcus", "Editor"], ["Priya", "Viewer"]].map(([name, role], i) => (
          <TableRow key={name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <TableCell>{name}</TableCell><TableCell>{role}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
  "icon-transition": () => <IconTransitionPreview />,
  badge: () => <Badge>New</Badge>,
  progress: () => <ProgressPreview />,
  slider: () => <Slider defaultValue={[40]} max={100} className="w-full" />,
  textarea: () => <Textarea placeholder="Type a few lines..." className="w-full" />,
  pagination: () => <PaginationPreview />,
  breadcrumb: () => <p className="text-sm text-muted-foreground">Home / Projects / <span className="text-foreground">DitherUI</span></p>,
  "command-menu": () => (
    <CommandMenu
      placeholder="Search..."
      groups={[{ heading: "Navigation", items: [
        { value: "home", label: "Home", icon: <HomeIcon />, onSelect: () => {} },
        { value: "settings", label: "Settings", icon: <SettingsIcon />, onSelect: () => {} },
      ] }]}
    />
  ),
  combobox: () => <ComboboxPreview />,
  "multi-select": () => <MultiSelectPreview />,
  tooltip: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild><MotionButton variant="outline">Hover me</MotionButton></TooltipTrigger>
        <TooltipContent>Saved 2 minutes ago</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  sheet: () => (
    <Sheet>
      <SheetTrigger asChild><MotionButton variant="outline">Open sheet</MotionButton></SheetTrigger>
      <SheetContent side="right">
        <SheetHeader><SheetTitle>Edit profile</SheetTitle><SheetDescription>Update your display name.</SheetDescription></SheetHeader>
      </SheetContent>
    </Sheet>
  ),
  calendar: () => <CalendarPreview />,
  "date-picker": () => <DatePreview />,
  "time-picker": () => <TimePreview />,
  "color-picker": () => <ColorPreview />,
  "split-button": () => <SplitPreview />,
  skeleton: () => (
    <div className="flex w-full items-center gap-3">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="grid flex-1 gap-2"><Skeleton className="h-3 w-3/4" /><Skeleton className="h-3 w-1/2" /></div>
    </div>
  ),
  toast: () => (
    <>
      <Toaster />
      <MotionButton variant="outline" onClick={() => toast.success("Changes saved")}>Show toast</MotionButton>
    </>
  ),
  "dropdown-menu": () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><MotionButton variant="outline">Open menu</MotionButton></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem><UserIcon />Profile</DropdownMenuItem>
        <DropdownMenuItem><CreditCardIcon />Billing</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  "mention-input": () => (
    <MentionInput placeholder="Type @ to mention" sources={[{ trigger: "@", items: [
      { id: "sofia", label: "Sofia Ramirez", description: "Design lead" },
      { id: "marcus", label: "Marcus Chen", description: "Engineering" },
    ] }]} />
  ),
  // Blocks and Dither Stack
  "analytics-blocks": () => <Scaled zoom={0.4}><AnalyticsTracker /></Scaled>,
  "auth-blocks": () => <Scaled zoom={0.45}><SignupCard /></Scaled>,
  "blog-blocks": () => <Scaled zoom={0.3}><BlogSection /></Scaled>,
  "calendar-blocks": () => <Scaled zoom={0.3}><FullCalendar /></Scaled>,
  "card-blocks": () => <Scaled zoom={0.4}><StatCardRow /></Scaled>,
  "dashboard-blocks": () => <Scaled zoom={0.25}><AgentOpsDashboard /></Scaled>,
  "hearth-dashboard": () => <Scaled zoom={0.25}><HearthDashboard /></Scaled>,
  "feature-tabs": () => <Scaled zoom={0.3}><FeatureTabs /></Scaled>,
  "empty-state-blocks": () => <Scaled zoom={0.4}><EmptyState /></Scaled>,
  "feedback-blocks": () => <Scaled zoom={0.5}><FeedbackCard /></Scaled>,
  "feature-blocks": () => <Scaled zoom={0.3}><FeatureCards /></Scaled>,
  "form-blocks": () => <Scaled zoom={0.5}><StepForm /></Scaled>,
  "hero-blocks": () => <Scaled zoom={0.25}><HeroHandoff /></Scaled>,
  "hero-section": () => <Scaled zoom={0.25}><HeroSection /></Scaled>,
  "search-blocks": () => <ExpandingSearch />,
  "faq-blocks": () => <Scaled zoom={0.4}><FaqMorph defaultOpenId="frequency" /></Scaled>,
  "list-blocks": () => <Scaled zoom={0.5}><MorphList /></Scaled>,
  "schedule-blocks": () => <Scaled zoom={0.4}><BookingScheduler /></Scaled>,
  "hero-dither": () => <Scaled zoom={0.25}><HeroDither /></Scaled>,
  "feature-dither": () => <Scaled zoom={0.3}><FeatureDither /></Scaled>,
  "dialog-blocks": () => <DialogPreview />,
  // AI Agents
  "prompt-input": () => <Scaled zoom={0.7}><PromptInput /></Scaled>,
  "agent-thinking": () => <Scaled zoom={0.8}><div className="h-96 w-96"><AgentThinking sources={demoSources} steps={demoSteps} /></div></Scaled>,
  "agent-task-list": () => <Scaled zoom={0.7}><AgentTaskList tasks={agentTasks} /></Scaled>,
  "code-block": () => <Scaled zoom={0.8}><AgentCodeBlock code={"const sum = (a: number, b: number) => a + b\nconsole.info(sum(2, 3))"} lang="ts" filename="sum.ts" /></Scaled>,
  "agent-inline-diff": () => <Scaled zoom={0.65}><AgentInlineDiff lines={[...diffLines]} lang="ts" filename="format-price.ts" /></Scaled>,
  "agent-console": () => <Scaled zoom={0.45}><AgentConsole /></Scaled>,
  "agent-run": () => <Scaled zoom={0.8}><AgentRun name="Refactor agent" steps={runSteps} /></Scaled>,
  "agent-flow": () => <Scaled zoom={0.4}><AgentFlow /></Scaled>,
  "dither-loader": () => <DitherLoader className="justify-center" />,
  "dither-voice-orb": () => <DitherVoiceOrbPreview />,
  citations: () => <Scaled zoom={0.6}><Citations /></Scaled>,
  "model-selector": () => <ModelSelector />,
  "reasoning-trail": () => <Scaled zoom={0.7}><ReasoningTrail /></Scaled>,
  "ask-input": () => <Scaled zoom={0.8}><AskInput /></Scaled>,
  "ai-questionnaire": () => <Scaled zoom={0.6}><AIQuestionnaire /></Scaled>,
  "image-generation": () => <Scaled zoom={0.5}><ImageGeneration /></Scaled>,
  chart: () => <DiagonalStripeBarChart className="h-32" data={["Jan","Feb","Mar","Apr","May","Jun"].map((label, i) => ({ label, value: [18, 30, 24, 27, 21, 31][i] }))} />,
  "dither-avatar": () => <div className="flex gap-3">{["Ava Chen", "Marcus Reid", "Priya Nair", "Sofia Rossi"].map((name) => <DitherAvatar key={name} name={name} size={44} />)}</div>,
  "sketch-pointer": () => <SketchPointer label="Start here" />,
}

/** The first variant of a component, live, in its index card. Renders nothing when the page has no preview. */
export function SectionPreview({ url }: { url: string }) {
  const render = previews[url.split("/").pop() ?? ""]
  if (!render) return null
  return (
    <div className="relative z-10 flex h-40 items-center justify-center overflow-hidden rounded-t-xl border-b bg-background/60 p-4 [&>*]:max-w-full">
      {render()}
    </div>
  )
}
