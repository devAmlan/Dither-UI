import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ColorPickerPage } from '@/pages/components/ditherui/color-picker'

export const Route = createFileRoute('/docs/components/color-picker')({ head: () => buildComponentHead('color-picker'), component: ColorPickerPage })
