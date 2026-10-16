import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { DitherAvatarPage } from '@/pages/components/ditherui/dither-avatar'

export const Route = createFileRoute('/docs/components/dither-avatar')({ head: () => buildComponentHead('dither-avatar'), component: DitherAvatarPage })
