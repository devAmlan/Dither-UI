import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { SliderPage } from '@/pages/components/ditherui/slider'

export const Route = createFileRoute('/docs/components/slider')({ head: () => buildComponentHead('slider'), component: SliderPage })
