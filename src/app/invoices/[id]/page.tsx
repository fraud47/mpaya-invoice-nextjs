"use client"

import { useState } from "react"

import { defaultInvoiceData } from "@/lib/invoice-types"
import type { InvoiceData } from "@/lib/invoice-types"
import Navbar from "../_common/header"
import { SidebarNav } from "../_common/sidebar-nav"
import { SidebarPanels } from "../_common/sidebar-panels"
import { InvoiceForm } from "@/components/dashboard/invoices/invoice-form"
import { InvoicePreview } from "../_common/invoice-preview"

export default function InvoiceMaker() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultInvoiceData)
  const [activePanel, setActivePanel] = useState<string | null>(null)

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Nav */}
        <SidebarNav/>

        {/* Sidebar Panels */}
        <SidebarPanels
          activePanel={activePanel}
          onClose={() => setActivePanel(null)}
        />

        {/* Invoice Form */}
        <InvoiceForm data={invoiceData} onChange={setInvoiceData} />

        {/* Preview */}
        <div className="w-[420px] shrink-0">
          <InvoicePreview data={invoiceData} />
        </div>
      </div>
    </div>
  )
}
