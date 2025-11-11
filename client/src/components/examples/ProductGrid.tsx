import ProductGrid from '../ProductGrid';

export default function ProductGridExample() {
  const mockProducts = [
    { id: '1', name: 'Chocolate Chip Cookies', price: 45, brand: 'Snack Co.', stock: 10 },
    { id: '2', name: 'Cola Drink 500ml', price: 30, brand: 'Refresh', stock: 3 },
    { id: '3', name: 'Energy Bar', price: 50, brand: 'PowerUp', stock: 15 },
    { id: '4', name: 'Mineral Water 1L', price: 20, brand: 'Pure', stock: 0 },
    { id: '5', name: 'Potato Chips', price: 35, brand: 'Crispy', stock: 8 },
    { id: '6', name: 'Granola Bar', price: 40, brand: 'Healthy', stock: 12 },
  ];

  return (
    <ProductGrid
      products={mockProducts}
      onAddToCart={(id) => console.log('Add to cart:', id)}
      onViewDetails={(id) => console.log('View details:', id)}
    />
  );
}
