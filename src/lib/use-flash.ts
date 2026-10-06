import { useCallback, useEffect, useRef, useState } from "react"

const FlashMs = 110

// Marks one id as "pressed" briefly so a part can visually depress.
export function useFlash() {
  const [flashed, setFlashed] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const flash = useCallback((id: string) => {
    window.clearTimeout(timer.current)
    setFlashed(id)
    timer.current = window.setTimeout(() => setFlashed(null), FlashMs)
  }, [])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  return [flashed, flash] as const
}
