import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { TimePickerPage } from '@/pages/components/ditherui/time-picker'

export const Route = createFileRoute('/docs/components/time-picker')({ head: () => buildComponentHead('time-picker'), component: TimePickerPage })
