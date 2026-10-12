import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { SpringEasingPage } from '@/pages/tools/spring-easing'

export const Route = createFileRoute('/tools/spring-easing')({
  head: () => buildPageHead('/tools/spring-easing', 'Spring and Easing Visualiser for Framer Motion', 'Tune spring stiffness, damping and mass, or compare easing curves, and copy the config for Framer Motion. Free, runs in your browser.'),
  component: SpringEasingPage,
})
