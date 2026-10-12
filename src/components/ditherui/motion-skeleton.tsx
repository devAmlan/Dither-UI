import { cn } from "@/lib/utils"

export type SkeletonProps = React.ComponentProps<"div"> & {
  /** Run the shimmer sweep. */
  animated?: boolean
}

function Skeleton({ animated = true, className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      className={cn("relative overflow-hidden rounded-md bg-muted", className)}
      {...props}
    >
      {animated && (
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      )}
    </div>
  )
}

export { Skeleton }
