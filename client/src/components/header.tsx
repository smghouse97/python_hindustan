import { Link, useLocation } from "wouter";
import { Search, User, Heart, ShoppingCart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/cart-context";
import { useState } from "react";
import { CartSidebar } from "./cart-sidebar";
import logoImage from "@assets/464042577_1067074037932084_3713556841687018611_n_1756147641191.jpg";

export function Header() {
  const [location] = useLocation();
  const { itemCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
              <div className="relative">
                <img 
                  src={logoImage} 
                  alt="925 SLMHIND Logo" 
                  className="h-14 w-14 object-contain filter drop-shadow-sm bg-white rounded-lg p-1 border border-gray-100"
                  style={{
                    imageRendering: 'crisp-edges',
                    transform: 'translateZ(0)',
                  }}
                />
              </div>
              <div>
                <h1 className="font-poppins font-bold text-xl text-primary">Hindustan Silvers</h1>
                <p className="text-xs text-gray-500">925 Sterling Silver</p>
              </div>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="Search for rings, chains, earrings..."
                  className="w-full pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </form>
            </div>

            {/* Right Navigation */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" data-testid="button-account">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-wishlist">
                <Heart className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={() => setIsCartOpen(true)}
                data-testid="button-cart"
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge 
                    className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center p-0"
                    data-testid="badge-cart-count"
                  >
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="bg-gray-50 border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center space-x-8 h-12">
              <Link 
                href="/products/chains" 
                className={`font-medium transition-colors hover:text-primary ${location.includes('/products/chains') ? 'text-primary' : 'text-gray-700'}`}
                data-testid="link-chains"
              >
                Chains
              </Link>
              <Link 
                href="/products/rings" 
                className={`font-medium transition-colors hover:text-primary ${location.includes('/products/rings') ? 'text-primary' : 'text-gray-700'}`}
                data-testid="link-rings"
              >
                Rings
              </Link>
              <Link 
                href="/products/earrings" 
                className={`font-medium transition-colors hover:text-primary ${location.includes('/products/earrings') ? 'text-primary' : 'text-gray-700'}`}
                data-testid="link-earrings"
              >
                Earrings
              </Link>
              <Link 
                href="/products/necklaces" 
                className={`font-medium transition-colors hover:text-primary ${location.includes('/products/necklaces') ? 'text-primary' : 'text-gray-700'}`}
                data-testid="link-necklaces"
              >
                Necklaces
              </Link>
              <Link 
                href="/products/bracelets" 
                className={`font-medium transition-colors hover:text-primary ${location.includes('/products/bracelets') ? 'text-primary' : 'text-gray-700'}`}
                data-testid="link-bracelets"
              >
                Bracelets
              </Link>
              <Link 
                href="/products/anklets" 
                className={`font-medium transition-colors hover:text-primary ${location.includes('/products/anklets') ? 'text-primary' : 'text-gray-700'}`}
                data-testid="link-anklets"
              >
                Anklets
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
