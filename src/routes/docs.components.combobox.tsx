import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ComboboxPage } from '@/pages/components/ditherui/combobox'

export const Route = createFileRoute('/docs/components/combobox')({ head: () => buildComponentHead('combobox'), component: ComboboxPage })
