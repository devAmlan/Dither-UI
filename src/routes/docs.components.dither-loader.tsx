import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { DitherLoaderPage } from '@/pages/components/ditherui/dither-loader'

export const Route = createFileRoute('/docs/components/dither-loader')({ head: () => buildComponentHead('dither-loader'), component: DitherLoaderPage })
