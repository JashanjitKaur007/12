import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Eye } from "lucide-react";

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  isActive: boolean;
}

interface ProductTableProps {
  products?: Product[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onView?: (id: string) => void;
}

export default function ProductTable({ 
  products = [], 
  onEdit, 
  onDelete, 
  onView 
}: ProductTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                No products found
              </TableCell>
            </TableRow>
          ) : (
            products.map((product) => (
              <TableRow key={product.id} data-testid={`table-row-${product.id}`}>
                <TableCell className="font-medium" data-testid={`cell-name-${product.id}`}>
                  {product.name}
                </TableCell>
                <TableCell data-testid={`cell-sku-${product.id}`}>
                  {product.sku}
                </TableCell>
                <TableCell data-testid={`cell-category-${product.id}`}>
                  {product.category}
                </TableCell>
                <TableCell data-testid={`cell-price-${product.id}`}>
                  ₹{product.price.toFixed(2)}
                </TableCell>
                <TableCell data-testid={`cell-stock-${product.id}`}>
                  <span className={product.stock < 10 ? 'text-yellow-600 font-medium' : ''}>
                    {product.stock}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant={product.isActive ? 'default' : 'secondary'}
                    data-testid={`badge-status-${product.id}`}
                  >
                    {product.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onView?.(product.id)}
                      data-testid={`button-view-${product.id}`}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit?.(product.id)}
                      data-testid={`button-edit-${product.id}`}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => onDelete?.(product.id)}
                      data-testid={`button-delete-${product.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
