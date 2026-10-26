import { createFileRoute, redirect } from '@tanstack/react-router'

import { DevicePage } from '@/pages/device'
import { buildDevicePath, parseDeviceSearch } from '@/lib/device-code'

// Where an agent sends the user to approve its sign-in (RFC 8628 verification_uri). Signed-out visitors log in first and come back with the code.
export const Route = createFileRoute('/device')({
  validateSearch: parseDeviceSearch,
  beforeLoad: ({ context, search }) => {
    if (!context.user) throw redirect({ to: '/login', search: { redirect: buildDevicePath(search.user_code) } })
  },
  component: DevicePage,
})
