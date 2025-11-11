import ProductTable from '../ProductTable';

export default function ProductTableExample() {
  const mockProducts = [
    { id: '1', name: 'Chocolate Chip Cookies', sku: 'SKU001', category: 'Snacks', price: 45, stock: 25, isActive: true },
    { id: '2', name: 'Cola Drink 500ml', sku: 'SKU002', category: 'Beverages', price: 30, stock: 5, isActive: true },
    { id: '3', name: 'Energy Bar', sku: 'SKU003', category: 'Healthy', price: 50, stock: 0, isActive: false },
  ];

  return (
    <div className="p-4">
      <ProductTable
        products={mockProducts}
        onView={(id) => console.log('View product:', id)}
        onEdit={(id) => console.log('Edit product:', id)}
        onDelete={(id) => console.log('Delete product:', id)}
      />
    </div>
  );
}
