"use client"

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer"
import type { InvoiceData } from "@/lib/invoice-types"
import { formatDate, parseField, fmt, calcTotals } from "./shared"

const C = {
  dark: "#111111",
  muted: "#555555",
  border: "#CCCCCC",
  rowAlt: "#F5F5F5",
  white: "#FFFFFF",
}

const s = StyleSheet.create({
  page: { backgroundColor: C.white, padding: "35 40", fontFamily: "Helvetica" },
  title: {
    fontSize: 26, fontFamily: "Helvetica-Bold",
    color: C.dark, marginBottom: 20,
    borderBottomWidth: 2, borderBottomColor: C.dark, paddingBottom: 8,
  },
  infoRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  label: { fontSize: 7, color: C.muted, fontFamily: "Helvetica-Bold", textTransform: "uppercase", marginBottom: 2 },
  text: { fontSize: 8, color: C.dark, lineHeight: 1.5 },
  bold: { fontSize: 8, color: C.dark, fontFamily: "Helvetica-Bold" },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 2, borderBottomColor: C.dark,
    paddingBottom: 4, marginBottom: 2,
  },
  headerText: { fontSize: 8, fontFamily: "Helvetica-Bold", color: C.dark },
  tableRow: {
    flexDirection: "row", paddingVertical: 4,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  rowAlt: { backgroundColor: C.rowAlt },
  rowText: { fontSize: 8, color: C.dark },
  colBit: { width: 25 },
  colItem: { flex: 1 },
  colQty: { width: 35, textAlign: "center" },
  colTotal: { width: 60, textAlign: "right" },
  totalsSection: { alignItems: "flex-end", marginTop: 14 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", width: 155, paddingVertical: 2 },
  totalLabel: { fontSize: 8, color: C.muted },
  totalValue: { fontSize: 8, color: C.dark, fontFamily: "Helvetica-Bold" },
  grandRow: {
    flexDirection: "row", justifyContent: "space-between",
    width: 155, borderTopWidth: 2, borderTopColor: C.dark,
    paddingTop: 5, marginTop: 5,
  },
  grandLabel: { fontSize: 10, color: C.dark, fontFamily: "Helvetica-Bold" },
  grandValue: { fontSize: 10, color: C.dark, fontFamily: "Helvetica-Bold" },
  footer: { marginTop: 24, borderTopWidth: 1, borderTopColor: C.border, paddingTop: 8 },
  footerBold: { fontSize: 8, color: C.dark, fontFamily: "Helvetica-Bold" },
  footerText: { fontSize: 7, color: C.muted },
})

export function SimpleTemplate({ data }: { data: InvoiceData }) {
  const { subtotal, total } = calcTotals(data)
  const senderName = parseField(data.companyDetails, "name")
  const senderAddr = parseField(data.companyDetails, "address")
  const clientName = parseField(data.billTo, "name")
  const clientAddr = parseField(data.billTo, "address")

  return (
    <Document>
      <Page size="A4" style={s.page}>
        <Text style={s.title}>INVOICE</Text>

        <View style={s.infoRow}>
          <View style={{ flex: 1 }}>
            <Text style={s.label}>Sender</Text>
            <Text style={s.bold}>{senderName}</Text>
            <Text style={s.text}>{senderAddr}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.label}>Client</Text>
            <Text style={s.bold}>{clientName}</Text>
            <Text style={s.text}>{clientAddr}</Text>
          </View>
          <View style={{ width: 130, alignItems: "flex-end" }}>
            <Text style={s.text}>Date: {formatDate(data.dateIssued)}</Text>
            <Text style={s.text}>Due Date: {formatDate(data.payTerms)}</Text>
            <Text style={s.text}>Invoice #: {data.invoiceNumber}</Text>
          </View>
        </View>

        <View style={s.tableHeader}>
          <Text style={[s.headerText, s.colBit]}>Bit</Text>
          <Text style={[s.headerText, s.colItem]}>Item</Text>
          <Text style={[s.headerText, s.colQty]}>Qty</Text>
          <Text style={[s.headerText, s.colTotal]}>Total</Text>
        </View>

        {data.items.map((item, i) => (
          <View key={item.id} style={[s.tableRow, i % 2 === 1 ? s.rowAlt : {}]}>
            <Text style={[s.rowText, s.colBit]}>{i + 1}</Text>
            <Text style={[s.rowText, s.colItem]}>{item.name || "—"}</Text>
            <Text style={[s.rowText, s.colQty]}>{item.qty}</Text>
            <Text style={[s.rowText, s.colTotal]}>{fmt(item.amount)}</Text>
          </View>
        ))}

        <View style={s.totalsSection}>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Subtotal:</Text>
            <Text style={s.totalValue}>{fmt(subtotal)}</Text>
          </View>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Tax:</Text>
            <Text style={s.totalValue}>{fmt(data.tax)}</Text>
          </View>
          <View style={s.grandRow}>
            <Text style={s.grandLabel}>Total:</Text>
            <Text style={s.grandValue}>{fmt(total)}</Text>
          </View>
        </View>

        <View style={s.footer}>
          <Text style={s.footerBold}>{senderName}</Text>
          <Text style={s.footerText}>{data.notes || ""}</Text>
        </View>
      </Page>
    </Document>
  )
}
