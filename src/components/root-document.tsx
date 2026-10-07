import type * as React from 'react'
import { MotionConfig } from 'framer-motion'
import { HeadContent, Outlet, Scripts } from '@tanstack/react-router'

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
  return (
    <MotionConfig reducedMotion="user">
      <Outlet />
    </MotionConfig>
  )
}
