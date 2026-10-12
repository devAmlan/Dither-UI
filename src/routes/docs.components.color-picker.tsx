import { createFileRoute } from '@tanstack/react-router'
import { ColorPickerPage } from '@/pages/components/ditherui/color-picker'

export const Route = createFileRoute('/docs/components/color-picker')({ component: ColorPickerPage })
