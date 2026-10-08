import { createFileRoute } from '@tanstack/react-router'
import { ArchiveIndexPage } from '@/pages/archieve/index'

export const Route = createFileRoute('/archieve/')({ component: ArchiveIndexPage })
