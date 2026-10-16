import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { DitherButtonPage } from '@/pages/components/ditherui/dither-button'

export const Route = createFileRoute('/docs/components/dither-button')({ head: () => buildComponentHead('dither-button'), component: DitherButtonPage })
