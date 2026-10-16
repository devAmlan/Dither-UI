import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { CalendarPage } from '@/pages/components/ditherui/calendar'

export const Route = createFileRoute('/docs/components/calendar')({ head: () => buildComponentHead('calendar'), component: CalendarPage })
