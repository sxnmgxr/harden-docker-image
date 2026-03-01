import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";


import { AppSidebar } from "@/components/AppSidebar";
import AdminHeader from "@/components/AdminHeader";

export default function DashboardLayout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />


      <SidebarInset className="flex flex-col h-screen overflow-hidden p-0 m-0">
   
        <AdminHeader />

   
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
