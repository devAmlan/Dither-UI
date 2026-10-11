import { createFileRoute } from '@tanstack/react-router'

import { hasAllAccess } from '@/server/api-key'

/** Lets the MCP worker ask whether a Bearer key belongs to an All-Access user. */
export const Route = createFileRoute('/api/access')({
  server: {
    handlers: {
      GET: async ({ request }) =>
        (await hasAllAccess(request)) ? new Response('ok') : new Response('All-Access API key required', { status: 401, headers: { 'WWW-Authenticate': 'Bearer' } }),
    },
  },
})
