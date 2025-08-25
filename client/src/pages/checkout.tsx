import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/cart-context";
import { apiRequest } from "@/lib/queryClient";
import { ShoppingBag, CreditCard, Truck, Shield, CheckCircle } from "lucide-react";

const checkoutFormSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z.string().min(10, "Please enter a valid phone number"),
  customerEmail: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  customerAddress: z.string().min(10, "Please enter a complete address"),
});

type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, total, clearCart } = useCart();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      customerAddress: "",
    },
  });

  const orderMutation = useMutation({
    mutationFn: async (orderData: CheckoutFormData) => {
      const orderItems = items.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        price: parseFloat(item.product.price),
        total: parseFloat(item.product.price) * item.quantity,
      }));

      const response = await apiRequest("POST", "/api/orders", {
        ...orderData,
        totalAmount: finalTotal.toString(),
        orderItems: JSON.stringify(orderItems),
        status: "pending",
      });
      return response.json();
    },
    onSuccess: (order) => {
      clearCart();
      toast({
        title: "Order placed successfully!",
        description: "We'll contact you shortly to confirm your order.",
      });
      setLocation(`/order-confirmation/${order.id}`);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    try {
      await orderMutation.mutateAsync(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Redirect to cart if empty
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-warm-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="p-12 text-center">
              <div className="bg-gray-100 rounded-full p-6 w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-poppins font-semibold mb-2" data-testid="text-empty-checkout">
                Your cart is empty
              </h3>
              <p className="text-gray-600 mb-6">
                Add some items to your cart before checking out
              </p>
              <Button asChild>
                <Link href="/products" data-testid="button-continue-shopping">
                  Continue Shopping
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const shippingThreshold = 2500;
  const shippingCost = total >= shippingThreshold ? 0 : 200;
  const finalTotal = total + shippingCost;

  const whatsappMessage = `Hi, I'd like to place an order from Hindustan Silvers & Co.

Order Details:
${items.map(item => `• ${item.product.name} (Qty: ${item.quantity}) - ₹${(parseFloat(item.product.price) * item.quantity).toLocaleString('en-IN')}`).join('\n')}

Subtotal: ₹${total.toLocaleString('en-IN')}
Shipping: ${shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
Total: ₹${finalTotal.toLocaleString('en-IN')}

Please confirm my order and let me know the next steps. Thank you!`;

  return (
    <div className="min-h-screen bg-warm-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8" data-testid="breadcrumb">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/cart" className="hover:text-primary transition-colors">Cart</Link>
          <span>/</span>
          <span className="text-primary font-medium">Checkout</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-poppins text-primary" data-testid="text-checkout-title">
                  Checkout
                </CardTitle>
                <p className="text-gray-600">Complete your order details below</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center">
                        <i className="fas fa-user mr-2 text-primary"></i>
                        Contact Information
                      </h3>
                      
                      <FormField
                        control={form.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name *</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your full name" 
                                {...field} 
                                data-testid="input-customer-name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="customerPhone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number *</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter your phone number" 
                                  {...field} 
                                  data-testid="input-customer-phone"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="customerEmail"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email (Optional)</FormLabel>
                              <FormControl>
                                <Input 
                                  type="email" 
                                  placeholder="Enter your email" 
                                  {...field} 
                                  data-testid="input-customer-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center">
                        <i className="fas fa-map-marker-alt mr-2 text-primary"></i>
                        Shipping Address
                      </h3>
                      
                      <FormField
                        control={form.control}
                        name="customerAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Complete Address *</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Enter your complete address including city, state, and PIN code"
                                rows={4}
                                {...field} 
                                data-testid="textarea-customer-address"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Separator />

                    {/* Payment Options */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center">
                        <CreditCard className="mr-2 h-5 w-5 text-primary" />
                        Payment Options
                      </h3>
                      
                      <div className="space-y-3">
                        <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold text-green-800">WhatsApp Order (Recommended)</h4>
                              <p className="text-sm text-green-700">Place order via WhatsApp for instant confirmation</p>
                            </div>
                            <i className="fab fa-whatsapp text-2xl text-green-600"></i>
                          </div>
                        </div>
                        
                        <div className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold">Submit Order Form</h4>
                              <p className="text-sm text-gray-600">We'll contact you to arrange payment</p>
                            </div>
                            <i className="fas fa-phone text-xl text-primary"></i>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3 pt-6">
                      <a
                        href={`https://wa.me/919655223900?text=${encodeURIComponent(whatsappMessage)}`}
                        className="flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 rounded-lg transition-colors text-lg"
                        data-testid="button-whatsapp-checkout"
                      >
                        <i className="fab fa-whatsapp mr-3 text-xl"></i>
                        Complete Order via WhatsApp
                      </a>
                      
                      <div className="flex items-center justify-center text-sm text-gray-500 my-4">
                        <div className="border-t flex-1 mr-3"></div>
                        <span>OR</span>
                        <div className="border-t flex-1 ml-3"></div>
                      </div>
                      
                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 text-lg"
                        disabled={isSubmitting || orderMutation.isPending}
                        data-testid="button-submit-order"
                      >
                        {isSubmitting || orderMutation.isPending ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Processing...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-paper-plane mr-2"></i>
                            Submit Order
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="font-poppins" data-testid="text-order-summary">
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3" data-testid={`order-item-${item.id}`}>
                      <img
                        src={item.product.imageUrl || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                        data-testid={`img-order-item-${item.id}`}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate" data-testid={`text-order-item-name-${item.id}`}>
                          {item.product.name}
                        </h4>
                        <p className="text-gray-600 text-xs">
                          Qty: {item.quantity} × ₹{parseFloat(item.product.price).toLocaleString('en-IN')}
                        </p>
                      </div>
                      <span className="font-semibold text-sm" data-testid={`text-order-item-total-${item.id}`}>
                        ₹{(parseFloat(item.product.price) * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal ({items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                    <span data-testid="text-checkout-subtotal">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className={shippingCost === 0 ? "text-green-600" : ""} data-testid="text-checkout-shipping">
                      {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                    </span>
                  </div>
                  
                  {shippingCost > 0 && (
                    <p className="text-xs text-green-600" data-testid="text-free-shipping-note">
                      Add ₹{(shippingThreshold - total).toLocaleString('en-IN')} more for free shipping
                    </p>
                  )}
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary" data-testid="text-checkout-total">
                      ₹{finalTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <Separator />

                {/* Trust Indicators */}
                <div className="space-y-3 pt-4">
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span>925 Sterling Silver Certified</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <Truck className="h-4 w-4 text-blue-600" />
                    <span>Free shipping on orders ₹2,500+</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-gold" />
                    <span>4.8★ rated by 76+ customers</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <i className="fas fa-phone h-4 w-4 text-gold"></i>
                    <span>24/7 customer support</span>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="bg-gray-50 p-4 rounded-lg mt-4">
                  <h4 className="font-semibold text-sm mb-2">Need Help?</h4>
                  <div className="space-y-1 text-xs text-gray-600">
                    <p>📞 +91 82208 82688</p>
                    <p>📞 9655223900</p>
                    <p>📍 Salem, Tamil Nadu</p>
                    <p>🕒 10 AM - 8 PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
