import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  BadgeCheckIcon,
  CalendarIcon,
  CheckIcon,
  GitCommitHorizontalIcon,
  HeartIcon,
  LinkIcon,
  MapPinIcon,
  MessageCircleIcon,
  StarIcon,
  UserPlusIcon,
  UsersIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"
import { MotionButton } from "@/components/ditherui/motion-button"
import { IconTransition } from "@/components/ditherui/motion-icon-transition"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"

type TabValue = "posts" | "about" | "activity"

const POSTS = [
  { id: "p1", label: "Design system v3", likes: 214, className: "bg-violet-600" },
  { id: "p2", label: "Onboarding flow", likes: 98, className: "bg-sky-600" },
  { id: "p3", label: "Case study", likes: 341, className: "bg-emerald-600" },
  { id: "p4", label: "Motion study", likes: 156, className: "bg-rose-600" },
]

const ACTIVITY = [
  { id: "a1", icon: GitCommitHorizontalIcon, text: "Published a new case study", time: "2h ago" },
  { id: "a2", icon: MessageCircleIcon, text: "Commented on Marcus's post", time: "1d ago" },
  { id: "a3", icon: StarIcon, text: "Starred the DitherUI repository", time: "2d ago" },
  { id: "a4", icon: UserPlusIcon, text: "Started following Priya Nair", time: "3d ago" },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 380, damping: 30 } },
}

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

const postVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 420, damping: 30 } },
}

const rowVariants = {
  hidden: { opacity: 0, x: -6 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 420, damping: 32 } },
}

const panelVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

export type ProfileCardTabsProps = React.ComponentProps<"div">

function ProfileCardTabs({ className, ...props }: ProfileCardTabsProps) {
  const [following, setFollowing] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<TabValue>("posts")

  return (
    <div
      data-slot="profile-card-tabs"
      className={cn("w-full max-w-2xl overflow-hidden rounded-2xl border bg-background", className)}
      {...props}
    >
      <div className="h-32 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="px-8 pb-8">
        <motion.div variants={itemVariants} className="-mt-12 flex flex-wrap items-end justify-between gap-4">
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
            <Avatar className="size-24 ring-4 ring-background">
              <AvatarFallback className="bg-gradient-to-br from-violet-400 to-sky-400 text-2xl font-semibold text-white">
                AC
              </AvatarFallback>
              <span className="absolute right-1.5 bottom-1.5 z-0 size-3 animate-ping rounded-full bg-status-good" />
              <AvatarBadge className="bg-status-good" />
            </Avatar>
          </motion.div>

          <MotionButton
            type="button"
            size="default"
            layout
            variant={following ? "outline" : "default"}
            onClick={() => setFollowing((v) => !v)}
            className="gap-1.5"
          >
            <IconTransition
              variant="blur-scale"
              transitionKey={following ? "check" : "plus"}
              icon={following ? <CheckIcon className="size-4" /> : <UserPlusIcon className="size-4" />}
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

        <motion.div variants={itemVariants} className="mt-5 flex flex-col items-start space-y-1">
          <div className="flex items-center gap-1.5">
            <p className="text-xl font-semibold tracking-tight">Ava Chen</p>
            <BadgeCheckIcon className="size-4 text-sky-500" />
          </div>
          <p className="text-sm text-muted-foreground">@avachen · Product Designer</p>
          <p className="max-w-xl pt-1 text-sm text-muted-foreground">
            Designing calm, expressive interfaces. Building DitherUI in the open.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-6">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabValue)}>
            <TabsList variant="underline">
              <TabsTrigger value="posts">Posts</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
          </Tabs>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5"
            >
              {activeTab === "posts" && (
                <motion.div
                  variants={gridVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-2 gap-3"
                >
                  {POSTS.map((post) => (
                    <motion.div
                      key={post.id}
                      variants={postVariants}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={cn(
                        "group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl shadow-sm transition-shadow duration-300 hover:shadow-lg",
                        post.className
                      )}
                    >
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 transition-colors duration-300 group-hover:from-black/65" />
                      <div className="absolute inset-x-0 bottom-0 p-3.5">
                        <p className="text-sm font-medium text-white">{post.label}</p>
                        <span className="mt-1 flex items-center gap-1 text-xs text-white/80">
                          <HeartIcon className="size-3.5 transition-transform duration-300 group-hover:scale-110" />
                          {post.likes}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === "about" && (
                <motion.div
                  variants={gridVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid gap-x-8 gap-y-3 sm:grid-cols-2"
                >
                  <motion.div variants={rowVariants} className="flex items-center gap-2 text-sm">
                    <MapPinIcon className="size-3.5 text-muted-foreground" />
                    San Francisco, CA
                  </motion.div>
                  <motion.div variants={rowVariants} className="flex items-center gap-2 text-sm">
                    <CalendarIcon className="size-3.5 text-muted-foreground" />
                    Joined March 2022
                  </motion.div>
                  <motion.div variants={rowVariants} className="flex items-center gap-2 text-sm">
                    <LinkIcon className="size-3.5 text-muted-foreground" />
                    <a href="#" className="text-sky-500 hover:underline">
                      avachen.design
                    </a>
                  </motion.div>
                  <motion.div variants={rowVariants} className="flex items-center gap-2 text-sm">
                    <UsersIcon className="size-3.5 text-muted-foreground" />
                    Followed by Marcus Reid and 12 others
                  </motion.div>
                </motion.div>
              )}

              {activeTab === "activity" && (
                <motion.div variants={gridVariants} initial="hidden" animate="visible" className="space-y-1">
                  {ACTIVITY.map((event) => {
                    const Icon = event.icon
                    return (
                      <motion.div
                        key={event.id}
                        variants={rowVariants}
                        className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/40"
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                          <Icon className="size-3.5" />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm">{event.text}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">{event.time}</span>
                      </motion.div>
                    )
                  })}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  )
}

export { ProfileCardTabs }
