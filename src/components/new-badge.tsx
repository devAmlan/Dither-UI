import { cn } from "@/lib/utils"

export const NewBadgeLabel = "New"

export function NewBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-sidebar-primary/15 px-1.5 py-0.5 text-[10px] font-medium leading-none text-sidebar-primary",
        className,
      )}
    >
      {NewBadgeLabel}
    </span>
  )
}
