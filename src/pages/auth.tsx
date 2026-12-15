// AUTH DISABLED: sign-in is switched off. To restore it, search the repo for "AUTH DISABLED" and uncomment each place.
//
// import * as React from "react"
// import { getRouteApi, useNavigate } from "@tanstack/react-router"
//
// import { authClient } from "@/lib/auth-client"
// import { AnalyticsEvent, trackEvent } from "@/lib/posthog"
// import { SplitAuthModal, type AuthCopy, type AuthMode } from "@/components/split-auth-modal"
// import { SiteHeader } from "@/components/site-header"
// import sunriseImage from "@/assets/lake-sunrise.png"
//
// type SocialProvider = "github" | "google"
// export type LoginProviders = { github: boolean; google: boolean; email: boolean }
//
// const HOME_PATH = "/"
//
// const SEND_FAILED = "Could not send the link. Try again."
//
// const AuthPath = { login: "/login", signup: "/signup" } as const satisfies Record<AuthMode, string>
//
// const sentMessage = (email: string) => `Check ${email} for your sign-in link.`
//
// const AuthCopies: Record<AuthMode, Partial<AuthCopy>> = {
//   login: {
//     badge: "Welcome back",
//     title: (
//       <>
//         Welcome back to DitherUI, <span className="text-muted-foreground">good to see you again.</span>
//       </>
//     ),
//     description: "Log in to your account. Every component, block and template is free, signed in or not.",
//     submit: "Email me a link",
//     success: sentMessage,
//     switchPrompt: "New to DitherUI?",
//     switchAction: "Create an account",
//   },
//   signup: {
//     badge: "Free and open source",
//     title: (
//       <>
//         Join DitherUI, <span className="text-muted-foreground">and ship finished sections, not blank files.</span>
//       </>
//     ),
//     description: "Create an account if you'd like one. Everything is free to use without it. No password needed.",
//     submit: "Email me a link",
//     success: sentMessage,
//     switchPrompt: "Already have an account?",
//     switchAction: "Log in",
//   },
// }
//
// function signInWith(provider: SocialProvider, callbackURL: string) {
//   return () => {
//     trackEvent(AnalyticsEvent.SignInStarted, { method: provider })
//     void authClient.signIn.social({ provider, callbackURL })
//   }
// }
//
// async function sendMagicLink(email: string, callbackURL: string) {
//   const { error } = await authClient.signIn.magicLink({ email, callbackURL })
//   if (error) return error.message ?? SEND_FAILED
//   trackEvent(AnalyticsEvent.MagicLinkSent)
//   return null
// }
//
// /**
//  * /login and /signup: the split auth modal, open on load, with whichever of GitHub, Google and an emailed magic link
//  * the server has credentials for. Magic link and OAuth create the account on first use, so both modes sign in the same way.
//  */
// export function AuthPage({ mode: initialMode, providers, redirectTo = HOME_PATH }: { mode: AuthMode; providers: LoginProviders; redirectTo?: string }) {
//   const navigate = useNavigate()
//   const [open, setOpen] = React.useState(true)
//   const [mode, setMode] = React.useState<AuthMode>(initialMode)
//   const nothingConfigured = !providers.github && !providers.google && !providers.email
//   const otherMode: AuthMode = mode === "login" ? "signup" : "login"
//
//   // Dismissing the modal sends the visitor home, since these routes have nothing else on them.
//   function handleOpenChange(next: boolean) {
//     setOpen(next)
//     if (!next) void navigate({ to: "/" })
//   }
//
//   // The modal stays open and slides to the other mode. The URL follows without a router navigation, which would remount the page.
//   function handleSwitch() {
//     setMode(otherMode)
//     window.history.replaceState(null, "", AuthPath[otherMode])
//   }
//
//   return (
//     <div className="min-h-svh bg-background">
//       <SiteHeader />
//       <SplitAuthModal
//         mode={mode}
//         open={open}
//         onOpenChange={handleOpenChange}
//         onSwitch={handleSwitch}
//         copy={AuthCopies[mode]}
//         media={<img src={sunriseImage} alt="" className="size-full rounded-2xl object-cover" />}
//         showGoogle={providers.google}
//         onGoogle={signInWith("google", redirectTo)}
//         onGithub={providers.github ? signInWith("github", redirectTo) : undefined}
//         showEmail={providers.email}
//         onMagicLink={providers.email ? (email) => sendMagicLink(email, redirectTo) : undefined}
//         footer={
//           <p className="text-sm text-muted-foreground">
//             {nothingConfigured
//               ? "No sign-in method is configured yet. Add provider credentials to the server environment."
//               : "No passwords to remember. Sign in with a provider or an emailed link."}
//           </p>
//         }
//       />
//     </div>
//   )
// }
//
// const loginRoute = getRouteApi("/login")
// const signupRoute = getRouteApi("/signup")
//
// /** The /login route's component: reads the provider flags its loader fetched. */
// export function LoginRoute() {
//   return <AuthPage mode="login" providers={loginRoute.useLoaderData()} redirectTo={loginRoute.useSearch().redirect} />
// }
//
// /** The /signup route's component. */
// export function SignupRoute() {
//   return <AuthPage mode="signup" providers={signupRoute.useLoaderData()} redirectTo={signupRoute.useSearch().redirect} />
// }
