import { createRootRoute, notFound } from '@tanstack/react-router'
import { RootDocument, RootLayout } from '@/components/root-document'
import { buildAnalyticsScripts } from '@/lib/analytics'
import { isHiddenPreLaunch, PreLaunch } from '@/lib/launch-flags'
import { buildSiteMeta } from '@/lib/site-meta'
import { getSessionUser } from '@/server/session'
import appCss from '../index.css?url'

type SessionUser = Awaited<ReturnType<typeof getSessionUser>>

export const Route = createRootRoute({
  // Cached until the router is invalidated (after sign-in or sign-out), so navigations don't re-ask the server.
  beforeLoad: async ({ location }) => {
    // PRE-LAUNCH: auth, pricing and premium pages 404, and no one is signed in. See LAUNCH-LOG.md.
    if (PreLaunch && isHiddenPreLaunch(location.pathname)) throw notFound()
    const user: SessionUser = PreLaunch ? null : await getSessionUser()
    return { user }
  },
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
