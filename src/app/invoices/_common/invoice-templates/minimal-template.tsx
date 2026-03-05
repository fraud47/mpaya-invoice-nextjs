"use client"

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer"
import type { InvoiceData } from "@/lib/invoice-types"
import { formatDate, parseField, fmt, calcTotals } from "./shared"

const C = {
  black: "#111111",
  muted: "#666666",
  border: "#CCCCCC",
  white: "#FFFFFF",
}

const s = StyleSheet.create({
  page: { backgroundColor: C.white, padding: "40 50", fontFamily: "Helvetica" },
  title: { fontSize: 22, fontFamily: "Helvetica-Bold", color: C.black, textAlign: "right", marginBottom: 20 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  label: { fontSize: 7, color: C.muted, fontFamily: "Helvetica-Bold", textTransform: "uppercase", marginBottom: 2 },
  text: { fontSize: 8, color: C.black, lineHeight: 1.5 },
  bold: { fontSize: 8, color: C.black, fontFamily: "Helvetica-Bold" },
  divider: { borderBottomWidth: 1, borderBottomColor: C.border, marginBottom: 8 },
  tableHeader: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: C.black, paddingBottom: 4, marginBottom: 4 },
  headerText: { fontSize: 8, fontFamily: "Helvetica-Bold", color: C.black },
  tableRow: { flexDirection: "row", paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  rowText: { fontSize: 8, color: C.black },
  colNo: { width: 20 },
  colDesc: { flex: 1 },
  colQty: { width: 35, textAlign: "center" },
  colTotal: { width: 60, textAlign: "right" },
  totalsSection: { alignItems: "flex-end", marginTop: 12 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", width: 150, paddingVertical: 2 },
  totalLabel: { fontSize: 8, color: C.muted },
  totalValue: { fontSize: 8, color: C.black, fontFamily: "Helvetica-Bold" },
  grandRow: { flexDirection: "row", justifyContent: "space-between", width: 150, paddingTop: 4, borderTopWidth: 1, borderTopColor: C.black, marginTop: 3 },
  grandLabel: { fontSize: 9, color: C.black, fontFamily: "Helvetica-Bold" },
  grandValue: { fontSize: 9, color: C.black, fontFamily: "Helvetica-Bold" },
})

export function MinimalTemplate({ data }: { data: InvoiceData }) {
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

        <View style={s.divider} />

        <View style={s.tableHeader}>
          <Text style={[s.headerText, s.colNo]}>No.</Text>
          <Text style={[s.headerText, s.colDesc]}>Description</Text>
          <Text style={[s.headerText, s.colQty]}>Qty</Text>
          <Text style={[s.headerText, s.colTotal]}>Total</Text>
        </View>

        {data.items.map((item, i) => (
          <View key={item.id} style={s.tableRow}>
            <Text style={[s.rowText, s.colNo]}>{i + 1}</Text>
            <Text style={[s.rowText, s.colDesc]}>{item.name || "—"}</Text>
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
      </Page>
    </Document>
  )
}
