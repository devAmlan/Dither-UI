import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { PixelBurstPage } from '@/pages/components/ditherui/pixel-burst'

export const Route = createFileRoute('/docs/components/pixel-burst')({ head: () => buildComponentHead('pixel-burst'), component: PixelBurstPage })
