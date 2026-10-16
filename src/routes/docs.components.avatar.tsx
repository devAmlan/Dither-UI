import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AvatarPage } from '@/pages/components/ditherui/avatar'

export const Route = createFileRoute('/docs/components/avatar')({ head: () => buildComponentHead('avatar'), component: AvatarPage })
