import { createFileRoute } from '@tanstack/react-router'
import { DitherArtPage } from '@/pages/tools/dither-art'

export const Route = createFileRoute('/tools/dither-art')({ component: DitherArtPage })
