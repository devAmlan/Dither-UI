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
import { BlogSection } from "@/components/blog-section"
import { ArticleFeed } from "@/components/article-feed"
import { FeaturedBlog } from "@/components/featured-blog"
import { BlogReader } from "@/components/blog-reader"
import blogReaderCode from "@/components/blog-reader.tsx?raw"
import { Separator } from "@/components/ui/separator"

const blogSectionCode = `import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRightIcon, ClockIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"
import { Select } from "@/components/ditherui/motion-select"

const Category = {
  All: "All",
  Design: "Design",
  Engineering: "Engineering",
  Product: "Product",
  AI: "AI",
} as const
type Category = (typeof Category)[keyof typeof Category]

const CATEGORIES = Object.values(Category)

type Post = {
  title: string
  excerpt: string
  category: Exclude<Category, "All">
  date: string
  readTime: string
  /** Seed for the placeholder photo — swap for your own image URL. */
  image: string
}

const POSTS: Post[] = [
  {
    title: "Designing motion that feels inevitable",
    excerpt: "Springs, easing and the small details that make an interface feel alive instead of animated.",
    category: Category.Design,
    date: "Sep 28",
    readTime: "6 min",
    image: "morph-motion",
  },
  {
    title: "How we built a shared-layout tab bar",
    excerpt: "A walkthrough of layoutId, spring tuning and why the pill never teleports.",
    category: Category.Engineering,
    date: "Sep 21",
    readTime: "8 min",
    image: "morph-layout",
  },
  {
    title: "Shipping agents your users can actually trust",
    excerpt: "Progress, approvals and honest status lines: the UI patterns behind reliable AI agents.",
    category: Category.AI,
    date: "Sep 14",
    readTime: "7 min",
    image: "morph-agents",
  },
  {
    title: "Roadmap: what is landing this quarter",
    excerpt: "New blocks, a faster docs site and a handful of templates you have been asking for.",
    category: Category.Product,
    date: "Sep 09",
    readTime: "4 min",
    image: "morph-roadmap",
  },
  {
    title: "Color systems that survive dark mode",
    excerpt: "Tokens first, hex never. How we keep every component themeable from one stylesheet.",
    category: Category.Design,
    date: "Aug 30",
    readTime: "5 min",
    image: "morph-color",
  },
  {
    title: "Streaming UI without the jank",
    excerpt: "Batching state, stable keys and cheap animations for long-running generations.",
    category: Category.Engineering,
    date: "Aug 22",
    readTime: "9 min",
    image: "morph-streaming",
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 28, delay: index * 0.07 },
  }),
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.15 } },
}

function BlogImage({ seed, alt }: { seed: string; alt: string }) {
  const [loaded, setLoaded] = React.useState(false)

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
      <motion.img
        src={"https://picsum.photos/seed/" + seed + "/800/500"}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        initial={false}
        animate={{ opacity: loaded ? 1 : 0, filter: loaded ? "blur(0px)" : "blur(16px)" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="size-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  )
}

export type BlogSectionProps = React.ComponentProps<"section">

function BlogSection({ className, ...props }: BlogSectionProps) {
  const [category, setCategory] = React.useState<Category>(Category.All)
  const visible = category === Category.All ? POSTS : POSTS.filter((post) => post.category === category)

  return (
    <section data-slot="blog-section" className={cn("@container w-full max-w-4xl space-y-8", className)} {...props}>
      <div className="flex flex-col gap-4 @xl:flex-row @xl:items-end @xl:justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">From the blog</h2>
          <p className="text-sm text-muted-foreground">Notes on design, engineering and shipping.</p>
        </div>

        <Select
          value={category}
          onValueChange={(next) => setCategory(next as Category)}
          options={CATEGORIES.map((item) => ({ value: item, label: item }))}
          className="w-full @xl:hidden"
        />

        <Tabs value={category} onValueChange={(next) => setCategory(next as Category)} className="hidden @xl:flex">
          <TabsList className="rounded-full">
            {CATEGORIES.map((item) => (
              <TabsTrigger key={item} value={item} className="rounded-full px-4 [&>span:first-child]:rounded-full">
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <motion.div layout className="grid gap-5 @xl:grid-cols-2 @3xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((post, index) => (
            <motion.article
              key={post.title}
              layout
              variants={cardVariants}
              custom={index}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm"
            >
              <BlogImage seed={post.image} alt={post.title} />
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="rounded-full bg-muted px-2.5 py-0.5 font-medium text-foreground">{post.category}</span>
                  <span className="flex items-center gap-1">
                    <ClockIcon className="size-3" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-base leading-snug font-semibold tracking-tight">{post.title}</h3>
                <p className="line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-2 text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1 font-medium text-foreground">
                    Read
                    <ArrowUpRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

export { BlogSection }`

const blogSectionUsageCode = `import { BlogSection } from "@/components/blog-section"
import { ArticleFeed } from "@/components/article-feed"
import { FeaturedBlog } from "@/components/featured-blog"
import { BlogReader } from "@/components/blog-reader"
import blogReaderCode from "@/components/blog-reader.tsx?raw"
import { Separator } from "@/components/ui/separator"

export function Example() {
  return <BlogSection />
}`

const blogSectionProps = [
  { name: "className / ...section props", type: 'React.ComponentProps<"section">', default: "—" },
]

const featuredBlogCode = `import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Post = {
  id: string
  title: string
  excerpt: string
  category: string
  readTime: string
  date: string
  author: string
  /** Seed for the placeholder photo — swap for your own image URL. */
  image: string
}

const POSTS: Post[] = [
  {
    id: "space",
    title: "Making space for work that matters",
    excerpt: "Why we are choosing fewer distractions, clearer decisions and a little more breathing room in the tools we build.",
    category: "Design",
    readTime: "6 min read",
    date: "Sep 24, 2026",
    author: "Jamie Chen",
    image: "featured-space",
  },
  {
    id: "question",
    title: "The best ideas start with a better question",
    excerpt: "A short field guide to framing problems before reaching for solutions.",
    category: "Company",
    readTime: "4 min read",
    date: "Sep 21, 2026",
    author: "Priya Nair",
    image: "featured-question",
  },
  {
    id: "smoother",
    title: "Small improvements, a smoother everyday",
    excerpt: "The unglamorous polish that makes a product feel effortless to use.",
    category: "Product",
    readTime: "3 min read",
    date: "Sep 18, 2026",
    author: "Leo Martins",
    image: "featured-smoother",
  },
  {
    id: "rhythm",
    title: "Finding a rhythm that works for your team",
    excerpt: "Rituals, cadence and the case for protecting deep-work time.",
    category: "Design",
    readTime: "5 min read",
    date: "Sep 12, 2026",
    author: "Ana Souza",
    image: "featured-rhythm",
  },
]

const EASE = [0.16, 1, 0.3, 1] as const
const SPRING = { type: "spring", stiffness: 300, damping: 30 } as const

function getImageUrl(seed: string, width: number, height: number) {
  return "https://picsum.photos/seed/" + seed + "/" + width + "/" + height
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

const featureVariants = {
  hidden: { opacity: 0, scale: 0.97, filter: "blur(10px)" },
  visible: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
  exit: { opacity: 0, scale: 0.98, filter: "blur(6px)", transition: { duration: 0.2 } },
}

const textContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
}

const textItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

function FeaturePost({ post }: { post: Post }) {
  return (
    <motion.article
      key={post.id}
      variants={featureVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted sm:aspect-[16/9]"
    >
      <motion.img
        src={getImageUrl(post.image, 1400, 800)}
        alt={post.title}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

      <motion.div
        variants={textContainerVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 text-white sm:p-8"
      >
        <motion.div variants={textItemVariants} className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-medium backdrop-blur-md">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-white" />
            </span>
            Featured
          </span>
          <span className="text-white/80">
            {post.category} · {post.readTime}
          </span>
        </motion.div>

        <motion.h3 variants={textItemVariants} className="max-w-xl text-2xl leading-tight font-semibold tracking-tight sm:text-4xl">
          {post.title}
        </motion.h3>
        <motion.p variants={textItemVariants} className="hidden max-w-lg text-sm text-white/75 sm:block">
          {post.excerpt}
        </motion.p>

        <motion.div variants={textItemVariants} className="mt-1 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-sm">
            <span className="flex size-8 items-center justify-center rounded-full bg-white/20 text-xs font-medium backdrop-blur-md">
              {getInitials(post.author)}
            </span>
            <span className="font-medium">{post.author}</span>
            <span className="text-white/60">{post.date}</span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform group-hover:scale-105">
            Read story
            <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </motion.div>
      </motion.div>
    </motion.article>
  )
}

export type FeaturedBlogProps = React.ComponentProps<"section">

function FeaturedBlog({ className, ...props }: FeaturedBlogProps) {
  const [featuredId, setFeaturedId] = React.useState(POSTS[0].id)
  const featured = POSTS.find((post) => post.id === featuredId) ?? POSTS[0]
  const others = POSTS.filter((post) => post.id !== featured.id)

  return (
    <section data-slot="featured-blog" className={cn("w-full max-w-4xl space-y-4", className)} {...props}>
      <AnimatePresence mode="wait" initial={false}>
        <FeaturePost key={featured.id} post={featured} />
      </AnimatePresence>

      <div className="grid gap-4 sm:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {others.map((post, index) => (
            <motion.button
              key={post.id}
              type="button"
              layout
              onClick={() => setFeaturedId(post.id)}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
              transition={{ ...SPRING, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group flex flex-col gap-3 rounded-2xl border bg-card p-2 text-left text-card-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                <img
                  src={getImageUrl(post.image, 600, 450)}
                  alt={post.title}
                  loading="lazy"
                  className="size-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute top-2 left-2 rounded-full bg-background/80 px-2 py-0.5 font-mono text-[10px] backdrop-blur-md">
                  {String(POSTS.findIndex((p) => p.id === post.id) + 1).padStart(2, "0")}
                </span>
                <span className="absolute right-2 bottom-2 flex size-7 translate-y-2 items-center justify-center rounded-full bg-background text-foreground opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowRightIcon className="size-3.5" />
                </span>
              </div>
              <div className="space-y-1.5 px-1.5 pb-1.5">
                <p className="text-xs text-muted-foreground">
                  {post.category} · {post.readTime}
                </p>
                <h4 className="line-clamp-2 text-sm leading-snug font-semibold tracking-tight">{post.title}</h4>
                <p className="text-xs text-muted-foreground">{post.date}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}

export { FeaturedBlog }`

const featuredBlogUsageCode = `import { ArticleFeed } from "@/components/article-feed"
import { FeaturedBlog } from "@/components/featured-blog"
import { BlogReader } from "@/components/blog-reader"
import blogReaderCode from "@/components/blog-reader.tsx?raw"

export function Example() {
  return <FeaturedBlog />
}`

const featuredBlogProps = [
  { name: "className / ...section props", type: 'React.ComponentProps<"section">', default: "—" },
]

const articleFeedCode = `import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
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
  return value >= 1000 ? (value / 1000).toFixed(1).replace(/\\.0$/, "") + "K" : String(value)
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

export { ArticleFeed }`

const articleFeedUsageCode = `import { ArticleFeed } from "@/components/article-feed"

export function Example() {
  return <ArticleFeed />
}`

const articleFeedProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const blogReaderUsageCode = `import { BlogReader } from "@/components/blog-reader"

export function Example() {
  return <BlogReader />
}`

const blogReaderProps = [
  { name: "posts", type: "Post[]", default: "four sample posts" },
  { name: "className", type: "string", default: "—" },
]

export function BlogBlocksPage() {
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
            <BreadcrumbPage>Blog Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Blog Blocks</h1>
        <p className="text-muted-foreground">Editorial sections for articles, posts and updates.</p>
      </div>

      <ComponentDocSection
        title="Blog Section"
        description="A blog grid with capsule category tabs. The tabs reuse the motion Tabs component with a sliding pill; switching category filters the grid with a layout animation, so remaining cards glide into their new slots while others scale out and new ones spring in. Cover photos fade in from a blur as they load, zoom slowly on hover, and each card lifts with a spring while its arrow nudges forward."
        component="blog-section"
        code={blogSectionCode}
        filename="components/blog-section.tsx"
        usageCode={blogSectionUsageCode}
        props={blogSectionProps}
        renderPreview={() => <BlogSection />}
      />

      <Separator />

      <ComponentDocSection
        title="Featured Blog"
        description="One story takes the spotlight: a full-bleed cover with a slow settle-in zoom, a pulsing Featured tag and a staggered text reveal. The rest wait in a strip of numbered cards below. Click any of them and it is promoted into the spotlight with a blur crossfade, while the previous feature drops into the strip with a spring."
        component="featured-blog"
        code={featuredBlogCode}
        filename="components/featured-blog.tsx"
        usageCode={featuredBlogUsageCode}
        props={featuredBlogProps}
        renderPreview={() => <FeaturedBlog />}
      />

      <Separator />

      <ComponentDocSection
        title="Article Feed"
        description="A reading-list feed: author line, bold headline, a two-line standfirst and a thumbnail, split by hairlines. Like and Save are live: the heart pops with a spring while its count rolls to the new number, and the bookmark drops into place and feeds a badge on the Saved tab. Switching between the underline tabs blurs the current list out and the next one in, its rows resolving one after another (the same reveal plays on first render), un-saving on the Saved tab slides the story out, and hovering a row dims the rest so you can focus on one."
        component="article-feed"
        code={articleFeedCode}
        filename="components/article-feed.tsx"
        usageCode={articleFeedUsageCode}
        props={articleFeedProps}
        renderPreview={() => <ArticleFeed />}
      />

      <Separator />

      <ComponentDocSection
        title="Blog Reader"
        description="A blog grid that opens into a full article page. Click a card and its cover grows into the article hero with a shared-layout transition, the headline and paragraphs resolve in one after another. Back returns to the grid. Posts carry their own body, so swap in your CMS data."
        component="blog-reader"
        fullWidth
        code={blogReaderCode}
        filename="components/blog-reader.tsx"
        usageCode={blogReaderUsageCode}
        props={blogReaderProps}
        renderPreview={() => (
          <div className="mx-auto w-full max-w-4xl p-6">
            <BlogReader />
          </div>
        )}
      />
    </div>
  )
}
