"use client"

import { Document, Page, Text, View, StyleSheet, Image } from "@react-pdf/renderer"
import type { InvoiceData } from "@/lib/invoice-types"
import { formatDate, parseField, fmt, calcTotals } from "./shared"

const C = {
  blue: "#2B6CB8",
  lightBlue: "#EBF2FB",
  darkText: "#1A1A1A",
  mutedText: "#555555",
  white: "#FFFFFF",
  rowEven: "#F5F9FF",
  border: "#D0DFF0",
  totalBg: "#2B6CB8",
}

const s = StyleSheet.create({
  page: { flexDirection: "row", backgroundColor: C.white, fontFamily: "Helvetica" },
  leftBar: { width: 10, backgroundColor: C.blue },
  body: { flex: 1, padding: "30 30 30 20" },
  // Header
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 },
  logoBox: { flexDirection: "row", alignItems: "center", gap: 8 },
  logoCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.blue, justifyContent: "center", alignItems: "center" },
  logoLetter: { color: C.white, fontSize: 14, fontFamily: "Helvetica-Bold" },
  invoiceTitle: { fontSize: 22, fontFamily: "Helvetica-Bold", color: C.blue, letterSpacing: 1 },
  // Info block
  infoRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 },
  sectionLabel: { fontSize: 7, color: C.mutedText, fontFamily: "Helvetica-Bold", textTransform: "uppercase", marginBottom: 2 },
  infoText: { fontSize: 8, color: C.darkText, lineHeight: 1.5 },
  infoTextBold: { fontSize: 8, color: C.darkText, fontFamily: "Helvetica-Bold" },
  // Table
  tableHeader: { flexDirection: "row", backgroundColor: C.blue, padding: "5 8", borderRadius: 2 },
  tableHeaderText: { color: C.white, fontSize: 8, fontFamily: "Helvetica-Bold" },
  tableRow: { flexDirection: "row", padding: "5 8", borderBottomWidth: 1, borderBottomColor: C.border },
  tableRowAlt: { backgroundColor: C.rowEven },
  tableText: { fontSize: 8, color: C.darkText },
  colNo: { width: 20 },
  colDesc: { flex: 1 },
  colQty: { width: 30, textAlign: "center" },
  colTotal: { width: 55, textAlign: "right" },
  // Totals
  totalsSection: { marginTop: 10, alignItems: "flex-end" },
  totalRow: { flexDirection: "row", justifyContent: "space-between", width: 160, padding: "3 0" },
  totalLabel: { fontSize: 8, color: C.mutedText },
  totalValue: { fontSize: 8, color: C.darkText, fontFamily: "Helvetica-Bold" },
  grandTotalBox: { backgroundColor: C.totalBg, flexDirection: "row", justifyContent: "space-between", width: 160, padding: "5 8", borderRadius: 2, marginTop: 3 },
  grandTotalLabel: { fontSize: 9, color: C.white, fontFamily: "Helvetica-Bold" },
  grandTotalValue: { fontSize: 9, color: C.white, fontFamily: "Helvetica-Bold" },
  // Footer
  footer: { marginTop: 20, borderTopWidth: 1, borderTopColor: C.border, paddingTop: 8 },
  footerText: { fontSize: 7, color: C.mutedText },
  footerBold: { fontSize: 8, color: C.darkText, fontFamily: "Helvetica-Bold" },
})

export function ModernTemplate({ data }: { data: InvoiceData }) {
  const { subtotal, total } = calcTotals(data)
  const senderName = parseField(data.companyDetails, "name")
  const senderAddr = parseField(data.companyDetails, "address")
  const clientName = parseField(data.billTo, "name")
  const clientAddr = parseField(data.billTo, "address")

  return (
    <Document>
      <Page size="A4" style={s.page}>
        <View style={s.leftBar} />
        <View style={s.body}>
          {/* Header */}
          <View style={s.header}>
            <View style={s.logoBox}>
              <View style={s.logoCircle}>
                <Text style={s.logoLetter}>A</Text>
              </View>
            </View>
            <Text style={s.invoiceTitle}>INVOICE</Text>
          </View>

          {/* Sender / Client / Dates */}
          <View style={s.infoRow}>
            <View style={{ flex: 1 }}>
              <Text style={s.sectionLabel}>Sender</Text>
              <Text style={s.infoTextBold}>{senderName}</Text>
              <Text style={s.infoText}>{senderAddr}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.sectionLabel}>Client</Text>
              <Text style={s.infoTextBold}>{clientName}</Text>
              <Text style={s.infoText}>{clientAddr}</Text>
            </View>
            <View style={{ width: 120, alignItems: "flex-end" }}>
              <Text style={s.infoText}>Date: {formatDate(data.dateIssued)}</Text>
              <Text style={s.infoText}>Due Date: {formatDate(data.payTerms)}</Text>
              <Text style={s.infoText}>Invoice #: {data.invoiceNumber}</Text>
            </View>
          </View>

          {/* Table */}
          <View style={s.tableHeader}>
            <Text style={[s.tableHeaderText, s.colNo]}>No.</Text>
            <Text style={[s.tableHeaderText, s.colDesc]}>Description</Text>
            <Text style={[s.tableHeaderText, s.colQty]}>Qty</Text>
            <Text style={[s.tableHeaderText, s.colTotal]}>Total</Text>
          </View>
          {data.items.map((item, i) => (
            <View key={item.id} style={[s.tableRow, i % 2 === 1 ? s.tableRowAlt : {}]}>
              <Text style={[s.tableText, s.colNo]}>{i + 1}</Text>
              <Text style={[s.tableText, s.colDesc]}>{item.name || "—"}</Text>
              <Text style={[s.tableText, s.colQty]}>{item.qty}</Text>
              <Text style={[s.tableText, s.colTotal]}>{fmt(item.amount)}</Text>
            </View>
          ))}

          {/* Totals */}
          <View style={s.totalsSection}>
            <View style={s.totalRow}>
              <Text style={s.totalLabel}>Subtotal:</Text>
              <Text style={s.totalValue}>{fmt(subtotal)}</Text>
            </View>
            <View style={s.totalRow}>
              <Text style={s.totalLabel}>Tax:</Text>
              <Text style={s.totalValue}>{fmt(data.tax)}</Text>
            </View>
            <View style={s.grandTotalBox}>
              <Text style={s.grandTotalLabel}>Total:</Text>
              <Text style={s.grandTotalValue}>{fmt(total)}</Text>
            </View>
          </View>

          {/* Footer */}
          <View style={s.footer}>
            <Text style={s.footerBold}>{senderName}</Text>
            <Text style={s.footerText}>{data.notes || ""}</Text>
          </View>
        </View>
      </Page>
    </Document>
  )
}
