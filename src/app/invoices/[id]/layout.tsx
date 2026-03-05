import DashboardNavbar from "@/components/dashboard/header";
import Navbar from "../_common/header";
import { InvoiceTemplateProvider } from "@/context/invoice-template-context";

const InvoiceLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <InvoiceTemplateProvider>
       <div className="min-h-screen bg-muted flex flex-col px-4">
      {/* The header stays sticky inside this container */}
      <Navbar brandText="Create Invoice" />
      <main className="w-full max-w-7xl mx-auto mt-8">
        {children}
      </main>
    </div>
      
    </InvoiceTemplateProvider>
   
  )
}

export default InvoiceLayout;