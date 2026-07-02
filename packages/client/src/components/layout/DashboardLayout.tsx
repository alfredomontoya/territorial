import { type ReactNode } from 'react';
import { SidebarProvider } from '../../hooks/useSidebar';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
        <Navbar />
        <div className="flex pt-16">
          <Sidebar />
          <main className="flex-1 min-h-[calc(100vh-4rem-3rem)] overflow-y-auto p-4 lg:p-6">
            {children}
          </main>
        </div>
        <Footer />
      </div>
    </SidebarProvider>
  );
}
