// AUTH DISABLED: sign-in is switched off. To restore it, search the repo for "AUTH DISABLED" and uncomment each place.
//
// import * as React from "react"
// import { LoaderCircleIcon, LogOutIcon } from "lucide-react"
//
// import { Bezel } from "@/components/bezel"
// import { Button } from "@/components/ui/button"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
//
// export type SignOutDialogProps = {
//   open: boolean
//   onOpenChange: (open: boolean) => void
//   /** Who is signed in, shown so people know which account they are leaving. */
//   email: string
//   onSignOut: () => Promise<void>
// }
//
// /** The app's sign-out confirmation: the site bezel around a plain shadcn dialog. Stays open, locked, until sign-out resolves. */
// export function SignOutDialog({ open, onOpenChange, email, onSignOut }: SignOutDialogProps) {
//   const [pending, setPending] = React.useState(false)
//
//   async function handleConfirm() {
//     setPending(true)
//     try {
//       await onSignOut()
//       onOpenChange(false)
//     } finally {
//       setPending(false)
//     }
//   }
//
//   return (
//     <Dialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
//       <DialogContent showCloseButton={false} className="border-0 bg-transparent p-0 ring-0 sm:max-w-md">
//         <Bezel>
//           <div className="bezel-surface flex flex-col gap-5 p-5">
//             <DialogHeader>
//               <span className="flex size-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
//                 <LogOutIcon className="size-4" />
//               </span>
//               <DialogTitle className="mt-2">Sign out of DitherUI?</DialogTitle>
//               <DialogDescription>
//                 You're signed in as <span className="font-medium text-foreground">{email}</span>. You can sign back in any time.
//               </DialogDescription>
//             </DialogHeader>
//             <div className="flex justify-end gap-2">
//               <Button variant="outline" disabled={pending} onClick={() => onOpenChange(false)}>
//                 Cancel
//               </Button>
//               <Button variant="destructive" disabled={pending} onClick={() => void handleConfirm()}>
//                 {pending && <LoaderCircleIcon className="animate-spin" />}
//                 {pending ? "Signing out" : "Sign out"}
//               </Button>
//             </div>
//           </div>
//         </Bezel>
//       </DialogContent>
//     </Dialog>
//   )
// }
