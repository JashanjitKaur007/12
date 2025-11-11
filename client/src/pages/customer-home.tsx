import { useState } from "react";
import CustomerHeader from "@/components/CustomerHeader";
import HeroSection from "@/components/HeroSection";
import CategoryNav from "@/components/CategoryNav";
import ProductGrid from "@/components/ProductGrid";
import ShoppingCart from "@/components/ShoppingCart";

export default function CustomerHome() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const mockCategories = [
    { id: '1', name: 'Snacks' },
    { id: '2', name: 'Beverages' },
    { id: '3', name: 'Healthy Options' },
    { id: '4', name: 'Candy' },
    { id: '5', name: 'Energy Drinks' },
  ];

  const mockProducts = [
    { id: '1', name: 'Chocolate Chip Cookies Premium Pack', price: 45, brand: 'Snack Co.', stock: 10 },
    { id: '2', name: 'Cola Drink 500ml', price: 30, brand: 'Refresh', stock: 3 },
    { id: '3', name: 'Energy Bar Protein Plus', price: 50, brand: 'PowerUp', stock: 15 },
    { id: '4', name: 'Mineral Water 1L', price: 20, brand: 'Pure', stock: 0 },
    { id: '5', name: 'Potato Chips Spicy', price: 35, brand: 'Crispy', stock: 8 },
    { id: '6', name: 'Granola Bar Honey', price: 40, brand: 'Healthy', stock: 12 },
    { id: '7', name: 'Green Tea Bottle', price: 35, brand: 'Refresh', stock: 20 },
    { id: '8', name: 'Protein Shake Vanilla', price: 60, brand: 'PowerUp', stock: 7 },
  ];

  const handleAddToCart = (productId: string) => {
    const product = mockProducts.find(p => p.id === productId);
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
      return [...prev, { ...product, quantity: 1 }];
    });
    console.log('Added to cart:', productId);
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

  return (
    <div className="min-h-screen bg-background">
      <CustomerHeader
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onSearchChange={(value) => console.log('Search:', value)}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <HeroSection
        onBrowseClick={() => {
          const element = document.getElementById('products-section');
          element?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
      
      <CategoryNav
        categories={mockCategories}
        onCategorySelect={(categoryId) => {
          setSelectedCategory(categoryId);
          console.log('Category selected:', categoryId);
        }}
      />
      
      <div id="products-section">
        <ProductGrid
          products={mockProducts}
          onAddToCart={handleAddToCart}
          onViewDetails={(id) => console.log('View product:', id)}
        />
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
