import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router'
import { DocsLayout } from '@/pages/docs'
import { DocsHome } from '@/pages/docs-home'
import { ButtonPage } from '@/pages/components/button'
import { SelectPage } from '@/pages/components/select'
import { CheckboxPage } from '@/pages/components/checkbox'
import { TablePage } from '@/pages/components/table'
import { PopoverPage } from '@/pages/components/popover'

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

const selectRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/select',
  component: SelectPage,
})

const checkboxRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/components/checkbox',
  component: CheckboxPage,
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

const routeTree = rootRoute.addChildren([
  indexRoute,
  docsRoute.addChildren([
    docsIndexRoute,
    buttonRoute,
    selectRoute,
    checkboxRoute,
    tableRoute,
    popoverRoute,
  ]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
