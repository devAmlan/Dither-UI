export const AvatarBackground = { Transparent: "transparent", Dark: "dark", Light: "light" } as const
export type AvatarBackground = (typeof AvatarBackground)[keyof typeof AvatarBackground]

/** Fill color for each opaque background; transparent has none. */
export const AvatarBackgroundFill: Record<AvatarBackground, string | null> = {
  transparent: null,
  dark: "#0c0c0c",
  light: "#f4f1ea",
}

export type AvatarExportOptions = {
  background: AvatarBackground
  /** Empty space around the glyph, in glyph cells. */
  padding: number
  rounded: boolean
}

const ROUNDED_RATIO = 0.22

/**
 * Standalone SVG for a rendered DitherAvatar: static (hover-only dither phase dropped), color inlined,
 * centered in a square canvas with optional background and padding.
 */
export function buildAvatarSvg(source: SVGSVGElement, options: AvatarExportOptions) {
  const clone = source.cloneNode(true) as SVGSVGElement
  // The second checker phase is only shown on hover (class "opacity-0"); a static file keeps phase one.
  clone.querySelectorAll("g.opacity-0").forEach((node) => node.remove())
  const color = getComputedStyle(source).color
  const inner = clone.innerHTML.replaceAll("currentColor", color)
  const { width, height } = source.viewBox.baseVal
  const side = Math.max(width, height) + options.padding * 2
  const x = (width - side) / 2
  const y = (height - side) / 2
  const fill = AvatarBackgroundFill[options.background]
  const background = fill
    ? `<rect x="${x}" y="${y}" width="${side}" height="${side}" rx="${options.rounded ? side * ROUNDED_RATIO : 0}" fill="${fill}"/>`
    : ""
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${side} ${side}" width="${side * 64}" height="${side * 64}" shape-rendering="crispEdges">${background}${inner}</svg>`
}

/** Rasterizes an SVG string to a square PNG data URL. */
export function svgToPngDataUrl(svg: string, pixels: number) {
  return new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = pixels
      canvas.height = pixels
      const ctx = canvas.getContext("2d")
      if (!ctx) return reject(new Error("Canvas unavailable"))
      ctx.drawImage(img, 0, 0, pixels, pixels)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL("image/png"))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("SVG failed to load"))
    }
    img.src = url
  })
}
