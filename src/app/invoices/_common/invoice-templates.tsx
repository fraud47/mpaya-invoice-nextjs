"use client"

import Image from "next/image"
import { HugeiconsIcon } from "@hugeicons/react"
import { EyeIcon, Add01Icon } from "@hugeicons/core-free-icons"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useInvoiceTemplate } from "@/context/invoice-template-context"

type Template = {
  id: string
  name: string
  preview: string
}

const templates: Template[] = [
  { id: "modern", name: "Modern", preview: "/templates/template_1.png" },
  { id: "minimal", name: "Minimal", preview: "/templates/template_2.png" },
  { id: "classic", name: "Classic", preview: "/templates/template_3.png" },
  { id: "corporate", name: "Corporate", preview: "/templates/template_4.png" },
  { id: "creative", name: "Creative", preview: "/templates/template_5.png" },
  { id: "clean", name: "Clean", preview: "/templates/template_6.png" },
  { id: "professional", name: "Professional", preview: "/templates/template_7.png" },
  { id: "elegant", name: "Elegant", preview: "/templates/template_8.png" },
  { id: "simple", name: "Simple", preview: "/templates/template_9.png" },
]

interface Props {
  onSelect?: (templateId: string) => void
}



export function InvoiceTemplates() {
  const { setSelectedTemplate } = useInvoiceTemplate()

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">Invoice Templates</h2>
        <p className="text-sm text-muted-foreground">
          Choose a template to start designing your invoice
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {templates.map((template) => (
          <Card
            key={template.id}
            className="group overflow-hidden cursor-pointer hover:shadow-lg transition"
          >
            <CardContent className="p-0">
              <div className="relative aspect-[3/4] bg-muted">
                <Image
                  src={template.preview}
                  alt={template.name}
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                  <Button
                    size="sm"
                    onClick={() =>
                      setSelectedTemplate({
                        ...template,
                        backgroundColor: "#ffffff", // default bg
                        borderRadius: "1rem",       // default shape
                      })
                    }
                  >
                    Use
                  </Button>
                </div>
              </div>

              <div className="p-3 text-sm font-medium text-center">{template.name}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}