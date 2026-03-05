'use client';


import { HugeiconsIcon } from "@hugeicons/react";
import { AddCircleHalfDotIcon} from "@hugeicons/core-free-icons";
import StatCard from "@/components/dashboard/invoices/stat-card";
import Link from "next/link";
import { DataTable } from "./_components/data-table";
import { columns, Invoice } from "./_components/invoice-columns";
import { Card } from "@/components/ui/card";


const data: Invoice[] = [
  {
    id: "1",
    invoiceNo: "INV-001",
    client: "ABC Hardware",
    date: "2026-03-01",
    amount: 1200,
    status: "Paid",
  },
  {
    id: "2",
    invoiceNo: "INV-002",
    client: "Delta Construction",
    date: "2026-03-02",
    amount: 850,
    status: "Pending",
  },
  {
    id: "3",
    invoiceNo: "INV-003",
    client: "Prime Clinic",
    date: "2026-03-03",
    amount: 640,
    status: "Overdue",
  },
]

export default function InvoiceListPage() {
  return (
    <div className="space-y-2 p-2 ">
 

      {/* metrics cards modeled after screenshot */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Paid" value="47" />
                 <StatCard title="Unpaid" value="47" />
                <StatCard title="Pending" value="8" />
                 <StatCard title="Overdue" value="195" />
           
      </div>

     <div className="flex flex-col">
      <div className="overflow-x-auto">
        <div className="min-w-full inline-block align-middle">


<Card  className="bg-background rounded-2xl p-6">
  <div className="flex items-end w-full justify-end">
  <Link href="/invoices/create" className="flex items-center gap-2 px-4 py-2 text-sm font-medium hover:bg-muted text-muted-foreground ">
    <HugeiconsIcon icon={AddCircleHalfDotIcon} strokeWidth={2}
    className="size-5" />
   <h4 className="text-base font-semibold"> Add Invoice</h4>
  </Link>
  </div>
 
  <DataTable columns={columns} data={data} />
</Card>

              

        </div>
      </div>
    </div>
    </div>
  );
}
