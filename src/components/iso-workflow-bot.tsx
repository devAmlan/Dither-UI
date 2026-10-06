import { useEffect, useState, type KeyboardEvent } from "react"
import { makeIso, shift } from "@/lib/iso"
import { useFlash } from "@/lib/use-flash"
import { Box, FigureFrame } from "@/components/iso-parts"

const iso = makeIso(187, 81)
const StepMs = 900
const StartMs = 600
const HoldMs = 1800
const StationGap = 100
const RunKeys: readonly string[] = [" ", "Enter"]
const STATIONS = ["parse", "review", "send"]
const RunId = "run"

export function IsoWorkflowBot() {
  const [done, setDone] = useState(0)
  const [started, setStarted] = useState(false)
  const [flashed, flash] = useFlash()
  const running = started && done < STATIONS.length

  // Autoplay: step through the stations, hold on the finished state, then loop.
  useEffect(() => {
    const id = window.setTimeout(
      () => {
        if (running) return setDone((d) => d + 1)
        setDone(0)
        setStarted(true)
      },
      running ? StepMs : started ? HoldMs : StartMs,
    )
    return () => window.clearTimeout(id)
  }, [running, done, started])

  const run = () => {
    flash(RunId)
    if (running) return
    setDone(0)
    setStarted(true)
  }

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    if (!RunKeys.includes(e.key)) return
    e.preventDefault()
    run()
  }

  const finished = started && !running
  const readout = running ? `running · ${STATIONS[done]}` : finished ? `done · ${STATIONS.length}/${STATIONS.length} tasks` : "idle"
  const tokenAt = Math.min(done, STATIONS.length - 1)

  return (
    <FigureFrame fig={8} name="Workflow bot" readout={readout}>
      <svg
        viewBox="0 0 520 360"
        role="img"
        tabIndex={0}
        aria-label="A small robot oversees three workflow stations. Click run, or press space, to move a task through them."
        className="h-auto w-full select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onKeyDown={onKeyDown}
      >
        <Box iso={iso} x={0} y={0} z={-8} w={320} d={150} h={8} />
        <Box iso={iso} x={0} y={0} z={0} w={320} d={14} h={44} r={4} />
        <g transform={iso.front(0, 14, 44)}>
          {STATIONS.map((name, i) => (
            <g key={name}>
              <circle className={`iso-lamp ${i < done ? "on" : ""}`} cx={50 + i * StationGap} cy={22} r={7} />
              <text className="iso-text" x={50 + i * StationGap} y={38} fontSize={7} textAnchor="middle" style={{ opacity: i < done ? 0 : 1 }}>
                {i + 1}
              </text>
              <text className="iso-text" x={50 + i * StationGap} y={26} fontSize={10} textAnchor="middle" style={{ opacity: i < done ? 1 : 0, fill: "var(--background)" }}>
                ✓
              </text>
            </g>
          ))}
        </g>
        <g className={`iso-bob ${running ? "on" : ""}`}>
          <Box iso={iso} x={150} y={22} z={0} w={24} d={24} h={30} r={3} />
          <Box iso={iso} x={153} y={25} z={30} w={18} d={18} h={14} r={3} />
          <g transform={iso.front(153, 43, 44)}>
            <rect className="iso-lamp on" x={4} y={4} width={3} height={4} />
            <rect className="iso-lamp on" x={11} y={4} width={3} height={4} />
          </g>
        </g>
        {STATIONS.map((name, i) => (
          <g key={name}>
            <Box iso={iso} x={20 + i * StationGap} y={56} z={0} w={60} d={60} h={16} r={4} />
            <g transform={iso.top(20 + i * StationGap, 56, 16)}>
              <text className="iso-text" x={30} y={52} fontSize={10} textAnchor="middle">
                {name}
              </text>
            </g>
          </g>
        ))}
        <g className="iso-token" style={{ transform: shift(tokenAt * StationGap, 0, 0) }}>
          <Box iso={iso} x={38} y={70} z={16} w={24} d={24} h={10} r={2} />
        </g>
        <g className={`iso-press ${flashed === RunId ? "down" : ""}`} onClick={run}>
          <Box iso={iso} x={140} y={124} z={0} w={40} d={20} h={8} r={4} />
          <g transform={iso.top(140, 124, 8)}>
            <text className="iso-text" x={20} y={14} fontSize={10} textAnchor="middle">
              RUN
            </text>
          </g>
        </g>
      </svg>
    </FigureFrame>
  )
}
