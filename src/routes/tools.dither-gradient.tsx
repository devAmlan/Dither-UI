import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { DitherGradientPage } from '@/pages/tools/dither-gradient'

export const Route = createFileRoute('/tools/dither-gradient')({
  head: () => buildPageHead('/tools/dither-gradient', 'Dither Gradient Generator', 'Create ordered-dither gradients with custom colors and export them as PNG. Free, runs in your browser.'),
  component: DitherGradientPage,
})
