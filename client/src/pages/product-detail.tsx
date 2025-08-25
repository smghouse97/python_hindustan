import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Heart, Star, ShoppingCart, Shield, Truck, RotateCcw, Phone } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
import { useState } from "react";
import type { Product } from "@shared/schema";

export default function ProductDetail() {
  const params = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", params.slug],
    queryFn: () => fetch(`/api/products/${params.slug}`).then(res => res.json()),
  });

  const { data: relatedProducts = [] } = useQuery<Product[]>({
    queryKey: ["/api/products", "related", product?.categoryId],
    queryFn: () => {
      if (!product?.categoryId) return [];
      return fetch(`/api/products?featured=true`).then(res => res.json());
    },
    enabled: !!product?.categoryId,
  });

  const handleAddToCart = async () => {
    if (product) {
      await addToCart(product.id, quantity);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-warm-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary" data-testid="loading-spinner"></div>
            <p className="mt-4 text-gray-600">Loading product...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-warm-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
            <Button asChild>
              <Link href="/products">Back to Products</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const images = product.images || [product.imageUrl || ""];
  const discountPercentage = product.originalPrice 
    ? Math.round((1 - parseFloat(product.price) / parseFloat(product.originalPrice)) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-warm-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8" data-testid="breadcrumb">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-primary font-medium" data-testid="text-product-name">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100">
              <img
                src={images[selectedImage] || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="img-main-product"
              />
            </div>
            
            {images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-primary' : 'border-gray-200'
                    }`}
                    data-testid={`button-image-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-green-500 text-white" data-testid="badge-silver">925 Silver</Badge>
                {product.isFeatured && (
                  <Badge className="bg-gold text-white" data-testid="badge-featured">Best Seller</Badge>
                )}
                {discountPercentage > 0 && (
                  <Badge variant="destructive" data-testid="badge-discount">{discountPercentage}% OFF</Badge>
                )}
              </div>
              
              <h1 className="text-3xl font-poppins font-bold text-primary mb-4" data-testid="text-product-title">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1">
                  <div className="flex text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-600" data-testid="text-rating">
                    {parseFloat(product.rating || "5.0")} ({product.reviewCount || 0} reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-4xl font-bold text-primary" data-testid="text-price">
                ₹{parseFloat(product.price).toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through" data-testid="text-original-price">
                    ₹{parseFloat(product.originalPrice).toLocaleString('en-IN')}
                  </span>
                  <Badge variant="destructive" className="text-sm">
                    Save ₹{(parseFloat(product.originalPrice) - parseFloat(product.price)).toLocaleString('en-IN')}
                  </Badge>
                </>
              )}
            </div>

            <p className="text-gray-600 text-lg leading-relaxed" data-testid="text-description">
              {product.description}
            </p>

            {product.specifications && (
              <div>
                <h3 className="font-semibold text-lg mb-2">Specifications</h3>
                <p className="text-gray-600" data-testid="text-specifications">{product.specifications}</p>
              </div>
            )}

            <Separator />

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="font-medium">Quantity:</label>
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    data-testid="button-decrease-quantity"
                  >
                    -
                  </Button>
                  <span className="px-4 py-2 font-medium" data-testid="text-quantity">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    data-testid="button-increase-quantity"
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90"
                  onClick={handleAddToCart}
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  data-testid="button-add-to-wishlist"
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              <a
                href={`https://wa.me/919655223900?text=Hi, I'm interested in ${product.name} priced at ₹${parseFloat(product.price).toLocaleString('en-IN')}`}
                className="flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
                data-testid="button-whatsapp-inquiry"
              >
                <i className="fab fa-whatsapp mr-2 text-lg"></i>
                WhatsApp Inquiry
              </a>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">925 Sterling Silver</span>
              </div>
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">Free Shipping</span>
              </div>
              <div className="flex items-center space-x-3">
                <RotateCcw className="h-5 w-5 text-purple-600" />
                <span className="text-sm text-gray-600">Easy Returns</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gold" />
                <span className="text-sm text-gray-600">Customer Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-poppins font-bold text-primary mb-8" data-testid="text-related-title">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.slice(0, 4).map((relatedProduct) => (
                <Card key={relatedProduct.id} className="group hover:shadow-lg transition-shadow">
                  <Link href={`/product/${relatedProduct.slug}`}>
                    <div className="relative">
                      <img
                        src={relatedProduct.imageUrl || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"}
                        alt={relatedProduct.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <Badge className="absolute top-2 left-2 bg-green-500 text-white text-xs">
                        925 Silver
                      </Badge>
                    </div>
                  </Link>
                  <CardContent className="p-4">
                    <Link href={`/product/${relatedProduct.slug}`}>
                      <h3 className="font-semibold mb-2 hover:text-primary transition-colors" data-testid={`text-related-name-${relatedProduct.id}`}>
                        {relatedProduct.name}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-primary" data-testid={`text-related-price-${relatedProduct.id}`}>
                        ₹{parseFloat(relatedProduct.price).toLocaleString('en-IN')}
                      </span>
                      <div className="flex items-center">
                        <div className="flex text-gold text-sm">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" />
                          ))}
                        </div>
                        <span className="ml-1 text-xs text-gray-600">
                          ({parseFloat(relatedProduct.rating || "5.0")})
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}
