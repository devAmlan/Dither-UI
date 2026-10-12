import { ArrowRightIcon, ZapIcon } from "lucide-react"

import { useCheckout } from "@/lib/use-checkout"

/** The sticky strip above every page. Its height is `--banner-h`, which the sticky docs header and sidebar offset themselves by. */
export function PromoBanner() {
  const startCheckout = useCheckout()
  return (
    <button
      type="button"
      onClick={startCheckout}
      className="sticky top-0 z-40 flex h-(--banner-h) w-full cursor-pointer items-center justify-center gap-2 border-b bg-chart-1/10 px-4 text-center text-xs text-foreground/80 outline-none backdrop-blur transition-colors hover:bg-chart-1/15 focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
    >
      <ZapIcon className="size-3.5 shrink-0 text-chart-1" />
      <span className="truncate">
        <span className="font-medium text-chart-1">New drops every week</span>
        <span className="hidden sm:inline"> · All-Access is $50, paid once</span>
      </span>
      <ArrowRightIcon className="size-3.5 shrink-0" />
    </button>
  )
}
