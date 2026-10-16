import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { PeoplePickerPage } from '@/pages/components/ditherui/people-picker'

export const Route = createFileRoute('/docs/components/people-picker')({ head: () => buildComponentHead('people-picker'), component: PeoplePickerPage })
