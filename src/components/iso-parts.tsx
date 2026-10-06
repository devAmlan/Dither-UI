import type { ReactNode } from "react"
import type { Iso } from "@/lib/iso"

type BoxProps = {
  iso: Iso
  x: number
  y: number
  z: number
  w: number
  d: number
  h: number
  r?: number
}

// A box is its three visible faces: right side, left front, top.
export function Box({ iso, x, y, z, w, d, h, r = 0 }: BoxProps) {
  const rs = Math.min(r, h / 4)
  return (
    <>
      <g transform={iso.side(x + w, y + d, z + h)}>
        <rect className="iso-face" width={d} height={h} rx={rs} />
      </g>
      <g transform={iso.front(x, y + d, z + h)}>
        <rect className="iso-face" width={w} height={h} rx={rs} />
      </g>
      <g transform={iso.top(x, y, z + h)}>
        <rect className="iso-face top" width={w} height={d} rx={r} />
      </g>
    </>
  )
}

type FigureFrameProps = {
  fig: number
  name: string
  hint?: string
  readout: string
  children: ReactNode
}

export function FigureFrame({ fig, name, hint, readout, children }: FigureFrameProps) {
  return (
    <figure className="flex flex-col gap-2 rounded-2xl border bg-card p-5 font-mono text-[13px] tracking-widest">
      <div className="flex flex-wrap justify-between gap-x-4">
        <span>Fig {fig}</span>
        <span className="uppercase text-muted-foreground">{name}</span>
      </div>
      {children}
      <div className="flex flex-wrap justify-between gap-x-4">
        {hint && <span className="uppercase text-muted-foreground">{hint}</span>}
        <span className="ml-auto">{readout}</span>
      </div>
    </figure>
  )
}
