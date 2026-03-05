"use client"

import Image from "next/image"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Search01Icon,
  Notification01Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"

import { ModeToggle } from "@/components/mode-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"

interface NavbarProps {
  brandText: string
  onOpenSidenav?: () => void
}

export default function DashboardNavbar({ brandText, onOpenSidenav }: NavbarProps) {

  return (
    <nav className="sticky top-4 z-40 flex items-center justify-between rounded-xl bg-muted backdrop-blur-xl p-4  mx-6">
      
      {/* Left Section */}
      <div>
        <div className="text-sm text-muted-foreground">
          Pages /{" "}
          <span className="capitalize text-foreground">
            {brandText}
          </span>
        </div>

        <h1 className="text-3xl font-bold capitalize mt-1">
          {brandText}
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 rounded-full bg-card px-2 py-2 shadow-xs">

        {/* Search */}
        <div className="flex items-center rounded-full bg-muted px-3">
          <HugeiconsIcon
            icon={Search01Icon}
            className="w-4 h-4 mr-1 text-muted-foreground"
            strokeWidth={2}
          />
          <Input
            placeholder="Search..."
            className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 h-8 w-40 py-5 placeholder:text-sm placeholder:font-semibold"
          />
        </div>

   
         <SidebarTrigger className={''} />

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger >
              <HugeiconsIcon
                icon={Notification01Icon}
                className="w-5 h-5"
              />
   
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              New update available
            </DropdownMenuItem>
            <DropdownMenuItem>
              System maintenance scheduled
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Info */}
        <DropdownMenu>
          <DropdownMenuTrigger  >
              <HugeiconsIcon
                icon={InformationCircleIcon}
                className="w-5 h-5"
              />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuItem>
              Documentation
            </DropdownMenuItem>
            <DropdownMenuItem>
              Support
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Dark Mode */}
        <ModeToggle />

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger >

              <Image
                src="/avatar.png"
                alt="User avatar"
                width={40}
                height={40}
                className="rounded-full"
              />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              👋 Hey, Adela
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              Newsletter Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-500">
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}