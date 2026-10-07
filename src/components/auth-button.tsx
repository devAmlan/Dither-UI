import { Link, useRouter } from "@tanstack/react-router"

import { authClient } from "@/lib/auth-client"
import { useCurrentUser } from "@/lib/use-current-user"
import { Button } from "@/components/ui/button"

/** "Sign in" for visitors; the user's initial and "Sign out" once signed in. */
export function AuthButton() {
  const user = useCurrentUser()
  const router = useRouter()

  if (!user) {
    return (
      <Button asChild size="sm">
        <Link to="/login">Sign in</Link>
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-1.5">
      <span
        title={user.email}
        className="flex size-7 items-center justify-center rounded-full bg-chart-1/20 text-xs font-medium text-chart-1"
      >
        {(user.name || user.email).charAt(0).toUpperCase()}
      </span>
      <Button
        variant="ghost"
        size="sm"
        onClick={async () => {
          await authClient.signOut()
          await router.invalidate()
        }}
      >
        Sign out
      </Button>
    </div>
  )
}
