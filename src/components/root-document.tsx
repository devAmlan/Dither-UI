import type * as React from 'react'
import { MotionConfig } from 'motion/react'
import { HeadContent, Outlet, Scripts } from '@tanstack/react-router'

import { PromoBanner } from '@/components/promo-banner'
import { PreLaunch } from '@/lib/launch-flags'
import { PlanId } from '@/lib/plan-id'
import { useCurrentUser } from '@/lib/use-current-user'

// Runs before paint so a saved light theme never flashes dark.
const THEME_SCRIPT = `try{if(localStorage.getItem("ditherui-theme")==="light")document.documentElement.classList.remove("dark")}catch{}`

/** The HTML shell every page renders inside; the router injects head tags and scripts. */
export function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

export function RootLayout() {
  // PRE-LAUNCH: no payment banner. See LAUNCH-LOG.md.
  const owned = useCurrentUser()?.plan === PlanId.AllAccess
  const showBanner = !PreLaunch && !owned
  return (
    <MotionConfig reducedMotion="user">
      <div data-no-banner={showBanner ? undefined : ""} data-pre-launch={PreLaunch ? "" : undefined}>
        {showBanner && <PromoBanner />}
        <Outlet />
      </div>
    </MotionConfig>
  )
}
