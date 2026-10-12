import { motion } from "framer-motion"

import { DitherWaves } from "@/components/dither-waves"
import { MotionButton } from "@/components/ditherui/motion-button"
import { useCurrentUser } from "@/lib/use-current-user"
import { PlanId } from "@/lib/plan-id"
import { isCheckoutConfigured } from "@/lib/dodo-checkout"
import { useCheckout } from "@/lib/use-checkout"

/** A purchase card for the bottom of the sidebar: a dithered header, a one-line pitch and a full-width button that opens the hosted Dodo Payments checkout (disabled until VITE_DODO_PRODUCT_ID is set). Hidden when the sidebar collapses to icons, and for users who already own All-Access. */
export function SidebarPromo() {
  const startCheckout = useCheckout()
  if (useCurrentUser()?.plan === PlanId.AllAccess) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.2 }}
      className="bezel-frame mx-2 mb-2 group-data-[collapsible=icon]:hidden"
    >
      <div className="bezel-surface overflow-hidden">
        <div className="relative h-24 border-b bg-muted/30">
          <DitherWaves className="text-chart-1 opacity-50" />
        </div>
        <div className="space-y-3 p-4">
          <div className="space-y-1">
            <p className="font-heading text-base font-semibold">Build faster with All-Access</p>
            <p className="text-sm text-muted-foreground">Every component, block and template, yours to own with a one-time payment.</p>
          </div>
          <MotionButton ripple className="h-9 w-full" disabled={!isCheckoutConfigured} onClick={startCheckout}>
            Get All-Access
          </MotionButton>
        </div>
      </div>
    </motion.div>
  )
}
