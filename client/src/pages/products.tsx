import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Grid, List, Filter } from "lucide-react";
import { useState, useMemo } from "react";
import type { Product, Category } from "@shared/schema";

export default function Products() {
  const [location] = useLocation();
  const params = useParams();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Extract search query and category from URL
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const searchQuery = searchParams.get('search') || '';
  const categorySlug = params.category;

  // Fetch categories for breadcrumb
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const currentCategory = categories.find(cat => cat.slug === categorySlug);

  // Fetch products based on category or search
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", { category: categorySlug, search: searchQuery }],
    queryFn: () => {
      let url = "/api/products";
      const params = new URLSearchParams();
      
      if (categorySlug) {
        params.set('category', categorySlug);
      }
      if (searchQuery) {
        params.set('search', searchQuery);
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      return fetch(url).then(res => res.json());
    },
  });

  // Sort products based on selected option
  const sortedProducts = useMemo(() => {
    const productsCopy = [...products];
    
    switch (sortBy) {
      case "price-low":
        return productsCopy.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
      case "price-high":
        return productsCopy.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
      case "name":
        return productsCopy.sort((a, b) => a.name.localeCompare(b.name));
      case "rating":
        return productsCopy.sort((a, b) => parseFloat(b.rating || "0") - parseFloat(a.rating || "0"));
      case "featured":
      default:
        return productsCopy.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
  }, [products, sortBy]);

  const pageTitle = searchQuery 
    ? `Search Results for "${searchQuery}"` 
    : currentCategory 
    ? currentCategory.name 
    : "All Products";

  return (
    <div className="min-h-screen bg-warm-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8" data-testid="breadcrumb">
          <a href="/" className="hover:text-primary transition-colors">Home</a>
          <span>/</span>
          {currentCategory ? (
            <>
              <a href="/products" className="hover:text-primary transition-colors">Products</a>
              <span>/</span>
              <span className="text-primary font-medium">{currentCategory.name}</span>
            </>
          ) : searchQuery ? (
            <>
              <span>Search</span>
              <span>/</span>
              <span className="text-primary font-medium">"{searchQuery}"</span>
            </>
          ) : (
            <span className="text-primary font-medium">Products</span>
          )}
        </nav>

        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-poppins font-bold text-primary mb-2" data-testid="text-page-title">
              {pageTitle}
            </h1>
            {currentCategory?.description && (
              <p className="text-gray-600" data-testid="text-category-description">
                {currentCategory.description}
              </p>
            )}
            <div className="flex items-center space-x-4 mt-4">
              <Badge variant="secondary" data-testid="badge-product-count">
                {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
              </Badge>
              {searchQuery && (
                <Badge variant="outline" data-testid="badge-search-results">
                  Search: "{searchQuery}"
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Sort Options */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48" data-testid="select-sort">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode Toggle */}
            <div className="flex items-center border rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                data-testid="button-grid-view"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                data-testid="button-list-view"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        {!searchQuery && (
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <Button
              variant={!categorySlug ? "default" : "outline"}
              asChild
              size="sm"
              data-testid="button-all-categories"
            >
              <a href="/products">All Categories</a>
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={categorySlug === category.slug ? "default" : "outline"}
                asChild
                size="sm"
                data-testid={`button-category-${category.slug}`}
              >
                <a href={`/products/${category.slug}`}>{category.name}</a>
              </Button>
            ))}
          </div>
        )}

        {/* Products Grid/List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary" data-testid="loading-spinner"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-8 w-24 h-24 flex items-center justify-center mx-auto mb-4">
              <Filter className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-poppins font-semibold mb-2" data-testid="text-no-products">
              No products found
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery 
                ? `No products match your search for "${searchQuery}"`
                : "No products available in this category"
              }
            </p>
            <Button asChild>
              <a href="/products" data-testid="button-view-all-products">View All Products</a>
            </Button>
          </div>
        ) : (
          <div className={
            viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" 
              : "space-y-6"
          }>
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
