import * as React from "react"
import { AnimatePresence, animate, motion } from "framer-motion"
import { BadgeCheckIcon, CheckIcon, MapPinIcon, UserPlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"
import { MotionButton } from "@/components/ditherui/motion-button"
import { IconTransition } from "@/components/ditherui/motion-icon-transition"

const STATS = [
  { label: "Posts", value: 128 },
  { label: "Followers", value: 8600 },
  { label: "Following", value: 342 },
]

function AnimatedCount({ value }: { value: number }) {
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    const controls = animate(0, value, {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [value])

  return <>{Math.round(display).toLocaleString()}</>
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 380, damping: 30 } },
}

export type ProfileCardProps = React.ComponentProps<"div">

function ProfileCard({ className, ...props }: ProfileCardProps) {
  const [following, setFollowing] = React.useState(false)

  return (
    <div
      data-slot="profile-card"
      className={cn("w-full max-w-sm overflow-hidden rounded-2xl border bg-background", className)}
      {...props}
    >
      <div className="h-20 bg-violet-500" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="px-6 pb-6">
        <motion.div variants={itemVariants} className="-mt-10 flex items-end justify-between">
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
            <Avatar className="size-20 ring-4 ring-background">
              <AvatarFallback className="bg-gradient-to-br from-violet-400 to-sky-400 text-lg font-semibold text-white">
                AC
              </AvatarFallback>
              <span className="absolute right-1 bottom-1 z-0 size-2.5 animate-ping rounded-full bg-status-good" />
              <AvatarBadge className="bg-status-good" />
            </Avatar>
          </motion.div>

          <MotionButton
            type="button"
            size="sm"
            layout
            variant={following ? "outline" : "default"}
            onClick={() => setFollowing((v) => !v)}
            className="gap-1.5"
          >
            <IconTransition
              variant="blur-scale"
              transitionKey={following ? "check" : "plus"}
              icon={following ? <CheckIcon className="size-3.5" /> : <UserPlusIcon className="size-3.5" />}
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={following ? "following" : "follow"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
              >
                {following ? "Following" : "Follow"}
              </motion.span>
            </AnimatePresence>
          </MotionButton>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-4 flex flex-col items-start space-y-1">
          <div className="flex items-center gap-1.5">
            <p className="text-lg font-semibold tracking-tight">Ava Chen</p>
            <BadgeCheckIcon className="size-4 text-sky-500" />
          </div>
          <p className="text-sm text-muted-foreground">@avachen · Product Designer</p>
        </motion.div>

        <motion.p variants={itemVariants} className="mt-3 text-sm text-muted-foreground">
          Designing calm, expressive interfaces. Building DitherUI in the open.
        </motion.p>

        <motion.p variants={itemVariants} className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPinIcon className="size-3.5" /> San Francisco, CA
        </motion.p>

        <motion.div variants={itemVariants} className="mt-5 flex divide-x divide-border rounded-xl border">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex-1 py-3 text-center">
              <p className="text-lg font-semibold tracking-tight">
                <AnimatedCount value={stat.value} />
              </p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

export { ProfileCard }
