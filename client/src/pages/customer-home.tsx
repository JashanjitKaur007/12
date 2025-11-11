import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import CustomerHeader from "@/components/CustomerHeader";
import HeroSection from "@/components/HeroSection";
import CategoryNav from "@/components/CategoryNav";
import ProductGrid from "@/components/ProductGrid";
import ShoppingCart from "@/components/ShoppingCart";
import type { Product, Category } from "@shared/schema";

export default function CustomerHome() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products', selectedCategory, searchQuery],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCategory) params.append('categoryId', selectedCategory);
      if (searchQuery) params.append('search', searchQuery);
      params.append('isActive', 'true');
      
      const response = await fetch(`/api/products?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    },
  });

  const handleAddToCart = (productId: string) => {
    const product = products.find(p => p.id.toString() === productId);
    if (!product) return;

    setCartItems(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { 
        id: productId, 
        name: product.name, 
        price: parseFloat(product.price), 
        quantity: 1,
        image: product.image
      }];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const mappedCategories = categories.map(cat => ({
    id: cat.categoryId,
    name: cat.name
  }));

  const mappedProducts = products.map(p => ({
    id: p.id.toString(),
    name: p.name,
    price: parseFloat(p.price),
    brand: p.brandId || undefined,
    stock: p.stock,
    image: p.image || undefined,
  }));

  return (
    <div className="min-h-screen bg-background">
      <CustomerHeader
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onSearchChange={(value) => {
          setSearchQuery(value);
        }}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <HeroSection
        onBrowseClick={() => {
          const element = document.getElementById('products-section');
          element?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
      
      <CategoryNav
        categories={mappedCategories}
        onCategorySelect={(categoryId) => {
          setSelectedCategory(categoryId);
        }}
      />
      
      <div id="products-section">
        {productsLoading ? (
          <div className="container px-4 md:px-6 py-8 text-center">
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        ) : (
          <ProductGrid
            products={mappedProducts}
            onAddToCart={handleAddToCart}
            onViewDetails={(id) => console.log('View product:', id)}
          />
        )}
      </div>

      <ShoppingCart
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => console.log('Proceed to checkout')}
      />
    </div>
  );
}
