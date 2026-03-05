"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { InvoiceData, LineItem } from "@/lib/invoice-types"
import { Add01Icon, CancelCircleHalfDotIcon, Upload01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

interface InvoiceFormProps {
  data: InvoiceData
  onChange: (data: InvoiceData) => void
}

export function InvoiceForm({ data, onChange }: InvoiceFormProps) {
  const updateField = <K extends keyof InvoiceData>(
    key: K,
    value: InvoiceData[K]
  ) => {
    onChange({ ...data, [key]: value })
  }

  const updateItem = (index: number, field: keyof LineItem, value: string | number) => {
    const newItems = [...data.items]
    newItems[index] = { ...newItems[index], [field]: value }
    if (field === "rate" || field === "qty") {
      newItems[index].amount = Number(newItems[index].rate) * Number(newItems[index].qty)
    }
    onChange({ ...data, items: newItems })
  }

  const addItem = () => {
    onChange({
      ...data,
      items: [
        ...data.items,
        { id: String(Date.now()), name: "", rate: 0, qty: 1, amount: 0 },
      ],
    })
  }

  const removeItem = (index: number) => {
    const newItems = data.items.filter((_, i) => i !== index)
    onChange({ ...data, items: newItems })
  }

  const subtotal = data.items.reduce((sum, item) => sum + item.amount, 0)
  const total = subtotal + data.tax - data.discount + data.shippingFee

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => {
        updateField("logo", ev.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background p-6">
      <div className="mx-auto max-w-[580px] space-y-6">
        {/* Logo & Invoice Number */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="mb-1.5 block text-sm font-medium text-foreground">Logo</label>
            <label className="flex h-[80px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-card transition-colors hover:border-muted-foreground">
              <input
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                className="hidden"
                onChange={handleLogoUpload}
              />
              {data.logo ? (
                <img
                  src={data.logo}
                  alt="Company logo"
                  className="max-h-[60px] max-w-[160px] object-contain"
                />
              ) : (
                <>
                  <HugeiconsIcon icon={Upload01Icon} className="mb-1 size-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">Upload file</span>
                  <span className="text-[11px] text-muted-foreground">
                    JPG, JPEG, PNG, less than 5MB
                  </span>
                </>
              )}
            </label>
          </div>
          <div className="flex-1">
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Invoice number
            </label>
            <Input
              value={data.invoiceNumber}
              onChange={(e) => updateField("invoiceNumber", e.target.value)}
              className="h-10 bg-card"
            />
          </div>
        </div>

        {/* Company Details & Bill To */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Your company details
            </label>
            <Textarea
              value={data.companyDetails}
              onChange={(e) => updateField("companyDetails", e.target.value)}
              className="min-h-[72px] resize-y bg-card"
              rows={3}
            />
          </div>
          <div className="flex-1">
            <label className="mb-1.5 block text-sm font-medium text-foreground">Bill to</label>
            <Textarea
              value={data.billTo}
              onChange={(e) => updateField("billTo", e.target.value)}
              className="min-h-[72px] resize-y bg-card"
              rows={3}
            />
          </div>
        </div>

        {/* Dates */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Date issued
            </label>
            <div className="relative">
              <Input
                type="date"
                value={data.dateIssued}
                onChange={(e) => updateField("dateIssued", e.target.value)}
                className="h-10 bg-card"
              />
            </div>
          </div>
          <div className="flex-1">
            <label className="mb-1.5 block text-sm font-medium text-foreground">Pay terms</label>
            <div className="relative">
              <Input
                type="date"
                value={data.payTerms}
                onChange={(e) => updateField("payTerms", e.target.value)}
                className="h-10 bg-card"
              />
            </div>
          </div>
        </div>

        {/* Line Items */}
        <div>
          <div className="mb-3 flex items-center text-sm font-medium text-foreground">
            <span className="flex-1">Item</span>
            <span className="w-[100px] text-center">Rate</span>
            <span className="w-[56px] text-center">Qty</span>
            <span className="w-[100px] text-center">Amount</span>
            <span className="w-9" />
          </div>
          <div className="space-y-2.5">
            {data.items.map((item, i) => (
              <div key={item.id || i} className="flex items-center gap-2">
                <Input
                  value={item.name}
                  onChange={(e) => updateItem(i, "name", e.target.value)}
                  className="h-10 flex-1 bg-card"
                  placeholder="Item description"
                />
                <div className="relative w-[100px]">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                  <Input
                    type="number"
                    value={item.rate || ""}
                    onChange={(e) => updateItem(i, "rate", Number(e.target.value))}
                    className="h-10 bg-card pl-7 text-sm"
                    placeholder="0"
                  />
                </div>
                <Input
                  type="number"
                  value={item.qty || ""}
                  onChange={(e) => updateItem(i, "qty", Number(e.target.value))}
                  className="h-10 w-[56px] bg-card text-center text-sm"
                  placeholder="0"
                />
                <div className="flex h-10 w-[100px] items-center justify-center rounded-md border border-border bg-card px-2 text-sm text-foreground">
                  ${item.amount.toLocaleString()}
                </div>
                <button
                  onClick={() => removeItem(i)}
                  className="flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  aria-label="Remove item"
                >
                   < HugeiconsIcon icon={CancelCircleHalfDotIcon} className="size-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Add Item */}
          <div className="mt-5 flex flex-col items-center">
            <button
              onClick={addItem}
              className="flex size-10 items-center justify-center rounded-full bg-[#2563eb] text-white transition-colors hover:bg-[#1d4ed8]"
              aria-label="Add item"
            >
              <  HugeiconsIcon icon={Add01Icon} className="size-5" />
            </button>
            <span className="mt-1.5 text-sm font-medium text-[#2563eb]">Add Item</span>
          </div>
        </div>

        {/* Notes & Totals */}
        <div className="flex gap-6">
          <div className="flex-1">
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Notes /payment terms
            </label>
            <Textarea
              value={data.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              className="min-h-[100px] resize-y bg-card"
              rows={5}
              placeholder="Payment is due within 15 days"
            />
          </div>
          <div className="w-[230px] shrink-0 space-y-3 pt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="text-sm font-semibold text-foreground">
                ${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">Tax</span>
              <Input
                type="number"
                value={data.tax || ""}
                onChange={(e) => updateField("tax", Number(e.target.value))}
                className="h-8 w-[130px] bg-card text-right text-sm"
                placeholder="$0.00"
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">Discount</span>
              <Input
                type="number"
                value={data.discount || ""}
                onChange={(e) => updateField("discount", Number(e.target.value))}
                className="h-8 w-[130px] bg-card text-right text-sm"
                placeholder="$0.00"
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">Shipping free</span>
              <Input
                type="number"
                value={data.shippingFee || ""}
                onChange={(e) => updateField("shippingFee", Number(e.target.value))}
                className="h-8 w-[130px] bg-card text-right text-sm"
                placeholder="$0.00"
              />
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="text-sm font-semibold text-[#2563eb]">Total</span>
              <span className="text-lg font-bold text-[#2563eb]">
                ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
