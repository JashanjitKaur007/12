import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { LayoutDashboard, Package, ShoppingCart, Tags, BarChart3, Settings } from "lucide-react";

interface AdminSidebarProps {
  activePage?: string;
  onNavigate?: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', title: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', title: 'Products', icon: Package },
  { id: 'orders', title: 'Orders', icon: ShoppingCart },
  { id: 'categories', title: 'Categories', icon: Tags },
  { id: 'analytics', title: 'Analytics', icon: BarChart3 },
  { id: 'settings', title: 'Settings', icon: Settings },
];

export default function AdminSidebar({ activePage = 'dashboard', onNavigate }: AdminSidebarProps) {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Admin Panel</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    isActive={activePage === item.id}
                    onClick={() => onNavigate?.(item.id)}
                    data-testid={`nav-${item.id}`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
