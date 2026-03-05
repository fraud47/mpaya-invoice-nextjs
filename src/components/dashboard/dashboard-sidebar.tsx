"use client"

import * as React from "react"

import { NavFavorites } from "@/components/nav-favorites"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavWorkspaces } from "@/components/nav-workspaces"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { HugeiconsIcon } from "@hugeicons/react"
import { CommandIcon, AudioWave01Icon, SearchIcon, SparklesIcon, HomeIcon, InboxIcon, CalendarIcon, Settings05Icon, CubeIcon, Delete02Icon, MessageQuestionIcon, Barcode, Analytics03Icon, Invoice01Icon, Analytics01Icon } from "@hugeicons/core-free-icons"

// This is sample data.
const data = {
  teams: [
    {
      name: "Mpaya Inc.",
      logo: (
        <HugeiconsIcon icon={Barcode} strokeWidth={2} />
      ),
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: (
        <HugeiconsIcon icon={AudioWave01Icon} strokeWidth={2} />
      ),
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: (
        <HugeiconsIcon icon={CommandIcon} strokeWidth={2} />
      ),
      plan: "Free",
    },
  ],
  navMain: [

    {
      title: "Analytics",
      url: "/",
      icon: (
        <HugeiconsIcon icon={Analytics01Icon} strokeWidth={2} size={32} className="text-base" />
      ),
      isActive: true,
    },
    {
      title: "Invoices",
      url: "/invoices",
      icon: (
        <HugeiconsIcon icon={Invoice01Icon} strokeWidth={2}  size={32}/>
      ),
      badge: "10",
    },
  ],
 
}

export function DashboardSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar className="border-r-0 " {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
              <NavMain items={data.navMain} />
      <SidebarContent>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
