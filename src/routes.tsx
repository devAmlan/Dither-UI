import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router'
import { DocsLayout } from '@/pages/docs'
import { DocsHome } from '@/pages/docs-home'
import { ButtonPage } from '@/pages/components/button'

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

const routeTree = rootRoute.addChildren([
  indexRoute,
  docsRoute.addChildren([docsIndexRoute, buttonRoute]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
