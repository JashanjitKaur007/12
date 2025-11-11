import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from '@assets/generated_images/Hero_vending_machine_image_645da57d.png';

interface HeroSectionProps {
  onBrowseClick?: () => void;
}

export default function HeroSection({ onBrowseClick }: HeroSectionProps) {
  return (
    <section className="relative h-[500px] md:h-[600px] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      </div>
      
      <div className="relative container h-full flex items-center px-4 md:px-6">
        <div className="max-w-2xl text-white space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Fresh Products, Always Available
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-xl">
            Browse over 1,700 products from your favorite brands. Quick, convenient, and always in stock.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={onBrowseClick}
              data-testid="button-browse-products"
            >
              Browse Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
