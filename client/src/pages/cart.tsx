import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/cart-context";

export default function Cart() {
  const { items, total, updateQuantity, removeItem, clearCart } = useCart();

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      await removeItem(itemId);
    } else {
      await updateQuantity(itemId, newQuantity);
    }
  };

  const shippingThreshold = 2500;
  const shippingCost = total >= shippingThreshold ? 0 : 200;
  const finalTotal = total + shippingCost;

  return (
    <div className="min-h-screen bg-warm-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8" data-testid="breadcrumb">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-primary font-medium">Shopping Cart</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-poppins font-bold text-primary" data-testid="text-cart-title">
                Shopping Cart
              </h1>
              {items.length > 0 && (
                <Button
                  variant="outline"
                  onClick={clearCart}
                  className="text-red-600 border-red-200 hover:bg-red-50"
                  data-testid="button-clear-cart"
                >
                  Clear All
                </Button>
              )}
            </div>

            {items.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="bg-gray-100 rounded-full p-6 w-24 h-24 flex items-center justify-center mx-auto mb-6">
                    <ShoppingBag className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-poppins font-semibold mb-2" data-testid="text-empty-cart">
                    Your cart is empty
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Add some beautiful jewelry to get started
                  </p>
                  <Button asChild>
                    <Link href="/products" data-testid="button-continue-shopping">
                      Continue Shopping
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <Card key={item.id} data-testid={`cart-item-${item.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <img
                          src={item.product.imageUrl || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-lg"
                          data-testid={`img-cart-item-${item.id}`}
                        />
                        
                        <div className="flex-1">
                          <Link href={`/product/${item.product.slug}`}>
                            <h3 className="font-poppins font-semibold text-lg hover:text-primary transition-colors" data-testid={`text-cart-item-name-${item.id}`}>
                              {item.product.name}
                            </h3>
                          </Link>
                          <p className="text-gray-600 text-sm mt-1" data-testid={`text-cart-item-description-${item.id}`}>
                            {item.product.description}
                          </p>
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                data-testid={`button-decrease-${item.id}`}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-12 text-center font-medium" data-testid={`text-quantity-${item.id}`}>
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                data-testid={`button-increase-${item.id}`}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            
                            <div className="flex items-center space-x-4">
                              <span className="text-xl font-bold text-primary" data-testid={`text-cart-item-total-${item.id}`}>
                                ₹{(parseFloat(item.product.price) * item.quantity).toLocaleString('en-IN')}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                onClick={() => removeItem(item.id)}
                                data-testid={`button-remove-${item.id}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          {items.length > 0 && (
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardContent className="p-6">
                  <h2 className="text-xl font-poppins font-bold mb-4" data-testid="text-order-summary">
                    Order Summary
                  </h2>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Subtotal ({items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                      <span data-testid="text-subtotal">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className={shippingCost === 0 ? "text-green-600" : ""} data-testid="text-shipping">
                        {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                      </span>
                    </div>
                    
                    {shippingCost > 0 && (
                      <p className="text-sm text-green-600" data-testid="text-free-shipping-note">
                        Add ₹{(shippingThreshold - total).toLocaleString('en-IN')} more for free shipping
                      </p>
                    )}
                    
                    <Separator />
                    
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary" data-testid="text-final-total">
                        ₹{finalTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mt-6">
                    <Button asChild className="w-full" size="lg">
                      <Link href="/checkout" data-testid="button-checkout">
                        Proceed to Checkout
                      </Link>
                    </Button>
                    
                    <a
                      href={`https://wa.me/919655223900?text=Hi, I'm ready to place an order. My cart total is ₹${finalTotal.toLocaleString('en-IN')}`}
                      className="flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
                      data-testid="button-whatsapp-order"
                    >
                      <i className="fab fa-whatsapp mr-2 text-lg"></i>
                      Order via WhatsApp
                    </a>
                    
                    <Button variant="outline" asChild className="w-full">
                      <Link href="/products" data-testid="button-continue-shopping-summary">
                        Continue Shopping
                      </Link>
                    </Button>
                  </div>
                  
                  {/* Trust Indicators */}
                  <div className="mt-6 pt-6 border-t space-y-3">
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <i className="fas fa-shield-alt text-green-600"></i>
                      <span>925 Sterling Silver Guarantee</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <i className="fas fa-truck text-blue-600"></i>
                      <span>Free shipping on orders ₹2,500+</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <i className="fas fa-phone text-gold"></i>
                      <span>Call us: +91 82208 82688</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
