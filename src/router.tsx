import { createRouter } from '@tanstack/react-router'

import { ErrorPage } from './components/error-page'
import { RoutePending } from './components/docs-skeleton'
import { NotFound } from './components/not-found'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({
    routeTree,
    // The landing page always opens at the top (see HOME_SCROLL_SCRIPT in root-document.tsx for the refresh case); other pages keep their scroll position.
    scrollRestoration: ({ location }) => location.pathname !== '/',
    defaultNotFoundComponent: NotFound,
    defaultErrorComponent: ErrorPage,
    defaultPendingComponent: RoutePending,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
