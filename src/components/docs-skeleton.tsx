import { useLocation } from "@tanstack/react-router"

import { Skeleton } from "@/components/ui/skeleton"

const DocsPrefix = "/docs"

/** Placeholder for a docs page while its code loads: breadcrumb, title, description and the preview frame. */
export function DocsSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="space-y-10">
      <Skeleton className="h-4 w-48" />
      <div className="space-y-3">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-full max-w-2xl" />
        <Skeleton className="h-4 w-2/3 max-w-xl" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-9 w-56 rounded-full" />
        <Skeleton className="h-80 w-full rounded-2xl" />
      </div>
    </div>
  )
}

/** Router-wide pending UI: the docs skeleton under /docs, nothing elsewhere so other pages never flash it. */
export function RoutePending() {
  const pathname = useLocation({ select: (location) => location.pathname })
  return pathname.startsWith(DocsPrefix) ? <DocsSkeleton /> : null
}
