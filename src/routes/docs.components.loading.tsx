import { createFileRoute } from '@tanstack/react-router'
import { LoaderPage } from '@/pages/components/ditherui/loader'

export const Route = createFileRoute('/docs/components/loading')({ component: LoaderPage })
