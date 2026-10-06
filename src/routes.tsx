import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router'
import { DocsLayout } from '@/pages/docs'
import { DocsHome } from '@/pages/docs-home'
import { ButtonPage } from '@/pages/components/button'
import { CheckboxPage } from '@/pages/components/checkbox'
import { RadioGroupPage } from '@/pages/components/radio-group'
import { MentionInputPage } from '@/pages/components/mention-input'
import { SwitchPage } from '@/pages/components/switch'
import { SelectPage } from '@/pages/components/select'
import { AccordionPage } from '@/pages/components/accordion'
import { DialogPage } from '@/pages/components/dialog'
import { TablePage } from '@/pages/components/table'
import { PopoverPage } from '@/pages/components/popover'
import { TabsPage } from '@/pages/components/tabs'
import { AgentTaskListPage } from '@/pages/components/agent-task-list'
import { PromptInputPage } from '@/pages/components/prompt-input'
import { CodeBlockPage } from '@/pages/components/code-block'
import { AgentInlineDiffPage } from '@/pages/components/agent-inline-diff'
import { AgentRunPage } from '@/pages/components/agent-run'
import { DitherLoaderPage } from '@/pages/components/dither-loader'
import { CitationsPage } from '@/pages/components/citations'
import { ModelSelectorPage } from '@/pages/components/model-selector'
import { ReasoningTrailPage } from '@/pages/components/reasoning-trail'
import { SketchPointerPage } from '@/pages/components/sketch-pointer'
import { AskInputPage } from '@/pages/components/ask-input'
import { AIQuestionnairePage } from '@/pages/components/ai-questionnaire'
import { ImageGenerationPage } from '@/pages/components/image-generation'
import { AgentConsolePage } from '@/pages/components/agent-console'
import { AvatarPage } from '@/pages/components/avatar'
import { IconTransitionPage } from '@/pages/components/icon-transition'
import { BadgePage } from '@/pages/components/badge'
import { ProgressPage } from '@/pages/components/progress'
import { SliderPage } from '@/pages/components/slider'
import { TextareaPage } from '@/pages/components/textarea'
import { PaginationPage } from '@/pages/components/pagination'
import { CommandMenuPage } from '@/pages/components/command-menu'
import { ComboboxPage } from '@/pages/components/combobox'
import { MultiSelectPage } from '@/pages/components/multi-select'
import { TooltipPage } from '@/pages/components/tooltip'
import { SheetPage } from '@/pages/components/sheet'
import { CalendarPage } from '@/pages/components/calendar'
import { DatePickerPage } from '@/pages/components/date-picker'
import { SkeletonPage } from '@/pages/components/skeleton'
import { ToastPage } from '@/pages/components/toast'
import { DropdownMenuPage } from '@/pages/components/dropdown-menu'
import { IsometricIllustrationsPage } from '@/pages/isometric-illustrations'
import { DialogBlocksPage } from '@/pages/blocks/dialog-blocks'
import { ScheduleBlocksPage } from '@/pages/blocks/schedule-blocks'
import { AuthBlocksPage } from '@/pages/blocks/auth-blocks'
import { CardBlocksPage } from '@/pages/blocks/card-blocks'
import { ListBlocksPage } from '@/pages/blocks/list-blocks'
import { CalendarBlocksPage } from '@/pages/blocks/calendar-blocks'
import { AnalyticsBlocksPage } from '@/pages/blocks/analytics-blocks'
import { BlogBlocksPage } from '@/pages/blocks/blog-blocks'
import { EmptyStateBlocksPage } from '@/pages/blocks/empty-state-blocks'
import { HeroBlocksPage } from '@/pages/blocks/hero-blocks'
import { FeatureBlocksPage } from '@/pages/blocks/feature-blocks'
import { FormBlocksPage } from '@/pages/blocks/form-blocks'
import { DashboardBlocksPage } from '@/pages/blocks/dashboard-blocks'
// v2: import { TextBlocksPage } from '@/pages/blocks/text-blocks'
// v2: import { ProfileBlocksPage } from '@/pages/blocks/profile-blocks'
// v2: import { DockBlocksPage } from '@/pages/blocks/dock-blocks'

const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <Link to="/docs" className="text-primary underline-offset-4 hover:underline">
        Go to docs
      </Link>
    </div>
  ),
})

const isometricIllustrationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/isometric-illustrations',
  component: IsometricIllustrationsPage,
})

const docsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/docs',
  component: DocsLayout,
})

const docsIndexRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/',
  component: DocsHome,
})

const buttonRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/button',
  component: ButtonPage,
})

const checkboxRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/checkbox',
  component: CheckboxPage,
})

const radioGroupRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/radio-group',
  component: RadioGroupPage,
})

const switchRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/switch',
  component: SwitchPage,
})

const mentionInputRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/mention-input',
  component: MentionInputPage,
})

const selectRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/select',
  component: SelectPage,
})

const tableRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/table',
  component: TablePage,
})

const popoverRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/popover',
  component: PopoverPage,
})

const tabsRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/tabs',
  component: TabsPage,
})

const accordionRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/accordion',
  component: AccordionPage,
})

const dialogRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/dialog',
  component: DialogPage,
})

const agentTaskListRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/agent-task-list',
  component: AgentTaskListPage,
})

const promptInputRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/prompt-input',
  component: PromptInputPage,
})

const codeBlockRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/code-block',
  component: CodeBlockPage,
})

const agentInlineDiffRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/agent-inline-diff',
  component: AgentInlineDiffPage,
})

const imageGenerationRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/image-generation',
  component: ImageGenerationPage,
})

const reasoningTrailRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/reasoning-trail',
  component: ReasoningTrailPage,
})

const sketchPointerRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/sketch-pointer',
  component: SketchPointerPage,
})

const askInputRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/ask-input',
  component: AskInputPage,
})

const aiQuestionnaireRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/ai-questionnaire',
  component: AIQuestionnairePage,
})

const modelSelectorRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/model-selector',
  component: ModelSelectorPage,
})

const citationsRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/citations',
  component: CitationsPage,
})

const ditherLoaderRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/dither-loader',
  component: DitherLoaderPage,
})

const agentRunRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/agent-run',
  component: AgentRunPage,
})

const agentConsoleRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/agent-console',
  component: AgentConsolePage,
})

const avatarRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/avatar',
  component: AvatarPage,
})

const iconTransitionRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/icon-transition',
  component: IconTransitionPage,
})

const badgeRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/badge',
  component: BadgePage,
})

const progressRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/progress',
  component: ProgressPage,
})

const sliderRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/slider',
  component: SliderPage,
})

const textareaRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/textarea',
  component: TextareaPage,
})

const paginationRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/pagination',
  component: PaginationPage,
})

const commandMenuRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/command-menu',
  component: CommandMenuPage,
})

const comboboxRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/combobox',
  component: ComboboxPage,
})

const multiSelectRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/multi-select',
  component: MultiSelectPage,
})

const tooltipRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/tooltip',
  component: TooltipPage,
})

const sheetRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/sheet',
  component: SheetPage,
})

const calendarRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/calendar',
  component: CalendarPage,
})

const datePickerRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/date-picker',
  component: DatePickerPage,
})

const skeletonRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/skeleton',
  component: SkeletonPage,
})

const toastRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/toast',
  component: ToastPage,
})

const dropdownMenuRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/dropdown-menu',
  component: DropdownMenuPage,
})

const dialogBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/dialog-blocks',
  component: DialogBlocksPage,
})

const scheduleBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/schedule-blocks',
  component: ScheduleBlocksPage,
})

const authBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/auth-blocks',
  component: AuthBlocksPage,
})

const cardBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/card-blocks',
  component: CardBlocksPage,
})

const listBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/list-blocks',
  component: ListBlocksPage,
})

const calendarBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/calendar-blocks',
  component: CalendarBlocksPage,
})

const analyticsBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/analytics-blocks',
  component: AnalyticsBlocksPage,
})

const blogBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/blog-blocks',
  component: BlogBlocksPage,
})

const emptyStateBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/empty-state-blocks',
  component: EmptyStateBlocksPage,
})

const dashboardBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/dashboard-blocks',
  component: DashboardBlocksPage,
})

const heroBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/hero-blocks',
  component: HeroBlocksPage,
})

const featureBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/feature-blocks',
  component: FeatureBlocksPage,
})

const formBlocksRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/blocks/form-blocks',
  component: FormBlocksPage,
})

// v2:
// const textBlocksRoute = createRoute({
//   getParentRoute: () => docsRoute,
//   path: '/blocks/text-blocks',
//   component: TextBlocksPage,
// })

// v2:
// const profileBlocksRoute = createRoute({
//   getParentRoute: () => docsRoute,
//   path: '/blocks/profile-blocks',
//   component: ProfileBlocksPage,
// })

// v2:
// const dockBlocksRoute = createRoute({
//   getParentRoute: () => docsRoute,
//   path: '/blocks/dock-blocks',
//   component: DockBlocksPage,
// })

const routeTree = rootRoute.addChildren([
  indexRoute,
  isometricIllustrationsRoute,
  docsRoute.addChildren([
    docsIndexRoute,
    buttonRoute,
    checkboxRoute,
    radioGroupRoute,
    switchRoute,
    mentionInputRoute,
    selectRoute,
    tableRoute,
    popoverRoute,
    tabsRoute,
    accordionRoute,
    dialogRoute,
    agentTaskListRoute,
    promptInputRoute,
    codeBlockRoute,
    agentInlineDiffRoute,
    agentConsoleRoute,
    agentRunRoute,
    ditherLoaderRoute,
    citationsRoute,
    modelSelectorRoute,
    reasoningTrailRoute,
    askInputRoute,
    sketchPointerRoute,
    aiQuestionnaireRoute,
    imageGenerationRoute,
    avatarRoute,
    iconTransitionRoute,
    badgeRoute,
    progressRoute,
    sliderRoute,
    textareaRoute,
    paginationRoute,
    commandMenuRoute,
    comboboxRoute,
    multiSelectRoute,
    tooltipRoute,
    sheetRoute,
    skeletonRoute,
    calendarRoute,
    datePickerRoute,
    toastRoute,
    dropdownMenuRoute,
    dialogBlocksRoute,
    scheduleBlocksRoute,
    authBlocksRoute,
    cardBlocksRoute,
    listBlocksRoute,
    emptyStateBlocksRoute,
    heroBlocksRoute,
    dashboardBlocksRoute,
    featureBlocksRoute,
    formBlocksRoute,
    blogBlocksRoute,
    analyticsBlocksRoute,
    calendarBlocksRoute,
    // textBlocksRoute, // v2
    // profileBlocksRoute, // v2
    // dockBlocksRoute, // v2
  ]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
