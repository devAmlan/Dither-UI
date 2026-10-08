import { createFileRoute } from '@tanstack/react-router'
import { PeoplePickerPage } from '@/pages/components/ditherui/people-picker'

export const Route = createFileRoute('/docs/components/people-picker')({ component: PeoplePickerPage })
