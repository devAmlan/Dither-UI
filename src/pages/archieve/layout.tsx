import { Outlet } from "@tanstack/react-router"

import { SiteHeader } from "@/components/site-header"
import { Toaster } from "@/components/ui/sonner"

/** Shell for /archieve and every page under it: the site header, then the page at the docs' reading width. */
export function ArchiveLayout() {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 pb-20 pt-6">
        <Outlet />
      </main>
      <Toaster />
    </div>
  )
}
