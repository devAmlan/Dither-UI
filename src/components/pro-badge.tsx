import { cn } from "@/lib/utils"

export const ProBadgeLabel = "Pro"

export function ProBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-chart-1/15 px-1.5 py-0.5 text-[10px] font-medium leading-none text-chart-1",
        className,
      )}
    >
      {ProBadgeLabel}
    </span>
  )
}
