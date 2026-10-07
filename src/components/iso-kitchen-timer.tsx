import { play } from "cuelume"
import { useEffect, useReducer, type KeyboardEvent } from "react"
import { makeIso } from "@/lib/iso"
import { useFlash } from "@/lib/use-flash"
import { Box, FigureFrame } from "@/components/iso-parts"

const iso = makeIso(193, 143)
const MaxSeconds = 99 * 60 + 59

const TimerButtonId = { Plus1: "+1", Plus5: "+5", Plus10: "+10", Start: "start", Reset: "reset" } as const
type TimerButtonId = (typeof TimerButtonId)[keyof typeof TimerButtonId]

const Buttons: { id: TimerButtonId; label: string; key: string }[] = [
  { id: TimerButtonId.Plus1, label: "+1", key: "1" },
  { id: TimerButtonId.Plus5, label: "+5", key: "5" },
  { id: TimerButtonId.Plus10, label: "+10", key: "0" },
  { id: TimerButtonId.Start, label: "▶/❚❚", key: " " },
  { id: TimerButtonId.Reset, label: "C", key: "r" },
]

type TimerState = { secs: number; running: boolean; finished: boolean }
type TimerAction = { type: "add"; minutes: number } | { type: "toggle" } | { type: "reset" } | { type: "tick" }

const initialState: TimerState = { secs: 0, running: false, finished: false }

function reduce(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case "add":
      return { ...state, secs: Math.min(MaxSeconds, state.secs + action.minutes * 60), finished: false }
    case "toggle":
      return state.secs === 0 ? state : { ...state, running: !state.running }
    case "reset":
      return initialState
    case "tick":
      return state.secs <= 1 ? { secs: 0, running: false, finished: true } : { ...state, secs: state.secs - 1 }
  }
}

function formatTime(secs: number) {
  const mm = String(Math.floor(secs / 60)).padStart(2, "0")
  const ss = String(secs % 60).padStart(2, "0")
  return `${mm}:${ss}`
}

function toAction(id: TimerButtonId): TimerAction {
  switch (id) {
    case TimerButtonId.Plus1: return { type: "add", minutes: 1 }
    case TimerButtonId.Plus5: return { type: "add", minutes: 5 }
    case TimerButtonId.Plus10: return { type: "add", minutes: 10 }
    case TimerButtonId.Start: return { type: "toggle" }
    case TimerButtonId.Reset: return { type: "reset" }
  }
}

export function IsoKitchenTimer() {
  const [state, dispatch] = useReducer(reduce, initialState)
  const [flashed, flash] = useFlash()

  useEffect(() => {
    if (!state.running) return
    const id = window.setInterval(() => dispatch({ type: "tick" }), 1000)
    return () => window.clearInterval(id)
  }, [state.running])

  const press = (id: TimerButtonId) => {
    play("tap")
    flash(id)
    dispatch(toAction(id))
  }

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    const button = Buttons.find((b) => b.key === e.key.toLowerCase())
    if (!button || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault()
    press(button.id)
  }

  const time = formatTime(state.secs)
  const status = state.finished ? "done" : state.running ? "running" : "set"

  return (
    <FigureFrame
      fig={5}
      name="Kitchen timer"
      hint="Press +1 +5 +10, then start"
      readout={`${status} · ${time}`}
    >
      <svg
        viewBox="0 0 480 380"
        role="img"
        tabIndex={0}
        aria-label="Kitchen timer. Press the minute buttons or keys 1, 5, 0 to add minutes, space to start or pause, R to reset."
        className="h-auto w-full touch-none select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onKeyDown={onKeyDown}
      >
        <Box iso={iso} x={0} y={0} z={0} w={260} d={150} h={40} r={8} />
        <Box iso={iso} x={0} y={0} z={40} w={260} d={46} h={70} r={6} />
        <g transform={iso.front(0, 46, 110)}>
          <rect className="iso-face iso-glass" x={14} y={10} width={232} height={50} rx={6} />
          <text
            className={`iso-live text-[34px] ${state.finished ? "iso-blink" : ""}`}
            x={130}
            y={46}
            textAnchor="middle"
          >
            {time}
          </text>
        </g>
        <g transform={iso.side(260, 150, 40)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} className="iso-detail" x1={30 + i * 18} y1={10} x2={30 + i * 18} y2={30} />
          ))}
        </g>
        {Buttons.map((b, i) => {
          const x = 16 + i * 47.5
          return (
            <g
              key={b.id}
              className={`iso-press ${flashed === b.id ? "down" : ""}`}
              onClick={() => press(b.id)}
            >
              <Box iso={iso} x={x} y={92} z={40} w={38} d={40} h={8} r={4} />
              <g transform={iso.top(x, 92, 48)}>
                <text className="iso-text text-[11px]" x={19} y={24} textAnchor="middle">
                  {b.label}
                </text>
              </g>
            </g>
          )
        })}
      </svg>
    </FigureFrame>
  )
}
