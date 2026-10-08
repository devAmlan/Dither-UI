export const ToolSpring = { type: "spring", stiffness: 500, damping: 30 } as const

/** Loads an image File into an HTMLImageElement; resolves null for non-images. */
export function loadImageFile(file: File | undefined) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    if (!file?.type.startsWith("image/")) return resolve(null)
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(null)
    }
    img.src = url
  })
}

/** Brand green (the site's chart-1 accent) as hex, for canvas drawing where CSS vars don't reach. */
export const BrandInk = "#34d399"
export const BrandPaper = "#0c0c0c"

/** Fills the preview card inside a uniform inset and letterboxes the bitmap, whatever its aspect ratio. */
export const CanvasFill = "absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] object-contain"
