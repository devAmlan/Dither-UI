// Records a component's live preview (just the Bezel) as an X-ready MP4.
// Usage: pnpm record <slug> [seconds=8] [index=0]   (dev server must be running)
// Output: videos/<slug>.mp4. First time only: pnpm exec playwright install chromium
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { chromium } from "playwright"

const BaseUrl = process.env.BASE_URL ?? "http://localhost:5173"
const Viewport = { width: 1280, height: 1000 } as const
const BezelSelector = '[data-slot="bezel"]'
const Interactive = 'button:not([disabled]), [role="switch"], [role="tab"], [role="checkbox"], [role="radio"], [role="option"], input:not([disabled]), a[href]'
const ActionGapMs = 700
const CursorStyle = "position:fixed;z-index:2147483647;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:rgba(128,128,128,.55);border:2px solid #fff;box-shadow:0 1px 6px rgba(0,0,0,.4);pointer-events:none;left:-50px;top:-50px"
const SettleMs = 1000 // let entrance animations start before the clip begins

const [slug, secondsArg = "8", indexArg = "0"] = process.argv.slice(2)
if (!slug) throw new Error("usage: pnpm record <slug> [seconds] [index]")
const seconds = Number(secondsArg)
const index = Number(indexArg)

const root = path.resolve(import.meta.dirname, "..")
const outDir = path.join(root, "videos")
const tmpDir = path.join(outDir, ".tmp")
fs.mkdirSync(tmpDir, { recursive: true })

const browser = await chromium.launch()
const videoStart = Date.now() // the .webm begins when the context is created
const context = await browser.newContext({
  viewport: Viewport,
  recordVideo: { dir: tmpDir, size: Viewport },
})
const page = await context.newPage()
await page.goto(`${BaseUrl}/docs/components/${slug}`, { waitUntil: "networkidle" })

const bezel = page.locator(BezelSelector).nth(index)
await bezel.scrollIntoViewIfNeeded()
const box = await bezel.boundingBox()
if (!box) throw new Error(`no bezel #${index} on /docs/components/${slug}`)

// Playwright video has no cursor, so draw one that follows the real mouse events.
await page.evaluate((style) => {
  const dot = document.createElement("div")
  dot.style.cssText = style
  document.body.appendChild(dot)
  window.addEventListener("mousemove", (e) => {
    dot.style.left = `${e.clientX}px`
    dot.style.top = `${e.clientY}px`
  })
}, CursorStyle)

const trimStart = ((Date.now() - videoStart + SettleMs) / 1000).toFixed(2) // skip page load + settle
await page.waitForTimeout(SettleMs)

// Interact for the whole clip: glide to a (re-queried) control in the bezel, click it, repeat.
const targets = bezel.locator(Interactive)
const endAt = Date.now() + seconds * 1000
for (let step = 0; Date.now() < endAt; step++) {
  const count = await targets.count()
  const el = count > 0 ? targets.nth((step * 7) % count) : null // stride 7 spreads clicks across the controls
  const b = await el?.boundingBox()
  if (el && b) {
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 25 })
    await el.click({ timeout: 1000 }).catch(() => {}) // covered/animating elements are skipped
  }
  await page.waitForTimeout(ActionGapMs)
}

const video = page.video()
await context.close() // flushes the .webm
const webm = await video?.path()
await browser.close()
if (!webm) throw new Error("no video was recorded")

// even dimensions for h264; crop to the bezel, drop the settle period
const even = (n: number) => Math.max(2, Math.floor(n / 2) * 2)
const crop = `crop=${even(box.width)}:${even(box.height)}:${Math.max(0, Math.round(box.x))}:${Math.max(0, Math.round(box.y))}`
const out = path.join(outDir, `${slug}.mp4`)
execFileSync(
  "ffmpeg",
  ["-y", "-ss", trimStart, "-i", webm, "-t", String(seconds), "-vf", `${crop},fps=30`, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-an", out],
  { stdio: "ignore" },
)
fs.rmSync(tmpDir, { recursive: true, force: true })
process.stdout.write(`${out}\n`)
