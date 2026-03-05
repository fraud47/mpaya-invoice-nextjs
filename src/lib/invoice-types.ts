export interface LineItem {
  id: string
  name: string
  rate: number
  qty: number
  amount: number
}

export interface InvoiceData {
  logo: string | null
  invoiceNumber: string
  companyDetails: string
  billTo: string
  dateIssued: string
  payTerms: string
  items: LineItem[]
  notes: string
  tax: number
  discount: number
  shippingFee: number
}

export type SidebarPanel = 'discover' | 'template' | 'layout' | 'assets' | 'color' | 'background' | 'shapes' | 'photos' | null

export const defaultInvoiceData: InvoiceData = {
  logo: null,
  invoiceNumber: "#002121",
  companyDetails: "Musemind, Road 3, Block B, Banasree, Dhaka.",
  billTo: "Panther, 456 Second St. Ste 789, Brooklyn, NY 11207",
  dateIssued: "2023-05-27",
  payTerms: "2023-05-30",
  items: [
    { id: "1", name: "Ecommerce website redesign", rate: 4000, qty: 5, amount: 20000 },
    { id: "2", name: "Logo design", rate: 8000, qty: 1, amount: 8000 },
    { id: "3", name: "Dashboard design", rate: 1000, qty: 15, amount: 15000 },
  ],
  notes: "Payment is due within 15 days",
  tax: 0,
  discount: 0,
  shippingFee: 0,
}
