import { ImageIcon, MousePointerClickIcon, PaletteIcon, SlidersHorizontalIcon, TypeIcon, UserRoundIcon, type LucideIcon } from "lucide-react"

export type ToolEntry = {
  to:
    | "/tools/dither-art"
    | "/tools/ascii-halftone"
    | "/tools/spring-easing"
    | "/tools/dither-gradient"
    | "/tools/dither-avatar"
    | "/tools/button-playground"
  title: string
  description: string
  icon: LucideIcon
}

export const Tools: readonly ToolEntry[] = [
  {
    to: "/tools/dither-art",
    title: "Dither Art",
    description: "Turn any image into two-tone dithered pixel art. Four algorithms, custom colors, PNG export.",
    icon: ImageIcon,
  },
  {
    to: "/tools/ascii-halftone",
    title: "Image to ASCII & Halftone",
    description: "Convert an image into ASCII text art or newspaper-style halftone dots. Copy the text or download a PNG.",
    icon: TypeIcon,
  },
  {
    to: "/tools/spring-easing",
    title: "Spring & Easing Visualiser",
    description: "Tune spring stiffness and damping or a cubic-bezier, watch the curve and a live preview, copy the Framer Motion config.",
    icon: SlidersHorizontalIcon,
  },
  {
    to: "/tools/dither-gradient",
    title: "Dither Gradient Generator",
    description: "Pick two colors, a direction and a dither style. Export a PNG or copy the CSS and Tailwind snippet.",
    icon: PaletteIcon,
  },
  {
    to: "/tools/dither-avatar",
    title: "Dither Avatar Maker",
    description: "Type a name or handle and get a unique pixel avatar. Download it as PNG or SVG.",
    icon: UserRoundIcon,
  },
  {
    to: "/tools/button-playground",
    title: "Animated Button Playground",
    description: "Tune a button's color, radius, glow and hover motion, then copy the React and Tailwind code.",
    icon: MousePointerClickIcon,
  },
]
