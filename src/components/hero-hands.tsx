import * as React from "react"

import { cn } from "@/lib/utils"
import { HandPaths } from "@/components/hero-hands-paths"

const VIEW_WIDTH = 1600
const VIEW_HEIGHT = 533
const PAPER = "#E8ECF2"
const DARK_INK = "#C92F72"
const MAUVE = "#9B4D79"

export type HeroHandsProps = {
  className?: string
  /** Main ink colour. */
  primaryColor?: string
  backgroundColor?: string
  /** 0–2 scale for halftone, hatching and grain strength. 1 matches the reference. */
  intensity?: number
  /** Adds a barely perceptible shimmer to the grain and halftone. The hands never move. */
  animated?: boolean
  /** Skips the backdrop rect and keeps grain on the hands only, so the artwork can sit over any surface. */
  transparentBackground?: boolean
}

// Tone ramp, darkest to lightest: each entry is a flat fill plus a halftone dot screen in the next-darker ink.
function buildTones(primary: string, background: string) {
  const mix = (a: string, pct: number, b: string) => `color-mix(in srgb, ${a} ${pct}%, ${b})`
  return [
    { id: "shadow", d: HandPaths.shadow, fill: mix(DARK_INK, 62, background), dot: mix(MAUVE, 40, background), radius: 1.7, step: 6 },
    { id: "midShadow", d: HandPaths.midShadow, fill: mix(DARK_INK, 90, primary), dot: mix(DARK_INK, 55, background), radius: 1.5, step: 6 },
    { id: "mid", d: HandPaths.mid, fill: primary, dot: DARK_INK, radius: 1.3, step: 5.5 },
    { id: "light", d: HandPaths.light, fill: mix(primary, 55, PAPER), dot: primary, radius: 1.1, step: 5 },
  ] as const
}

function HeroHands({
  className,
  primaryColor = "#FF5C9A",
  backgroundColor = "#0B0F17",
  intensity = 1,
  animated = false,
  transparentBackground = false,
}: HeroHandsProps) {
  const uid = React.useId().replace(/:/g, "")
  const id = (name: string) => `${name}-${uid}`
  const ref = (name: string) => `url(#${id(name)})`
  const strength = Math.min(Math.max(intensity, 0), 2)
  const tones = buildTones(primaryColor, backgroundColor)

  return (
    <svg
      data-slot="hero-hands"
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={cn("block", className)}
    >
      <defs>
        {/* Halftone screens: one per tone, each at its own angle so the dots never read as a single grid. */}
        {tones.map((tone, index) => (
          <pattern
            key={tone.id}
            id={id(`dots-${tone.id}`)}
            width={tone.step}
            height={tone.step}
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${15 + index * 17})`}
          >
            <circle cx={tone.step / 2} cy={tone.step / 2} r={tone.radius * Math.min(strength, 1.4)} fill={tone.dot} />
            {animated && (
              <animateTransform attributeName="patternTransform" type="translate" additive="sum" values="0 0;0.7 0.4;0 0" dur={`${8 + index * 2}s`} repeatCount="indefinite" />
            )}
          </pattern>
        ))}
        <pattern id={id("stipple")} width="23" height="19" patternUnits="userSpaceOnUse">
          {[[3, 4], [11, 2], [18, 7], [7, 11], [15, 14], [2, 17], [21, 17]].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.8" fill={PAPER} />
          ))}
        </pattern>

        {/* Cross-hatching at +30° and -30°; only the deepest shadow region shows through. */}
        <pattern id={id("hatch-a")} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={backgroundColor} strokeWidth="1.1" />
        </pattern>
        <pattern id={id("hatch-b")} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={DARK_INK} strokeWidth="0.9" />
        </pattern>

        {/* Print imperfections: edge wobble, ink speckle and grain. */}
        <filter id={id("wobble")} x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" />
        </filter>
        <filter id={id("speckle")} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="9" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.043  0 0 0 0 0.059  0 0 0 0 0.09  0 0 0 -9 4.7" />
        </filter>
        <filter id={id("grain")} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="1" seed="2" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.91  0 0 0 0 0.93  0 0 0 0 0.95  0 0 0 0.5 -0.2" />
        </filter>
        <clipPath id={id("clip")}>
          <path d={HandPaths.silhouette} clipRule="evenodd" />
        </clipPath>
      </defs>

      {!transparentBackground && (
        <g id="background">
          <rect width={VIEW_WIDTH} height={VIEW_HEIGHT} fill={backgroundColor} />
        </g>
      )}

      <g id="hands" filter={ref("wobble")}>
        <path d={HandPaths.silhouette} fillRule="evenodd" fill={tones[0].fill} />

        <g clipPath={ref("clip")}>
          <g id="hatching" opacity={0.7 * Math.min(strength, 1.2)}>
            <path d={HandPaths.silhouette} fillRule="evenodd" fill={ref("hatch-a")} />
            <path d={HandPaths.silhouette} fillRule="evenodd" fill={ref("hatch-b")} opacity={0.7} />
          </g>

          <g id="halftone">
            {tones.map((tone) => (
              <g key={tone.id}>
                <path d={tone.d} fillRule="evenodd" fill={tone.fill} />
                <path d={tone.d} fillRule="evenodd" fill={ref(`dots-${tone.id}`)} />
              </g>
            ))}
            <path d={HandPaths.light} fillRule="evenodd" fill={ref("stipple")} opacity={0.5 * strength} />
          </g>

          <g id="engraving">
            <path d={HandPaths.creases} fillRule="evenodd" fill={backgroundColor} opacity={0.65 * Math.min(strength, 1.2)} />
          </g>

          <g id="highlights">
            <path d={HandPaths.light} fillRule="evenodd" fill="none" stroke={PAPER} strokeOpacity={0.35} strokeWidth="1" />
          </g>
        </g>
      </g>

      <g id="texture" clipPath={transparentBackground ? ref("clip") : undefined}>
        <rect width={VIEW_WIDTH} height={VIEW_HEIGHT} filter={ref("speckle")} opacity={0.2 * strength} />
        <rect width={VIEW_WIDTH} height={VIEW_HEIGHT} filter={ref("grain")} opacity={0.3 * strength}>
          {animated && (
            <animate attributeName="opacity" values={`${0.26 * strength};${0.36 * strength};${0.26 * strength}`} dur="6s" repeatCount="indefinite" />
          )}
        </rect>
      </g>
    </svg>
  )
}

export { HeroHands }
