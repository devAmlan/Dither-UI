import { createFileRoute, redirect } from '@tanstack/react-router'

// Merged into the Dither Loader page.
export const Route = createFileRoute('/docs/components/loading')({
  beforeLoad: () => {
    throw redirect({ to: '/docs/components/dither-loader', statusCode: 301 })
  },
})
