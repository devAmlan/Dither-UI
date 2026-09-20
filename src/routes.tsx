import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router'
import { DocsLayout } from '@/pages/docs'
import { DocsHome } from '@/pages/docs-home'
import { ButtonPage } from '@/pages/components/button'
import { CheckboxPage } from '@/pages/components/checkbox'
import { RadioGroupPage } from '@/pages/components/radio-group'
import { SwitchPage } from '@/pages/components/switch'
import { SelectPage } from '@/pages/components/select'
import { AccordionPage } from '@/pages/components/accordion'
import { DialogPage } from '@/pages/components/dialog'
import { TablePage } from '@/pages/components/table'
import { PopoverPage } from '@/pages/components/popover'
import { TabsPage } from '@/pages/components/tabs'
import { AgentTaskListPage } from '@/pages/components/agent-task-list'
import { PromptInputPage } from '@/pages/components/prompt-input'
import { AvatarPage } from '@/pages/components/avatar'
import { DialogBlocksPage } from '@/pages/blocks/dialog-blocks'
import { ScheduleBlocksPage } from '@/pages/blocks/schedule-blocks'
import { AuthBlocksPage } from '@/pages/blocks/auth-blocks'
import { CardBlocksPage } from '@/pages/blocks/card-blocks'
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

const avatarRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/avatar',
  component: AvatarPage,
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

// v2:
// const dockBlocksRoute = createRoute({
//   getParentRoute: () => docsRoute,
//   path: '/blocks/dock-blocks',
//   component: DockBlocksPage,
// })

const routeTree = rootRoute.addChildren([
  indexRoute,
  docsRoute.addChildren([
    docsIndexRoute,
    buttonRoute,
    checkboxRoute,
    radioGroupRoute,
    switchRoute,
    selectRoute,
    tableRoute,
    popoverRoute,
    tabsRoute,
    accordionRoute,
    dialogRoute,
    agentTaskListRoute,
    promptInputRoute,
    avatarRoute,
    dialogBlocksRoute,
    scheduleBlocksRoute,
    authBlocksRoute,
    cardBlocksRoute,
    // dockBlocksRoute, // v2
  ]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
