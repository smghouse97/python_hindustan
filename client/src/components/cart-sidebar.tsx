import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
import { Link } from "wouter";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, total, updateQuantity, removeItem, clearCart } = useCart();

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      await removeItem(itemId);
    } else {
      await updateQuantity(itemId, newQuantity);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader className="space-y-2.5">
          <SheetTitle className="font-poppins text-xl" data-testid="text-cart-title">
            Shopping Cart
          </SheetTitle>
          {items.length > 0 && (
            <Badge variant="secondary" data-testid="badge-cart-items">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </Badge>
          )}
        </SheetHeader>

        <div className="flex flex-col h-[calc(100vh-120px)] mt-6">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <div className="bg-gray-100 rounded-full p-6">
                <i className="fas fa-shopping-cart text-4xl text-gray-400"></i>
              </div>
              <h3 className="font-poppins font-semibold text-lg" data-testid="text-empty-cart">Your cart is empty</h3>
              <p className="text-gray-600 text-sm">Add some beautiful jewelry to get started</p>
              <Button asChild onClick={onClose}>
                <Link href="/products" data-testid="button-continue-shopping">
                  Continue Shopping
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg" data-testid={`cart-item-${item.id}`}>
                    <img
                      src={item.product.imageUrl || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                      data-testid={`img-cart-item-${item.id}`}
                    />
                    <div className="flex-1 space-y-1">
                      <h3 className="font-semibold text-sm" data-testid={`text-cart-item-name-${item.id}`}>
                        {item.product.name}
                      </h3>
                      <p className="text-primary font-semibold" data-testid={`text-cart-item-price-${item.id}`}>
                        ₹{parseFloat(item.product.price).toLocaleString('en-IN')}
                      </p>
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
                        <span className="w-8 text-center font-medium" data-testid={`text-quantity-${item.id}`}>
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
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:text-red-700"
                      onClick={() => removeItem(item.id)}
                      data-testid={`button-remove-${item.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-4">
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span className="text-primary" data-testid="text-cart-total">
                    ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <Button asChild className="w-full" size="lg" onClick={onClose}>
                    <Link href="/checkout" data-testid="button-checkout">
                      Proceed to Checkout
                    </Link>
                  </Button>
                  
                  <a
                    href={`https://wa.me/919655223900?text=Hi, I'm interested in purchasing jewelry from your collection. My cart total is ₹${total.toLocaleString('en-IN')}`}
                    className="flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
                    data-testid="button-whatsapp-order"
                  >
                    <i className="fab fa-whatsapp mr-2 text-lg"></i>
                    Order via WhatsApp
                  </a>
                </div>

                {items.length > 0 && (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={clearCart}
                    data-testid="button-clear-cart"
                  >
                    Clear Cart
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
