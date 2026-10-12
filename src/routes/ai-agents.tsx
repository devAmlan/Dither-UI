import { createFileRoute } from '@tanstack/react-router'
import { SectionIndexPage } from '@/pages/section-index'
import { Section } from '@/lib/section-descriptions'

export const Route = createFileRoute('/ai-agents')({
  component: () => <SectionIndexPage section={Section.Agents} />,
})
