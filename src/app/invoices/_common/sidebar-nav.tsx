"use client"

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CompassIcon,
  File02Icon,
  Layout04Icon,
  Diamond02Icon,
  PaintBoardIcon,
  GridViewIcon,
  SquareIcon,
  Image02Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@base-ui/react"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { InvoiceTemplates } from "./invoice-templates"


type SidebarItem = {
  id: string
  label: string
  icon: React.ReactNode
}

const sidebarItems: SidebarItem[] = [
  { id: "discover", label: "Discover", icon: <HugeiconsIcon icon={CompassIcon} size={20} /> },
  { id: "template", label: "Template", icon: <HugeiconsIcon icon={File02Icon} size={20} /> },
  { id: "layout", label: "Layout", icon: <HugeiconsIcon icon={Layout04Icon} size={20} /> },
  { id: "assets", label: "Assets", icon: <HugeiconsIcon icon={Diamond02Icon} size={20} /> },
  { id: "color", label: "Color", icon: <HugeiconsIcon icon={PaintBoardIcon} size={20} /> },
  { id: "background", label: "Background", icon: <HugeiconsIcon icon={GridViewIcon} size={20} /> },
  { id: "shapes", label: "Shapes", icon: <HugeiconsIcon icon={SquareIcon} size={20} /> },
  { id: "photos", label: "Photos", icon: <HugeiconsIcon icon={Image02Icon} size={20} /> },
]

export function SidebarNav() {
  const [activePanel, setActivePanel] = useState<string | null>(null)

  return (
    <>
      {/* Sidebar */}
      <nav className="flex h-full w-[80px] shrink-0 flex-col items-center gap-1 border-r border-border bg-card py-4 overflow-y-auto">
        {sidebarItems.map((item) => (
          <Button
            key={item.id}
            onClick={() => setActivePanel(item.id)}
            className={cn(
              "flex w-[64px] flex-col items-center gap-1 rounded-lg px-2 py-2.5 text-[11px] font-medium transition-colors",
              activePanel === item.id
                ? "bg-background text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </Button>
        ))}
      </nav>

      {/* Sheet Panel */}
      <Sheet open={!!activePanel} onOpenChange={() => setActivePanel(null)}>
        <SheetContent side="left" className="w-[360px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="capitalize">
              {activePanel}
            </SheetTitle>
          </SheetHeader>

          <div className="mt-4">
            {activePanel === "template" && (
              <InvoiceTemplates/>
            )}

            {activePanel !== "template" && (
              <div className="text-sm text-muted-foreground">
                Content for <span className="font-semibold">{activePanel}</span> panel.
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}