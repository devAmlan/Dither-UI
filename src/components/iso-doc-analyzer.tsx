import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react"
import { makeIso } from "@/lib/iso"
import { useFlash } from "@/lib/use-flash"
import { Box, FigureFrame } from "@/components/iso-parts"

const iso = makeIso(187, 49)
const ReadMs = 800
const CycleMs = 2800

const Phase = { Idle: "idle", Reading: "reading", Answered: "answered" } as const
type Phase = (typeof Phase)[keyof typeof Phase]

const DOCS = [
  { name: "invoice.pdf", headline: "$4,200", detail: "due Friday", y: 36 },
  { name: "contract.pdf", headline: "1 Mar", detail: "renews", y: 68 },
  { name: "notes.md", headline: "3 tasks", detail: "still open", y: 100 },
]

export function IsoDocAnalyzer() {
  const [doc, setDoc] = useState<number | null>(null)
  const [phase, setPhase] = useState<Phase>(Phase.Idle)
  const [flashed, flash] = useFlash()
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const pick = useCallback((i: number) => {
    flash(String(i))
    setDoc(i)
    setPhase(Phase.Reading)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPhase(Phase.Answered), ReadMs)
  }, [flash])

  // Autoplay: move to the next document; a click restarts the wait.
  useEffect(() => {
    const id = window.setTimeout(() => pick(((doc ?? -1) + 1) % DOCS.length), doc === null ? 600 : CycleMs)
    return () => window.clearTimeout(id)
  }, [doc, pick])

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    const i = Number(e.key) - 1
    if (!Number.isInteger(i) || i < 0 || i >= DOCS.length) return
    e.preventDefault()
    pick(i)
  }

  const current = doc === null ? undefined : DOCS[doc]
  const answered = phase === Phase.Answered
  const readout = current ? `${phase} · ${current.name}` : "idle"

  return (
    <FigureFrame fig={7} name="Document analyzer" readout={readout}>
      <svg
        viewBox="0 0 520 340"
        role="img"
        tabIndex={0}
        aria-label="Three documents feed an AI processor that produces an answer card. Click a document, or press 1, 2 or 3."
        className="h-auto w-full select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onKeyDown={onKeyDown}
      >
        <Box iso={iso} x={0} y={0} z={-8} w={320} d={150} h={8} />
        <g transform={iso.top(0, 0, 0)}>
          {DOCS.map((d, i) => (
            <line
              key={d.name}
              className={`iso-flow ${doc === i && phase === Phase.Reading ? "on" : ""}`}
              x1={80}
              y1={d.y + 14}
              x2={130}
              y2={d.y + 14}
            />
          ))}
          <line className={`iso-flow ${answered ? "on" : ""}`} x1={190} y1={75} x2={236} y2={75} />
        </g>
        {DOCS.map((d, i) => (
          <g
            key={d.name}
            className={`iso-press ${flashed === String(i) ? "down" : ""}`}
            onClick={() => pick(i)}
          >
            <Box iso={iso} x={10} y={d.y} z={0} w={70} d={28} h={4} r={2} />
            <g transform={iso.top(10, d.y, 4)}>
              {[8, 14, 20].map((ly) => (
                <line key={ly} className="iso-detail" x1={8} y1={ly} x2={62} y2={ly} />
              ))}
              <rect className={`iso-hl ${doc === i ? "on" : ""}`} x={8} y={11} width={34} height={6} />
            </g>
          </g>
        ))}
        <Box iso={iso} x={130} y={30} z={0} w={60} d={90} h={24} r={6} />
        <Box iso={iso} x={145} y={55} z={24} w={30} d={40} h={6} r={2} />
        <g transform={iso.top(145, 55, 30)}>
          <text className={phase === Phase.Idle ? "iso-text" : "iso-live"} x={15} y={26} fontSize={14} textAnchor="middle">
            AI
          </text>
        </g>
        <Box iso={iso} x={236} y={72} z={0} w={80} d={6} h={56} r={3} />
        <g transform={iso.front(236, 78, 56)}>
          <text className="iso-text" x={40} y={32} fontSize={16} textAnchor="middle" style={{ opacity: answered ? 0 : 1 }}>
            —
          </text>
          <g className={`iso-fade ${answered ? "on" : ""}`}>
            <text className="iso-live" x={40} y={28} fontSize={16} textAnchor="middle">
              {current?.headline}
            </text>
            <text className="iso-text" x={40} y={44} fontSize={9} textAnchor="middle">
              {current?.detail}
            </text>
          </g>
        </g>
      </svg>
    </FigureFrame>
  )
}
