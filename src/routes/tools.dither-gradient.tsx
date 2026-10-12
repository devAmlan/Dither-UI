import { createFileRoute } from '@tanstack/react-router'
import { DitherGradientPage } from '@/pages/tools/dither-gradient'

export const Route = createFileRoute('/tools/dither-gradient')({ component: DitherGradientPage })
