import { createFileRoute } from '@tanstack/react-router'
import { ImageGenerationPage } from '@/pages/components/image-generation'

export const Route = createFileRoute('/docs/components/image-generation')({ component: ImageGenerationPage })
