import { createFileRoute } from '@tanstack/react-router'
import { CalendarPage } from '@/pages/components/calendar'

export const Route = createFileRoute('/docs/components/calendar')({ component: CalendarPage })
