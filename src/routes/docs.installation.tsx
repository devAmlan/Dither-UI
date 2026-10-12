import { createFileRoute } from '@tanstack/react-router'
import { InstallationPage } from '@/pages/docs-installation'

export const Route = createFileRoute('/docs/installation')({ component: InstallationPage })
