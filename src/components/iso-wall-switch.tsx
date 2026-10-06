import { play } from "cuelume"
import { useState, type KeyboardEvent } from "react"
import { makeIso } from "@/lib/iso"
import { Box, FigureFrame } from "@/components/iso-parts"

const iso = makeIso(186, 194)
const ToggleKeys: readonly string[] = [" ", "Enter"]

export function IsoWallSwitch() {
  const [on, setOn] = useState(false)

  const flip = () => {
    play("toggle")
    setOn((v) => !v)
  }

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    if (!ToggleKeys.includes(e.key)) return
    e.preventDefault()
    flip()
  }

  return (
    <FigureFrame
      fig={6}
      name="Wall light switch"
      hint="Flip the switch"
      readout={on ? "on · lamp lit" : "off · lamp dark"}
    >
      <svg
        viewBox="0 0 520 460"
        role="img"
        tabIndex={0}
        aria-label="Wall light switch and lamp. Click the switch, or press space, to turn the lamp on and off."
        className="h-auto w-full select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onKeyDown={onKeyDown}
      >
        <Box iso={iso} x={0} y={0} z={-8} w={300} d={130} h={8} />
        <Box iso={iso} x={0} y={0} z={0} w={300} d={20} h={150} />
        <g transform={iso.front(0, 20, 150)}>
          <ellipse className={`iso-glow ${on ? "on" : ""}`} cx={220} cy={84} rx={80} ry={64} />
          <text className={on ? "iso-live" : "iso-text"} x={52} y={40} fontSize={10} textAnchor="middle">
            {on ? "ON" : "OFF"}
          </text>
        </g>
        <Box iso={iso} x={32} y={20} z={55} w={40} d={4} h={70} r={4} />
        <g
          className={`iso-rocker ${on ? "on" : ""}`}
          onClick={flip}
        >
          <Box iso={iso} x={39} y={24} z={61} w={26} d={7} h={28} r={3} />
        </g>
        <Box iso={iso} x={190} y={50} z={0} w={60} d={60} h={6} r={2} />
        <Box iso={iso} x={212} y={72} z={6} w={16} d={16} h={40} />
        <g className={on ? "iso-lit" : ""}>
          <Box iso={iso} x={190} y={50} z={46} w={60} d={60} h={40} r={6} />
        </g>
      </svg>
    </FigureFrame>
  )
}
