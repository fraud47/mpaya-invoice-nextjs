"use client"

import { HugeiconsIcon } from "@hugeicons/react"
import {
  Cancel01Icon,
  Search01Icon,
  FilterHorizontalIcon
} from "@hugeicons/core-free-icons"

import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

interface SidebarPanelProps {
  activePanel: string | null
  onClose: () => void
}

const templateThumbnails = [
  { id: 1, color: "bg-[#2563eb]", label: "Professional Blue" },
  { id: 2, color: "bg-[#1e40af]", label: "Business Dark" },
  { id: 3, color: "bg-[#3b82f6]", label: "Modern Blue" },
  { id: 4, color: "bg-[#1e3a5f]", label: "Corporate" },
  { id: 5, color: "bg-[#2563eb]", label: "Clean Invoice" },
  { id: 6, color: "bg-[#1d4ed8]", label: "Standard" },
  { id: 7, color: "bg-[#374151]", label: "Dark Minimal" },
  { id: 8, color: "bg-[#1e3a5f]", label: "Navy Pro" },
]

function TemplatePanel() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">

        <div className="relative flex-1">
          <HugeiconsIcon
            icon={Search01Icon}
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />

          <Input
            className="h-9 bg-card pl-9 text-sm"
            placeholder="Search menu"
          />
        </div>

        <button className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-accent">
          <HugeiconsIcon icon={FilterHorizontalIcon} size={16} />
        </button>

      </div>

      <ScrollArea className="h-[calc(100vh-200px)]">
        <div className="grid grid-cols-2 gap-3 pr-2">
          {templateThumbnails.map((t) => (
            <div
              key={t.id}
              className="group cursor-pointer overflow-hidden rounded-lg border border-border transition-all hover:border-[#2563eb] hover:shadow-md"
            >
              <div className={`h-[140px] ${t.color} relative`}>
                <div className="absolute inset-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-2.5 w-12 rounded bg-white/30" />
                    <div className="h-2 w-8 rounded bg-white/20" />
                  </div>

                  <div className="h-1.5 w-16 rounded bg-white/20" />

                  <div className="mt-3 space-y-1">
                    <div className="h-1 w-full rounded bg-white/15" />
                    <div className="h-1 w-full rounded bg-white/15" />
                    <div className="h-1 w-3/4 rounded bg-white/15" />
                  </div>

                  <div className="mt-2 space-y-1">
                    <div className="h-1 w-full rounded bg-white/10" />
                    <div className="h-1 w-full rounded bg-white/10" />
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

export function SidebarPanels({ activePanel, onClose }: SidebarPanelProps) {

  if (!activePanel) return null

  const panelTitle: Record<string, string> = {
    discover: "Discover",
    template: "Templates",
    layout: "Layout",
    assets: "Assets",
    color: "Color",
    background: "Background",
    shapes: "Shapes",
    photos: "Photos",
  }

  return (
    <div className="flex h-full w-[280px] shrink-0 flex-col border-r border-border bg-card">

      <div className="flex items-center justify-between px-4 py-4">

        <h3 className="text-lg font-semibold text-foreground">
          {panelTitle[activePanel] || "Panel"}
        </h3>

        <button
          onClick={onClose}
          className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={16} />
        </button>

      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <TemplatePanel />
      </div>

    </div>
  )
}