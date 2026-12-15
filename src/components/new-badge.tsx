import { cn } from "@/lib/utils"

export const NewBadgeLabel = "New"

export const SoonBadgeLabel = "Coming soon"

type BadgeProps = { className?: string }

function LabelBadge({ className, label }: BadgeProps & { label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-sidebar-primary/15 px-1.5 py-0.5 text-[10px] font-medium leading-none text-sidebar-primary",
        className,
      )}
    >
      {label}
    </span>
  )
}

export function NewBadge({ className }: BadgeProps) {
  return <LabelBadge className={className} label={NewBadgeLabel} />
}

export function SoonBadge({ className }: BadgeProps) {
  return <LabelBadge className={className} label={SoonBadgeLabel} />
}
