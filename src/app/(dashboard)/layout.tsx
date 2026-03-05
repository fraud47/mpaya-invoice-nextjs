import React from 'react'
import { TooltipProvider } from "@/components/ui/tooltip"
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar'

import DashboardHeader from "@/components/dashboard/header";
import Navbar from '../invoices/_common/header';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen overflow-hidden">
      <TooltipProvider>
        <SidebarProvider>
           <DashboardSidebar />
          <SidebarInset className="flex flex-col">
           
           <div className="min-h-screen bg-muted flex flex-col px-4">
               <Navbar brandText="Invoices"/>
               <main className=" w-full max-w-5xl mx-auto mt-8">
                 {children}
               </main>
             </div>
          </SidebarInset>
        </SidebarProvider>
      </TooltipProvider>
    </div>
  );
}

export default DashboardLayout