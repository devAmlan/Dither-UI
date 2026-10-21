import { createFileRoute } from '@tanstack/react-router'

import { hasAllAccess } from '@/server/api-key'
import { jsonError } from '@/server/content-negotiation'
import { buildBearerChallenge } from '@/server/oauth-metadata'
import { loadPremiumItem } from '@/server/premium-registry'

// Free items are static files in public/r and never reach this route; premium ones live outside public.
export const Route = createFileRoute('/r/$name')({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const item = loadPremiumItem(params.name)
        if (!item) return jsonError(404, `No registry item named "${params.name}".`, new URL(request.url).origin)
        if (!(await hasAllAccess(request))) {
          return jsonError(401, 'This item is part of All-Access.', new URL(request.url).origin, { 'WWW-Authenticate': buildBearerChallenge(new URL(request.url).origin) })
        }
        return new Response(await item, { headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' } })
      },
    },
  },
})
