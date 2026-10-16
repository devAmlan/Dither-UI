import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { DitherVoiceOrb, type VoiceColor } from "@/components/ditherui/dither-voice-orb"
import voiceOrbCode from "@/components/ditherui/dither-voice-orb.tsx?raw"
import { useVoiceDemo } from "@/lib/use-voice-demo"

const voiceOrbUsageCode = `import { DitherVoiceOrb } from "@/components/ditherui/dither-voice-orb"

export function Example({ listening, micLevel }: { listening: boolean; micLevel: number }) {
  return <DitherVoiceOrb state={listening ? "listening" : "idle"} level={micLevel} color="indigo" />
}`

const voiceOrbProps = [
  { name: "state", type: '"idle" | "listening" | "thinking" | "speaking"', default: '"idle"' },
  { name: "level", type: "number (0 to 1)", default: "0" },
  { name: "color", type: '"indigo" | "violet" | "emerald" | "sky" | "amber" | "rose"', default: '"indigo"' },
  { name: "size", type: "number", default: "160" },
  { name: "labels", type: "Record<VoiceState, string> | null", default: '{ idle: "Tap to talk", ... }' },
  { name: "onClick", type: "() => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const COLORS: VoiceColor[] = ["indigo", "violet", "emerald", "sky", "amber", "rose"]

function DitherVoiceOrbDemo() {
  const { state, level, advance } = useVoiceDemo()
  return (
    <div className="flex flex-col items-center gap-8 py-6">
      <DitherVoiceOrb state={state} level={level} size={200} onClick={advance} />
      <div className="flex flex-wrap items-center justify-center gap-6">
        {COLORS.map((color) => (
          <DitherVoiceOrb key={color} color={color} state="speaking" level={0.7} size={80} labels={null} tabIndex={-1} />
        ))}
      </div>
    </div>
  )
}

export function DitherVoiceOrbPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dither Voice Orb</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        isNew
        title="Dither Voice Orb"
        description="A globe for voice assistants, drawn in ordered dither: a crisp rim, a pale lower half and a cloudy dark upper half that drifts. Feed it a 0 to 1 voice level and the whole globe swells and shrinks with the sound; idle breathes slowly, thinking holds a steady pulse. The level is eased so a jumpy microphone still reads as one smooth size change, and the label under it rolls between states. Click the globe to cycle through them."
        component="dither-voice-orb"
        code={voiceOrbCode}
        filename="components/ditherui/dither-voice-orb.tsx"
        usageCode={voiceOrbUsageCode}
        props={voiceOrbProps}
        renderPreview={() => <DitherVoiceOrbDemo />}
      />
      <ComponentGuide slug="dither-voice-orb" />
    </div>
  )
}
