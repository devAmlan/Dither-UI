import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { DitherVoiceOrbPage } from '@/pages/components/ditherui/dither-voice-orb'

export const Route = createFileRoute('/docs/components/dither-voice-orb')({ head: () => buildComponentHead('dither-voice-orb'), component: DitherVoiceOrbPage })
