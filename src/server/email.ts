import { env } from 'cloudflare:workers'

const RESEND_URL = 'https://api.resend.com/emails'

/** Sends a magic-link email through Resend; throws when email isn't configured so the sign-in form can say so. */
export async function sendMagicLinkEmail(to: string, url: string) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) throw new Error('Email sign-in is not configured')

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to,
      subject: 'Your DitherUI sign-in link',
      html: `<p>Click to sign in to DitherUI:</p><p><a href="${url}">Sign in</a></p><p>This link expires in 5 minutes. If you didn't ask for it, ignore this email.</p>`,
    }),
  })
  if (!response.ok) throw new Error(`Could not send the sign-in email (${response.status})`)
}
