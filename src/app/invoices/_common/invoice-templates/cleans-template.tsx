"use client"

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer"
import type { InvoiceData } from "@/lib/invoice-types"
import { formatDate, parseField, fmt, calcTotals } from "./shared"

const C = {
  green: "#16A34A",
  lightGreen: "#DCFCE7",
  mintBg: "#F0FDF4",
  dark: "#1A1A1A",
  muted: "#555555",
  border: "#BBF7D0",
  white: "#FFFFFF",
  rowAlt: "#F0FDF4",
}

const s = StyleSheet.create({
  page: { backgroundColor: C.white, fontFamily: "Helvetica" },
  topBand: {
    backgroundColor: C.lightGreen,
    padding: "14 30 12 30",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 2,
    borderBottomColor: C.green,
  },
  titleText: { fontSize: 16, fontFamily: "Helvetica-Bold", color: C.green },
  body: { padding: "20 30 30 30" },
  infoRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 18 },
  label: { fontSize: 7, color: C.green, fontFamily: "Helvetica-Bold", textTransform: "uppercase", marginBottom: 2 },
  text: { fontSize: 8, color: C.dark, lineHeight: 1.5 },
  bold: { fontSize: 8, color: C.dark, fontFamily: "Helvetica-Bold" },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: C.green,
    padding: "5 8",
  },
  headerText: { fontSize: 8, fontFamily: "Helvetica-Bold", color: C.white },
  tableRow: {
    flexDirection: "row", padding: "5 8",
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  rowAlt: { backgroundColor: C.rowAlt },
  rowText: { fontSize: 8, color: C.dark },
  colBit: { width: 22 },
  colItem: { flex: 1 },
  colQty: { width: 35, textAlign: "center" },
  colTotal: { width: 60, textAlign: "right" },
  totalsSection: { alignItems: "flex-end", marginTop: 12 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", width: 155, paddingVertical: 2 },
  totalLabel: { fontSize: 8, color: C.muted },
  totalValue: { fontSize: 8, color: C.dark, fontFamily: "Helvetica-Bold" },
  grandBox: {
    backgroundColor: C.green,
    flexDirection: "row", justifyContent: "space-between",
    width: 155, padding: "5 8", borderRadius: 2, marginTop: 4,
  },
  grandLabel: { fontSize: 9, color: C.white, fontFamily: "Helvetica-Bold" },
  grandValue: { fontSize: 9, color: C.white, fontFamily: "Helvetica-Bold" },
  footer: { marginTop: 16, padding: "0 30" },
  footerBold: { fontSize: 8, color: C.dark, fontFamily: "Helvetica-Bold" },
  footerText: { fontSize: 7, color: C.muted },
})

export function CleansTemplate({ data }: { data: InvoiceData }) {
  const { subtotal, total } = calcTotals(data)
  const senderName = parseField(data.companyDetails, "name")
  const senderAddr = parseField(data.companyDetails, "address")
  const clientName = parseField(data.billTo, "name")
  const clientAddr = parseField(data.billTo, "address")

  return (
    <Document>
      <Page size="A4" style={s.page}>
        <View style={s.topBand}>
          <Text style={s.titleText}>Cleans Invoice</Text>
          <Text style={[s.text, { color: C.green, fontFamily: "Helvetica-Bold" }]}>
            #{data.invoiceNumber}
          </Text>
        </View>

        <View style={s.body}>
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
            <View style={s.grandBox}>
              <Text style={s.grandLabel}>Total:</Text>
              <Text style={s.grandValue}>{fmt(total)}</Text>
            </View>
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
