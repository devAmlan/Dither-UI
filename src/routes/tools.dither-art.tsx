import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { DitherArtPage } from '@/pages/tools/dither-art'

export const Route = createFileRoute('/tools/dither-art')({
  head: () => buildPageHead('/tools/dither-art', 'Dither Art Generator: image to pixel art', 'Turn any image into two-tone dithered pixel art online. Four dithering algorithms, custom colors and PNG export. Free, runs in your browser.'),
  component: DitherArtPage,
})
