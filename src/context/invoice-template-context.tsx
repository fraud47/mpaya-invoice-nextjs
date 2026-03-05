"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type TemplateProperties = {
  id: string
  name: string
  preview: string
  backgroundColor?: string
  borderRadius?: string
}

type InvoiceTemplateContextType = {
  selectedTemplate: TemplateProperties | null
  setSelectedTemplate: (template: TemplateProperties) => void
}

const InvoiceTemplateContext = createContext<InvoiceTemplateContextType | undefined>(undefined)

export const useInvoiceTemplate = () => {
  const context = useContext(InvoiceTemplateContext)
  if (!context) throw new Error("useInvoiceTemplate must be used within a InvoiceTemplateProvider")
  return context
}

interface Props {
  children: ReactNode
}

export function InvoiceTemplateProvider({ children }: Props) {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateProperties | null>(null)

  return (
    <InvoiceTemplateContext.Provider value={{ selectedTemplate, setSelectedTemplate }}>
      {children}
    </InvoiceTemplateContext.Provider>
  )
}