"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import useAuthStore from "@/store/authStore";
import Navbar from "@/components/dashboard/Navbar";
import {
  ShoppingCart,
  CreditCard,
  Truck,
  MapPin,
  Phone,
  Mail,
  User,
  ArrowLeft,
  CheckCircle2,
  Package,
  Lock,
  AlertCircle,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, checkoutItems, clearCart, clearCheckoutItems, placeOrder, removeFromCart, updateQuantity } = useCartStore();
  const { user, email, mobile, address } = useAuthStore();

  // Use checkoutItems if available (Buy Now flow), otherwise use cart (normal checkout)
  const itemsToCheckout = checkoutItems.length > 0 ? checkoutItems : cart;
  
  // Local state for checkout quantities (separate from cart quantities)
  const [checkoutQuantities, setCheckoutQuantities] = useState<Record<number, number>>(() => {
    const initialQuantities: Record<number, number> = {};
    itemsToCheckout.forEach(item => {
      initialQuantities[item.id] = item.quantity || 1;
    });
    return initialQuantities;
  });

  const [formData, setFormData] = useState({
    fullName: user || "",
    email: email || "",
    phone: mobile || "",
    address: address || "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
  });

  const [isProcessing, setIsProcessing] = useState(false);

  // Calculate totals based on items to checkout with local quantities
  const subtotal = itemsToCheckout.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
    const quantity = checkoutQuantities[item.id] || 1;
    return sum + (price * quantity);
  }, 0);
  const tax = subtotal * 0.18;
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + shipping;

  const handleQuantityChange = (id: number, delta: number) => {
    setCheckoutQuantities(prev => {
      const currentQty = prev[id] || 1;
      const newQty = currentQty + delta;
      
      // Don't allow quantity below 1
      if (newQty < 1) return prev;
      
      return {
        ...prev,
        [id]: newQty
      };
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = async () => {
    // Validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.state || !formData.pincode) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (itemsToCheckout.length === 0) {
      toast.error("No items to checkout");
      return;
    }

    setIsProcessing(true);

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Place orders for items being checked out with updated quantities
    itemsToCheckout.forEach((item) => {
      const orderItem = {
        ...item,
        quantity: checkoutQuantities[item.id] || 1
      };
      placeOrder(orderItem);
    });

    // If Buy Now flow or selected items, clear checkout items and remove from cart if present
    if (checkoutItems.length > 0) {
      checkoutItems.forEach((item) => removeFromCart(item.id));
      clearCheckoutItems();
    } else {
      // Normal cart checkout - clear entire cart
      clearCart();
    }

    setIsProcessing(false);
    toast.success(`Order placed successfully! 🎉`);

    // Redirect to dashboard
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center p-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10 text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/20 to-red-600/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
              <AlertCircle size={32} className="text-red-400" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white mb-4">Please Login First</h2>
            <p className="text-zinc-400 mb-8">You need to be logged in to proceed with checkout</p>
            <button
              onClick={() => router.push("/buylogin")}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all"
            >
              Go to Login
            </button>
          </div>
        </div>
      </>
    );
  }

  if (itemsToCheckout.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center p-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10 text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-500/20 to-zinc-600/10 border border-zinc-500/20 flex items-center justify-center mx-auto mb-6">
              <ShoppingCart size={32} className="text-zinc-400" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white mb-4">Your Cart is Empty</h2>
            <p className="text-zinc-400 mb-8">Add some products to your cart before checkout</p>
            <button
              onClick={() => router.push("/collections")}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
        .font-display { font-family: 'Playfair Display', serif !important; }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-violet-500/5 to-transparent rounded-full blur-3xl" />

        <Navbar />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-12">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-blue-400 transition-colors mb-8 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>

          {/* Header */}
          <div className="mb-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400/70 mb-3 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-gradient-to-r from-blue-400 to-blue-600" />
              Secure Checkout
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              Complete Your Order
            </h1>
            <p className="text-zinc-400">
              {checkoutItems.length > 0 
                ? `Checking out ${itemsToCheckout.length} selected ${itemsToCheckout.length === 1 ? 'item' : 'items'} from your cart`
                : `Review your order and enter shipping details`
              }
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Information */}
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                    <Truck size={20} className="text-blue-400" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">Shipping Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">
                      <User size={14} className="inline mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 transition-all"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">
                      <Mail size={14} className="inline mr-2" />
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 transition-all"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">
                      <Phone size={14} className="inline mr-2" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 transition-all"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-zinc-400 mb-2">
                      <MapPin size={14} className="inline mr-2" />
                      Address *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 transition-all resize-none"
                      placeholder="Street address, apartment, suite, etc."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 transition-all"
                      placeholder="Mumbai"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">State *</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 transition-all"
                      placeholder="Maharashtra"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">PIN Code *</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 transition-all"
                      placeholder="400001"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-500/20 flex items-center justify-center">
                    <CreditCard size={20} className="text-green-400" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">Payment Method</h2>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:border-blue-500/30 transition-all group">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === "cod"}
                      onChange={handleInputChange}
                      className="w-5 h-5 text-blue-500"
                    />
                    <div className="flex-1">
                      <p className="text-white font-semibold">Cash on Delivery</p>
                      <p className="text-xs text-zinc-500">Pay when you receive your order</p>
                    </div>
                    <Package size={20} className="text-zinc-400 group-hover:text-blue-400 transition-colors" />
                  </label>

                  <label className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:border-blue-500/30 transition-all group">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === "card"}
                      onChange={handleInputChange}
                      className="w-5 h-5 text-blue-500"
                    />
                    <div className="flex-1">
                      <p className="text-white font-semibold">Credit / Debit Card</p>
                      <p className="text-xs text-zinc-500">Secure payment via card</p>
                    </div>
                    <CreditCard size={20} className="text-zinc-400 group-hover:text-blue-400 transition-colors" />
                  </label>

                  <label className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:border-blue-500/30 transition-all group">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === "upi"}
                      onChange={handleInputChange}
                      className="w-5 h-5 text-blue-500"
                    />
                    <div className="flex-1">
                      <p className="text-white font-semibold">UPI Payment</p>
                      <p className="text-xs text-zinc-500">Pay via Google Pay, PhonePe, Paytm</p>
                    </div>
                    <Lock size={20} className="text-zinc-400 group-hover:text-blue-400 transition-colors" />
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 sticky top-6">
                <h2 className="font-display text-2xl font-bold text-white mb-6">Order Summary</h2>

                {/* Checkout Items */}
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto scrollbar-hide">
                  {itemsToCheckout.map((item) => {
                    const quantity = checkoutQuantities[item.id] || 1;
                    const price = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
                    const itemTotal = price * quantity;
                    
                    return (
                      <div key={item.id} className="bg-white/5 rounded-xl border border-white/10 p-4 hover:border-white/20 transition-all group">
                        <div className="flex items-start gap-4 mb-3">
                          <div className="w-20 h-20 rounded-lg bg-zinc-800/50 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                            {item.image ? (
                              <Image src={item.image} alt={item.name} width={80} height={80} className="object-cover w-full h-full" />
                            ) : (
                              <Package size={24} className="text-zinc-600" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-white mb-1">{item.name}</p>
                            <p className="text-xs text-zinc-500 mb-3">Price: ₹{price.toLocaleString()}</p>
                            
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-zinc-400">Quantity:</span>
                              <div className="flex items-center gap-2 bg-zinc-800/50 border border-white/10 rounded-lg px-2 py-1">
                                <button
                                  onClick={() => handleQuantityChange(item.id, -1)}
                                  className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
                                  disabled={quantity <= 1}
                                >
                                  <span className="text-lg leading-none">−</span>
                                </button>
                                <span className="text-sm font-semibold text-white min-w-[30px] text-center">{quantity}</span>
                                <button
                                  onClick={() => handleQuantityChange(item.id, 1)}
                                  className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
                                >
                                  <span className="text-lg leading-none">+</span>
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-zinc-500 mb-1">Total</p>
                            <p className="text-sm font-bold text-blue-400">₹{itemTotal.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6 pb-6 border-b border-white/10">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Subtotal ({itemsToCheckout.length} items)</span>
                    <span className="font-semibold text-white">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Shipping</span>
                    <span className="font-semibold text-green-400">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Tax (18%)</span>
                    <span className="font-semibold text-white">₹{tax.toFixed(0)}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/10">
                  <span className="font-display text-xl font-bold text-white">Total</span>
                  <span className="font-display text-3xl font-bold bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 bg-clip-text text-transparent">
                    ₹{total.toFixed(0)}
                  </span>
                </div>

                {/* Place Order Button */}
                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-zinc-700 disabled:to-zinc-800 text-white font-bold text-sm py-4 rounded-xl transition-all shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} />
                      Place Order
                    </>
                  )}
                </button>

                {/* Security Badge */}
                <div className="mt-6 p-4 bg-gradient-to-br from-green-500/10 to-green-600/5 rounded-xl border border-green-500/20">
                  <div className="flex items-center gap-3">
                    <Lock size={16} className="text-green-400" />
                    <div>
                      <p className="text-xs font-bold text-green-300">Secure Checkout</p>
                      <p className="text-xs text-zinc-400">Your payment info is safe</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
