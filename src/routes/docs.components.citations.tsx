import { createFileRoute } from '@tanstack/react-router'
import { CitationsPage } from '@/pages/components/citations'

export const Route = createFileRoute('/docs/components/citations')({ component: CitationsPage })
