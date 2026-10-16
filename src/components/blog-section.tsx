import * as React from "react"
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
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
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

export { BlogSection }
