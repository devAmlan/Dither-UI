import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowLeftIcon, ArrowUpRightIcon, ClockIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Post = {
  id: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  /** Seed for the placeholder photo — swap for your own image URL. */
  image: string
  body: string[]
}

const POSTS: Post[] = [
  {
    id: "motion",
    title: "Designing motion that feels inevitable",
    excerpt: "Springs, easing and the small details that make an interface feel alive instead of animated.",
    category: "Design",
    author: "Maya Chen",
    date: "Sep 28",
    readTime: "6 min",
    image: "morph-motion",
    body: [
      "Good motion is mostly invisible. You notice it when it is missing: a menu that snaps open, a tab that teleports, a list that appears all at once.",
      "Start with springs. A spring has no fixed duration, so it adapts to wherever the element is coming from, and interrupting it never feels broken. Reach for a tween only for opacity.",
      "Then connect things. When one element becomes another, let it travel there. A shared layout transition tells the eye where to look next without a single word of copy.",
      "Finally, stay quiet where people repeat themselves. The tenth time someone opens a menu, they should not wait for it.",
    ],
  },
  {
    id: "layout",
    title: "How we built a shared-layout tab bar",
    excerpt: "A walkthrough of layoutId, spring tuning and why the pill never teleports.",
    category: "Engineering",
    author: "Dev Patel",
    date: "Sep 21",
    readTime: "8 min",
    image: "morph-layout",
    body: [
      "The active pill is one element, not one per tab. Each tab renders it only while it is selected, and a shared layoutId lets the library animate between the two positions.",
      "Tuning matters more than the technique. Too soft and the pill lags behind your click; too stiff and it feels mechanical. We landed on a stiffness of 400 with enough damping to settle without a bounce.",
      "Give each instance of the component its own id, or two tab bars on one page will fight over the same pill.",
    ],
  },
  {
    id: "agents",
    title: "Shipping agents your users can actually trust",
    excerpt: "Progress, approvals and honest status lines: the UI patterns behind reliable AI agents.",
    category: "AI",
    author: "Sora Ito",
    date: "Sep 14",
    readTime: "7 min",
    image: "morph-agents",
    body: [
      "Trust is built in the gaps. When an agent is working, say what it is doing right now, not that it is thinking.",
      "Ask before anything that cannot be undone, and make the approval specific: show the exact diff, the exact recipient, the exact amount.",
      "When it fails, say so plainly and keep the work that did succeed. A calm error with a retry beats a spinner that never ends.",
    ],
  },
  {
    id: "color",
    title: "Color systems that survive dark mode",
    excerpt: "Tokens first, hex never. How we keep every component themeable from one stylesheet.",
    category: "Design",
    author: "Maya Chen",
    date: "Aug 30",
    readTime: "5 min",
    image: "morph-color",
    body: [
      "Components should never know what color they are. They know they are a surface, a border or a muted label, and the theme decides the rest.",
      "Define every token twice, once for light and once for dark, in a single stylesheet. Dark mode then stops being a feature and becomes a property of the system.",
      "If you catch a hex code in a component, it is a missing token.",
    ],
  },
]

const SPRING = { type: "spring", stiffness: 300, damping: 30 } as const

function Cover({ post, className }: { post: Post; className: string }) {
  const [loaded, setLoaded] = React.useState(false)
  return (
    <motion.div layoutId={"blog-reader-cover-" + post.id} transition={SPRING} className={cn("relative overflow-hidden bg-muted", className)}>
      <motion.img
        src={"https://picsum.photos/seed/" + post.image + "/1200/700"}
        alt={post.title}
        onLoad={() => setLoaded(true)}
        initial={false}
        animate={{ opacity: loaded ? 1 : 0, filter: loaded ? "blur(0px)" : "blur(16px)" }}
        transition={{ duration: 0.6 }}
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </motion.div>
  )
}

export type BlogReaderProps = {
  posts?: Post[]
  className?: string
}

/** A blog grid that opens into a full article. The clicked card's cover grows into the article hero (shared layout), the text resolves in line by line, Back returns to the grid. */
function BlogReader({ posts = POSTS, className }: BlogReaderProps) {
  const reduceMotion = useReducedMotion()
  const [openId, setOpenId] = React.useState<string | null>(null)
  const open = posts.find((post) => post.id === openId)

  function handleOpen(id: string) {
    setOpenId(id)
  }

  return (
    <div data-slot="blog-reader" className={cn("@container w-full", className)}>
      {open ? (
        <article>
          <div className="mx-auto max-w-2xl space-y-6">
            <motion.button
              type="button"
              onClick={() => setOpenId(null)}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeftIcon className="size-4" /> All posts
            </motion.button>

            <Cover post={open} className="aspect-[16/9] rounded-2xl" />

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08, delayChildren: 0.2 } } }}
              className="space-y-5"
            >
              {[
                <div key="meta" className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span className="rounded-full bg-muted px-2.5 py-0.5 font-medium text-foreground">{open.category}</span>
                  <span>{open.author}</span>
                  <span>{open.date}</span>
                  <span className="flex items-center gap-1">
                    <ClockIcon className="size-3" />
                    {open.readTime}
                  </span>
                </div>,
                <h1 key="title" className="text-[clamp(1.5rem,6cqw,2.25rem)] leading-tight font-semibold tracking-tight">
                  {open.title}
                </h1>,
                <p key="excerpt" className="text-lg text-muted-foreground">
                  {open.excerpt}
                </p>,
                ...open.body.map((paragraph, i) => (
                  <p key={i} className="leading-relaxed">
                    {paragraph}
                  </p>
                )),
              ].map((node) => (
                <motion.div
                  key={node.key}
                  variants={{ hidden: { opacity: 0, y: 12, filter: "blur(6px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)" } }}
                >
                  {node}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </article>
      ) : (
        <div className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight">From the blog</h2>
            <p className="text-sm text-muted-foreground">Click a story to read it.</p>
          </div>
          <div className="grid gap-5 @md:grid-cols-2">
            {posts.map((post, index) => (
              <motion.button
                key={post.id}
                type="button"
                onClick={() => handleOpen(post.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 28, delay: reduceMotion ? 0 : index * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-2xl border bg-card text-left text-card-foreground shadow-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Cover post={post} className="aspect-[16/10]" />
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <span className="w-fit rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium">{post.category}</span>
                  <h3 className="text-base leading-snug font-semibold tracking-tight">{post.title}</h3>
                  <p className="line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
                  <span className="mt-auto flex items-center justify-between pt-2 text-xs text-muted-foreground">
                    {post.date} · {post.readTime}
                    <ArrowUpRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export { BlogReader }
