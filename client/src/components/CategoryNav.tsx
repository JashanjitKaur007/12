import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface Category {
  id: string;
  name: string;
}

interface CategoryNavProps {
  categories?: Category[];
  onCategorySelect?: (categoryId: string | null) => void;
}

export default function CategoryNav({ categories = [], onCategorySelect }: CategoryNavProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
    onCategorySelect?.(categoryId);
  };

  return (
    <div className="border-b bg-background sticky top-16 z-40">
      <div className="container px-4 md:px-6 py-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          <Badge
            className={`cursor-pointer whitespace-nowrap hover-elevate active-elevate-2 ${
              selectedCategory === null 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-secondary text-secondary-foreground'
            }`}
            onClick={() => handleCategoryClick(null)}
            data-testid="badge-category-all"
          >
            All Products
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category.id}
              className={`cursor-pointer whitespace-nowrap hover-elevate active-elevate-2 ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground'
              }`}
              onClick={() => handleCategoryClick(category.id)}
              data-testid={`badge-category-${category.id}`}
            >
              {category.name}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
