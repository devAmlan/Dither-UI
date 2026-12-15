// AUTH DISABLED: sign-in is switched off. To restore it, search the repo for "AUTH DISABLED" and uncomment each place.
//
// import * as React from "react"
// import { useRouter } from "@tanstack/react-router"
// import { LogOutIcon } from "lucide-react"
//
// import { authClient } from "@/lib/auth-client"
// import { useCurrentUser } from "@/lib/use-current-user"
// import { useSignOut } from "@/lib/use-sign-out"
// import { SiteHeader } from "@/components/site-header"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
// import { Button } from "@/components/ui/button"
// import { SignOutDialog } from "@/components/sign-out-dialog"
//
// export function ProfilePage() {
//   const user = useCurrentUser()
//   const router = useRouter()
//   const handleSignOut = useSignOut()
//   const [name, setName] = React.useState(user?.name ?? "")
//   const [signOutOpen, setSignOutOpen] = React.useState(false)
//   const [error, setError] = React.useState<string | null>(null)
//
//   if (!user) return null
//
//   const trimmed = name.trim()
//   const unchanged = trimmed === user.name || trimmed === ""
//
//   async function saveName() {
//     setError(null)
//     const { error: updateError } = await authClient.updateUser({ name: trimmed })
//     if (updateError) {
//       setError(updateError.message ?? "Couldn't save your name.")
//       return
//     }
//     await router.invalidate()
//   }
//
//   return (
//     <div className="min-h-svh bg-background">
//       <SiteHeader />
//       <main className="mx-auto flex max-w-xl flex-col gap-8 px-4 py-16">
//         <div className="flex items-center gap-4">
//           <Avatar className="size-16">
//             {user.image && <AvatarImage src={user.image} alt="" />}
//             <AvatarFallback className="text-xl">{(user.name || user.email).charAt(0).toUpperCase()}</AvatarFallback>
//           </Avatar>
//           <div className="min-w-0">
//             <h1 className="truncate text-xl font-semibold">{user.name}</h1>
//             <p className="truncate text-sm text-muted-foreground">{user.email}</p>
//           </div>
//         </div>
//
//         <Separator />
//
//         <form
//           className="flex flex-col gap-4"
//           onSubmit={(event) => {
//             event.preventDefault()
//           }}
//         >
//           <div className="flex flex-col gap-2">
//             <Label htmlFor="profile-name">Name</Label>
//             <Input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} />
//           </div>
//           <div className="flex flex-col gap-2">
//             <Label htmlFor="profile-email">Email</Label>
//             <Input id="profile-email" value={user.email} disabled readOnly />
//           </div>
//           {error && <p className="text-sm text-destructive">{error}</p>}
//           <ActionSwapButton
//             type="button"
//             idleLabel="Save changes"
//             activeLabel="Saved"
//             disabled={unchanged}
//             onClick={() => void saveName()}
//             className="self-start"
//           />
//         </form>
//
//         <Separator />
//
//         <div className="flex items-center justify-between gap-4">
//           <div>
//             <p className="text-sm font-medium">Sign out</p>
//             <p className="text-sm text-muted-foreground">End your session on this device.</p>
//           </div>
//           <Button variant="outline" onClick={() => setSignOutOpen(true)}>
//             <LogOutIcon />
//             Sign out
//           </Button>
//           <SignOutDialog email={user.email} onSignOut={handleSignOut} open={signOutOpen} onOpenChange={setSignOutOpen} />
//         </div>
//       </main>
//     </div>
//   )
// }
