import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { JewelryVideoShowcase } from "@/components/jewelry-video-showcase";
import type { Category, Product } from "@shared/schema";

export default function Home() {
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: featuredProducts = [] } = useQuery<Product[]>({
    queryKey: ["/api/products", "featured"],
    queryFn: () => fetch("/api/products?featured=true").then(res => res.json()),
  });

  return (
    <div className="min-h-screen bg-warm-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-gray-800 text-white">
        <img
          src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600"
          alt="Sterling silver jewelry collection"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <span className="ml-2 text-gold font-semibold" data-testid="text-rating">4.8 (76 Reviews)</span>
            </div>
            <h2 className="text-5xl font-poppins font-bold mb-6" data-testid="text-hero-title">
              Premium 925 Sterling Silver
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto" data-testid="text-hero-description">
              Discover our exquisite collection of Indian & imported jewelry crafted with love & luxury in Salem, Tamil Nadu
            </p>
            <div className="flex items-center justify-center space-x-6">
              <Button asChild size="lg" className="bg-gold hover:bg-yellow-600 text-primary font-semibold">
                <Link href="/products" data-testid="button-shop-now">
                  Shop Now
                </Link>
              </Button>
              <a
                href="https://wa.me/919655223900"
                className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                data-testid="button-whatsapp"
              >
                <i className="fab fa-whatsapp text-xl"></i>
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-primary mb-4" data-testid="text-categories-title">
              Shop by Category
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our carefully curated collection of 925 sterling silver jewelry
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products/${category.slug}`}
                className="group cursor-pointer"
                data-testid={`link-category-${category.slug}`}
              >
                <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 group-hover:shadow-lg transition-all duration-300">
                  <img
                    src={category.imageUrl || "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"}
                    alt={category.name}
                    className="w-full h-32 object-cover rounded-xl mb-4"
                    data-testid={`img-category-${category.slug}`}
                  />
                  <h3 className="font-poppins font-semibold text-center text-gray-800" data-testid={`text-category-name-${category.slug}`}>
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500 text-center mt-1">
                    From ₹1,500 onwards
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-primary mb-4" data-testid="text-featured-title">
              Best Sellers
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Authentic handcrafted jewelry featuring real product photos from our Salem showroom
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/products" data-testid="button-view-all">
                View All Products
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <JewelryVideoShowcase />

      {/* Trust Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-primary mb-4" data-testid="text-trust-title">
              Why Choose Us?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trusted by thousands of customers across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="bg-gold bg-opacity-20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-certificate text-gold text-3xl"></i>
              </div>
              <h3 className="font-poppins font-semibold text-xl mb-2" data-testid="text-feature-1">925 Sterling Silver</h3>
              <p className="text-gray-600">All our products are made from authentic 925 sterling silver with proper certification</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Star className="text-green-600 h-8 w-8 fill-current" />
              </div>
              <h3 className="font-poppins font-semibold text-xl mb-2" data-testid="text-feature-2">4.8 Star Rating</h3>
              <p className="text-gray-600">76 verified Google reviews from satisfied customers across India</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-shipping-fast text-blue-600 text-3xl"></i>
              </div>
              <h3 className="font-poppins font-semibold text-xl mb-2" data-testid="text-feature-3">Free Shipping</h3>
              <p className="text-gray-600">Free shipping across India on orders above ₹2,500</p>
            </div>
          </div>

          {/* Customer Reviews */}
          <div id="reviews" className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-poppins font-bold text-center mb-8" data-testid="text-reviews-title">
              Customer Reviews
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-semibold">
                      J
                    </div>
                    <div className="ml-3">
                      <h4 className="font-semibold" data-testid="text-reviewer-1">Javeeth Infinity</h4>
                      <div className="flex text-gold text-sm">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600" data-testid="text-review-1">
                    Most recommended store. Do visit #Good quality #good finishing
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-semibold">
                      F
                    </div>
                    <div className="ml-3">
                      <h4 className="font-semibold" data-testid="text-reviewer-2">Fayaz Ahmed</h4>
                      <div className="flex text-gold text-sm">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600" data-testid="text-review-2">
                    Highly recommend jewelry store for Quality and great customer service.....
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-semibold">
                      N
                    </div>
                    <div className="ml-3">
                      <h4 className="font-semibold" data-testid="text-reviewer-3">NKP Saleem</h4>
                      <div className="flex text-gold text-sm">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600" data-testid="text-review-3">
                    I got my new bracelet in Hindustan silvers, acpl 925, good quality reasonable price ❤️
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="contact" className="py-16 bg-gradient-to-r from-primary to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-poppins font-bold mb-6" data-testid="text-about-title">
                About Hindustan Silvers & Co.
              </h2>
              <p className="text-gray-200 text-lg mb-6" data-testid="text-about-description">
                Located in the heart of Salem, Tamil Nadu, we are a trusted wholesale jeweler specializing in authentic 925 sterling silver jewelry. Our collection features both Indian traditional designs and imported pieces, crafted with love and luxury.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <i className="fas fa-map-marker-alt text-gold mr-3"></i>
                  <span data-testid="text-address">323, Fort Main Road, Navalar Nedunchezhiyan Salai, Shevapet, Salem, Tamil Nadu 636002</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-phone text-gold mr-3"></i>
                  <span data-testid="text-phones">+91 82208 82688, 9655223900, 0427 222 0925</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-clock text-gold mr-3"></i>
                  <span data-testid="text-hours">Open 10 AM - 8 PM (Closed on Sundays)</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                alt="Indian traditional jewelry showcase"
                className="rounded-xl shadow-2xl"
                data-testid="img-about"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
