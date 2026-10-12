import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { DitherAvatarPage } from '@/pages/tools/dither-avatar'

export const Route = createFileRoute('/tools/dither-avatar')({
  head: () => buildPageHead('/tools/dither-avatar', 'Dither Avatar Generator: pixel-art avatars from a name', 'Generate a deterministic pixel-art avatar from any name, with mirrored dithered cells in nine colors. Free, runs in your browser.'),
  component: DitherAvatarPage,
})
