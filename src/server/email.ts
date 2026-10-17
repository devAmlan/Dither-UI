import { env } from 'cloudflare:workers'

const RESEND_URL = 'https://api.resend.com/emails'

async function sendEmail(to: string, subject: string, html: string) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) throw new Error('Email is not configured')

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.EMAIL_FROM, to, subject, html }),
  })
  if (!response.ok) throw new Error(`Could not send the email (${response.status}): ${await response.text()}`)
}

/** Sends a magic-link email through Resend; throws when email isn't configured so the sign-in form can say so. */
export async function sendMagicLinkEmail(to: string, url: string) {
  await sendEmail(
    to,
    'Your DitherUI sign-in link',
    `<p>Click to sign in to DitherUI:</p><p><a href="${url}">Sign in</a></p><p>This link expires in 5 minutes. If you didn't ask for it, ignore this email.</p>`,
  )
}

/** Tells a guest buyer their payment went through and how to reach it: sign in with the email they paid with. No token, so it never expires. */
export async function sendPurchaseEmail(to: string, signInUrl: string) {
  await sendEmail(
    to,
    'Your DitherUI All-Access is ready',
    `<p>Thanks for your purchase. Your payment went through and All-Access is waiting on your account.</p><p><a href="${signInUrl}">Sign in to unlock it</a></p><p>Sign in with this email address (<b>${to}</b>), by emailed link, Google or GitHub, and everything unlocks automatically.</p>`,
  )
}
