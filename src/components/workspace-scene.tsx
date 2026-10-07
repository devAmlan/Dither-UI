import { AnimatePresence, motion } from "framer-motion"

import { makeIso } from "@/lib/iso"
import { Box } from "@/components/iso-parts"

const iso = makeIso(165, 112)

const TOWER = { x: 40, y: 30, w: 160, d: 100 } as const
const FLOOR_H = 44
const SLAB = { w: 240, d: 160 } as const
const WINDOWS_FRONT = [16, 52, 88, 124]
const WINDOWS_SIDE = [14, 44, 74]
const NAME_CHARS = 16
const LINE_CHARS = 26

const spring = { type: "spring", stiffness: 260, damping: 22 } as const

export type WorkspaceSceneProps = {
  name: string
  description: string
  teamType: string
  nameValid: boolean
  created: boolean
}

type FloorProps = { index: number; filled: boolean; label: string; placeholder: string }

function Floor({ index, filled, label, placeholder }: FloorProps) {
  const z = index * FLOOR_H
  return (
    <>
      <AnimatePresence initial={false}>
        {filled ? (
          <motion.g
            key="floor"
            initial={{ y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={spring}
          >
            <Box iso={iso} x={TOWER.x} y={TOWER.y} z={z} w={TOWER.w} d={TOWER.d} h={FLOOR_H} />
            <g transform={iso.front(TOWER.x, TOWER.y + TOWER.d, z + FLOOR_H)}>
              <text className="iso-live" x={12} y={16} fontSize={11}>
                {label}
              </text>
              {WINDOWS_FRONT.map((wx) => (
                <rect key={wx} className="iso-detail" x={wx} y={24} width={26} height={12} rx={2} />
              ))}
            </g>
            <g transform={iso.side(TOWER.x + TOWER.w, TOWER.y + TOWER.d, z + FLOOR_H)}>
              {WINDOWS_SIDE.map((wx) => (
                <rect key={wx} className="iso-detail" x={wx} y={16} width={20} height={14} rx={2} />
              ))}
            </g>
          </motion.g>
        ) : (
          <motion.g key="ghost" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <g transform={iso.top(TOWER.x, TOWER.y, z + FLOOR_H)}>
              <rect className="iso-detail" width={TOWER.w} height={TOWER.d} strokeDasharray="4 4" />
            </g>
            <g transform={iso.front(TOWER.x, TOWER.y + TOWER.d, z + FLOOR_H)}>
              <text className="iso-text" x={12} y={16} fontSize={10}>
                {placeholder}
              </text>
            </g>
          </motion.g>
        )}
      </AnimatePresence>
    </>
  )
}

// Isometric tower that gains a floor for each part of the workspace you fill in.
export function WorkspaceScene({ name, description, teamType, nameValid, created }: WorkspaceSceneProps) {
  const hasDescription = nameValid && description.trim() !== ""
  const hasTeam = hasDescription && teamType !== ""
  const roofZ = FLOOR_H * 3

  return (
    <svg viewBox="0 0 400 330" role="img" aria-label="Isometric workspace tower that grows as you fill in the form" className="h-auto w-full select-none">
      <Box iso={iso} x={0} y={0} z={-8} w={SLAB.w} d={SLAB.d} h={8} />
      <motion.g animate={{ opacity: created ? 1 : 0 }} transition={{ duration: 0.5 }}>
        <g transform={iso.top(TOWER.x - 10, TOWER.y - 10, 0)}>
          <ellipse className="iso-glow on" cx={(TOWER.w + 20) / 2} cy={(TOWER.d + 20) / 2} rx={110} ry={80} />
        </g>
      </motion.g>

      <Floor index={0} filled={nameValid} label={name.trim().slice(0, NAME_CHARS) || "yourteam"} placeholder="Name" />
      <Floor index={1} filled={hasDescription} label={description.trim().slice(0, LINE_CHARS)} placeholder="Description" />
      <Floor index={2} filled={hasTeam} label={`${teamType.toUpperCase()} TEAM`} placeholder="Team type" />

      <AnimatePresence>
        {created && (
          <motion.g initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={spring}>
            <Box iso={iso} x={116} y={72} z={roofZ} w={8} d={8} h={26} />
            <g className="[&_.iso-face]:fill-chart-1!">
              <Box iso={iso} x={112} y={68} z={roofZ + 26} w={16} d={16} h={8} r={2} />
            </g>
          </motion.g>
        )}
      </AnimatePresence>

      <Box iso={iso} x={212} y={110} z={0} w={20} d={30} h={10} r={2} />
      <Box iso={iso} x={14} y={140} z={0} w={24} d={12} h={8} r={2} />
    </svg>
  )
}
