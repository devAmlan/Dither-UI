import { createFileRoute } from '@tanstack/react-router'
import { env } from 'cloudflare:workers'
import { eq } from 'drizzle-orm'

import { WelcomePath } from '@/lib/dodo-checkout'
import { PreLaunch } from '@/lib/launch-flags'
import { PaidStatus } from '@/lib/plan-id'
import { getDb } from '@/server/db'
import { parsePaymentSucceeded, verifyWebhook } from '@/server/dodo-webhook'
import { sendPurchaseEmail } from '@/server/email'
import { purchase, user } from '@/server/schema'

const SignInPath = '/login'

/** The login page, returning to /welcome so a new buyer sees their unlock. */
const buildSignInUrl = (origin: string) => `${origin}${SignInPath}?redirect=${encodeURIComponent(WelcomePath)}`

const PRODUCT_ID: string | undefined = import.meta.env.VITE_DODO_PRODUCT_ID

export const Route = createFileRoute('/api/webhooks/dodo')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // PRE-LAUNCH: payments are off. See LAUNCH-LOG.md.
        if (PreLaunch) return new Response('Not found', { status: 404 })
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
        const email = payment.email.toLowerCase()
        // The account id tagged onto the checkout link wins. Otherwise the buyer paid as a guest: find the account for the email typed at checkout, or create it so the purchase has an owner right away.
        const [byId] = payment.userId ? await db.select({ id: user.id }).from(user).where(eq(user.id, payment.userId)).limit(1) : []
        if (!byId) {
          const now = new Date()
          await db
            .insert(user)
            .values({ id: crypto.randomUUID(), name: payment.name ?? email.split('@')[0], email, emailVerified: true, createdAt: now, updatedAt: now })
            .onConflictDoNothing({ target: user.email })
        }
        const [buyer] = byId ? [byId] : await db.select({ id: user.id }).from(user).where(eq(user.email, email)).limit(1)
        if (!buyer) return new Response('could not resolve the buyer', { status: 500 })

        const inserted = await db
          .insert(purchase)
          .values({ id: crypto.randomUUID(), userId: buyer.id, dodoPaymentId: payment.paymentId, productId: payment.productId, status: PaidStatus, createdAt: new Date() })
          .onConflictDoNothing({ target: purchase.dodoPaymentId })
          .returning({ id: purchase.id })
        // Only a new guest purchase gets the email, so Dodo retries never send it twice. A failed send must not fail the webhook: the purchase is already stored and /welcome offers sign-in.
        if (inserted.length > 0 && !payment.userId) {
          try {
            await sendPurchaseEmail(email, buildSignInUrl(env.BETTER_AUTH_URL))
          } catch {
            // ponytail: the buyer can still sign in from /welcome; add a retry queue if emails are lost in practice.
          }
        }
        return new Response('ok')
      },
    },
  },
})
