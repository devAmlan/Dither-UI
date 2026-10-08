import { createFileRoute } from '@tanstack/react-router'
import { AsciiHalftonePage } from '@/pages/tools/ascii-halftone'

export const Route = createFileRoute('/tools/ascii-halftone')({ component: AsciiHalftonePage })
