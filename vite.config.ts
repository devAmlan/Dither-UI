import fs from 'node:fs'
import path from 'node:path'
import { cloudflare } from '@cloudflare/vite-plugin'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const SRC = path.resolve(import.meta.dirname, './src')
const PREMIUM_RAW_FILE = path.resolve(import.meta.dirname, './.generated/premium-raw.json')

/** Blanks the `?raw` source of premium-only files in the browser build; the server build keeps it. Written by `pnpm registry`, absent in a fresh checkout (then nothing is blanked). */
function blankPremiumRaw(): Plugin {
  const premium = new Set<string>(fs.existsSync(PREMIUM_RAW_FILE) ? JSON.parse(fs.readFileSync(PREMIUM_RAW_FILE, 'utf8')) : [])
  return {
    name: 'blank-premium-raw',
    enforce: 'pre',
    load(id) {
      if (this.environment.name !== 'client' || !id.endsWith('?raw')) return
      const file = path.relative(SRC, id.slice(0, -'?raw'.length)).split(path.sep).join('/')
      if (premium.has(file)) return 'export default ""'
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [blankPremiumRaw(), cloudflare({ viteEnvironment: { name: 'ssr' } }), tanstackStart(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
