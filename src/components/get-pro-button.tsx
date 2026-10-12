import { ZapIcon } from "lucide-react"

import { PlanId } from "@/lib/plan-id"
import { useCheckout } from "@/lib/use-checkout"
import { useCurrentUser } from "@/lib/use-current-user"
import { Button } from "@/components/ui/button"

/** Header buy button, shown before Sign in. Hidden once the user owns All-Access. */
export function GetProButton() {
  const startCheckout = useCheckout()
  if (useCurrentUser()?.plan === PlanId.AllAccess) return null
  return (
    <Button size="sm" variant="ghost" onClick={startCheckout} className="hidden cursor-pointer gap-1.5 bg-chart-1/15 text-chart-1 hover:bg-chart-1/25 hover:text-chart-1 sm:inline-flex">
      <ZapIcon className="size-3.5" />
      Get All-Access
    </Button>
  )
}
