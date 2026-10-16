import * as React from "react"

import type { VoiceState } from "@/components/ditherui/dither-voice-orb"

const TICK_MS = 700
const ORDER: VoiceState[] = ["idle", "listening", "thinking", "speaking"]
const LEVEL_STATES: VoiceState[] = ["listening", "speaking"]

/** Next state in the demo loop. */
export function getNextVoiceState(state: VoiceState): VoiceState {
  return ORDER[(ORDER.indexOf(state) + 1) % ORDER.length]
}

/** Demo-only: cycles states on `advance` and fakes a voice level while listening or speaking. */
export function useVoiceDemo(initial: VoiceState = "idle") {
  const [state, setState] = React.useState<VoiceState>(initial)
  const [level, setLevel] = React.useState(0)
  const active = LEVEL_STATES.includes(state)

  React.useEffect(() => {
    if (!active) return
    const id = setInterval(() => setLevel(0.25 + Math.random() * 0.7), TICK_MS)
    return () => clearInterval(id)
  }, [active])

  const advance = React.useCallback(() => setState(getNextVoiceState), [])
  return { state, level: active ? level : 0, advance }
}
