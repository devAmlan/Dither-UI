import { useCallback, useEffect, useState, type KeyboardEvent } from "react"
import { makeIso } from "@/lib/iso"
import { useFlash } from "@/lib/use-flash"
import { Box, FigureFrame } from "@/components/iso-parts"

const iso = makeIso(186, 139)
const DialCx = 190
const DialCy = 76
const DialR = 40
const BarBase = 92
const BarMax = 64
const CycleMs = 2600

const SIGNALS = [
  { id: "growth", bars: [3, 4, 5, 7, 9], angle: -50, action: "Scale ads" },
  { id: "churn", bars: [3, 4, 6, 8, 9], angle: 0, action: "Call at-risk" },
  { id: "cost", bars: [8, 7, 6, 5, 4], angle: 50, action: "Cut spend" },
]

const dotAt = (angle: number) => {
  const rad = (angle * Math.PI) / 180
  return [DialCx + DialR * Math.sin(rad), DialCy - DialR * Math.cos(rad)] as const
}

export function IsoDecisionDial() {
  const [index, setIndex] = useState(0)
  const [flashed, flash] = useFlash()
  const current = SIGNALS[index]

  const pick = useCallback((i: number) => {
    flash(String(i))
    setIndex(i)
  }, [flash])

  // Autoplay: move to the next signal; a click restarts the wait.
  useEffect(() => {
    const id = window.setTimeout(() => pick((index + 1) % SIGNALS.length), CycleMs)
    return () => window.clearTimeout(id)
  }, [index, pick])

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    const i = Number(e.key) - 1
    if (!Number.isInteger(i) || i < 0 || i >= SIGNALS.length) return
    e.preventDefault()
    pick(i)
  }

  return (
    <FigureFrame
      fig={9}
      name="Decision dashboard"
      readout={`${current.id} · ${current.action.toLowerCase()}`}
    >
      <svg
        viewBox="0 0 520 400"
        role="img"
        tabIndex={0}
        aria-label="A dashboard with a bar chart and a decision dial. Click a signal, or press 1, 2 or 3, to move the dial to a recommended action."
        className="h-auto w-full select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onKeyDown={onKeyDown}
      >
        <Box iso={iso} x={0} y={0} z={-8} w={300} d={130} h={8} />
        <g transform={iso.top(0, 0, 0)}>
          {SIGNALS.map((s, i) => (
            <line key={s.id} className={`iso-flow ${i === index ? "on" : ""}`} x1={85 + i * 70} y1={70} x2={85 + i * 70} y2={16} />
          ))}
        </g>
        <Box iso={iso} x={20} y={0} z={0} w={260} d={14} h={110} r={4} />
        <g transform={iso.front(20, 14, 110)}>
          <text className="iso-text" x={16} y={16} fontSize={8}>
            {current.id.toUpperCase()} · 5 WKS
          </text>
          {current.bars.map((v, i) => (
            <rect
              key={i}
              className="iso-bar"
              x={16 + i * 22}
              y={BarBase - BarMax}
              width={14}
              height={BarMax}
              style={{ transformOrigin: `0px ${BarBase}px`, transform: `scaleY(${v / 10})` }}
            />
          ))}
          <line className="iso-detail" x1={12} y1={BarBase} x2={124} y2={BarBase} />
          <path className="iso-detail" d={`M${DialCx - DialR} ${DialCy} A${DialR} ${DialR} 0 0 1 ${DialCx + DialR} ${DialCy}`} />
          {SIGNALS.map((s, i) => {
            const [dx, dy] = dotAt(s.angle)
            return <circle key={s.id} className={`iso-lamp ${i === index ? "on" : ""}`} cx={dx} cy={dy} r={3.5} />
          })}
          <line
            className="iso-needle"
            x1={DialCx}
            y1={DialCy}
            x2={DialCx}
            y2={DialCy - 30}
            style={{ transformOrigin: `${DialCx}px ${DialCy}px`, transform: `rotate(${current.angle}deg)` }}
          />
          <circle className="iso-lamp on" cx={DialCx} cy={DialCy} r={3} />
          <text className="iso-live" x={DialCx} y={98} fontSize={10} textAnchor="middle">
            {current.action}
          </text>
        </g>
        {SIGNALS.map((s, i) => (
          <g key={s.id} className={`iso-press ${flashed === String(i) ? "down" : ""}`} onClick={() => pick(i)}>
            <Box iso={iso} x={60 + i * 70} y={70} z={0} w={50} d={30} h={8} r={4} />
            <g transform={iso.top(60 + i * 70, 70, 8)}>
              <text className={i === index ? "iso-live" : "iso-text"} x={25} y={19} fontSize={9} textAnchor="middle">
                {s.id}
              </text>
            </g>
          </g>
        ))}
      </svg>
    </FigureFrame>
  )
}
