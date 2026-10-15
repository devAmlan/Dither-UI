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
  /** OpenAI key for the /tools/slop-check evaluator. Unset turns the tool off. */
  OPENAI_API_KEY?: string
  /** Chat model for the slop check; defaults in src/server/slop-check.ts. */
  OPENAI_MODEL?: string
  /** Workers rate-limit binding, per client IP. */
  SLOP_LIMIT: { limit: (options: { key: string }) => Promise<{ success: boolean }> }
}

declare module 'cloudflare:workers' {
  export const env: AppEnv
}
