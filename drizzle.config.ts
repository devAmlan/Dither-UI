import { defineConfig } from 'drizzle-kit'

// Generates SQL into ./migrations; apply it with `wrangler d1 migrations apply DB`.
export default defineConfig({
  dialect: 'sqlite',
  schema: './src/server/schema.ts',
  out: './migrations',
})
