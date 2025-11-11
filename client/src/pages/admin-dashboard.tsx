import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import StatsCard from "@/components/StatsCard";
import ProductTable from "@/components/ProductTable";
import { Button } from "@/components/ui/button";
import { Package, ShoppingCart, TrendingUp, AlertCircle, Plus } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";

interface ProductStats {
  totalProducts: number;
  activeProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
}

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState('dashboard');

  const { data: stats, isLoading: statsLoading } = useQuery<ProductStats>({
    queryKey: ['/api/stats'],
  });

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const response = await fetch('/api/products?limit=10');
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    },
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['/api/categories'],
  });

  const mockStatsData = [
    { 
      title: 'Total Products', 
      value: stats?.totalProducts?.toString() || '0', 
      icon: Package, 
      testId: 'stats-products' 
    },
    { 
      title: 'Active Products', 
      value: stats?.activeProducts?.toString() || '0', 
      icon: TrendingUp, 
      testId: 'stats-active' 
    },
    { 
      title: 'Low Stock Items', 
      value: stats?.lowStockProducts?.toString() || '0', 
      icon: AlertCircle, 
      testId: 'stats-low-stock' 
    },
    { 
      title: 'Out of Stock', 
      value: stats?.outOfStockProducts?.toString() || '0', 
      icon: ShoppingCart, 
      testId: 'stats-out-of-stock' 
    },
  ];

  const mappedProducts = products.map(p => ({
    id: p.id.toString(),
    name: p.name,
    sku: p.skuId || p.productId,
    category: p.categoryId || 'N/A',
    price: parseFloat(p.price),
    stock: p.stock,
    isActive: p.isActive,
  }));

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
                {statsLoading ? (
                  <p className="text-muted-foreground col-span-4">Loading stats...</p>
                ) : (
                  mockStatsData.map((stat) => (
                    <StatsCard key={stat.testId} {...stat} />
                  ))
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Recent Products</h2>
                  <Button variant="outline" data-testid="button-view-all">
                    View All
                  </Button>
                </div>
                {productsLoading ? (
                  <p className="text-muted-foreground">Loading products...</p>
                ) : (
                  <ProductTable
                    products={mappedProducts}
                    onView={(id) => console.log('View product:', id)}
                    onEdit={(id) => console.log('Edit product:', id)}
                    onDelete={(id) => console.log('Delete product:', id)}
                  />
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
