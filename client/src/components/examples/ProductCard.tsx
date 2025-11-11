import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="p-4 max-w-xs">
      <ProductCard
        id="1"
        name="Chocolate Chip Cookies Premium Pack"
        price={45.00}
        brand="Snack Co."
        stock={8}
        onAddToCart={(id) => console.log('Add to cart:', id)}
        onViewDetails={(id) => console.log('View details:', id)}
      />
    </div>
  );
}
