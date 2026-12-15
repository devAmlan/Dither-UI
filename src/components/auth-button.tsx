// AUTH DISABLED: sign-in is switched off. To restore it, search the repo for "AUTH DISABLED" and uncomment each place.
//
// import * as React from "react"
// import { Link, useRouter } from "@tanstack/react-router"
// import { LogOutIcon, UserIcon } from "lucide-react"
//
// import { useSignOut } from "@/lib/use-sign-out"
// import { useCurrentUser } from "@/lib/use-current-user"
// import { Button } from "@/components/ui/button"
// import { SignOutDialog } from "@/components/sign-out-dialog"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ditherui/motion-dropdown-menu"
//
// /** "Sign in" for visitors; for signed-in users the initial opens a menu with Profile and Sign out. */
// export function AuthButton() {
//   const user = useCurrentUser()
//   const router = useRouter()
//   const [logoutOpen, setLogoutOpen] = React.useState(false)
//
//   const handleSignOut = useSignOut()
//
//   if (!user) {
//     return (
//       <Button asChild size="sm">
//         <Link to="/login">Sign in</Link>
//       </Button>
//     )
//   }
//
//   const initial = (user.name || user.email).charAt(0).toUpperCase()
//
//   return (
//     <>
//       <DropdownMenu>
//         <DropdownMenuTrigger
//           aria-label="Account menu"
//           className="flex size-7 items-center justify-center rounded-full bg-chart-1/20 text-xs font-medium text-chart-1 outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
//         >
//           {initial}
//         </DropdownMenuTrigger>
//         {/* The base content is as wide as its trigger, which is a 28px avatar here. */}
//         <DropdownMenuContent align="end" style={{ width: "max-content", minWidth: "13rem" }}>
//           <div className="flex items-center gap-2 px-2 py-1.5">
//             <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-chart-1/20 text-xs font-medium text-chart-1">
//               {initial}
//             </div>
//             <span className="text-sm font-medium">{user.name || user.email.split("@")[0]}</span>
//           </div>
//           <DropdownMenuSeparator />
//           <DropdownMenuItem onSelect={() => void router.navigate({ to: "/profile" })}>
//             <UserIcon />
//             Profile
//           </DropdownMenuItem>
//           <DropdownMenuItem variant="destructive" onSelect={() => setLogoutOpen(true)}>
//             <LogOutIcon />
//             Sign out
//           </DropdownMenuItem>
//         </DropdownMenuContent>
//       </DropdownMenu>
//       <SignOutDialog email={user.email} onSignOut={handleSignOut} open={logoutOpen} onOpenChange={setLogoutOpen} />
//     </>
//   )
// }
