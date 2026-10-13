import type * as React from 'react'
import { MotionConfig } from 'motion/react'
import { HeadContent, Outlet, Scripts } from '@tanstack/react-router'

import { PromoBanner } from '@/components/promo-banner'
import { PreLaunch } from '@/lib/launch-flags'
import { PlanId } from '@/lib/plan-id'
import { useCurrentUser } from '@/lib/use-current-user'

// Runs before paint so a saved light theme never flashes dark.
const THEME_SCRIPT = `try{if(localStorage.getItem("ditherui-theme")==="light")document.documentElement.classList.remove("dark")}catch{}`

// A refresh makes Chrome restore the saved scroll position, and it can do so late, after the page has grown (hydration, previews, fonts). TanStack's router also puts history.scrollRestoration back to "auto" on unload. So on the landing page, keep it at the top for the first moments of a load, until the visitor scrolls or touches the page.
const HOME_PATH = "/"
const HOME_HOLD_MS = 2000
const HOME_HOLD_TICK_MS = 16
const HOME_SCROLL_SCRIPT = `(function(){if(location.pathname!==${JSON.stringify(HOME_PATH)}||location.hash)return;history.scrollRestoration="manual";var stop=false,end=Date.now()+${HOME_HOLD_MS};function release(){stop=true}["wheel","touchstart","keydown","mousedown"].forEach(function(e){addEventListener(e,release,{passive:true,once:true})});var timer=setInterval(function(){if(stop||Date.now()>end){clearInterval(timer);return}if(scrollY>0)scrollTo(0,0)},${HOME_HOLD_TICK_MS})})()`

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
