import { createRootRoute } from '@tanstack/react-router'
import { RootDocument, RootLayout } from '@/components/root-document'
import { buildAnalyticsScripts } from '@/lib/analytics'
import { buildSiteMeta } from '@/lib/site-meta'
// AUTH DISABLED: import { getSessionUser } from '@/server/session'
import appCss from '../index.css?url'

// AUTH DISABLED: type SessionUser = Awaited<ReturnType<typeof getSessionUser>>

export const Route = createRootRoute({
  // AUTH DISABLED:
  // // Cached until the router is invalidated (after sign-in or sign-out), so navigations don't re-ask the server.
  // beforeLoad: async () => {
    // const user: SessionUser = await getSessionUser()
    // return { user }
  // },
  head: () => ({
    meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }, ...buildSiteMeta()],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'stylesheet', href: appCss },
    ],
    scripts: buildAnalyticsScripts(import.meta.env.VITE_CF_ANALYTICS_TOKEN, import.meta.env.PROD),
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})
