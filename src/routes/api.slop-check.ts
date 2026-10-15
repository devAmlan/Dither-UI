import { createFileRoute } from '@tanstack/react-router'
import { env } from 'cloudflare:workers'

import type { SlopCheckResponse } from '@/lib/slop-check'
import { evaluateDigest, fetchPageDigest, parseTargetUrl } from '@/server/slop-check'

const Status = { BadRequest: 400, TooMany: 429, BadGateway: 502, Unavailable: 503 } as const

const json = (body: SlopCheckResponse | { error: string }, status = 200) => Response.json(body, { status })

const readUrl = async (request: Request) => {
  try {
    const body: unknown = await request.json()
    return typeof body === 'object' && body !== null && 'url' in body && typeof body.url === 'string' ? body.url : ''
  } catch {
    return ''
  }
}

/** Public, no sign-up. Cost is bounded by the per-IP rate limit and the model's output cap. */
export const Route = createFileRoute('/api/slop-check')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!env.OPENAI_API_KEY) return json({ error: 'The slop checker is not available right now.' }, Status.Unavailable)

        const target = parseTargetUrl(await readUrl(request))
        if (!target) return json({ error: 'Enter a public website address, like example.com.' }, Status.BadRequest)

        // ponytail: per-IP limit only, no global daily cap. Add a D1 counter if one IP rotation ever matters.
        const { success } = await env.SLOP_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'unknown' })
        if (!success) return json({ error: 'Too many checks. Try again in a minute.' }, Status.TooMany)

        let digest: string
        try {
          digest = await fetchPageDigest(target)
        } catch {
          return json({ error: "Couldn't load that site. It may block bots or need a login." }, Status.BadGateway)
        }

        const verdict = await evaluateDigest(digest, { apiKey: env.OPENAI_API_KEY, model: env.OPENAI_MODEL })
        if (!verdict) return json({ error: 'The evaluator returned nothing usable. Try again.' }, Status.BadGateway)

        return json({ host: target.hostname, ...verdict })
      },
    },
  },
})
