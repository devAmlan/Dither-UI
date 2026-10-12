import * as React from "react"
import { motion } from "framer-motion"
import { Volume2Icon, VolumeXIcon } from "lucide-react"
import { play, setEnabled } from "cuelume"

import { IconTransition } from "@/components/ditherui/motion-icon-transition"

const STORAGE_KEY = "ditherui-sound"
const Off = "off"

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== Off
  } catch {
    return true
  }
}

const getServerSnapshot = () => true

function storeEnabled(next: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, next ? "on" : Off)
  } catch {
    // storage unavailable (private mode): the toggle still works for this session
  }
  listeners.forEach((listener) => listener())
}

function SoundToggle() {
  const enabled = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  React.useEffect(() => {
    setEnabled(enabled)
  }, [enabled])

  const toggle = () => {
    // Enable first so the "on" click is audible; the "off" click is not.
    if (!enabled) {
      setEnabled(true)
      play("toggle")
    }
    storeEnabled(!enabled)
  }

  return (
    <motion.button
      type="button"
      aria-label={enabled ? "Turn sound effects off" : "Turn sound effects on"}
      aria-pressed={enabled}
      onClick={toggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="flex size-9 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <IconTransition
        variant="blur-scale"
        transitionKey={String(enabled)}
        icon={enabled ? <Volume2Icon className="size-4" /> : <VolumeXIcon className="size-4" />}
      />
    </motion.button>
  )
}

export { SoundToggle }
