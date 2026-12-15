import { ArrowRightIcon } from "lucide-react"
import { SiGithub } from "@icons-pack/react-simple-icons"

import { GithubUrl } from "@/lib/site-links"

/** The sticky strip above every page. Its height is `--banner-h`, which the sticky docs header and sidebar offset themselves by. */
export function PromoBanner() {
  return (
    <a
      href={GithubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="sticky top-0 z-40 flex h-(--banner-h) w-full items-center justify-center gap-2 border-b bg-chart-1/10 px-4 text-center text-xs text-foreground/80 outline-none backdrop-blur transition-colors hover:bg-chart-1/15 focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
    >
      <SiGithub className="size-3.5 shrink-0 text-chart-1" />
      <span className="truncate">
        <span className="font-medium text-chart-1">DitherUI is free and open source</span>
        <span className="hidden sm:inline"> · Star it on GitHub</span>
      </span>
      <ArrowRightIcon className="size-3.5 shrink-0" />
    </a>
  )
}
