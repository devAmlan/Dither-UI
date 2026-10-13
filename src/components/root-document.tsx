import type * as React from 'react'
import { MotionConfig } from 'motion/react'
import { HeadContent, Outlet, Scripts } from '@tanstack/react-router'

import { PromoBanner } from '@/components/promo-banner'
import { PreLaunch } from '@/lib/launch-flags'
import { PlanId } from '@/lib/plan-id'
import { useCurrentUser } from '@/lib/use-current-user'

// Runs before paint so a saved light theme never flashes dark.
const THEME_SCRIPT = `try{if(localStorage.getItem("ditherui-theme")==="light")document.documentElement.classList.remove("dark")}catch{}`

// A refresh restores the browser's saved scroll position: TanStack's router puts history.scrollRestoration back to "auto" on unload, and Chrome reads it before this script runs. So the landing page is also sent to the top once the page has loaded.
const HOME_PATH = "/"
const HOME_SCROLL_SCRIPT = `if(location.pathname===${JSON.stringify(HOME_PATH)}){history.scrollRestoration="manual";addEventListener("load",function(){scrollTo(0,0)})}`

/** The HTML shell every page renders inside; the router injects head tags and scripts. */
export function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: HOME_SCROLL_SCRIPT }} />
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
