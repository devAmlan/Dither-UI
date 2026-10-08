import { createFileRoute } from '@tanstack/react-router'
import { CalendarPage } from '@/pages/components/ditherui/calendar'

export const Route = createFileRoute('/docs/components/calendar')({ component: CalendarPage })
