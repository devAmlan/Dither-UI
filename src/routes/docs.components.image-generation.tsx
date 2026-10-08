import { createFileRoute } from '@tanstack/react-router'
import { ImageGenerationPage } from '@/pages/components/ditherui/image-generation'

export const Route = createFileRoute('/docs/components/image-generation')({ component: ImageGenerationPage })
