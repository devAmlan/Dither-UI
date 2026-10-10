import * as React from "react"
import { Link } from "@tanstack/react-router"
import { AnimatePresence, motion } from "framer-motion"
import {
  BarChart3Icon,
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
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  SunIcon,
  TerminalIcon,
  UserIcon,
  UserPlusIcon,
  XIcon,
} from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, type SelectOption } from "@/components/ditherui/motion-select"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  FluidDialogContent,
  FluidDialogHeader,
  CenterMorphDialogContent,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Switch } from "@/components/ditherui/motion-switch"
import { DeleteProjectDialog } from "@/components/delete-project-dialog"
import deleteProjectDialogCode from "@/components/delete-project-dialog.tsx?raw"

type CookieCategory = {
  key: "analytics" | "marketing" | "functional"
  label: string
  description: string
  icon: React.ReactNode
}

const cookieCategories: CookieCategory[] = [
  {
    key: "analytics",
    label: "Analytics",
    description: "Helps us understand how visitors use the site.",
    icon: <BarChart3Icon className="size-4" />,
  },
  {
    key: "marketing",
    label: "Marketing",
    description: "Used to show you relevant ads on other sites.",
    icon: <MegaphoneIcon className="size-4" />,
  },
  {
    key: "functional",
    label: "Functional",
    description: "Remembers choices you make, like language or region.",
    icon: <SlidersHorizontalIcon className="size-4" />,
  },
]

const cookieDialogCode = `import * as React from "react"
import { BarChart3Icon, CheckIcon, MegaphoneIcon, ShieldCheckIcon, SlidersHorizontalIcon } from "lucide-react"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Switch } from "@/components/ditherui/motion-switch"

const categories = [
  { key: "analytics", label: "Analytics", description: "Helps us understand how visitors use the site.", icon: <BarChart3Icon className="size-4" /> },
  { key: "marketing", label: "Marketing", description: "Used to show you relevant ads on other sites.", icon: <MegaphoneIcon className="size-4" /> },
  { key: "functional", label: "Functional", description: "Remembers choices you make, like language or region.", icon: <SlidersHorizontalIcon className="size-4" /> },
]

export function CookiePreferencesDialog() {
  const [open, setOpen] = React.useState(false)
  const [prefs, setPrefs] = React.useState({ analytics: true, marketing: false, functional: true })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Cookie preferences</MotionButton>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cookie preferences</DialogTitle>
          <DialogDescription>Manage how we use cookies on this device.</DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-between gap-4 py-1">
          <div className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ShieldCheckIcon className="size-4" />
            </span>
            <div>
              <p className="text-sm font-medium">Necessary</p>
              <p className="text-sm text-muted-foreground">Required for the site to function. Always on.</p>
            </div>
          </div>
          <Switch checked disabled />
        </div>

        {categories.map((category) => (
          <div key={category.key} className="flex items-center justify-between gap-4 py-1">
            <div className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                {category.icon}
              </span>
              <div>
                <p className="text-sm font-medium">{category.label}</p>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </div>
            </div>
            <Switch
              checked={prefs[category.key]}
              onCheckedChange={(checked) => setPrefs((prev) => ({ ...prev, [category.key]: checked }))}
            />
          </div>
        ))}

        <DialogFooter>
          <DialogClose asChild>
            <MotionButton
              variant="outline"
              onClick={() => setPrefs({ analytics: false, marketing: false, functional: false })}
            >
              Reject all
            </MotionButton>
          </DialogClose>
          <ActionSwapButton
            mode="pulse"
            idleLabel="Save preferences"
            activeLabel="Saved!"
            activeIcon={<CheckIcon className="size-4" />}
            resetAfter={1100}
            onClick={() => setTimeout(() => setOpen(false), 900)}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`

const deleteProjectDialogUsageCode = `import { DeleteProjectDialog } from "@/components/delete-project-dialog"

export function Example() {
  return <DeleteProjectDialog projectName="Acme Website" onDelete={() => deleteProject("acme-website")} />
}`

const deleteProjectDialogProps = [
  { name: "projectName", type: "string", default: "—" },
  { name: "impact", type: "{ icon: ReactNode; count: number; label: string }[]", default: "files, collaborators, deployments" },
  { name: "onDelete", type: "() => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const cookieDialogProps = [
  { name: "Necessary", type: "Switch checked disabled, ShieldCheckIcon", default: "always on" },
  { name: "Analytics / Marketing / Functional", type: "Switch + onCheckedChange, per-category icon", default: "per-category state" },
  { name: "Reject all", type: "resets every optional category to off, closes immediately", default: "—" },
  { name: "Save preferences", type: "ActionSwapButton — confirms \"Saved!\", then closes the dialog", default: "resetAfter: 1100ms" },
]

const toolApprovalCode = `import * as React from "react"
import { CheckIcon, TerminalIcon } from "lucide-react"
import {
  Dialog,
  DialogTrigger,
  CenterMorphDialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Switch } from "@/components/ditherui/motion-switch"
import { Label } from "@/components/ui/label"

export function ToolApprovalDialog() {
  const [open, setOpen] = React.useState(false)
  const [alwaysAllow, setAlwaysAllow] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Simulate tool call</MotionButton>
      </DialogTrigger>
      <CenterMorphDialogContent className="sm:max-w-md">
        <DialogHeader className="pr-8">
          <div className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <TerminalIcon className="size-4" />
            </span>
            <div>
              <DialogTitle>Run shell command</DialogTitle>
              <DialogDescription>The agent wants to run a command on your machine.</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-warn opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-status-warn" />
            </span>
            <span className="text-xs font-medium text-status-warn dark:text-status-warn">
              Caution — modifies local files
            </span>
          </div>

          <pre className="overflow-x-auto rounded-lg bg-muted px-3 py-2 font-mono text-xs text-foreground">
            <code>rm -rf node_modules/.cache &amp;&amp; pnpm install</code>
          </pre>

          <p className="text-sm text-muted-foreground">
            Clearing a corrupted cache before reinstalling dependencies.
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Switch id="always-allow" size="sm" checked={alwaysAllow} onCheckedChange={setAlwaysAllow} />
          <Label htmlFor="always-allow" className="text-sm font-normal text-muted-foreground">
            Always allow this command
          </Label>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <MotionButton variant="outline">Deny</MotionButton>
          </DialogClose>
          <ActionSwapButton
            mode="pulse"
            idleLabel="Approve"
            activeLabel="Approved"
            activeIcon={<CheckIcon className="size-4" />}
            resetAfter={1100}
            onClick={() => setTimeout(() => setOpen(false), 900)}
          />
        </DialogFooter>
      </CenterMorphDialogContent>
    </Dialog>
  )
}`

const toolApprovalProps = [
  { name: "Risk badge", type: "pulsing dot + label — swap color/copy per risk level", default: "amber (\"Caution\")" },
  { name: "Command", type: "<pre><code> — the literal command/args the agent wants to run", default: "—" },
  { name: "Always allow this command", type: "Switch — persists a standing approval for this exact call", default: "off" },
  { name: "Deny", type: "closes without running anything", default: "—" },
  { name: "Approve", type: "ActionSwapButton — confirms \"Approved\", then closes the dialog", default: "resetAfter: 1100ms" },
]

const inviteCollaboratorsCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, UserPlusIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Select, type SelectOption } from "@/components/ditherui/motion-select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const EMAIL_RE = /^\\S+@\\S+\\.\\S+$/

const ROLES: SelectOption[] = [
  { label: "Can view", value: "viewer" },
  { label: "Can edit", value: "editor" },
  { label: "Admin", value: "admin" },
]

// Same family as the Avatar component's profile orbs, inlined here so this block stays copy-paste standalone.
const AVATAR_GRADIENTS = [
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.75_0.17_335),_oklch(0.48_0.22_300)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.82_0.17_145),_oklch(0.72_0.15_195)_75%)]",
]

type Invite = { email: string; role: string }

export function InviteCollaboratorsDialog() {
  const [open, setOpen] = React.useState(false)
  const [email, setEmail] = React.useState("")
  const [invites, setInvites] = React.useState<Invite[]>([{ email: "jordan@company.com", role: "editor" }])

  function handleAdd() {
    const value = email.trim()
    if (!EMAIL_RE.test(value) || invites.some((invite) => invite.email === value)) return
    setInvites((prev) => [...prev, { email: value, role: "editor" }])
    setEmail("")
  }

  function updateRole(index: number, role: string) {
    setInvites((prev) => prev.map((invite, i) => (i === index ? { ...invite, role } : invite)))
  }

  function removeInvite(index: number) {
    setInvites((prev) => prev.filter((_, i) => i !== index))
  }

  const sendLabel =
    invites.length === 0 ? "Send invites" : \`Send \${invites.length} invite\${invites.length === 1 ? "" : "s"}\`

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Invite people</MotionButton>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <UserPlusIcon className="size-4" />
            </span>
            <div>
              <DialogTitle>Invite to workspace</DialogTitle>
              <DialogDescription>Invite teammates and set what they can do here.</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex items-center gap-2">
          <Input
            type="email"
            placeholder="teammate@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                handleAdd()
              }
            }}
          />
          <MotionButton type="button" variant="secondary" onClick={handleAdd}>
            Add
          </MotionButton>
        </div>

        <div className="max-h-48 space-y-1 overflow-y-auto overscroll-contain">
          <AnimatePresence initial={false}>
            {invites.map((invite, i) => (
              <motion.div
                key={invite.email}
                layout
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className="flex items-center gap-2 py-1"
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white/95",
                    AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]
                  )}
                >
                  {invite.email[0].toUpperCase()}
                </span>
                <p className="min-w-0 flex-1 truncate text-sm">{invite.email}</p>
                <Select
                  options={ROLES}
                  value={invite.role}
                  onValueChange={(role) => updateRole(i, role)}
                  className="h-7 w-24 text-xs"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="shrink-0 rounded-full"
                  onClick={() => removeInvite(i)}
                >
                  <XIcon className="size-3.5" />
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
          {invites.length === 0 && (
            <p className="py-4 text-center text-sm text-muted-foreground">No one added yet.</p>
          )}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <MotionButton variant="outline">Cancel</MotionButton>
          </DialogClose>
          <ActionSwapButton
            mode="pulse"
            idleLabel={sendLabel}
            activeLabel="Sent!"
            activeIcon={<CheckIcon className="size-4" />}
            resetAfter={1100}
            disabled={invites.length === 0}
            onClick={() => setTimeout(() => setOpen(false), 900)}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`

const inviteCollaboratorsProps = [
  { name: "Add", type: "validates the email, skips duplicates, appends with the default \"Can edit\" role", default: "—" },
  { name: "Per-row role Select", type: "Viewer / Editor / Admin — reuses the Select component", default: "\"editor\"" },
  { name: "Remove (X)", type: "drops that invite from the pending list", default: "—" },
  { name: "Send N invites", type: "ActionSwapButton — label pluralizes with the count, confirms \"Sent!\", then closes", default: "disabled when empty" },
]

const EMAIL_RE = /^\S+@\S+\.\S+$/

const ROLES: SelectOption[] = [
  { label: "Can view", value: "viewer" },
  { label: "Can edit", value: "editor" },
  { label: "Admin", value: "admin" },
]

// Same family as the Avatar component's profile orbs, inlined here so this block stays copy-paste standalone.
const AVATAR_GRADIENTS = [
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.75_0.17_335),_oklch(0.48_0.22_300)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.82_0.17_145),_oklch(0.72_0.15_195)_75%)]",
]

type Invite = { email: string; role: string }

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
  {
    key: "email" as const,
    label: "Email notifications",
    description: "Product updates and account activity.",
    icon: <MailIcon className="size-4" />,
  },
  {
    key: "push" as const,
    label: "Push notifications",
    description: "Real-time alerts on this device.",
    icon: <BellIcon className="size-4" />,
  },
  {
    key: "marketing" as const,
    label: "Marketing emails",
    description: "Tips, offers, and new features.",
    icon: <MegaphoneIcon className="size-4" />,
  },
]

const THEME_OPTIONS = [
  { id: "light" as const, label: "Light", icon: SunIcon },
  { id: "dark" as const, label: "Dark", icon: MoonIcon },
  { id: "system" as const, label: "System", icon: MonitorIcon },
]

const profileSettingsCode = `import * as React from "react"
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
                            animate={{ width: \`\${(PLAN.seatsUsed / PLAN.seatsTotal) * 100}%\` }}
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
                              aria-label={\`Download invoice \${invoice.id}\`}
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
}`

const profileSettingsProps = [
  { name: "Sidebar tabs", type: "layoutId pill slides between Profile / Notifications / Appearance / Billing", default: "\"profile\"" },
  { name: "Profile photo", type: "hidden file input — hover reveals a Change overlay, shows the picked filename", default: "none" },
  { name: "Theme cards", type: "layoutId selection ring — Light / Dark / System", default: "\"system\"" },
  { name: "Billing", type: "plan usage bar, payment method, invoice history — read-only, not part of the dirty diff", default: "—" },
  { name: "Unsaved changes bar", type: "height/opacity spring — appears when the draft differs from the last save", default: "hidden" },
  { name: "Discard / Save changes", type: "Discard reverts to the last saved snapshot; Save confirms \"Saved!\" via ActionSwapButton", default: "—" },
]

export function DialogBlocksPage() {
  const [prefs, setPrefs] = React.useState<Record<CookieCategory["key"], boolean>>({
    analytics: true,
    marketing: false,
    functional: true,
  })
  const [cookieDialogOpen, setCookieDialogOpen] = React.useState(false)
  const [toolDialogOpen, setToolDialogOpen] = React.useState(false)
  const [alwaysAllow, setAlwaysAllow] = React.useState(false)

  const [inviteDialogOpen, setInviteDialogOpen] = React.useState(false)
  const [inviteEmail, setInviteEmail] = React.useState("")
  const [invites, setInvites] = React.useState<Invite[]>([{ email: "jordan@company.com", role: "editor" }])

  function handleAddInvite() {
    const value = inviteEmail.trim()
    if (!EMAIL_RE.test(value) || invites.some((invite) => invite.email === value)) return
    setInvites((prev) => [...prev, { email: value, role: "editor" }])
    setInviteEmail("")
  }

  function updateInviteRole(index: number, role: string) {
    setInvites((prev) => prev.map((invite, i) => (i === index ? { ...invite, role } : invite)))
  }

  function removeInvite(index: number) {
    setInvites((prev) => prev.filter((_, i) => i !== index))
  }

  const sendInvitesLabel =
    invites.length === 0 ? "Send invites" : `Send ${invites.length} invite${invites.length === 1 ? "" : "s"}`

  const [settingsDialogOpen, setSettingsDialogOpen] = React.useState(false)
  const [settingsTab, setSettingsTab] = React.useState<SettingsTab>("profile")
  const avatarInputRef = React.useRef<HTMLInputElement>(null)

  const [savedProfile, setSavedProfile] = React.useState(DEFAULT_PROFILE)
  const [profile, setProfile] = React.useState(DEFAULT_PROFILE)
  const [savedNotifications, setSavedNotifications] = React.useState(DEFAULT_NOTIFICATIONS)
  const [settingsNotifications, setSettingsNotifications] = React.useState(DEFAULT_NOTIFICATIONS)
  const [savedTheme, setSavedTheme] = React.useState<Theme>(DEFAULT_THEME)
  const [settingsTheme, setSettingsTheme] = React.useState<Theme>(DEFAULT_THEME)
  const [savedReduceMotion, setSavedReduceMotion] = React.useState(false)
  const [reduceMotion, setReduceMotion] = React.useState(false)

  const [savingSettings, setSavingSettings] = React.useState(false)

  const settingsDirty =
    JSON.stringify(profile) !== JSON.stringify(savedProfile) ||
    JSON.stringify(settingsNotifications) !== JSON.stringify(savedNotifications) ||
    settingsTheme !== savedTheme ||
    reduceMotion !== savedReduceMotion

  function handleSaveSettings() {
    setSavingSettings(true)
    setTimeout(() => {
      setSavedProfile(profile)
      setSavedNotifications(settingsNotifications)
      setSavedTheme(settingsTheme)
      setSavedReduceMotion(reduceMotion)
      setSavingSettings(false)
      setSettingsDialogOpen(false)
    }, 900)
  }

  function handleDiscardSettings() {
    setProfile(savedProfile)
    setSettingsNotifications(savedNotifications)
    setSettingsTheme(savedTheme)
    setReduceMotion(savedReduceMotion)
  }

  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dialog Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <p className="text-sm text-muted-foreground">
        Built from the{" "}
        <Link to="/docs/components/dialog" className="text-foreground underline underline-offset-4">
          Dialog
        </Link>{" "}
        and{" "}
        <Link to="/docs/components/switch" className="text-foreground underline underline-offset-4">
          Switch
        </Link>{" "}
        components.
      </p>

      <ComponentDocSection
        title="Cookie Preference Dialog"
        description="A real-world composition, not a new primitive — the compact Dialog, the Switch, per-category icons, and the ActionSwapButton for the save action, which confirms 'Saved!' before the dialog closes itself."
        component="cookie-preferences-dialog"
        code={cookieDialogCode}
        filename="components/cookie-preferences-dialog.tsx"
        usageCode={cookieDialogCode}
        props={cookieDialogProps}
        renderPreview={() => (
          <Dialog open={cookieDialogOpen} onOpenChange={setCookieDialogOpen}>
            <DialogTrigger asChild>
              <MotionButton variant="outline">Cookie preferences</MotionButton>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Cookie preferences</DialogTitle>
                <DialogDescription>Manage how we use cookies on this device.</DialogDescription>
              </DialogHeader>

              <div className="flex items-center justify-between gap-4 py-1">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <ShieldCheckIcon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Necessary</p>
                    <p className="text-sm text-muted-foreground">
                      Required for the site to function. Always on.
                    </p>
                  </div>
                </div>
                <Switch checked disabled />
              </div>

              {cookieCategories.map((category) => (
                <div key={category.key} className="flex items-center justify-between gap-4 py-1">
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      {category.icon}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{category.label}</p>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  <Switch
                    checked={prefs[category.key]}
                    onCheckedChange={(checked) =>
                      setPrefs((prev) => ({ ...prev, [category.key]: checked }))
                    }
                  />
                </div>
              ))}

              <DialogFooter>
                <DialogClose asChild>
                  <MotionButton
                    variant="outline"
                    onClick={() =>
                      setPrefs({ analytics: false, marketing: false, functional: false })
                    }
                  >
                    Reject all
                  </MotionButton>
                </DialogClose>
                <ActionSwapButton
                  mode="pulse"
                  idleLabel="Save preferences"
                  activeLabel="Saved!"
                  activeIcon={<CheckIcon className="size-4" />}
                  resetAfter={1100}
                  onClick={() => setTimeout(() => setCookieDialogOpen(false), 900)}
                />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Agent Tool Approval Dialog"
        description="The pattern every agentic AI app needs before it runs something on the user's behalf — the risk badge, the literal command it's about to execute, an 'always allow' escape hatch for repeat calls, and Deny/Approve actions with the same confirm-then-close ActionSwapButton pattern as the cookie dialog. It opens as a Center Morph Modal: the dialog unfolds from its exact center and folds back the same way."
        component="tool-approval-dialog"
        code={toolApprovalCode}
        filename="components/tool-approval-dialog.tsx"
        usageCode={toolApprovalCode}
        props={toolApprovalProps}
        renderPreview={() => (
          <Dialog open={toolDialogOpen} onOpenChange={setToolDialogOpen}>
            <DialogTrigger asChild>
              <MotionButton variant="outline">Simulate tool call</MotionButton>
            </DialogTrigger>
            <CenterMorphDialogContent className="sm:max-w-md">
              <DialogHeader className="pr-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <TerminalIcon className="size-4" />
                  </span>
                  <div>
                    <DialogTitle>Run shell command</DialogTitle>
                    <DialogDescription>
                      The agent wants to run a command on your machine.
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-warn opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-status-warn" />
                  </span>
                  <span className="text-xs font-medium text-status-warn dark:text-status-warn">
                    Caution — modifies local files
                  </span>
                </div>

                <pre className="overflow-x-auto rounded-lg bg-muted px-3 py-2 font-mono text-xs text-foreground">
                  <code>rm -rf node_modules/.cache && pnpm install</code>
                </pre>

                <p className="text-sm text-muted-foreground">
                  Clearing a corrupted cache before reinstalling dependencies.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Switch
                  id="always-allow"
                  size="sm"
                  checked={alwaysAllow}
                  onCheckedChange={setAlwaysAllow}
                />
                <Label htmlFor="always-allow" className="text-sm font-normal text-muted-foreground">
                  Always allow this command
                </Label>
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <MotionButton variant="outline">Deny</MotionButton>
                </DialogClose>
                <ActionSwapButton
                  mode="pulse"
                  idleLabel="Approve"
                  activeLabel="Approved"
                  activeIcon={<CheckIcon className="size-4" />}
                  resetAfter={1100}
                  onClick={() => setTimeout(() => setToolDialogOpen(false), 900)}
                />
              </DialogFooter>
            </CenterMorphDialogContent>
          </Dialog>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Invite Collaborators Dialog"
        description="An email chip input for inviting teammates: type-or-paste-and-Enter to add, a per-row role Select, and a Send button whose label pluralizes with the pending count before confirming and closing — the flow every team workspace or shared AI project needs."
        component="invite-collaborators-dialog"
        code={inviteCollaboratorsCode}
        filename="components/invite-collaborators-dialog.tsx"
        usageCode={inviteCollaboratorsCode}
        props={inviteCollaboratorsProps}
        renderPreview={() => (
          <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
            <DialogTrigger asChild>
              <MotionButton variant="outline">Invite people</MotionButton>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <UserPlusIcon className="size-4" />
                  </span>
                  <div>
                    <DialogTitle>Invite to workspace</DialogTitle>
                    <DialogDescription>
                      Invite teammates and set what they can do here.
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="flex items-center gap-2">
                <Input
                  type="email"
                  placeholder="teammate@company.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAddInvite()
                    }
                  }}
                />
                <MotionButton type="button" variant="secondary" onClick={handleAddInvite}>
                  Add
                </MotionButton>
              </div>

              <div className="max-h-48 space-y-1 overflow-y-auto overscroll-contain">
                <AnimatePresence initial={false}>
                  {invites.map((invite, i) => (
                    <motion.div
                      key={invite.email}
                      layout
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 12, scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 500, damping: 32 }}
                      className="flex items-center gap-2 py-1"
                    >
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white/95",
                          AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]
                        )}
                      >
                        {invite.email[0].toUpperCase()}
                      </span>
                      <p className="min-w-0 flex-1 truncate text-sm">{invite.email}</p>
                      <Select
                        options={ROLES}
                        value={invite.role}
                        onValueChange={(role) => updateInviteRole(i, role)}
                        className="h-7 w-24 text-xs"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className="shrink-0 rounded-full"
                        onClick={() => removeInvite(i)}
                      >
                        <XIcon className="size-3.5" />
                      </Button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {invites.length === 0 && (
                  <p className="py-4 text-center text-sm text-muted-foreground">No one added yet.</p>
                )}
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <MotionButton variant="outline">Cancel</MotionButton>
                </DialogClose>
                <ActionSwapButton
                  mode="pulse"
                  idleLabel={sendInvitesLabel}
                  activeLabel="Sent!"
                  activeIcon={<CheckIcon className="size-4" />}
                  resetAfter={1100}
                  disabled={invites.length === 0}
                  onClick={() => setTimeout(() => setInviteDialogOpen(false), 900)}
                />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Profile Settings Dialog"
        description="A settings surface with a tabbed sidebar instead of a form wall — an animated pill tracks the active tab, theme cards share a selection ring, the avatar reveals a change overlay on hover, Billing shows plan usage and invoice history as read-only actions, and an unsaved-changes bar slides in only once the draft actually differs from what's saved, with Discard reverting it exactly."
        component="profile-settings-dialog"
        code={profileSettingsCode}
        filename="components/profile-settings-dialog.tsx"
        usageCode={profileSettingsCode}
        props={profileSettingsProps}
        renderPreview={() => (
          <Dialog open={settingsDialogOpen} onOpenChange={setSettingsDialogOpen}>
            <DialogTrigger asChild>
              <MotionButton variant="outline">Open settings</MotionButton>
            </DialogTrigger>
            <FluidDialogContent className="h-[520px] w-full max-w-2xl">
              <FluidDialogHeader>
                <DialogTitle>Settings</DialogTitle>
                <DialogDescription>
                  Manage your profile, notifications, and appearance.
                </DialogDescription>
              </FluidDialogHeader>

              <div className="flex min-h-0 flex-1">
                <nav className="flex w-44 shrink-0 flex-col gap-0.5 border-r p-2">
                  {SETTINGS_TABS.map((item) => {
                    const Icon = item.icon
                    const isActive = settingsTab === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSettingsTab(item.id)}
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
                      key={settingsTab}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                    >
                      {settingsTab === "profile" && (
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
                              onChange={(e) =>
                                setProfile((prev) => ({ ...prev, name: e.target.value }))
                              }
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="settings-email">Email</Label>
                            <Input
                              id="settings-email"
                              type="email"
                              value={profile.email}
                              onChange={(e) =>
                                setProfile((prev) => ({ ...prev, email: e.target.value }))
                              }
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="settings-bio">Bio</Label>
                            <textarea
                              id="settings-bio"
                              rows={3}
                              value={profile.bio}
                              onChange={(e) =>
                                setProfile((prev) => ({ ...prev, bio: e.target.value }))
                              }
                              className="w-full resize-none rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                            />
                          </div>
                        </div>
                      )}

                      {settingsTab === "notifications" && (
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
                                checked={settingsNotifications[row.key]}
                                onCheckedChange={(checked) =>
                                  setSettingsNotifications((prev) => ({ ...prev, [row.key]: checked }))
                                }
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      {settingsTab === "appearance" && (
                        <div className="space-y-5">
                          <div className="grid grid-cols-3 gap-3">
                            {THEME_OPTIONS.map((option) => {
                              const Icon = option.icon
                              const isSelected = settingsTheme === option.id
                              return (
                                <button
                                  key={option.id}
                                  type="button"
                                  onClick={() => setSettingsTheme(option.id)}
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
                              <p className="text-sm text-muted-foreground">
                                Minimize animations across the app.
                              </p>
                            </div>
                            <Switch checked={reduceMotion} onCheckedChange={setReduceMotion} />
                          </div>
                        </div>
                      )}

                      {settingsTab === "billing" && (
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
                {settingsDirty && (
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
                        <MotionButton
                          type="button"
                          variant="ghost"
                          disabled={savingSettings}
                          onClick={handleDiscardSettings}
                        >
                          Discard
                        </MotionButton>
                        <ActionSwapButton
                          mode="pulse"
                          idleLabel="Save changes"
                          activeLabel="Saved!"
                          activeIcon={<CheckIcon className="size-4" />}
                          resetAfter={1200}
                          disabled={savingSettings}
                          onClick={handleSaveSettings}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </FluidDialogContent>
          </Dialog>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Delete Project Confirmation"
        description="A type-to-confirm delete dialog on the Center Morph Modal, for the actions people regret. It unfolds from its center, lists exactly what will be lost, and keeps Delete locked until the project name is typed exactly, with a check appearing in the field when it matches. Delete then runs Deleting, Deleted and closes itself, and the dialog cannot be dismissed mid-delete. Enter submits from the field. Sample project is fictional, swap in your own and wire onDelete to your API."
        component="delete-project-dialog"
        code={deleteProjectDialogCode}
        filename="components/delete-project-dialog.tsx"
        usageCode={deleteProjectDialogUsageCode}
        props={deleteProjectDialogProps}
        renderPreview={() => <DeleteProjectDialog projectName="Acme Website" />}
      />
    </div>
  )
}
