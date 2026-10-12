import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import { ProfileCard } from "@/components/profile-card"
import { ProfileCardTabs } from "@/components/profile-card-tabs"

const profileCardCode = `import * as React from "react"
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

export { ProfileCard }`

const profileCardUsageCode = `import { ProfileCard } from "@/components/profile-card"

export function Example() {
  return <ProfileCard />
}`

const profileCardProps = [
  { name: "Entrance", type: "avatar, name, bio, and stats stagger in on mount", default: "—" },
  { name: "Avatar", type: "hover scale, plus an animated online-status ping", default: "—" },
  { name: "Follow button", type: "icon blur-swaps and label crossfades on click; button width animates via layout", default: "—" },
  { name: "Stats", type: "Posts / Followers / Following counters animate up on mount", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const profileCardTabsCode = `import * as React from "react"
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

export { ProfileCardTabs }`

const profileCardTabsUsageCode = `import { ProfileCardTabs } from "@/components/profile-card-tabs"

export function Example() {
  return <ProfileCardTabs />
}`

const profileCardTabsProps = [
  { name: "Entrance", type: "banner, avatar, name, and bio stagger in on mount, same as Profile Card", default: "—" },
  { name: "Tabs", type: "Underline-variant Tabs switch Posts / About / Activity — the underline slides between triggers via layoutId", default: "—" },
  { name: "Tab panels", type: "each panel crossfades out/in (AnimatePresence, mode=\\\"wait\\\") as the tab changes, then its own content replays a staggered entrance", default: "—" },
  { name: "Posts grid", type: "solid-color thumbnails scale in staggered on mount, then lift with a deepening shadow and scrim on hover — no color-cycling gradients", default: "—" },
  { name: "About / Activity", type: "rows slide in staggered from the left", default: "—" },
  { name: "Follow button", type: "icon blur-swaps and label crossfades on click; button width animates via layout", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function ProfileBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Profile Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Profile Blocks</h1>
        <p className="text-muted-foreground">
          Identity-driven compositions — avatars, bios, and account summaries.
        </p>
      </div>

      <ComponentDocSection
        title="Profile Card"
        description="A profile summary with a solid banner, an avatar that carries a live online-status ping, name and bio that stagger in on mount, and a Follow button whose icon blur-swaps and label crossfades on click while the button itself resizes smoothly around the new text."
        component="profile-card"
        code={profileCardCode}
        filename="components/profile-card.tsx"
        usageCode={profileCardUsageCode}
        props={profileCardProps}
        renderPreview={() => <ProfileCard />}
      />

      <Separator />

      <ComponentDocSection
        title="Profile Card — Tabs"
        description="A large profile header built around Underline Tabs — Posts / About / Activity — instead of the small card's static stats row. The underline slides between triggers via layoutId as you switch; the panel below crossfades out and back in on every change, then its own content replays a staggered entrance. Posts render as solid-color thumbnails with a bottom scrim for legible text — each one lifts gently with a deepening shadow on hover instead of a jarring scale, and About/Activity rows slide in from the left."
        component="profile-card-tabs"
        code={profileCardTabsCode}
        filename="components/profile-card-tabs.tsx"
        usageCode={profileCardTabsUsageCode}
        props={profileCardTabsProps}
        renderPreview={() => <ProfileCardTabs />}
      />
    </div>
  )
}
