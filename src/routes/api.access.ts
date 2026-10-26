import { createFileRoute } from '@tanstack/react-router'

import { hasAllAccess } from '@/server/api-key'
import { jsonError } from '@/server/content-negotiation'
import { buildBearerChallenge } from '@/server/oauth-metadata'

/** Lets the MCP worker ask whether a Bearer key belongs to an All-Access user. */
export const Route = createFileRoute('/api/access')({
  server: {
    handlers: {
      GET: async ({ request }) =>
        (await hasAllAccess(request)) ? Response.json({ access: true }) : jsonError(401, 'All-Access API key required.', new URL(request.url).origin, { 'WWW-Authenticate': buildBearerChallenge(new URL(request.url).origin) }),
    },
  },
})
