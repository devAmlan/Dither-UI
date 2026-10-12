import { createFileRoute } from '@tanstack/react-router'

import { hasAllAccess } from '@/server/api-key'
import { loadPremiumItem } from '@/server/premium-registry'

// Free items are static files in public/r and never reach this route; premium ones live outside public.
export const Route = createFileRoute('/r/$name')({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const item = loadPremiumItem(params.name)
        if (!item) return new Response('Not found', { status: 404 })
        if (!(await hasAllAccess(request))) {
          return new Response('This item is part of All-Access. Send your API key as "Authorization: Bearer <key>".', { status: 401, headers: { 'WWW-Authenticate': 'Bearer' } })
        }
        return new Response(await item, { headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' } })
      },
    },
  },
})
