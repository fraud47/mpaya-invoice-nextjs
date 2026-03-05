import type { InvoiceData } from "@/lib/invoice-types"

export function formatDate(dateStr: string): string {
  if (!dateStr) return ""
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
}

export function parseField(str: string, part: "name" | "address"): string {
  if (!str) return ""
  const parts = str.split(",")
  if (part === "name") return parts[0]?.trim() || ""
  return parts.slice(1).join(",").trim()
}

export function fmt(n: number): string {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2 })
}

export function calcTotals(data: InvoiceData) {
  const subtotal = data.items.reduce((s, i) => s + i.amount, 0)
  const total = subtotal + data.tax - data.discount + data.shippingFee
  return { subtotal, total }
}
