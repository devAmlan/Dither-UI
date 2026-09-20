import * as React from "react"
import { Link } from "@tanstack/react-router"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { GalleryVerticalEndIcon } from "lucide-react"

const data = {
  navMain: [
    {
      title: "AI Agents",
      url: "#",
      items: [
        { title: "Message Bubble", url: "#" },
        { title: "Message", url: "#" },
        { title: "Message Scroller", url: "#" },
        { title: "Prompt Input", url: "/docs/components/prompt-input" },
        { title: "Prompt Composer", url: "/docs/components/prompt-composer" },
        { title: "Agent Task List", url: "/docs/components/agent-task-list" },
        { title: "Code Block", url: "#" },
        { title: "Approval Card", url: "#" },
        { title: "File Diff", url: "#" },
        { title: "Tool Result", url: "#" },
        { title: "Streaming Response", url: "#" },
        { title: "Image Generation", url: "#" },
        { title: "Tool Approval", url: "#" },
        { title: "Citations", url: "#" },
        { title: "Agent Activity", url: "#" },
        { title: "Agent Loading States", url: "#" },
        { title: "AI Sidebar", url: "#" },
        { title: "Chat App", url: "#" },
      ],
    },
    {
      title: "Components",
      url: "#",
      items: [
        { title: "Button", url: "/docs/components/button" },
        { title: "Input", url: "#" },
        { title: "Textarea", url: "#" },
        { title: "Select", url: "/docs/components/select" },
        { title: "Checkbox", url: "/docs/components/checkbox" },
        { title: "Radio Group", url: "/docs/components/radio-group" },
        { title: "Switch", url: "/docs/components/switch" },
        { title: "Slider", url: "#" },
        { title: "Avatar", url: "#" },
        { title: "Card", url: "#" },
        { title: "Dialog", url: "/docs/components/dialog" },
        { title: "Sheet", url: "#" },
        { title: "Tabs", url: "/docs/components/tabs" },
        { title: "Tooltip", url: "#" },
        { title: "Popover", url: "/docs/components/popover" },
        { title: "Dropdown Menu", url: "#" },
        { title: "Accordion", url: "/docs/components/accordion" },
        { title: "Alert", url: "#" },
        { title: "Breadcrumb", url: "#" },
        { title: "Calendar", url: "#" },
        { title: "Command", url: "#" },
        { title: "Table", url: "/docs/components/table" },
        { title: "Toast", url: "#" },
      ],
    },
    {
      title: "Blocks",
      url: "#",
      items: [
        { title: "Hero Section", url: "#" },
        { title: "Pricing Table", url: "#" },
        { title: "Login Form", url: "#" },
        { title: "Signup Form", url: "#" },
        { title: "Navbar", url: "#" },
        { title: "Footer", url: "#" },
        { title: "Dashboard Layout", url: "#" },
        { title: "Feature Grid", url: "#" },
        { title: "Testimonials", url: "#" },
        { title: "CTA Section", url: "#" },
        { title: "FAQ Accordion", url: "#" },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <GalleryVerticalEndIcon className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Documentation</span>
                  <span className="">v1.0.0</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <a href={item.url} className="font-medium">
                    {item.title}
                  </a>
                </SidebarMenuButton>
                {item.items?.length ? (
                  <SidebarMenuSub>
                    {item.items.map((item) => (
                      <SidebarMenuSubItem key={item.title}>
                        <SidebarMenuSubButton asChild>
                          {item.url.startsWith("/") ? (
                            <Link to={item.url}>{item.title}</Link>
                          ) : (
                            <a href={item.url}>{item.title}</a>
                          )}
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
