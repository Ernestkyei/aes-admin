import React from 'react';
import { Outlet } from 'react-router-dom';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from '@/components/AppSidebar'

const AdminLayout: React.FC = () => {
  return (
    <SidebarProvider
      className="min-h-screen bg-gray-50"
      style={{ "--sidebar-width": "280px" } as React.CSSProperties}
    >
      <AppSidebar />
      
      {/* Main Content */}
      <div className="flex flex-1 flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 flex h-[73px] items-center gap-4 border-b bg-white px-6 shadow-sm">
          <SidebarTrigger className="cursor-pointer" />
          <div className="flex-1">
            <h1 className="text-base font-semibold text-gray-900">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Admin</span>
          </div>
        </header>
        
        {/* Page Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;