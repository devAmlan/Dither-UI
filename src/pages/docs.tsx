import { Link, Outlet } from "@tanstack/react-router"
import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

const topNav = ["Components", "Blocks", "Agents"]

export function DocsLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <header className="flex h-14 shrink-0 items-center gap-4 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-4" />
          <Link to="/" className="font-medium">
            MorphUI
          </Link>
          <nav className="ml-4 flex items-center gap-4 text-sm text-muted-foreground">
            {topNav.map((item, i) => (
              <a
                key={item}
                href="#"
                className={i === topNav.length - 1 ? "font-medium text-foreground" : "hover:text-foreground"}
              >
                {item}
              </a>
            ))}
          </nav>
        </header>
        <div className="min-w-0 flex flex-1 flex-col gap-6 p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
