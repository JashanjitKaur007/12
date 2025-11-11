import AdminSidebar from '../AdminSidebar';
import { SidebarProvider } from "@/components/ui/sidebar";
import { useState } from 'react';

export default function AdminSidebarExample() {
  const [activePage, setActivePage] = useState('dashboard');

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar 
          activePage={activePage}
          onNavigate={(page) => {
            console.log('Navigate to:', page);
            setActivePage(page);
          }}
        />
      </div>
    </SidebarProvider>
  );
}
