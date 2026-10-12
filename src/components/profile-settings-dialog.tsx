import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  BellIcon,
  CameraIcon,
  CheckIcon,
  CreditCardIcon,
  DownloadIcon,
  MailIcon,
  MegaphoneIcon,
  MonitorIcon,
  MoonIcon,
  PaletteIcon,
  SunIcon,
  UserIcon,
} from "lucide-react"

import {
  Dialog,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  FluidDialogContent,
  FluidDialogHeader,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Switch } from "@/components/ditherui/motion-switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type ProfileData = { name: string; email: string; bio: string; avatarFile: string | null }
type NotificationPrefs = { email: boolean; push: boolean; marketing: boolean }
type Theme = "light" | "dark" | "system"

const DEFAULT_PROFILE: ProfileData = {
  name: "Ava Chen",
  email: "ava@ditherui.dev",
  bio: "Product designer, coffee enthusiast.",
  avatarFile: null,
}
const DEFAULT_NOTIFICATIONS: NotificationPrefs = { email: true, push: false, marketing: false }
const DEFAULT_THEME: Theme = "system"

const SETTINGS_TABS = [
  { id: "profile", label: "Profile", icon: UserIcon },
  { id: "notifications", label: "Notifications", icon: BellIcon },
  { id: "appearance", label: "Appearance", icon: PaletteIcon },
  { id: "billing", label: "Billing", icon: CreditCardIcon },
] as const

type SettingsTab = (typeof SETTINGS_TABS)[number]["id"]

const PLAN = { name: "Pro plan", price: "$20/month · billed monthly", seatsUsed: 4, seatsTotal: 10 }

const INVOICES = [
  { id: "inv_1042", date: "Aug 1, 2026", amount: "$20.00" },
  { id: "inv_1041", date: "Jul 1, 2026", amount: "$20.00" },
  { id: "inv_1040", date: "Jun 1, 2026", amount: "$20.00" },
]

const NOTIFICATION_ROWS = [
  { key: "email" as const, label: "Email notifications", description: "Product updates and account activity.", icon: <MailIcon className="size-4" /> },
  { key: "push" as const, label: "Push notifications", description: "Real-time alerts on this device.", icon: <BellIcon className="size-4" /> },
  { key: "marketing" as const, label: "Marketing emails", description: "Tips, offers, and new features.", icon: <MegaphoneIcon className="size-4" /> },
]

const THEME_OPTIONS = [
  { id: "light" as const, label: "Light", icon: SunIcon },
  { id: "dark" as const, label: "Dark", icon: MoonIcon },
  { id: "system" as const, label: "System", icon: MonitorIcon },
]

export function ProfileSettingsDialog() {
  const [open, setOpen] = React.useState(false)
  const [tab, setTab] = React.useState<SettingsTab>("profile")
  const avatarInputRef = React.useRef<HTMLInputElement>(null)

  const [savedProfile, setSavedProfile] = React.useState(DEFAULT_PROFILE)
  const [profile, setProfile] = React.useState(DEFAULT_PROFILE)
  const [savedNotifications, setSavedNotifications] = React.useState(DEFAULT_NOTIFICATIONS)
  const [notifications, setNotifications] = React.useState(DEFAULT_NOTIFICATIONS)
  const [savedTheme, setSavedTheme] = React.useState<Theme>(DEFAULT_THEME)
  const [theme, setTheme] = React.useState<Theme>(DEFAULT_THEME)
  const [savedReduceMotion, setSavedReduceMotion] = React.useState(false)
  const [reduceMotion, setReduceMotion] = React.useState(false)

  const [saving, setSaving] = React.useState(false)

  const dirty =
    JSON.stringify(profile) !== JSON.stringify(savedProfile) ||
    JSON.stringify(notifications) !== JSON.stringify(savedNotifications) ||
    theme !== savedTheme ||
    reduceMotion !== savedReduceMotion

  function handleSave() {
    setSaving(true)
    setTimeout(() => {
      setSavedProfile(profile)
      setSavedNotifications(notifications)
      setSavedTheme(theme)
      setSavedReduceMotion(reduceMotion)
      setSaving(false)
      setOpen(false)
    }, 900)
  }

  function handleDiscard() {
    setProfile(savedProfile)
    setNotifications(savedNotifications)
    setTheme(savedTheme)
    setReduceMotion(savedReduceMotion)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Open settings</MotionButton>
      </DialogTrigger>
      <FluidDialogContent className="h-[520px] w-full max-w-2xl">
        <FluidDialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Manage your profile, notifications, and appearance.</DialogDescription>
        </FluidDialogHeader>

        <div className="flex min-h-0 flex-1">
          <nav className="flex w-44 shrink-0 flex-col gap-0.5 border-r p-2">
            {SETTINGS_TABS.map((item) => {
              const Icon = item.icon
              const isActive = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  data-active={isActive}
                  className="relative flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-foreground"
                >
                  {isActive && (
                    <motion.span
                      layoutId="profile-settings-tab-pill"
                      className="absolute inset-0 rounded-lg bg-muted"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                  <Icon className="relative z-10 size-4" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="flex-1 overflow-y-auto overscroll-contain p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              >
                {tab === "profile" && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <input
                        ref={avatarInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            avatarFile: e.target.files?.[0]?.name ?? prev.avatarFile,
                          }))
                        }
                      />
                      <button
                        type="button"
                        onClick={() => avatarInputRef.current?.click()}
                        className="group relative size-16 shrink-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_30%,_oklch(0.75_0.17_335),_oklch(0.48_0.22_300)_75%)] text-lg font-medium text-white/95"
                      >
                        <span className="flex size-full items-center justify-center">AC</span>
                        <span className="absolute inset-0 flex items-center justify-center gap-1 bg-black/60 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                          <CameraIcon className="size-3.5" />
                          Change
                        </span>
                      </button>
                      <div>
                        <p className="text-sm font-medium">Profile photo</p>
                        <p className="text-sm text-muted-foreground">
                          {profile.avatarFile ?? "PNG or JPG, up to 2MB."}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="settings-name">Name</Label>
                      <Input
                        id="settings-name"
                        value={profile.name}
                        onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="settings-email">Email</Label>
                      <Input
                        id="settings-email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="settings-bio">Bio</Label>
                      <textarea
                        id="settings-bio"
                        rows={3}
                        value={profile.bio}
                        onChange={(e) => setProfile((prev) => ({ ...prev, bio: e.target.value }))}
                        className="w-full resize-none rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                      />
                    </div>
                  </div>
                )}

                {tab === "notifications" && (
                  <div className="space-y-1">
                    {NOTIFICATION_ROWS.map((row) => (
                      <div key={row.key} className="flex items-center justify-between gap-4 py-2">
                        <div className="flex items-center gap-3">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                            {row.icon}
                          </span>
                          <div>
                            <p className="text-sm font-medium">{row.label}</p>
                            <p className="text-sm text-muted-foreground">{row.description}</p>
                          </div>
                        </div>
                        <Switch
                          checked={notifications[row.key]}
                          onCheckedChange={(checked) =>
                            setNotifications((prev) => ({ ...prev, [row.key]: checked }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                )}

                {tab === "appearance" && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-3 gap-3">
                      {THEME_OPTIONS.map((option) => {
                        const Icon = option.icon
                        const isSelected = theme === option.id
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setTheme(option.id)}
                            className="relative flex flex-col items-center gap-2 rounded-xl border p-4 text-sm transition-colors hover:border-foreground/40"
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="profile-settings-theme-ring"
                                className="absolute inset-0 rounded-xl ring-2 ring-primary"
                                transition={{ type: "spring", stiffness: 500, damping: 40 }}
                              />
                            )}
                            <Icon className="relative z-10 size-5" />
                            <span className="relative z-10">{option.label}</span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="flex items-center justify-between gap-4 py-1">
                      <div>
                        <p className="text-sm font-medium">Reduce motion</p>
                        <p className="text-sm text-muted-foreground">Minimize animations across the app.</p>
                      </div>
                      <Switch checked={reduceMotion} onCheckedChange={setReduceMotion} />
                    </div>
                  </div>
                )}

                {tab === "billing" && (
                  <div className="space-y-5">
                    <div className="rounded-xl border bg-muted/30 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium">{PLAN.name}</p>
                          <p className="text-sm text-muted-foreground">{PLAN.price}</p>
                        </div>
                        <MotionButton type="button" variant="outline" size="sm">
                          Manage plan
                        </MotionButton>
                      </div>
                      <div className="mt-3 space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>
                            {PLAN.seatsUsed} of {PLAN.seatsTotal} seats used
                          </span>
                          <span>{Math.round((PLAN.seatsUsed / PLAN.seatsTotal) * 100)}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <motion.div
                            className="h-full rounded-full bg-primary"
                            initial={{ width: 0 }}
                            animate={{ width: `${(PLAN.seatsUsed / PLAN.seatsTotal) * 100}%` }}
                            transition={{ type: "spring", stiffness: 200, damping: 30 }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-1">
                      <div className="flex items-center gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                          <CreditCardIcon className="size-4" />
                        </span>
                        <div>
                          <p className="text-sm font-medium">•••• 4242</p>
                          <p className="text-sm text-muted-foreground">Expires 08/28</p>
                        </div>
                      </div>
                      <MotionButton type="button" variant="ghost" size="sm">
                        Update
                      </MotionButton>
                    </div>

                    <div className="space-y-1">
                      <p className="px-1 text-sm font-medium">Billing history</p>
                      {INVOICES.map((invoice) => (
                        <div
                          key={invoice.id}
                          className="flex items-center justify-between gap-4 rounded-lg px-1 py-1.5 text-sm hover:bg-muted/50"
                        >
                          <span className="text-muted-foreground">{invoice.date}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{invoice.amount}</span>
                            <MotionButton
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              aria-label={`Download invoice ${invoice.id}`}
                            >
                              <DownloadIcon className="size-3.5" />
                            </MotionButton>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {dirty && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="shrink-0 overflow-hidden border-t"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-3">
                <p className="text-sm text-muted-foreground">You have unsaved changes.</p>
                <div className="flex items-center gap-2">
                  <MotionButton type="button" variant="ghost" disabled={saving} onClick={handleDiscard}>
                    Discard
                  </MotionButton>
                  <ActionSwapButton
                    mode="pulse"
                    idleLabel="Save changes"
                    activeLabel="Saved!"
                    activeIcon={<CheckIcon className="size-4" />}
                    resetAfter={1200}
                    disabled={saving}
                    onClick={handleSave}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </FluidDialogContent>
    </Dialog>
  )
}
