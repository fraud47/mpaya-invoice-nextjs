"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpDownIcon, MoreHorizontalIcon } from "@hugeicons/core-free-icons"

export type Invoice = {
  id: string
  invoiceNo: string
  client: string
  date: string
  amount: number
  status: "Paid" | "Pending" | "Overdue"
}

export const columns: ColumnDef<Invoice>[] = [
  {
    accessorKey: "invoiceNo",
    header: "Invoice #",
  },
  {
    accessorKey: "client",
    header: "Client",
  },
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className={'text-sm font-semibold'}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Amount
        <HugeiconsIcon icon={ArrowUpDownIcon} className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"))
      return <div>ZWL {amount.toFixed(2)}</div>
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string

      const variant =
        status === "Paid"
          ? "default"
          : status === "Pending"
          ? "secondary"
          : "destructive"

      return <Badge variant={variant}
      className="text-sm p-3">{status}</Badge>
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const invoice = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger >
         
              <HugeiconsIcon icon={MoreHorizontalIcon} className="h-4 w-4" />
            
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>View</DropdownMenuItem>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]