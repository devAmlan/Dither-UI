import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BookmarkIcon, HeartIcon, MessageCircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"

const FeedTab = {
  ForYou: "for-you",
  Saved: "saved",
} as const
type FeedTab = (typeof FeedTab)[keyof typeof FeedTab]

type Article = {
  id: string
  author: string
  date: string
  title: string
  subtitle: string
  readTime: string
  likes: number
  comments: number
  /** Seed for the placeholder photo — swap for your own image URL. */
  image: string
}

const ARTICLES: Article[] = [
  {
    id: "interviews",
    author: "Mira Kapoor",
    date: "Aug 23",
    title: "How I prepared for 50 engineering interviews and landed the offer",
    subtitle: "The study loop, the mistakes, and the one habit that actually moved the needle.",
    readTime: "9 min read",
    likes: 148,
    comments: 4,
    image: "feed-interviews",
  },
  {
    id: "dead",
    author: "Noah Brandt",
    date: "Apr 6",
    title: "Design systems are dead. Long live design tokens",
    subtitle: "Why shipping a component library is not the same as shipping a system.",
    readTime: "6 min read",
    likes: 6900,
    comments: 362,
    image: "feed-tokens",
  },
  {
    id: "ai-writes",
    author: "Sofia Alvarez",
    date: "Sep 1",
    title: "What should programmers do while the AI writes the code?",
    subtitle: "Hint: not start another coding loop.",
    readTime: "5 min read",
    likes: 2310,
    comments: 87,
    image: "feed-ai-code",
  },
  {
    id: "motion",
    author: "Ethan Cole",
    date: "Sep 17",
    title: "Motion is a feature, not a finish",
    subtitle: "Treating animation as part of the interaction model instead of a coat of paint.",
    readTime: "7 min read",
    likes: 934,
    comments: 41,
    image: "feed-motion",
  },
]

const SPRING = { type: "spring", stiffness: 500, damping: 28 } as const

// The whole list blurs in on every tab switch (and on first render), then its
// rows resolve one after another.
const listVariants = {
  hidden: { opacity: 0, filter: "blur(14px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.09 },
  },
  exit: { opacity: 0, filter: "blur(10px)", transition: { duration: 0.18, ease: "easeIn" } },
} as const

const rowVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 260, damping: 28 },
  },
} as const

function getImageUrl(seed: string) {
  return "https://picsum.photos/seed/" + seed + "/640/430"
}

function formatCount(value: number) {
  return value >= 1000 ? (value / 1000).toFixed(1).replace(/\.0$/, "") + "K" : String(value)
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

function RollingCount({ value }: { value: number }) {
  return (
    <span className="relative inline-flex h-5 items-center overflow-hidden tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={SPRING}
        >
          {formatCount(value)}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function ArticleRow({
  article,
  liked,
  saved,
  onToggleLike,
  onToggleSave,
}: {
  article: Article
  liked: boolean
  saved: boolean
  onToggleLike: () => void
  onToggleSave: () => void
}) {
  return (
    <motion.article
      layout
      variants={rowVariants}
      exit={{ opacity: 0, x: -24, filter: "blur(8px)", transition: { duration: 0.2 } }}
      className="group/row flex gap-5 py-6 transition-opacity duration-300 group-hover/feed:[&:not(:hover)]:opacity-50 sm:gap-8"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-center gap-2 text-sm">
          <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/50 text-[10px] font-medium text-primary-foreground">
            {getInitials(article.author)}
          </span>
          <span className="font-medium">{article.author}</span>
          <span className="text-muted-foreground">· {article.date}</span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-lg leading-snug font-bold tracking-tight underline-offset-4 group-hover/row:underline sm:text-xl">
            {article.title}
          </h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{article.subtitle}</p>
        </div>

        <div className="mt-auto flex items-center gap-4 pt-1 text-sm text-muted-foreground">
          <span className="hidden text-xs sm:inline">{article.readTime}</span>

          <motion.button
            type="button"
            onClick={onToggleLike}
            aria-pressed={liked}
            aria-label="Like"
            whileTap={{ scale: 0.96 }}
            className={cn("flex items-center gap-1.5 transition-colors hover:text-foreground", liked && "text-rose-500 hover:text-rose-500")}
          >
            <motion.span key={String(liked)} initial={{ scale: liked ? 0.4 : 1 }} animate={{ scale: 1 }} transition={SPRING}>
              <HeartIcon className={cn("size-4", liked && "fill-current")} />
            </motion.span>
            <RollingCount value={article.likes + (liked ? 1 : 0)} />
          </motion.button>

          <span className="flex items-center gap-1.5">
            <MessageCircleIcon className="size-4" />
            {formatCount(article.comments)}
          </span>

          <motion.button
            type="button"
            onClick={onToggleSave}
            aria-pressed={saved}
            aria-label={saved ? "Remove from saved" : "Save"}
            whileTap={{ scale: 0.96 }}
            className={cn("ml-auto transition-colors hover:text-foreground", saved && "text-foreground")}
          >
            <motion.span key={String(saved)} initial={{ y: saved ? -6 : 0, scale: saved ? 0.7 : 1 }} animate={{ y: 0, scale: 1 }} transition={SPRING} className="block">
              <BookmarkIcon className={cn("size-4", saved && "fill-current")} />
            </motion.span>
          </motion.button>
        </div>
      </div>

      <div className="aspect-[3/2] w-28 shrink-0 self-center overflow-hidden rounded-lg bg-muted sm:w-48">
        <img
          src={getImageUrl(article.image)}
          alt={article.title}
          loading="lazy"
          className="size-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 transition-transform duration-500 group-hover/row:scale-105"
        />
      </div>
    </motion.article>
  )
}

export type ArticleFeedProps = React.ComponentProps<"div">

function ArticleFeed({ className, ...props }: ArticleFeedProps) {
  const [tab, setTab] = React.useState<FeedTab>(FeedTab.ForYou)
  const [likedIds, setLikedIds] = React.useState<string[]>([])
  const [savedIds, setSavedIds] = React.useState<string[]>([ARTICLES[1].id])

  function toggle(setIds: React.Dispatch<React.SetStateAction<string[]>>, id: string) {
    setIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function renderList(articles: Article[]) {
    return (
      <motion.div
        key={tab}
        role="tabpanel"
        variants={listVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="group/feed divide-y"
      >
        <AnimatePresence mode="popLayout">
          {articles.map((article) => (
            <ArticleRow
              key={article.id}
              article={article}
              liked={likedIds.includes(article.id)}
              saved={savedIds.includes(article.id)}
              onToggleLike={() => toggle(setLikedIds, article.id)}
              onToggleSave={() => toggle(setSavedIds, article.id)}
            />
          ))}
        </AnimatePresence>
        {articles.length === 0 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center text-sm text-muted-foreground">
            Nothing saved yet. Tap the bookmark on a story to keep it here.
          </motion.p>
        )}
      </motion.div>
    )
  }

  return (
    <div data-slot="article-feed" className={cn("w-full max-w-3xl", className)} {...props}>
      <Tabs value={tab} onValueChange={(next) => setTab(next as FeedTab)} className="gap-0">
        <TabsList variant="underline" className="w-full gap-8">
          <TabsTrigger value={FeedTab.ForYou}>For you</TabsTrigger>
          <TabsTrigger value={FeedTab.Saved}>
            Saved
            <AnimatePresence initial={false}>
              {savedIds.length > 0 && (
                <motion.span
                  key={savedIds.length}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={SPRING}
                  className="rounded-full bg-muted px-1.5 text-xs tabular-nums"
                >
                  {savedIds.length}
                </motion.span>
              )}
            </AnimatePresence>
          </TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          {renderList(tab === FeedTab.ForYou ? ARTICLES : ARTICLES.filter((article) => savedIds.includes(article.id)))}
        </AnimatePresence>
      </Tabs>
    </div>
  )
}

export { ArticleFeed }
