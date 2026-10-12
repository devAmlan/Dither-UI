import { BuyerIdMetadataKey } from '../lib/dodo-checkout'

// Standard Webhooks verification (https://www.standardwebhooks.com), which Dodo Payments signs with.
const MAX_SKEW_SECONDS = 300

const decodeBase64 = (value: string) => Uint8Array.from(atob(value), (c) => c.charCodeAt(0))

/** Pure: true when `signatureHeader` ("v1,<base64> v1,<base64>") matches the body signed with `secret` ("whsec_<base64>") and the timestamp is fresh. `nowSeconds` is passed in so it stays testable. */
export async function verifyWebhook(
  secret: string,
  { id, timestamp, signatureHeader, body }: { id: string; timestamp: string; signatureHeader: string; body: string },
  nowSeconds: number,
) {
  const sentAt = Number(timestamp)
  if (!Number.isFinite(sentAt) || Math.abs(nowSeconds - sentAt) > MAX_SKEW_SECONDS) return false
  const key = await crypto.subtle.importKey('raw', decodeBase64(secret.replace(/^whsec_/, '')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
  const signed = new TextEncoder().encode(`${id}.${timestamp}.${body}`)
  for (const part of signatureHeader.split(' ')) {
    const [version, signature] = part.split(',')
    if (version !== 'v1' || !signature) continue
    // `verify` compares in constant time.
    if (await crypto.subtle.verify('HMAC', key, decodeBase64(signature), signed)) return true
  }
  return false
}

export const WebhookEvent = { PaymentSucceeded: 'payment.succeeded' } as const

export type PaymentSucceeded = { paymentId: string; productId: string; email: string; name: string | null; userId: string | null }

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null

/** Pulls the fields we store out of a `payment.succeeded` payload; null for any other event or a malformed body. */
export function parsePaymentSucceeded(payload: unknown): PaymentSucceeded | null {
  if (!isRecord(payload) || payload.type !== WebhookEvent.PaymentSucceeded || !isRecord(payload.data)) return null
  const { payment_id, customer, product_cart, metadata } = payload.data
  const email = isRecord(customer) ? customer.email : undefined
  const name = isRecord(customer) && typeof customer.name === 'string' && customer.name.trim() ? customer.name.trim() : null
  const first: unknown = Array.isArray(product_cart) ? product_cart[0] : undefined
  const productId = isRecord(first) ? first.product_id : undefined
  if (typeof payment_id !== 'string' || typeof email !== 'string' || typeof productId !== 'string') return null
  // Set by the checkout link (`metadata_userId`), so the purchase lands on the account that paid even if a different email was typed at checkout.
  const userId = isRecord(metadata) && typeof metadata[BuyerIdMetadataKey] === 'string' ? metadata[BuyerIdMetadataKey] : null
  return { paymentId: payment_id, productId, email, name, userId }
}
