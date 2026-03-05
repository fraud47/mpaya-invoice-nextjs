"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { Moon02Icon, Sun01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Prevent hydration mismatch
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = theme === "dark"

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <div
     
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {isDark ? (
         <HugeiconsIcon icon={Sun01Icon} strokeWidth={2} className="h-[1.2rem] w-[1.2rem] transition-all" />
      ) : (
        <HugeiconsIcon icon={Moon02Icon} strokeWidth={2} className="h-[1.2rem] w-[1.2rem] transition-all" />
      )}
    </div>
  )
}