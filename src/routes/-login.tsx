// AUTH DISABLED: sign-in is switched off. To restore it, search the repo for "AUTH DISABLED" and uncomment each place.
// The leading "-" hides this file from the router; rename it back to login.tsx as well.
//
// import { createFileRoute, redirect } from '@tanstack/react-router'
//
// import { LoginRoute } from '@/pages/auth'
// import { parseAuthSearch } from '@/lib/auth-redirect'
// import { getLoginOptions } from '@/server/session'
//
// export const Route = createFileRoute('/login')({
//   validateSearch: parseAuthSearch,
//   beforeLoad: ({ context, search }) => {
//     if (context.user) throw redirect({ to: search.redirect ?? '/' })
//   },
//   loader: () => getLoginOptions(),
//   component: LoginRoute,
// })
