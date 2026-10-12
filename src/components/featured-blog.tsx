import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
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

export { FeaturedBlog }
