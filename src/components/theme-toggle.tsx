import * as React from "react"
import { motion } from "framer-motion"
import { MoonIcon, SunIcon } from "lucide-react"

import { IconTransition } from "@/components/motion-icon-transition"

const Theme = { Light: "light", Dark: "dark" } as const
type Theme = (typeof Theme)[keyof typeof Theme]

const STORAGE_KEY = "ditherui-theme"

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === Theme.Light || stored === Theme.Dark ? stored : null
  } catch {
    return null
  }
}

function ThemeToggle() {
  const [theme, setTheme] = React.useState<Theme>(
    () => readStoredTheme() ?? (document.documentElement.classList.contains("dark") ? Theme.Dark : Theme.Light)
  )

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === Theme.Dark)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // storage unavailable (private mode): the toggle still works for this session
    }
  }, [theme])

  const isDark = theme === Theme.Dark

  return (
    <motion.button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? Theme.Light : Theme.Dark)}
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
