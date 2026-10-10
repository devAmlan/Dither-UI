import * as React from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import type { PreviewDevice } from "@/components/page-toolbar"

const PHONE_WIDTH = 320

export type DevicePreviewProps = {
  device: PreviewDevice
  /** Full-bleed content (heroes, banners): no padding between the frame and its content. */
  fullWidth?: boolean
  className?: string
  children: React.ReactNode
}

// Shared preview surface. "desktop" is a plain full-width area; "mobile" is a phone-width frame that
// animates in, caps its height, and scrolls vertically (scrollbar hidden) when the content is taller.
function DevicePreview({ device, fullWidth = false, className, children }: DevicePreviewProps) {
  const isMobile = device === "mobile"

  return (
    <motion.div
      data-slot="device-preview"
      data-device={device}
      animate={{ width: isMobile ? PHONE_WIDTH : "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "flex min-h-40 max-w-full",
        isMobile &&
          "max-h-[44rem] overflow-y-auto overscroll-contain rounded-2xl border bg-background shadow-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {/* m-auto centres short content but, unlike items-center, never pushes tall content out of reach above the scroll area. */}
      <div className={cn("m-auto flex w-full flex-wrap items-center justify-center gap-3", isMobile && !fullWidth && "p-6")}>
        {children}
      </div>
    </motion.div>
  )
}

export { DevicePreview }
