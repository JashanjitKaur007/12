import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import StatsCard from "@/components/StatsCard";
import ProductTable from "@/components/ProductTable";
import { Button } from "@/components/ui/button";
import { Package, ShoppingCart, TrendingUp, AlertCircle, Plus } from "lucide-react";
import { useState } from "react";

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState('dashboard');

  const mockStats = [
    { title: 'Total Products', value: '1,723', icon: Package, trend: { value: 12, isPositive: true }, testId: 'stats-products' },
    { title: 'Active Machines', value: '24', icon: TrendingUp, trend: { value: 5, isPositive: true }, testId: 'stats-machines' },
    { title: "Today's Sales", value: '₹12,450', icon: ShoppingCart, trend: { value: 8, isPositive: true }, testId: 'stats-sales' },
    { title: 'Low Stock Items', value: '15', icon: AlertCircle, trend: { value: -3, isPositive: false }, testId: 'stats-low-stock' },
  ];

  const mockProducts = [
    { id: '1', name: 'Chocolate Chip Cookies', sku: 'SKU001', category: 'Snacks', price: 45, stock: 25, isActive: true },
    { id: '2', name: 'Cola Drink 500ml', sku: 'SKU002', category: 'Beverages', price: 30, stock: 5, isActive: true },
    { id: '3', name: 'Energy Bar', sku: 'SKU003', category: 'Healthy', price: 50, stock: 0, isActive: false },
    { id: '4', name: 'Mineral Water 1L', sku: 'SKU004', category: 'Beverages', price: 20, stock: 50, isActive: true },
    { id: '5', name: 'Potato Chips', sku: 'SKU005', category: 'Snacks', price: 35, stock: 8, isActive: true },
  ];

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
            setActivePage(page);
            console.log('Navigate to:', page);
          }}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <h1 className="text-2xl font-semibold">Dashboard</h1>
            </div>
            <Button data-testid="button-add-product">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockStats.map((stat) => (
                  <StatsCard key={stat.testId} {...stat} />
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Recent Products</h2>
                  <Button variant="outline" data-testid="button-view-all">
                    View All
                  </Button>
                </div>
                <ProductTable
                  products={mockProducts}
                  onView={(id) => console.log('View product:', id)}
                  onEdit={(id) => console.log('Edit product:', id)}
                  onDelete={(id) => console.log('Delete product:', id)}
                />
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
