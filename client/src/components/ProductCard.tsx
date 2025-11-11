import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Eye } from "lucide-react";
import placeholderSnack from '@assets/generated_images/Product_placeholder_snack_125f35c0.png';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image?: string;
  brand?: string;
  stock?: number;
  onAddToCart?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  brand,
  stock = 10,
  onAddToCart,
  onViewDetails
}: ProductCardProps) {
  const isLowStock = stock > 0 && stock <= 5;
  const isOutOfStock = stock === 0;

  return (
    <Card className="group overflow-hidden hover-elevate transition-all">
      <div 
        className="relative aspect-square overflow-hidden bg-muted cursor-pointer"
        onClick={() => onViewDetails?.(id)}
      >
        <img
          src={image || placeholderSnack}
          alt={name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="destructive" data-testid={`badge-out-of-stock-${id}`}>
              Out of Stock
            </Badge>
          </div>
        )}
        {isLowStock && !isOutOfStock && (
          <Badge 
            className="absolute top-2 right-2 bg-yellow-500 text-white"
            data-testid={`badge-low-stock-${id}`}
          >
            Low Stock
          </Badge>
        )}
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails?.(id);
          }}
          data-testid={`button-view-${id}`}
        >
          <Eye className="h-4 w-4" />
        </Button>
      </div>
      
      <CardContent className="p-4 space-y-2">
        {brand && (
          <p className="text-sm text-muted-foreground" data-testid={`text-brand-${id}`}>
            {brand}
          </p>
        )}
        <h3 
          className="font-medium line-clamp-2 min-h-[2.5rem]"
          data-testid={`text-product-name-${id}`}
        >
          {name}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold" data-testid={`text-price-${id}`}>
            ₹{price.toFixed(2)}
          </span>
          <Button
            size="sm"
            disabled={isOutOfStock}
            onClick={() => onAddToCart?.(id)}
            data-testid={`button-add-to-cart-${id}`}
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
