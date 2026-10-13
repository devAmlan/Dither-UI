import { createFileRoute } from '@tanstack/react-router'

import { PreLaunch } from '@/lib/launch-flags'
import { getAuth } from '@/server/auth'

export const Route = createFileRoute('/api/auth/$')({
  server: {
    handlers: {
      // PRE-LAUNCH: no sign-in yet. See LAUNCH-LOG.md.
      GET: async ({ request }) => (PreLaunch ? new Response('Not found', { status: 404 }) : getAuth().handler(request)),
      POST: async ({ request }) => (PreLaunch ? new Response('Not found', { status: 404 }) : getAuth().handler(request)),
    },
  },
})
