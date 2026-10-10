import * as React from "react"

import { cn } from "@/lib/utils"

/** The site-wide double border: an outer `bezel-frame` tray, a small gap, then the inner `bezel-surface`. Styles live in `src/index.css`. */
function Bezel({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bezel" className={cn("bezel-frame", className)} {...props} />
}

export { Bezel }
