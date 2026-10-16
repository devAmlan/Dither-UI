import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { DatePickerPage } from '@/pages/components/ditherui/date-picker'

export const Route = createFileRoute('/docs/components/date-picker')({ head: () => buildComponentHead('date-picker'), component: DatePickerPage })
