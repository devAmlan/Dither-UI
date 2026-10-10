import * as React from "react"

import { cn } from "@/lib/utils"

export type LogoMarqueeItem = {
  /** Used as the accessible label and the list key. */
  name: string
  logo: React.ReactNode
}

type LogoMarqueeOwnProps = {
  /** Logos to scroll. */
  items: LogoMarqueeItem[]
  /** Seconds for one full loop; larger is slower. */
  duration?: number
  /** Scroll left to right instead of right to left. */
  reverse?: boolean
  /** Pause the scroll while the pointer is over it. */
  pauseOnHover?: boolean
  /** Freeze the scroll. */
  paused?: boolean
  /** Extra classes for the root element. */
  className?: string
}

export type LogoMarqueeProps = LogoMarqueeOwnProps & Omit<React.ComponentProps<"div">, keyof LogoMarqueeOwnProps>

const GROUPS = [0, 1] as const

/** A row of logos that scrolls forever: after the last logo the first follows with no gap, the edges fade out, hovering pauses it, and each logo lights up under the pointer. Respects reduced motion by standing still. */
function LogoMarquee({ items, duration = 30, reverse = false, pauseOnHover = true, paused = false, className, ...props }: LogoMarqueeProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const groupRef = React.useRef<HTMLUListElement>(null)
  // How many times `items` repeats inside one group; grown until a group is at least as wide as the container, which is what makes the loop gapless.
  const [repeat, setRepeat] = React.useState(1)

  React.useEffect(() => {
    const root = rootRef.current
    const group = groupRef.current
    if (!root || !group) return
    const fit = () => {
      const unit = group.offsetWidth / repeat
      if (unit > 0) setRepeat(Math.max(1, Math.ceil(root.offsetWidth / unit)))
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(root)
    return () => observer.disconnect()
  }, [repeat, items])

  return (
    <div {...props}
      ref={rootRef}
      data-slot="logo-marquee"
      className={cn("group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]", className)}
    >
      <div
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
        className={cn(
          "flex w-max animate-marquee motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]",
          paused && "[animation-play-state:paused]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
      >
        {GROUPS.map((groupIndex) => (
          <ul key={groupIndex} ref={groupIndex === 0 ? groupRef : undefined} className="flex shrink-0 items-center">
            {Array.from({ length: repeat }, (_, copy) =>
              items.map((item) => {
                // Only the very first logo of the first copy is announced; the rest are there to fill the loop.
                const announced = groupIndex === 0 && copy === 0
                return (
                  <li
                    key={`${copy}-${item.name}`}
                    aria-hidden={!announced}
                    aria-label={announced ? item.name : undefined}
                    className="px-8 py-3 text-muted-foreground opacity-70 transition-[color,opacity,transform] duration-200 hover:scale-110 hover:text-foreground hover:opacity-100 [&_svg]:h-7 [&_svg]:w-auto"
                  >
                    {item.logo}
                  </li>
                )
              })
            )}
          </ul>
        ))}
      </div>
    </div>
  )
}

export { LogoMarquee }
