import * as React from "react"
import { motion } from "framer-motion"
import { MoonIcon, SunIcon } from "lucide-react"

import { IconTransition } from "@/components/ditherui/motion-icon-transition"

const Theme = { Light: "light", Dark: "dark" } as const
type Theme = (typeof Theme)[keyof typeof Theme]

const STORAGE_KEY = "ditherui-theme"

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// The no-flash script in the root document has already applied a stored light theme to <html> before this runs.
const getSnapshot = (): Theme => (document.documentElement.classList.contains("dark") ? Theme.Dark : Theme.Light)
const getServerSnapshot = (): Theme => Theme.Dark

const NO_TRANSITIONS_CSS = "*,*::before,*::after{transition:none!important}"

function applyTheme(next: Theme) {
  // Suspend every transition for the swap so colors change at once instead of smearing.
  const style = document.createElement("style")
  style.textContent = NO_TRANSITIONS_CSS
  document.head.appendChild(style)
  document.documentElement.classList.toggle("dark", next === Theme.Dark)
  void getComputedStyle(document.documentElement).color
  requestAnimationFrame(() => style.remove())
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // storage unavailable (private mode): the toggle still works for this session
  }
  listeners.forEach((listener) => listener())
}

function ThemeToggle() {
  const theme = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const isDark = theme === Theme.Dark

  return (
    <motion.button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => applyTheme(isDark ? Theme.Light : Theme.Dark)}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92, rotate: 15 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="flex size-9 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <IconTransition
        variant="blur-scale"
        transitionKey={theme}
        icon={isDark ? <MoonIcon className="size-4" /> : <SunIcon className="size-4" />}
      />
    </motion.button>
  )
}

export { ThemeToggle }
