import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
  brand?: string;
  stock?: number;
}

interface ProductGridProps {
  products?: Product[];
  onAddToCart?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export default function ProductGrid({ 
  products = [], 
  onAddToCart,
  onViewDetails 
}: ProductGridProps) {
  return (
    <div className="container px-4 md:px-6 py-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            onAddToCart={onAddToCart}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
}
