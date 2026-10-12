import { createFileRoute } from '@tanstack/react-router'
import { ArchiveLayout } from '@/pages/archieve/layout'

export const Route = createFileRoute('/archieve')({ component: ArchiveLayout })
