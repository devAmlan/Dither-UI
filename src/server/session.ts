// AUTH DISABLED: sign-in is switched off. To restore it, search the repo for "AUTH DISABLED" and uncomment each place.
//
// import { createServerFn } from '@tanstack/react-start'
// import { getRequestHeaders } from '@tanstack/react-start/server'
//
// import { getAuth, getEnabledProviders } from './auth'
//
// /** The signed-in user for this request, or null. Safe to expose: only id, name, email and image. */
// export const getSessionUser = createServerFn({ method: 'GET' }).handler(async () => {
//   const session = await getAuth().api.getSession({ headers: getRequestHeaders() })
//   if (!session) return null
//   const { id, name, email, image } = session.user
//   return { id, name, email, image: image ?? null }
// })
//
// export const getLoginOptions = createServerFn({ method: 'GET' }).handler(async () => getEnabledProviders())
