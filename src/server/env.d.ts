/** Bindings and secrets the Worker receives; secrets come from `wrangler secret put` in production and `.env` locally. */
type AppEnv = {
  DB: import('@cloudflare/workers-types').D1Database
  BETTER_AUTH_SECRET: string
  BETTER_AUTH_URL: string
  /** Extra origins, comma-separated, allowed besides BETTER_AUTH_URL (local dev on other ports). */
  AUTH_EXTRA_ORIGINS?: string
  GITHUB_CLIENT_ID?: string
  GITHUB_CLIENT_SECRET?: string
  GOOGLE_CLIENT_ID?: string
  GOOGLE_CLIENT_SECRET?: string
  /** Signing secret of the Dodo webhook endpoint ("whsec_..."). */
  DODO_WEBHOOK_SECRET: string
  RESEND_API_KEY?: string
  /** Verified sender for magic-link mail, e.g. "DitherUI <login@yourdomain.com>". */
  EMAIL_FROM?: string
}

declare module 'cloudflare:workers' {
  export const env: AppEnv
}
