"use client"

import { usePathname } from "next/navigation"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon: React.ReactNode
    isActive?: boolean
  }[]
}) {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {items.map((item) => {
        const isActive = pathname === item.url || pathname.startsWith(item.url + "/")
        return (
          <SidebarMenuItem key={item.title} >
           
            <SidebarMenuButton
            
              isActive={isActive}
              render={<a href={item.url} />}
    
          
            >
                 <div
                  className={cn(
                    "transition-colors mr-2",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  {item.icon}
                </div>
           
              <span className={cn("text-base font-semibold", !isActive&&'text-muted-foreground',)}>
                {item.title}
              </span>
               {isActive && (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-1 rounded-full bg-primary" />
            )}
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}
