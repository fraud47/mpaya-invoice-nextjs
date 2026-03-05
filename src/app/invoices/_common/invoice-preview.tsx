"use client"

import { useState, useEffect } from "react"
import type { PDFViewerProps, PDFDownloadLinkProps } from "@react-pdf/renderer"
import { Button } from "@/components/ui/button"
import { useInvoiceTemplate } from "@/context/invoice-template-context"
import type { InvoiceData } from "@/lib/invoice-types"

type DocFactory = React.ComponentType<{ data: InvoiceData }>

type PDFViewerComponent     = React.ComponentType<PDFViewerProps>
type PDFDownloadLinkComponent = React.ComponentType<PDFDownloadLinkProps>

const TEMPLATE_LOADERS: Record<string, () => Promise<DocFactory>> = {
  modern:       () => import("./invoice-templates/modern-template").then((m) => m.ModernTemplate),
  minimal:      () => import("./invoice-templates/minimal-template").then((m) => m.MinimalTemplate),
  classic:      () => import("./invoice-templates/classic-template").then((m) => m.ClassicTemplate),
  corporate:    () => import("./invoice-templates/corporate-template").then((m) => m.CorporateTemplate),
  creative:     () => import("./invoice-templates/creative-template").then((m) => m.CreativeTemplate),
  cleans:       () => import("./invoice-templates/cleans-template").then((m) => m.CleansTemplate),
  clean:        () => import("./invoice-templates/clean-template").then((m) => m.CleanTemplate),
  professional: () => import("./invoice-templates/professional-template").then((m) => m.ProfessionalTemplate),
  elegant:      () => import("./invoice-templates/elegant-template").then((m) => m.ElegantTemplate),
  simple:       () => import("./invoice-templates/simple-template").then((m) => m.SimpleTemplate),
}

interface InvoicePreviewProps {
  data: InvoiceData
}

export function InvoicePreview({ data }: InvoicePreviewProps) {
  const { selectedTemplate } = useInvoiceTemplate()

  const [PDFViewer, setPDFViewer]               = useState<PDFViewerComponent | null>(null)
  const [PDFDownloadLink, setPDFDownloadLink]   = useState<PDFDownloadLinkComponent | null>(null)
  const [TemplateDoc, setTemplateDoc]           = useState<DocFactory | null>(null)

  useEffect(() => {
    import("@react-pdf/renderer").then((mod) => {
      setPDFViewer(() => mod.PDFViewer as PDFViewerComponent)
      setPDFDownloadLink(() => mod.PDFDownloadLink as PDFDownloadLinkComponent)
    })
  }, [])

  const templateId = selectedTemplate?.id ?? "modern"
  useEffect(() => {
    const loader = TEMPLATE_LOADERS[templateId] ?? TEMPLATE_LOADERS.modern
    loader().then((component) => setTemplateDoc(() => component))
  }, [templateId])

  const fileName = `invoice-${data.invoiceNumber || "export"}.pdf`
  const isReady  = PDFViewer && PDFDownloadLink && TemplateDoc

  return (
    <div className="flex h-full flex-col bg-muted/50">
      <div className="px-6 pt-5 pb-3">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Preview Invoice</h2>
          {selectedTemplate && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {selectedTemplate.name}
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-hidden px-6 pb-4">
        {isReady ? (
          <PDFViewer
            width="100%"
            height="100%"
            style={{ border: "none", borderRadius: "12px" }}
            showToolbar={false}
          >
            <TemplateDoc data={data} />
          </PDFViewer>
        ) : (
          <div className="flex h-full items-center justify-center rounded-xl border border-border bg-card">
            <p className="text-sm text-muted-foreground">Loading preview…</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-border bg-card px-6 py-3">
        <Button
          variant="outline"
          className="h-10 rounded-lg border-border bg-card px-6 font-medium text-foreground hover:bg-accent"
        >
          Save
        </Button>

        {isReady && (
          <PDFDownloadLink
            document={<TemplateDoc data={data} />}
            fileName={fileName}
          >
            {({ loading }: { loading: boolean }) => (
              <Button
                variant="outline"
                className="h-10 rounded-lg border-border bg-card px-6 font-medium text-foreground hover:bg-accent"
                disabled={loading}
              >
                {loading ? "Preparing…" : "Export PDF"}
              </Button>
            )}
          </PDFDownloadLink>
        )}

        <Button className="h-10 px-6">Save and Send</Button>
      </div>
    </div>
  )
}