import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import type { PreviewDevice } from "@/components/page-toolbar"

const PHONE_WIDTH = 340 // outer width, bezel included; the screen is 320 wide like a small phone

export type DevicePreviewProps = {
  device: PreviewDevice
  /** Full-bleed content (heroes, banners): no padding between the frame and its content. */
  fullWidth?: boolean
  className?: string
  children: React.ReactNode
}

// Shared preview surface. "desktop" is a plain full-width area; "mobile" is a phone: bezel, notch, a fixed
// portrait screen, and content that scrolls vertically (scrollbar hidden) when it is taller than the screen.
function DevicePreview({ device, fullWidth = false, className, children }: DevicePreviewProps) {
  const isMobile = device === "mobile"

  return (
    <motion.div
      data-slot="device-preview"
      data-device={device}
      animate={{ width: isMobile ? PHONE_WIDTH : "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "relative flex min-h-40 max-w-full",
        isMobile && "h-[44rem] max-h-[85vh] rounded-[2.5rem] border border-border bg-foreground/10 p-2.5 shadow-lg",
        className
      )}
    >
      {isMobile && <span aria-hidden className="pointer-events-none absolute top-5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-foreground/80" />}
      <div
        className={cn(
          "flex w-full",
          isMobile && "overflow-y-auto overscroll-contain rounded-[2rem] bg-background [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        {/* m-auto centres short content but, unlike items-center, never pushes tall content out of reach above the scroll area. */}
        <div className={cn("m-auto flex w-full flex-wrap items-center justify-center gap-3", isMobile && (fullWidth ? "pt-10" : "px-4 pt-12 pb-6"))}>
          {children}
        </div>
      </div>
    </motion.div>
  )
}

export { DevicePreview }
