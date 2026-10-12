import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { AsciiHalftonePage } from '@/pages/tools/ascii-halftone'

export const Route = createFileRoute('/tools/ascii-halftone')({
  head: () => buildPageHead('/tools/ascii-halftone', 'Image to ASCII Art and Halftone Converter', 'Convert an image into ASCII text art or newspaper-style halftone dots. Copy the text or download a PNG. Free, runs in your browser.'),
  component: AsciiHalftonePage,
})
