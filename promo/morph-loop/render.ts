// Renders promo/morph-loop/index.html to videos/morph-loop.mp4 (1440x1440, 60fps, 4-subframe motion blur).
// Usage: node promo/morph-loop/render.ts --beats   one still per beat + contact sheets in videos/morph-beats/
//        node promo/morph-loop/render.ts           full render
//        node promo/morph-loop/render.ts --at 12.5 one still at t seconds
import { execFileSync, spawn } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { chromium } from "playwright"

const Size = 1440, Fps = 60, Sub = 4, Duration = 14, BeatSeconds = 0.5, Beats = 28
const root = path.resolve(import.meta.dirname, "../..")
const outDir = path.join(root, "videos")
const beatsDir = path.join(outDir, "morph-beats")
fs.mkdirSync(beatsDir, { recursive: true })

const [flag, arg] = process.argv.slice(2)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: Size, height: Size } })
await page.goto(`file://${path.join(import.meta.dirname, "index.html")}`)
await page.evaluate(() => document.fonts.ready)
const frameAt = async (t: number) => {
  await page.evaluate((s) => (window as unknown as { seek: (t: number) => void }).seek(s), t)
  return page.screenshot({ type: "png" })
}

if (flag === "--at") {
  fs.writeFileSync(path.join(outDir, "morph-at.png"), await frameAt(Number(arg)))
} else if (flag === "--beats") {
  for (let i = 0; i < Beats; i++) fs.writeFileSync(path.join(beatsDir, `beat-${String(i).padStart(2, "0")}.png`), await frameAt(i * BeatSeconds))
  for (const [name, start] of [["a", 0], ["b", 14]] as const) {
    execFileSync("ffmpeg", ["-y", "-framerate", "1", "-start_number", String(start), "-i", path.join(beatsDir, "beat-%02d.png"), "-frames:v", "1", "-vf", "scale=360:360,tile=7x2", path.join(beatsDir, `sheet-${name}.png`)], { stdio: "ignore" })
  }
} else {
  const out = path.join(outDir, "morph-loop.mp4")
  // tmix averages 4 sub-frames; keep every 4th output so each video frame blends its own sub-frames
  const ff = spawn("ffmpeg", ["-y", "-f", "image2pipe", "-framerate", String(Fps * Sub), "-vcodec", "png", "-i", "-", "-vf", `tmix=frames=${Sub},select='eq(mod(n,${Sub}),${Sub - 1})',setpts=N/${Fps}/TB`, "-r", String(Fps), "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-pix_fmt", "yuv420p", "-an", out], { stdio: ["pipe", "inherit", "inherit"] })
  const total = Duration * Fps
  for (let f = 0; f < total; f++) {
    for (let s = 0; s < Sub; s++) {
      const png = await frameAt((f + s / Sub) / Fps)
      if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once("drain", r))
    }
    if (f % 60 === 0) process.stdout.write(`${f}/${total}\n`)
  }
  ff.stdin.end()
  await new Promise((r) => ff.on("close", r))
  process.stdout.write(`${out}\n`)
}
await browser.close()
