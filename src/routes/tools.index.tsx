import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { ToolsIndexPage } from '@/pages/tools'

export const Route = createFileRoute('/tools/')({
  head: () => buildPageHead('/tools', 'Free dither, ASCII and easing tools', 'Free browser tools: dither art generator, image to ASCII and halftone, dither avatars, dither gradients and a spring easing visualiser. No sign-up.'),
  component: ToolsIndexPage,
})
