import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ImageGenerationPage } from '@/pages/components/ditherui/image-generation'

export const Route = createFileRoute('/docs/components/image-generation')({ head: () => buildComponentHead('image-generation'), component: ImageGenerationPage })
