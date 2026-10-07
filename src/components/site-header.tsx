import { Link } from "@tanstack/react-router"

import { Button } from "@/components/ui/button"
import { AuthButton } from "@/components/auth-button"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { label: "AI Agents", to: "/ai-agents" },
  { label: "Components", to: "/components" },
  { label: "Blocks", to: "/blocks" },
  { label: "Dither Stack", to: "/dither-stack" },
  { label: "Docs", to: "/docs" },
  { label: "Pricing", to: "/pricing" },
] as const

export function SiteHeader() {
  return (
    <header className="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
      <Link to="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
        <span className="size-2.5 rounded-full bg-chart-1" />
        DitherUI
      </Link>
      <nav className="flex items-center gap-0.5">
        {navLinks.map((link) => (
          <Button key={link.to} asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link to={link.to} activeProps={{ className: "bg-muted" }}>
              {link.label}
            </Link>
          </Button>
        ))}
        <ThemeToggle />
        <AuthButton />
      </nav>
    </header>
  )
}
