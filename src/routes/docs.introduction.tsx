import { createFileRoute } from '@tanstack/react-router'
import { IntroductionPage } from '@/pages/docs-introduction'

export const Route = createFileRoute('/docs/introduction')({ component: IntroductionPage })
