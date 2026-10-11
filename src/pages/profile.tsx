import * as React from "react"
import { Link, useRouter } from "@tanstack/react-router"
import { KeyRoundIcon, LogOutIcon } from "lucide-react"

import { createApiKey } from "@/server/api-key-fn"
import { PlanId } from "@/lib/plan-id"
import { CopyButton } from "@/components/copy-button"
import { authClient } from "@/lib/auth-client"
import { useCurrentUser } from "@/lib/use-current-user"
import { useSignOut } from "@/lib/use-sign-out"
import { SiteHeader } from "@/components/site-header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Button } from "@/components/ui/button"
import { SignOutDialog } from "@/components/sign-out-dialog"

export function ProfilePage() {
  const user = useCurrentUser()
  const router = useRouter()
  const handleSignOut = useSignOut()
  const [name, setName] = React.useState(user?.name ?? "")
  const [signOutOpen, setSignOutOpen] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [apiKey, setApiKey] = React.useState<string | null>(null)
  const [keyError, setKeyError] = React.useState<string | null>(null)

  if (!user) return null

  const trimmed = name.trim()
  const unchanged = trimmed === user.name || trimmed === ""

  async function saveName() {
    setError(null)
    const { error: updateError } = await authClient.updateUser({ name: trimmed })
    if (updateError) {
      setError(updateError.message ?? "Couldn't save your name.")
      return
    }
    await router.invalidate()
  }

  async function generateKey() {
    setKeyError(null)
    try {
      setApiKey(await createApiKey())
    } catch (caught) {
      setKeyError(caught instanceof Error ? caught.message : "Couldn't create a key.")
    }
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto flex max-w-xl flex-col gap-8 px-4 py-16">
        <div className="flex items-center gap-4">
          <Avatar className="size-16">
            {user.image && <AvatarImage src={user.image} alt="" />}
            <AvatarFallback className="text-xl">{(user.name || user.email).charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold">{user.name}</h1>
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <Separator />

        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-name">Name</Label>
            <Input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-email">Email</Label>
            <Input id="profile-email" value={user.email} disabled readOnly />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <ActionSwapButton
            type="button"
            idleLabel="Save changes"
            activeLabel="Saved"
            disabled={unchanged}
            onClick={() => void saveName()}
            className="self-start"
          />
        </form>

        <Separator />

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">API key</p>
              <p className="text-sm text-muted-foreground">For the MCP server and installing premium items with the CLI. Creating a new key replaces the old one.</p>
            </div>
            {user.plan === PlanId.AllAccess ? (
              <Button variant="outline" onClick={() => void generateKey()}>
                <KeyRoundIcon />
                {apiKey ? "Regenerate" : "Create key"}
              </Button>
            ) : (
              <Button asChild variant="outline">
                <Link to="/pricing">Get All-Access</Link>
              </Button>
            )}
          </div>
          {apiKey && (
            <div className="bezel-frame">
              <div className="bezel-surface flex items-center justify-between gap-2 px-3 py-2">
                <code className="min-w-0 truncate text-sm">{apiKey}</code>
                <CopyButton text={apiKey} />
              </div>
              <p className="px-3 pb-2 text-xs text-muted-foreground">Copy it now. It is shown only once.</p>
            </div>
          )}
          {keyError && <p className="text-sm text-destructive">{keyError}</p>}
        </div>

        <Separator />

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Sign out</p>
            <p className="text-sm text-muted-foreground">End your session on this device.</p>
          </div>
          <Button variant="outline" onClick={() => setSignOutOpen(true)}>
            <LogOutIcon />
            Sign out
          </Button>
          <SignOutDialog email={user.email} onSignOut={handleSignOut} open={signOutOpen} onOpenChange={setSignOutOpen} />
        </div>
      </main>
    </div>
  )
}
