"use client"

import * as React from "react"
import { format } from "date-fns"
import { HugeiconsIcon } from "@hugeicons/react"
import { ChevronDown } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { cn } from "@/lib/utils"

export interface DatePickerProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
  disabled?: boolean
}

export const DatePicker = React.forwardRef<
  HTMLButtonElement,
  DatePickerProps
>(function DatePicker(
  {
    value,
    onChange,
    placeholder = "Pick a date",
    className,
    disabled,
  },
  ref
) {
  return (
    <Popover>
      <PopoverTrigger  ref={ref}
          disabled={disabled}
          data-empty={!value}
           className={cn(
            "w-16 flex justify-between text-left font-normal",
            "data-[empty=true]:text-muted-foreground",
            className
          )}
          >
          {value ? format(value, "PPP") : <span className="text-sm font-semibold">{placeholder}</span>}
          <HugeiconsIcon icon={ChevronDown} className="w-4 h-4" />
     
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          defaultMonth={value}
        />
      </PopoverContent>
    </Popover>
  )
})