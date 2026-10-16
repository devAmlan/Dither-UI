import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { LogoMarqueePage } from '@/pages/components/ditherui/logo-marquee'

export const Route = createFileRoute('/docs/components/logo-marquee')({ head: () => buildComponentHead('logo-marquee'), component: LogoMarqueePage })
