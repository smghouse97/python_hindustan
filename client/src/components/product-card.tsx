import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/contexts/cart-context";
import type { Product } from "@shared/schema";

// Authentic product images from Instagram - using direct paths

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await addToCart(product.id, 1);
  };

  const discountPercentage = product.originalPrice 
    ? Math.round((1 - parseFloat(product.price) / parseFloat(product.originalPrice)) * 100)
    : 0;

  // Get the authentic product image based on filename
  const getProductImage = (imageUrl: string | null) => {
    if (!imageUrl) return "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400";
    
    switch(imageUrl) {
      case "colorful-gemstone-rings.webp":
        return "/attached_assets/503638713_17907369432176345_7152228586991056769_n_1756148063010.webp";
      case "premium-silver-rings-1.jpeg":
        return "/attached_assets/510347116_17907368412176345_8878985786638020741_n_1756148063009.jpeg";
      case "premium-silver-rings-2.jpeg":
        return "/attached_assets/510128096_17907369087176345_8742743529195254700_n_1756148063009.jpeg";
      default:
        return imageUrl;
    }
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden" data-testid={`card-product-${product.id}`}>
      <Link href={`/product/${product.slug}`}>
        <div className="relative">
          <img
            src={getProductImage(product.imageUrl)}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-110 contrast-110"
            style={{
              imageRendering: 'crisp-edges',
              transform: 'translateZ(0)',
            }}
            data-testid={`img-product-${product.id}`}
          />
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="icon"
              className="bg-white/80 hover:bg-white hover:text-red-500 transition-colors"
              onClick={(e) => e.preventDefault()}
              data-testid={`button-wishlist-${product.id}`}
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>
          <div className="absolute top-4 left-4 space-y-2">
            <Badge className="bg-green-500 text-white" data-testid={`badge-silver-${product.id}`}>
              925 Silver
            </Badge>
            {product.isFeatured && (
              <Badge className="bg-gold text-white" data-testid={`badge-featured-${product.id}`}>
                Best Seller
              </Badge>
            )}
            {discountPercentage > 0 && (
              <Badge variant="destructive" data-testid={`badge-discount-${product.id}`}>
                {discountPercentage}% OFF
              </Badge>
            )}
          </div>
        </div>
      </Link>
      
      <CardContent className="p-6">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-poppins font-semibold text-lg mb-2 hover:text-primary transition-colors" data-testid={`text-name-${product.id}`}>
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2" data-testid={`text-description-${product.id}`}>
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary" data-testid={`text-price-${product.id}`}>
              ₹{parseFloat(product.price).toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-gray-400 line-through" data-testid={`text-original-price-${product.id}`}>
                ₹{parseFloat(product.originalPrice).toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="text-gray-600 text-sm" data-testid={`text-rating-${product.id}`}>
              ({parseFloat(product.rating || "5.0")})
            </span>
          </div>
        </div>
        
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
          onClick={handleAddToCart}
          data-testid={`button-add-to-cart-${product.id}`}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
