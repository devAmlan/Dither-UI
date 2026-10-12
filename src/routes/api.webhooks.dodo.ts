import { createFileRoute } from '@tanstack/react-router'
import { env } from 'cloudflare:workers'
import { eq } from 'drizzle-orm'

import { PaidStatus } from '@/lib/plan-id'
import { getDb } from '@/server/db'
import { parsePaymentSucceeded, verifyWebhook } from '@/server/dodo-webhook'
import { purchase, user } from '@/server/schema'

const PRODUCT_ID: string | undefined = import.meta.env.VITE_DODO_PRODUCT_ID

export const Route = createFileRoute('/api/webhooks/dodo')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.text()
        const valid = await verifyWebhook(
          env.DODO_WEBHOOK_SECRET,
          {
            id: request.headers.get('webhook-id') ?? '',
            timestamp: request.headers.get('webhook-timestamp') ?? '',
            signatureHeader: request.headers.get('webhook-signature') ?? '',
            body,
          },
          Math.floor(Date.now() / 1000),
        )
        if (!valid) return new Response('invalid signature', { status: 401 })

        let payload: unknown
        try {
          payload = JSON.parse(body)
        } catch {
          return new Response('invalid json', { status: 400 })
        }
        const payment = parsePaymentSucceeded(payload)
        // Other events (and other products) are acknowledged so Dodo stops retrying them.
        if (!payment || payment.productId !== PRODUCT_ID) return new Response('ignored')

        const db = getDb()
        // The account id tagged onto the checkout link wins; the email typed at checkout is the fallback for payments without it.
        const [byId] = payment.userId ? await db.select({ id: user.id }).from(user).where(eq(user.id, payment.userId)).limit(1) : []
        const [byEmail] = byId ? [] : await db.select({ id: user.id }).from(user).where(eq(user.email, payment.email.toLowerCase())).limit(1)
        const buyer = byId ?? byEmail
        // 500 for an unknown buyer: Dodo retries, so a purchase made before signing up lands once they have an account.
        if (!buyer) return new Response('no user for this email yet', { status: 500 })

        await db
          .insert(purchase)
          .values({ id: crypto.randomUUID(), userId: buyer.id, dodoPaymentId: payment.paymentId, productId: payment.productId, status: PaidStatus, createdAt: new Date() })
          .onConflictDoNothing({ target: purchase.dodoPaymentId })
        return new Response('ok')
      },
    },
  },
})
